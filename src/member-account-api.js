module.exports = function registerMemberAccountApi({
  app, auth, asyncRoute, query, one, transaction, audit, metadata, upload, fs, path, uploadsDir
}) {
  const { notifyCreditsVerificationQueue } = require("./credits-queue");
  const { loadWelfareStanding } = require("./welfare-standing");
  const { loansOutstandingTotal } = require("./loan-totals");
  const { loadMemberSchedule } = require("./savings-schedule");
  const { loadMemberHostingFee } = require("./hosting-fees");
  const { ensureFinancialYears } = require("./financial-years");
  const imageTypes = new Set(["image/jpeg","image/png","image/webp","image/gif","image/jpg"]);
  const receiptTypes = new Set(["image/jpeg","image/png","image/webp","application/pdf"]);
  const removeStoredFile = storedName => {
    if (!storedName || path.basename(storedName) !== storedName) return;
    const target = path.join(uploadsDir, storedName);
    if (target.startsWith(`${uploadsDir}${path.sep}`)) fs.unlink(target, () => {});
  };
  const requireLinkedMember = (req,res,next) => req.user.member_id
    ? next()
    : res.status(403).json({error:"This account is not linked to a registered member"});

  app.patch("/api/account/profile",auth,asyncRoute(async(req,res)=>{
    const b=req.body,fullName=String(b.fullName||"").trim(),email=String(b.email||"").trim().toLowerCase(),
      phone=String(b.phone||"").trim();
    if(fullName.length<2||fullName.length>120)return res.status(400).json({error:"Enter a valid account name"});
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({error:"Enter a valid email address"});
    if(phone&&(phone.length<7||phone.length>30))return res.status(400).json({error:"Enter a valid phone number"});
    const nationality=String(b.nationality||"").trim()||"Ugandan";
    try {
      await transaction(async client=>{
        await client.query("UPDATE users SET full_name=$1,email=$2,phone=COALESCE(NULLIF($3,''),phone) WHERE id=$4",[fullName,email,phone,req.user.id]);
        if(!req.user.member_id)return;
        // Members cannot self-change membership status — keep existing status
        await client.query(`UPDATE members SET full_name=$1,email=$2,phone=COALESCE(NULLIF($3,''),phone),
          national_id=COALESCE(NULLIF($4,''),national_id),
          provisional=CASE WHEN NULLIF($4,'') IS NOT NULL THEN false ELSE provisional END,
          occupation=NULLIF($5,''),employer=NULLIF($6,''),address=NULLIF($7,''),next_of_kin=NULLIF($8,''),
          beneficiaries=NULLIF($9,'') WHERE id=$10`,
        [fullName,email,phone,String(b.nationalId||"").trim(),String(b.occupation||"").trim(),
          String(b.employer||"").trim(),String(b.address||"").trim(),String(b.nextOfKin||"").trim(),
          String(b.beneficiaries||"").trim(),req.user.member_id]);
        await client.query(`INSERT INTO member_bio_data
          (member_id,date_of_birth,gender,marital_status,nationality,home_district,subcounty,parish,village,
           emergency_contact_name,emergency_contact_phone,emergency_contact_relationship,blood_group,
           bio_status,created_by,updated_at)
          VALUES ($1,NULLIF($2,'')::date,NULLIF($3,''),NULLIF($4,''),$5,NULLIF($6,''),
            NULLIF($7,''),NULLIF($8,''),NULLIF($9,''),NULLIF($10,''),NULLIF($11,''),NULLIF($12,''),
            NULLIF($13,''),'pending',$14,NOW())
          ON CONFLICT (member_id) DO UPDATE SET date_of_birth=EXCLUDED.date_of_birth,gender=EXCLUDED.gender,
            marital_status=EXCLUDED.marital_status,nationality=EXCLUDED.nationality,
            home_district=EXCLUDED.home_district,subcounty=EXCLUDED.subcounty,parish=EXCLUDED.parish,
            village=EXCLUDED.village,emergency_contact_name=EXCLUDED.emergency_contact_name,
            emergency_contact_phone=EXCLUDED.emergency_contact_phone,
            emergency_contact_relationship=EXCLUDED.emergency_contact_relationship,
            blood_group=EXCLUDED.blood_group,
            bio_status=CASE WHEN member_bio_data.bio_status IN ('verified','complete') THEN 'needs_update' ELSE 'pending' END,
            updated_at=NOW()`,
        [req.user.member_id,b.dateOfBirth||"",b.gender||"",b.maritalStatus||"",nationality,
          String(b.homeDistrict||"").trim(),String(b.subcounty||"").trim(),String(b.parish||"").trim(),
          String(b.village||"").trim(),String(b.emergencyContactName||"").trim(),
          String(b.emergencyContactPhone||"").trim(),String(b.emergencyContactRelationship||"").trim(),
          String(b.bloodGroup||"").trim(),req.user.id]);
      });
    } catch(error) {
      if(error.code==="23505")return res.status(409).json({error:"That email address or National ID is already registered"});
      if(error.code==="23502")return res.status(400).json({error:"Required membership fields could not be updated. Keep National ID and phone if already recorded, or ask Legal to complete them."});
      throw error;
    }
    await audit({userId:req.user.id,action:"ACCOUNT_PROFILE_UPDATED",entityType:"user",entityId:String(req.user.id),
      details:req.user.member_id?"Account and linked membership / bio profile updated":"Account profile updated",...metadata(req)});
    res.json({ok:true,fullName,email,phone});
  }));

  app.get("/api/account/profile-photo",auth,asyncRoute(async(req,res)=>{
    const photo=await one(`SELECT profile_photo_stored_name AS stored,profile_photo_mime_type AS mime
      FROM users WHERE id=$1`,[req.user.id]);
    if(!photo?.stored)return res.status(404).json({error:"Profile photo not found"});
    const filePath=path.join(uploadsDir,path.basename(photo.stored));
    if(!fs.existsSync(filePath))return res.status(404).json({error:"Profile photo not found"});
    res.type(photo.mime||"application/octet-stream").sendFile(filePath);
  }));

  app.get("/api/users/:userId/profile-photo",auth,asyncRoute(async(req,res)=>{
    const photo=await one(`SELECT profile_photo_stored_name AS stored,profile_photo_mime_type AS mime
      FROM users WHERE id=$1 AND active=true`,[req.params.userId]);
    if(!photo?.stored)return res.status(404).json({error:"Profile photo not found"});
    const filePath=path.join(uploadsDir,path.basename(photo.stored));
    if(!fs.existsSync(filePath))return res.status(404).json({error:"Profile photo not found"});
    res.set("Cache-Control","private, max-age=300");
    res.type(photo.mime||"application/octet-stream").sendFile(filePath);
  }));

  app.post("/api/account/profile-photo",auth,upload.single("photo"),asyncRoute(async(req,res)=>{
    if(!req.file)return res.status(400).json({error:"Choose a photo to crop and upload"});
    const mime=String(req.file.mimetype||"").toLowerCase();
    if(!imageTypes.has(mime)&&!/^image\//.test(mime)){
      removeStoredFile(req.file.filename);
      return res.status(400).json({error:"Use an image file (JPG, PNG, WebP, GIF or similar)"});
    }
    const old=await one("SELECT profile_photo_stored_name AS stored FROM users WHERE id=$1",[req.user.id]);
    const oldPassport=req.user.member_id
      ? await one("SELECT passport_photo_stored_name AS stored FROM member_bio_data WHERE member_id=$1",[req.user.member_id])
      : null;
    await query(`UPDATE users SET profile_photo_stored_name=$1,profile_photo_original_name=$2,
      profile_photo_mime_type=$3 WHERE id=$4`,[req.file.filename,req.file.originalname,req.file.mimetype||"image/jpeg",req.user.id]);
    // Keep Legal bio passport in sync when the member has a linked membership.
    if(req.user.member_id){
      await query(`INSERT INTO member_bio_data
        (member_id,nationality,bio_status,passport_photo_stored_name,passport_photo_original_name,passport_photo_mime_type,created_by,updated_at)
        VALUES ($1,'Ugandan','pending',$2,$3,$4,$5,NOW())
        ON CONFLICT (member_id) DO UPDATE SET
          passport_photo_stored_name=EXCLUDED.passport_photo_stored_name,
          passport_photo_original_name=EXCLUDED.passport_photo_original_name,
          passport_photo_mime_type=EXCLUDED.passport_photo_mime_type,
          bio_status=CASE WHEN member_bio_data.bio_status IN ('verified','complete') THEN 'needs_update' ELSE member_bio_data.bio_status END,
          updated_at=NOW()`,
        [req.user.member_id,req.file.filename,req.file.originalname,req.file.mimetype||"image/jpeg",req.user.id]);
    }
    if(old?.stored&&old.stored!==req.file.filename)removeStoredFile(old.stored);
    if(oldPassport?.stored&&oldPassport.stored!==req.file.filename&&oldPassport.stored!==old?.stored)removeStoredFile(oldPassport.stored);
    await audit({userId:req.user.id,action:"PROFILE_PHOTO_UPDATED",entityType:"user",entityId:String(req.user.id),...metadata(req)});
    res.json({ok:true});
  }));

  app.delete("/api/account/profile-photo",auth,asyncRoute(async(req,res)=>{
    const old=await one("SELECT profile_photo_stored_name AS stored FROM users WHERE id=$1",[req.user.id]);
    await query(`UPDATE users SET profile_photo_stored_name=NULL,profile_photo_original_name=NULL,
      profile_photo_mime_type=NULL WHERE id=$1`,[req.user.id]);
    removeStoredFile(old?.stored);
    await audit({userId:req.user.id,action:"PROFILE_PHOTO_REMOVED",entityType:"user",entityId:String(req.user.id),...metadata(req)});
    res.json({ok:true});
  }));

  app.post("/api/member/deposits",auth,requireLinkedMember,upload.single("receipt"),asyncRoute(async(req,res)=>{
    const amount=Number(req.body.amount),method=String(req.body.method||"").trim(),externalReference=String(req.body.externalReference||"").trim();
    const contributionTypes={savings:"Savings deposit",shares:"Share purchase",subscription:"Annual subscription fee"};
    const transactionType=contributionTypes[String(req.body.contributionType||"savings")]||contributionTypes.savings;
    await ensureFinancialYears();
    const currentPolicy=await one(`SELECT EXTRACT(YEAR FROM ends_on)::int AS year,starts_on AS "startsOn",ends_on AS "endsOn",
      monthly_savings_target::float AS "monthlySavingsTarget",annual_share_target::float AS "annualShareTarget",
      annual_subscription_fee::float AS "annualSubscriptionFee",COALESCE(opening_share_credit,0)::float AS "openingShareCredit",
      LEAST(12,GREATEST(0,(EXTRACT(YEAR FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on)))*12+
        EXTRACT(MONTH FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on))))::int)) AS "monthsDue"
      FROM member_financial_year_policies WHERE status='active' AND CURRENT_DATE BETWEEN starts_on AND ends_on ORDER BY starts_on DESC LIMIT 1`);
    const previousPeriod=await one("SELECT fiscal_year AS year FROM financial_reporting_periods ORDER BY period_end DESC LIMIT 1");
    const lastClosedPolicy=await one(`SELECT EXTRACT(YEAR FROM ends_on)::int AS year FROM member_financial_year_policies WHERE ends_on<CURRENT_DATE ORDER BY ends_on DESC LIMIT 1`);
    let targetFiscalYear=Number(req.body.fiscalYear||currentPolicy?.year||new Date().getUTCFullYear());
    if((transactionType==="Share purchase"||transactionType==="Annual subscription fee")&&Number.isFinite(Number(currentPolicy?.year))){
      targetFiscalYear=Number(currentPolicy.year);
    }
    const allowedYears=[Number(currentPolicy?.year),Number(previousPeriod?.year),Number(lastClosedPolicy?.year),new Date().getUTCFullYear()].filter(Number.isFinite);
    if(!allowedYears.includes(targetFiscalYear)){removeStoredFile(req.file?.filename);return res.status(400).json({error:"Choose a valid current or previous financial year"});}
    const activeYear=Number(currentPolicy?.year);
    const isPreviousYear=Number.isFinite(activeYear)?targetFiscalYear!==activeYear:false;
    if(isPreviousYear&&transactionType!=="Savings deposit"){removeStoredFile(req.file?.filename);return res.status(400).json({error:"Previous-year allocation is available only for clearing savings arrears"});}
    if(!req.file)return res.status(400).json({error:"Upload a receipt photo or PDF showing the payment"});
    if(!receiptTypes.has(req.file.mimetype)){
      removeStoredFile(req.file.filename);
      return res.status(400).json({error:"Deposit evidence must be a JPG, PNG, WebP or PDF file"});
    }
    if(!Number.isFinite(amount)||amount<1000||!["Mobile Money","Bank transfer","Cheque","Cash"].includes(method)||externalReference.length<3){
      removeStoredFile(req.file.filename);
      return res.status(400).json({error:"Enter an amount of at least UGX 1,000, payment method and transaction reference"});
    }
    const active=await one("SELECT id FROM members WHERE id=$1 AND status='active'",[req.user.member_id]);
    if(!active){removeStoredFile(req.file.filename);return res.status(409).json({error:"Only an active member can submit a contribution"});}
    let outstanding=0;
    if(targetFiscalYear===Number(previousPeriod?.year)){
      const past=await one(`SELECT COALESCE(legacy.expected_savings,0)::float AS expected,
        COALESCE(legacy.savings_balance,0)::float+COALESCE((SELECT SUM(t.amount) FROM transactions t
          WHERE t.member_id=m.id AND t.type='Savings deposit' AND t.status='completed' AND t.target_fiscal_year=$2),0)::float AS paid
        FROM members m LEFT JOIN legacy_member_opening_balances legacy ON legacy.id=m.legacy_opening_balance_id WHERE m.id=$1`,[req.user.member_id,targetFiscalYear]);
      outstanding=Math.max(0,Number(past?.expected||0)-Number(past?.paid||0));
    } else if(currentPolicy) {
      const typeTarget=transactionType==='Savings deposit'?Number(currentPolicy.monthlySavingsTarget)*Number(currentPolicy.monthsDue):
        transactionType==='Share purchase'?Number(currentPolicy.annualShareTarget):Number(currentPolicy.annualSubscriptionFee);
      let paid=Number((await one(`SELECT COALESCE(SUM(amount),0)::float AS amount FROM transactions
        WHERE member_id=$1 AND type=$2 AND status='completed' AND
          (target_fiscal_year=$3 OR (target_fiscal_year IS NULL AND created_at::date BETWEEN $4 AND $5))`,
      [req.user.member_id,transactionType,targetFiscalYear,currentPolicy.startsOn,currentPolicy.endsOn]))?.amount||0);
      if(transactionType==='Savings deposit'){
        const past=await one(`SELECT COALESCE(legacy.expected_savings,0)::float AS expected,
          COALESCE(legacy.savings_balance,0)::float+COALESCE((SELECT SUM(t.amount) FROM transactions t
            WHERE t.member_id=m.id AND t.type='Savings deposit' AND t.status='completed' AND t.target_fiscal_year=EXTRACT(YEAR FROM p.period_end)::int),0)::float AS paid
          FROM members m
          LEFT JOIN legacy_member_opening_balances legacy ON legacy.id=m.legacy_opening_balance_id
          LEFT JOIN financial_reporting_periods p ON p.id=legacy.period_id
          WHERE m.id=$1`,[req.user.member_id]);
        paid+=Math.max(0,Number(past?.paid||0)-Number(past?.expected||0));
      }
      outstanding=Math.max(0,typeTarget-paid);
    } else {
      outstanding=transactionType==="Savings deposit"?Number.POSITIVE_INFINITY:0;
    }
    if(outstanding<=0&&transactionType!=="Savings deposit"){removeStoredFile(req.file.filename);return res.status(409).json({error:"That contribution is already fully paid for the selected financial year"});}
    if(transactionType!=="Savings deposit"&&amount>outstanding){removeStoredFile(req.file.filename);return res.status(400).json({error:`The amount exceeds the remaining ${transactionType.toLowerCase()} balance of UGX ${outstanding.toLocaleString()}`});}
    const reference=`MDP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    try {
      const row=await one(`INSERT INTO transactions
        (reference,member_id,type,method,amount,status,external_reference,notes,recorded_by,submission_source,
         evidence_stored_name,evidence_original_name,evidence_mime_type,target_fiscal_year)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'member',$10,$11,$12,$13)
        RETURNING id,reference,status,created_at AS "createdAt"`,
      [reference,req.user.member_id,transactionType,method,amount,transactionType==="Savings deposit"?"pending_finance_review":"pending",externalReference,String(req.body.notes||"").trim()||null,req.user.id,
        req.file.filename,req.file.originalname,req.file.mimetype,targetFiscalYear]);
      const waiting=transactionType==="Savings deposit"?"Finance approval":"Credits Officer verification";
      await query("INSERT INTO notifications (member_id,title,message) VALUES ($1,$2,$3)",
        [req.user.member_id,`${transactionType} submitted`,`${reference} is awaiting ${waiting}.`]);
      if(transactionType==="Savings deposit"){
        const member=await one("SELECT full_name AS name FROM members WHERE id=$1",[req.user.member_id]);
        await query(`INSERT INTO notifications (user_id,title,message)
          SELECT DISTINCT u.id,$1,$2 FROM department_assignments da
          JOIN departments d ON d.id=da.department_id AND d.code='finance'
          JOIN users u ON u.id=da.user_id AND u.active=true
          WHERE da.active=true AND da.can_view=true AND u.role<>'Auditor'`,
          ["Member savings awaiting approval",`${member?.name||"A member"} submitted ${reference} for UGX ${Number(amount).toLocaleString()}. Open Finance → Approvals to approve.`]);
      }else{
        await notifyCreditsVerificationQueue({query},{
          title:"Member contribution awaiting verification",
          message:`${reference} — UGX ${Number(amount).toLocaleString()} ${transactionType.toLowerCase()} with receipt evidence.`,
          kind:"contribution"
        });
      }
      await audit({userId:req.user.id,action:"MEMBER_DEPOSIT_SUBMITTED",entityType:"transaction",entityId:String(row.id),
        details:`${reference} - ${method} - UGX ${amount}`,...metadata(req)});
      res.status(201).json(row);
    } catch(error){removeStoredFile(req.file.filename);throw error;}
  }));

  async function buildMemberCommandCenter(memberId, { viewerUserId = null } = {}) {
    const [member, transactions, loans, guarantees, investments, welfareRequests, welfareContributions,
      welfareAssistanceHistory, meetings, documents, notifications, announcements, support] = await Promise.all([
      one(`SELECT m.id,m.member_number AS "memberNumber",m.full_name AS "fullName",m.email,NULLIF(TRIM(m.phone),'') AS phone,CASE WHEN m.provisional THEN NULL ELSE m.national_id END AS "nationalId",
        m.occupation,m.employer,m.address,m.next_of_kin AS "nextOfKin",m.beneficiaries,m.status,m.joined_at AS "joinedAt",
        m.savings_balance::float AS savings,m.share_capital::float AS shares,m.dividends::float,br.name AS branch,
        b.date_of_birth AS "dateOfBirth",b.gender,b.marital_status AS "maritalStatus",b.nationality,
        b.home_district AS "homeDistrict",b.subcounty,b.parish,b.village,b.emergency_contact_name AS "emergencyContactName",
        b.emergency_contact_phone AS "emergencyContactPhone",b.emergency_contact_relationship AS "emergencyContactRelationship",
        b.blood_group AS "bloodGroup",b.disability_notes AS "disabilityNotes",
        b.bio_status AS "bioStatus",(b.passport_photo_stored_name IS NOT NULL) AS "hasPassportPhoto"
        FROM members m LEFT JOIN branches br ON br.id=m.branch_id LEFT JOIN member_bio_data b ON b.member_id=m.id WHERE m.id=$1 AND m.deleted_at IS NULL`,[memberId]),
      query(`SELECT t.id,t.reference,t.type,t.method,t.amount::float,t.status,t.receipt_number AS "receiptNumber",
        t.external_reference AS "externalReference",t.notes,t.submission_source AS "submissionSource",
        (t.evidence_stored_name IS NOT NULL) AS "hasEvidence",t.evidence_original_name AS "evidenceName",
        t.verification_comment AS "verificationComment",t.target_fiscal_year AS "targetFiscalYear",t.created_at AS "createdAt",t.verified_at AS "verifiedAt",
        verifier.full_name AS "verifiedBy",t.loan_id AS "loanId",l.reference AS "loanReference"
        FROM transactions t LEFT JOIN users verifier ON verifier.id=t.verified_by
        LEFT JOIN loans l ON l.id=t.loan_id
        WHERE t.member_id=$1 ORDER BY t.id DESC LIMIT 100`,[memberId]),
      query(`SELECT l.id,l.reference,
        CASE WHEN NULLIF(l.custom_product_name,'') IS NOT NULL THEN p.name||' ('||l.custom_product_name||')' ELSE p.name END AS product,
        l.amount::float,l.balance::float,l.term_months AS "termMonths",l.processing_fee::float AS "processingFee",
        l.purpose,l.status,l.due_date AS "dueDate",l.created_at AS "createdAt",l.verified_amount::float AS "verifiedAmount",
        COALESCE((SELECT SUM(s.total_due) FROM loan_repayment_schedule s WHERE s.loan_id=l.id),
          ROUND((l.amount+(l.amount*(p.annual_rate/1200.0)*(l.term_months+1)/2.0))::numeric,2))::float AS "totalDue",
        COALESCE((SELECT SUM(s.paid_amount) FROM loan_repayment_schedule s WHERE s.loan_id=l.id),0)::float AS "totalPaid",
        COALESCE((SELECT SUM(s.interest) FROM loan_repayment_schedule s WHERE s.loan_id=l.id),
          ROUND((l.amount*(p.annual_rate/1200.0)*(l.term_months+1)/2.0)::numeric,2))::float AS "totalInterest",
        COALESCE((SELECT SUM(GREATEST(0,c.amount-c.paid_amount)) FROM loan_charges c WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type <> 'Processing fee' AND c.charge_type <> 'Late payment penalty'),0)::float
          + COALESCE((SELECT SUM(GREATEST(0,c.amount-c.paid_amount)) FROM loan_charges c
              LEFT JOIN loan_repayment_schedule ps ON ps.id=c.schedule_id
              WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type='Late payment penalty'
                AND (c.schedule_id IS NULL OR ps.due_date < (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date)),0)::float AS "outstandingCharges",
        COALESCE((SELECT SUM(GREATEST(0,c.amount-c.paid_amount)) FROM loan_charges c
          LEFT JOIN loan_repayment_schedule ps ON ps.id=c.schedule_id
          WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type='Late payment penalty'
            AND (c.schedule_id IS NULL OR ps.due_date < (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date)),0)::float AS "penaltyAmount",
        (SELECT MIN(due_date) FROM loan_repayment_schedule WHERE loan_id=l.id AND status<>'paid' AND paid_amount<total_due) AS "nextDueDate",
        (
          COALESCE(
            (SELECT ROUND(SUM(GREATEST(0,s.interest-COALESCE(s.interest_paid,0)-COALESCE(s.interest_waived,0))
              +GREATEST(0,s.principal-COALESCE(s.principal_paid,0)-COALESCE(s.principal_waived,0)))::numeric,2)::float
              FROM loan_repayment_schedule s WHERE s.loan_id=l.id AND s.status<>'paid'
                AND s.due_date <= (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date AND s.paid_amount<s.total_due),
            (SELECT ROUND(GREATEST(0,s.total_due-COALESCE(s.paid_amount,0))::numeric,2)::float
              FROM loan_repayment_schedule s WHERE s.loan_id=l.id AND s.status<>'paid' AND s.paid_amount<s.total_due
              ORDER BY s.due_date,s.installment_number LIMIT 1),
            ROUND((CASE WHEN p.annual_rate=0 THEN l.amount/NULLIF(l.term_months,0)
              ELSE l.amount*(p.annual_rate/1200.0)*POWER(1+p.annual_rate/1200.0,l.term_months)
                /(POWER(1+p.annual_rate/1200.0,l.term_months)-1) END)::numeric,2)::float)
          + COALESCE((SELECT SUM(GREATEST(0,c.amount-c.paid_amount)) FROM loan_charges c
            WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type <> 'Processing fee' AND c.charge_type <> 'Late payment penalty'),0)
          + COALESCE((SELECT SUM(GREATEST(0,c.amount-c.paid_amount)) FROM loan_charges c
              LEFT JOIN loan_repayment_schedule ps ON ps.id=c.schedule_id
              WHERE c.loan_id=l.id AND c.status IN ('outstanding','partial') AND c.charge_type='Late payment penalty'
                AND (c.schedule_id IS NULL OR ps.due_date < (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date)),0)
          + COALESCE((SELECT ROUND(s.principal*p.late_penalty_rate/100,2)::float
            FROM loan_repayment_schedule s
            WHERE s.loan_id=l.id AND s.status='overdue' AND s.paid_amount<s.total_due
              AND NOT EXISTS (
                SELECT 1 FROM loan_charges c
                WHERE c.loan_id=l.id AND c.schedule_id=s.id AND c.charge_type='Late payment penalty'
              )
            ORDER BY s.installment_number LIMIT 1),0)
        )::float AS "nextPaymentAmount",
        COALESCE((SELECT ROUND(s.principal*p.late_penalty_rate/100,2)::float
          FROM loan_repayment_schedule s
          WHERE s.loan_id=l.id AND s.status='overdue' AND s.paid_amount<s.total_due
            AND NOT EXISTS (
              SELECT 1 FROM loan_charges c
              WHERE c.loan_id=l.id AND c.schedule_id=s.id AND c.charge_type='Late payment penalty'
                AND c.status IN ('outstanding','partial','settled')
            )
          ORDER BY s.installment_number LIMIT 1),0)::float AS "pendingPenaltyAmount",
        (SELECT COUNT(*)::int FROM loan_repayment_schedule WHERE loan_id=l.id) AS "totalInstallments",
        (SELECT COUNT(*)::int FROM loan_repayment_schedule WHERE loan_id=l.id AND status='paid') AS "paidInstallments",
        COALESCE((SELECT ROUND(GREATEST(0,s.interest-COALESCE(s.interest_paid,0))::numeric,2)::float
          FROM loan_repayment_schedule s WHERE s.loan_id=l.id AND s.installment_number=1),0)::float AS "firstMonthInterestRemaining",
        ROUND((l.balance+COALESCE((
          SELECT GREATEST(0,s.interest-COALESCE(s.interest_paid,0))
          FROM loan_repayment_schedule s WHERE s.loan_id=l.id AND s.installment_number=1
        ),0))::numeric,2)::float AS "earlySettlementAmount",
        EXISTS (
          SELECT 1 FROM loan_repayment_schedule s
          WHERE s.loan_id=l.id AND s.status IN ('due','partial','overdue')
            AND s.due_date<(CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date AND s.paid_amount<s.total_due
        ) AS "inDangerPeriod",
        GREATEST(0,(CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date-(COALESCE((SELECT MIN(s.due_date) FROM loan_repayment_schedule s
          WHERE s.loan_id=l.id AND s.status<>'paid' AND s.due_date<(CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date),(CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date)))::int AS "daysOverdue",
        (SELECT t.amount::float FROM transactions t
          WHERE t.loan_id=l.id AND t.type='Loan repayment' AND t.status='completed'
          ORDER BY COALESCE(t.verified_at,t.created_at) DESC,t.id DESC LIMIT 1) AS "lastPaidAmount",
        (SELECT COALESCE(t.verified_at,t.created_at) FROM transactions t
          WHERE t.loan_id=l.id AND t.type='Loan repayment' AND t.status='completed'
          ORDER BY COALESCE(t.verified_at,t.created_at) DESC,t.id DESC LIMIT 1) AS "lastPaidAt",
        (SELECT COALESCE(t.receipt_number,t.reference) FROM transactions t
          WHERE t.loan_id=l.id AND t.type='Loan repayment' AND t.status='completed'
          ORDER BY COALESCE(t.verified_at,t.created_at) DESC,t.id DESC LIMIT 1) AS "lastPaidReceipt"
        FROM loans l JOIN loan_products p ON p.id=l.product_id WHERE l.member_id=$1 ORDER BY l.id DESC`,[memberId]),
      query(`SELECT l.id AS "loanId",l.reference,l.amount::float,l.balance::float,l.status,
        borrower.full_name AS borrower,lg.status AS "guaranteeStatus",lg.response_note AS note,lg.created_at AS "createdAt"
        FROM loan_guarantors lg JOIN loans l ON l.id=lg.loan_id JOIN members borrower ON borrower.id=l.member_id
        WHERE lg.member_id=$1 ORDER BY lg.id DESC`,[memberId]),
      query(`SELECT i.id,p.reference,p.name AS project,i.amount_invested::float AS "amountInvested",
        i.expected_returns::float AS "expectedReturns",i.payments_received::float AS "paymentsReceived",
        i.ownership_percentage::float AS "ownershipPercentage",i.investment_date AS "investmentDate",i.status
        FROM investment_investors i JOIN investment_projects p ON p.id=i.project_id WHERE i.member_id=$1 ORDER BY i.id DESC`,[memberId]),
      query(`SELECT id,reference,request_type AS category,description,amount::float,status,urgency,payment_status AS "paymentStatus",
        (evidence_stored_name IS NOT NULL) AS "hasEvidence",evidence_original_name AS "evidenceName",created_at AS "createdAt"
        FROM welfare_requests WHERE member_id=$1 ORDER BY id DESC`,[memberId]),
      query(`SELECT id,reference,contribution_type AS type,period,expected_amount::float AS expected,
        amount::float,payment_method AS "paymentMethod",payment_reference AS "paymentReference",
        receipt_number AS "receiptNumber",status,(evidence_stored_name IS NOT NULL) AS "hasEvidence",
        evidence_original_name AS "evidenceName",contribution_date AS "contributionDate"
        FROM welfare_contributions WHERE member_id=$1 ORDER BY id DESC`,[memberId]),
      query(`SELECT p.reference, p.beneficiary_name AS beneficiary, p.amount::float, p.status,
        p.paid_at AS "paidAt", wr.request_type AS category, wr.description
        FROM welfare_payments p
        JOIN welfare_requests wr ON wr.id = p.request_id
        WHERE COALESCE(p.status, '') IN ('paid','processed')
        ORDER BY p.paid_at DESC NULLS LAST, p.id DESC
        LIMIT 100`),
      query(`SELECT m.id,m.reference,m.title,m.meeting_type AS "meetingType",m.agenda,m.venue,
        m.scheduled_at AS "scheduledAt",m.ended_at AS "endedAt",m.status,host.full_name AS "hostName"
        FROM organization_meetings m
        LEFT JOIN members host ON host.id=m.host_member_id
        WHERE m.visibility_level<=1 ORDER BY m.scheduled_at DESC LIMIT 100`),
      query(`SELECT id,reference,document_type AS "documentType",title,version,file_name AS "fileName",updated_at AS "updatedAt",
        EXISTS(SELECT 1 FROM organization_document_versions v WHERE v.document_id=organization_documents.id) AS "hasFile"
        FROM organization_documents WHERE status='published' AND visibility_level<=1 ORDER BY updated_at DESC LIMIT 100`),
      viewerUserId
        ? query(`SELECT id,title,message,read_at AS "readAt",created_at AS "createdAt"
            FROM notifications WHERE user_id=$1 OR member_id=$2 ORDER BY id DESC LIMIT 100`,[viewerUserId,memberId])
        : query(`SELECT id,title,message,read_at AS "readAt",created_at AS "createdAt"
            FROM notifications WHERE member_id=$1 ORDER BY id DESC LIMIT 100`,[memberId]),
      query(`SELECT id,title,body,created_at AS "createdAt" FROM announcements ORDER BY id DESC LIMIT 30`),
      query(`SELECT id,reference,category,subject,description,status,response,created_at AS "createdAt",updated_at AS "updatedAt"
        FROM member_support_requests WHERE member_id=$1 ORDER BY id DESC`,[memberId])
    ]);
    if (!member) return null;
    await ensureFinancialYears();
    const financialYear = await one(`SELECT id,fiscal_year_label AS "fiscalYear",starts_on AS "startsOn",ends_on AS "endsOn",
      EXTRACT(YEAR FROM ends_on)::int AS "endYear",
      monthly_savings_target::float AS "monthlySavingsTarget",annual_share_target::float AS "annualShareTarget",
      annual_subscription_fee::float AS "annualSubscriptionFee",
      COALESCE(opening_share_credit,0)::float AS "openingShareCredit",
      LEAST(12,GREATEST(0,(EXTRACT(YEAR FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on)))*12+
        EXTRACT(MONTH FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on))))::int)) AS "monthsDue"
      FROM member_financial_year_policies
      WHERE status='active' AND CURRENT_DATE BETWEEN starts_on AND ends_on ORDER BY starts_on DESC LIMIT 1`);
    const yearContributions = financialYear ? await one(`SELECT
      COALESCE(SUM(amount) FILTER (WHERE type='Savings deposit' AND status='completed'),0)::float AS savings,
      COALESCE(SUM(amount) FILTER (WHERE type='Share purchase' AND status='completed'),0)::float AS shares,
      COALESCE(SUM(amount) FILTER (WHERE type='Annual subscription fee' AND status='completed'),0)::float AS subscription
      FROM transactions WHERE member_id=$1 AND (target_fiscal_year=EXTRACT(YEAR FROM $3::date)::int OR (target_fiscal_year IS NULL AND created_at::date BETWEEN $2 AND $3))`,[memberId,financialYear.startsOn,financialYear.endsOn]) : { savings: 0, shares: 0, subscription: 0 };
    const welfarePaidThisYear = financialYear ? Number((await one(`SELECT COALESCE(SUM(amount),0)::float AS amount
      FROM welfare_contributions
      WHERE member_id=$1 AND status IN ('verified','completed','recorded') AND amount>0
        AND contribution_type NOT ILIKE '%standing%'
        AND COALESCE(reference,'') NOT LIKE 'WEL-STANDING-%'
        AND contribution_date::date BETWEEN $2 AND $3`,
      [memberId,financialYear.startsOn,financialYear.endsOn]))?.amount || 0) : 0;
    const closingPosition = await one(`SELECT p.period_end AS "periodEnd",b.savings_balance::float AS savings,
      b.share_capital::float AS shares,b.expected_savings::float AS expected,
      b.deficit_surplus::float AS "deficitSurplus",b.proposed_dividend::float AS "proposedDividend"
      FROM members m JOIN legacy_member_opening_balances b ON b.id=m.legacy_opening_balance_id
      JOIN financial_reporting_periods p ON p.id=b.period_id WHERE m.id=$1`,[memberId]);
    const previousArrearsPaid = closingPosition ? Number((await one(`SELECT COALESCE(SUM(amount),0)::float AS amount FROM transactions
      WHERE member_id=$1 AND type='Savings deposit' AND status='completed' AND target_fiscal_year=EXTRACT(YEAR FROM $2::date)::int`,[memberId,closingPosition.periodEnd])).amount) : 0;
    const pastYearProgress = closingPosition ? {
      fiscalYear: `FY ${new Date(closingPosition.periodEnd).getUTCFullYear() - 1}/${String(new Date(closingPosition.periodEnd).getUTCFullYear()).slice(-2)}`,
      periodEnd: closingPosition.periodEnd, paidAtClose: Number(closingPosition.savings), arrearsPaid: previousArrearsPaid,
      totalPaid: Number(closingPosition.savings) + previousArrearsPaid, expected: Number(closingPosition.expected),
      variance: Number(closingPosition.savings) + previousArrearsPaid - Number(closingPosition.expected)
    } : null;
    const savingsMonthlyTarget = Number(financialYear?.monthlySavingsTarget || 0);
    const combinedMonthlySetting = Number((await one(`SELECT value FROM settings WHERE key='monthlyCombinedContribution'`))?.value || 0);
    const welfareMonthlySetting = Number((await one(`SELECT value FROM settings WHERE key='monthlyWelfareContribution'`))?.value || 25000);
    const closedYears = (await query(`SELECT p.fiscal_year_label AS "fiscalYear",p.starts_on AS "startsOn",p.ends_on AS "endsOn",
        EXTRACT(YEAR FROM p.ends_on)::int AS "endYear",p.monthly_savings_target::float AS "monthlySavingsTarget",
        p.annual_share_target::float AS "annualShareTarget",p.annual_subscription_fee::float AS "annualSubscriptionFee",
        COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.member_id=$1 AND t.status='completed' AND t.type='Savings deposit'
          AND (t.target_fiscal_year=EXTRACT(YEAR FROM p.ends_on)::int OR (t.target_fiscal_year IS NULL AND t.created_at::date BETWEEN p.starts_on AND p.ends_on))),0)::float AS "savingsPaid",
        COALESCE((SELECT SUM(w.amount) FROM welfare_contributions w WHERE w.member_id=$1 AND w.status IN ('verified','completed','recorded') AND w.amount>0
          AND w.contribution_type NOT ILIKE '%standing%' AND COALESCE(w.reference,'') NOT LIKE 'WEL-STANDING-%'
          AND w.contribution_date::date BETWEEN p.starts_on AND p.ends_on),0)::float AS "welfarePaid",
        COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.member_id=$1 AND t.status='completed' AND t.type='Share purchase'
          AND (t.target_fiscal_year=EXTRACT(YEAR FROM p.ends_on)::int OR (t.target_fiscal_year IS NULL AND t.created_at::date BETWEEN p.starts_on AND p.ends_on))),0)::float AS "sharePaid",
        COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.member_id=$1 AND t.status='completed' AND t.type='Annual subscription fee'
          AND (t.target_fiscal_year=EXTRACT(YEAR FROM p.ends_on)::int OR (t.target_fiscal_year IS NULL AND t.created_at::date BETWEEN p.starts_on AND p.ends_on))),0)::float AS "subscriptionPaid"
      FROM member_financial_year_policies p
      WHERE p.ends_on < CURRENT_DATE ORDER BY p.starts_on DESC`, [memberId])).rows.map(y => {
      const monthly = Number(y.monthlySavingsTarget) > 0
        ? Number(y.monthlySavingsTarget)
        : (combinedMonthlySetting > welfareMonthlySetting ? combinedMonthlySetting - welfareMonthlySetting : 400000);
      return { ...y, fiscalYear: `FY ${y.fiscalYear}`, monthlyTarget: monthly, annualSavingsTarget: monthly * 12,
        savingsTowardTarget: Number(y.savingsPaid) };
    });
    const monthlyTarget = savingsMonthlyTarget > 0
      ? savingsMonthlyTarget
      : (combinedMonthlySetting > welfareMonthlySetting ? combinedMonthlySetting - welfareMonthlySetting : 400000);
    const pastSurplus = Math.max(0, Number(pastYearProgress?.variance || 0));
    const coveredMonthsExact = savingsMonthlyTarget > 0 ? pastSurplus / savingsMonthlyTarget : 0;
    const coveredMonths = Math.floor(coveredMonthsExact + 1e-9);
    const coveredMonthsRemainder = Math.max(0, pastSurplus - (coveredMonths * savingsMonthlyTarget));
    const openingShareCredit = 0;
    const savingsPaidThisYear = Number(yearContributions.savings || 0);
    const savingsTowardTarget = savingsPaidThisYear + pastSurplus;
    const sharePaidThisYear = Number(yearContributions.shares || 0);
    const sharePaidTowardTarget = sharePaidThisYear;
    const subscriptionPaid = Number(yearContributions.subscription || 0);
    const annualSavingsTarget = monthlyTarget * 12;
    const annualShareTarget = Number(financialYear?.annualShareTarget || 0);
    const annualSubscriptionFee = Number(financialYear?.annualSubscriptionFee || 0);
    const savingsSchedule = await loadMemberSchedule(memberId);
    const savingsPaidTowardYear = Number(savingsSchedule?.savingsPaidTowardYear || 0);
    const combinedAnnualTarget = annualSavingsTarget + annualShareTarget + annualSubscriptionFee;
    const combinedAnnualPaid = Math.min(annualSavingsTarget, savingsPaidTowardYear) + Math.min(annualShareTarget, sharePaidTowardTarget) + Math.min(annualSubscriptionFee, subscriptionPaid);
    const financialYearProgress = financialYear ? {
      ...financialYear,
      monthlySavingsTarget: monthlyTarget,
      monthlySavingsOnly: savingsMonthlyTarget,
      monthlyWelfareIncluded: Math.max(0, monthlyTarget - savingsMonthlyTarget),
      annualSavingsTarget,
      expectedSavingsToDate: Number(savingsSchedule?.fyExpectedToDate ?? (monthlyTarget * Number(financialYear.monthsDue))),
      savingsPaid: savingsPaidThisYear,
      welfarePaidTowardTarget: welfarePaidThisYear,
      savingsTowardTarget,
      pastYearSurplusApplied: pastSurplus,
      coveredMonths,
      coveredMonthsExact: Number(coveredMonthsExact.toFixed(2)),
      coveredMonthsRemainder,
      sharePaid: sharePaidThisYear,
      sharePaidTowardTarget,
      openingShareCredit,
      subscriptionPaid,
      combinedAnnualTarget,
      combinedAnnualPaid,
      combinedAnnualRemaining: Math.max(0, combinedAnnualTarget - combinedAnnualPaid),
      savingsSchedule
    } : null;
    const activeLoans = loans.rows.filter(item => ["active", "overdue"].includes(item.status));
    const contributionsTotal = welfareContributions.rows.filter(item => ["verified", "recorded", "completed"].includes(item.status)).reduce((sum, item) => sum + Number(item.amount), 0);
    const investmentTotal = investments.rows.reduce((sum, item) => sum + Number(item.amountInvested), 0);
    const pendingRequests = transactions.rows.filter(item => ["pending", "pending_finance_review"].includes(item.status)).length +
      loans.rows.filter(item => !["active", "completed", "rejected", "closed"].includes(item.status)).length +
      welfareRequests.rows.filter(item => !["paid", "closed", "rejected"].includes(item.status)).length +
      guarantees.rows.filter(item => item.guaranteeStatus === "pending").length;
    const recentActivity = [
      ...transactions.rows.map(item => ({ type: "transaction", title: item.type, detail: `UGX ${Number(item.amount).toLocaleString()}`, date: item.createdAt, status: item.status })),
      ...welfareRequests.rows.map(item => ({ type: "welfare", title: `Welfare ${item.category}`, detail: `UGX ${Number(item.amount).toLocaleString()}`, date: item.createdAt, status: item.status })),
      ...notifications.rows.map(item => ({ type: "notification", title: item.title, detail: item.message, date: item.createdAt, status: item.readAt ? "read" : "new" }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20);
    const uapBalance=Number((await one(`SELECT balance::float AS balance FROM finance_accounts WHERE account_code='GL-4500' AND active=true`))?.balance
      ||(await one(`SELECT value FROM settings WHERE key='organizationUapBalance'`))?.value||0);
    const bankBalance=Number((await one(`SELECT balance::float AS balance FROM finance_accounts WHERE account_code='GL-4104' AND active=true`))?.balance
      ||(await one(`SELECT value FROM settings WHERE key='organizationBankBalance'`))?.value||0);
    const loansOutstanding=await loansOutstandingTotal(one);
    const welfarePaid=Number(contributionsTotal||0);
    const memberName=String(member.fullName||member.full_name||"");
    const memberNumber=String(member.memberNumber||member.member_number||"");
    const joinDate=member.joinedAt?new Date(member.joinedAt):null;
    const joinValid=joinDate&&!Number.isNaN(joinDate.getTime());
    const joinLabel=joinValid?joinDate.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Kampala"}):null;
    const kampalaDay=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Kampala",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    const paidWelfareRows=welfareContributions.rows.filter(item=>["verified","recorded","completed"].includes(item.status)&&Number(item.amount)>0);
    const paidByMonth={};
    for(const row of paidWelfareRows){
      const key=/^\d{4}-\d{2}$/.test(String(row.period||""))?row.period:String(row.contributionDate||"").slice(0,7);
      if(!/^\d{4}-\d{2}$/.test(key))continue;
      paidByMonth[key]=(paidByMonth[key]||0)+Number(row.amount);
    }
    const welfareVicentEarly=(/vicent|vincent/i.test(memberName)&&/gumisiriza/i.test(memberName))||memberNumber==="G40-2026-0002";
    const kampalaJoinMonth=joinValid
      ? new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Kampala",year:"numeric",month:"2-digit"}).format(joinDate)
      : null;
    const welfareStartMonth=welfareVicentEarly?"2026-07":"2024-06";
    const startMonth=kampalaJoinMonth&&kampalaJoinMonth>welfareStartMonth?kampalaJoinMonth:welfareStartMonth;
    const welfareMonths=[];
    {
      let [year,monthNum]=startMonth.split("-").map(Number);
      const [endYear,endMonth]=kampalaDay.split("-").map(Number);
      while(year<endYear||(year===endYear&&monthNum<=endMonth)){
        const key=`${year}-${String(monthNum).padStart(2,"0")}`;
        welfareMonths.push({
          month:key,
          label:new Date(Date.UTC(year,monthNum-1,1)).toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"}),
          expected:25000,
          paid:Number(paidByMonth[key]||0)
        });
        monthNum+=1;if(monthNum===13){monthNum=1;year+=1;}
      }
    }
    const standingPoolStart=Number((await one(`SELECT COALESCE(SUM(amount),0)::float AS paid FROM welfare_contributions
      WHERE member_id=$1 AND status IN ('verified','completed','recorded') AND amount>0
        AND (contribution_type ILIKE '%standing%' OR COALESCE(reference,'') LIKE 'WEL-STANDING-%')`,[memberId]))?.paid||0);
    let standingPool=standingPoolStart;
    for(const row of welfareMonths){
      if(standingPool<1)break;
      const gap=Math.max(0,Number(row.expected)-Number(row.paid));
      if(gap<1)continue;
      const fill=Math.min(gap,standingPool);
      row.paid+=fill;
      standingPool-=fill;
    }
    const startLabel=new Date(`${startMonth}-01T00:00:00Z`).toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"});
    const welfareFromJoin={
      joinLabel:startLabel,
      paid:welfareMonths.reduce((sum,row)=>sum+Number(paidByMonth[row.month]||0),0),
      expected:welfareMonths.reduce((sum,row)=>sum+row.expected,0),
      months:welfareMonths
    };
    const welfareExcluded=false;
    const welfareVicent=welfareVicentEarly;
    const welfareSinceLabel=welfareVicent?"July 2026":"June 2024";
    const welfareStanding=await loadWelfareStanding();
    const welfareRemaining=Math.max(0,Number(welfareStanding.closingBalance||0));
    const companyFunds=uapBalance+bankBalance+loansOutstanding+welfareRemaining;
    const standingRow=(welfareStanding.byMember||[]).find(row=>Number(row.memberId)===Number(memberId))
      ||(welfareStanding.byMember||[]).find(row=>String(row.memberNumber||"")===String(memberNumber));
    const historicalShare=welfareExcluded||welfareVicent
      ?0
      :Number(
        standingRow?.historicalShare
          ||welfareStanding.historicalSharePerMember
          ||Math.round(Number(welfareStanding.assistancePaid||7000000)/Math.max(1,Number(welfareStanding.membersContributing||15)))
      );
    const welfareContributedSince=welfareExcluded
      ?0
      :Number(standingRow?.contributedSince ?? standingRow?.standingBalance ?? welfarePaid ?? 0);
    const fromStanding=Number(standingRow?.currentBalance);
    const welfareCurrentBalance=welfareExcluded
      ?0
      :welfareVicent
        ?welfareContributedSince
        :(Number.isFinite(fromStanding)&&fromStanding>0
          ?fromStanding
          :Math.max(0,welfareContributedSince-historicalShare));
    const welfareHistoricalShare=historicalShare;
    const welfareCardNote="";
    const hostingFee=await loadMemberHostingFee(memberId);
    return {
      member, summary: {
        savings: member.savings, totalMemberFunds: Number(member.savings) + Number(member.shares),
        personalTotalFunds: Number(member.savings) + Number(member.shares),
        welfare: welfareContributedSince,
        welfareContributedSince,
        welfareCurrentBalance,
        welfareHistoricalShare,
        welfareSinceLabel,
        welfareFromJoin,
        welfareCardNote,
        activeLoanBalance: activeLoans.reduce((sum, item) => {
          const totalDue=Number(item.totalDue||item.amount||0);
          const totalPaid=Number(item.totalPaid||0);
          return sum + Math.max(0, totalDue - totalPaid);
        }, 0),
        availableLoanLimit: Math.max(0, member.savings * 3 - activeLoans.reduce((sum, item) => sum + Number(item.balance), 0)),
        welfareContributions: contributionsTotal, investments: investmentTotal, shares: member.shares,
        pendingRequests, notifications: notifications.rows.filter(item => !item.readAt).length,
        uapBalance, bankBalance, loansOutstanding, welfareRemaining, companyFunds,
        hostingFeePaid: Number(hostingFee.paid || 0),
        hostingFeeExpected: Number(hostingFee.expected || 50000),
        hostingFeeDue: Number(hostingFee.due || 0),
        hostingFeeStatus: hostingFee.status || "unpaid",
        hostingFeeReminder: Boolean(hostingFee.reminderActive && Number(hostingFee.due || 0) > 0.5),
        hostingMeetingLabel: hostingFee.meetingLabel || null,
        welfareDueThisMonth: Boolean((welfareFromJoin.months||[]).some(row=>row.month===kampalaDay.slice(0,7) && Number(row.paid||0)<Number(row.expected||25000)-0.5)),
        welfareDueAmount: 25000,
        welfareDueLabel: (welfareFromJoin.months||[]).find(row=>row.month===kampalaDay.slice(0,7))?.label || null
      },
      organizationStanding:{uapBalance,bankBalance,loansOutstanding,welfareRemaining,companyFunds},
      welfareFund:{
        sinceLabel:welfareStanding.sinceLabel||"June 2024",
        collectedSince:Number(welfareStanding.grossCollectedSince||welfareStanding.collectedSince||0),
        contributedTotal:Number(welfareStanding.grossCollectedSince||welfareStanding.collectedSince||0),
        currentBalance:Number(welfareStanding.currentStandingAfterAssistance ?? welfareStanding.currentFundBalance ?? 0),
        membersContributing:Number(welfareStanding.membersContributing||0),
        assistancePaid:Number(welfareStanding.assistancePaid||0),
        historicalSharePerMember:Number(welfareStanding.historicalSharePerMember||0)
      },
      orgWelfareStanding:{
        sinceLabel:welfareStanding.sinceLabel||"June 2024",
        collectedSince:Number(welfareStanding.grossCollectedSince||welfareStanding.collectedSince||0),
        currentBalance:Number(welfareStanding.currentStandingAfterAssistance ?? welfareStanding.currentFundBalance ?? 0),
        assistancePaid:Number(welfareStanding.assistancePaid||0),
        membersContributing:Number(welfareStanding.membersContributing||0)
      },
      transactions: transactions.rows, loans: loans.rows, guarantees: guarantees.rows, investments: investments.rows,
      welfare: {
        requests: welfareRequests.rows,
        contributions: welfareContributions.rows,
        assistanceHistory: welfareAssistanceHistory.rows,
        fromJoin: welfareFromJoin
      },
      hostingFee, meetings: meetings.rows,
      documents: documents.rows, notifications: notifications.rows, announcements: announcements.rows, support: support.rows, recentActivity,
      financialYearProgress, pastYearProgress, closedYears, closingPosition,
      loanEligibility:(()=>{
        const schedule=financialYearProgress?.savingsSchedule;
        const monthlyUpToDate=!schedule||Number(schedule.shortBy||0)<=0.5;
        return {
          monthlyUpToDate,
          shortBy:schedule?Math.round(Number(schedule.shortBy||0)):0,
          monthLabel:schedule?.monthLabel||null,
          hasRunningLoan:activeLoans.length>0,
          canApplyForLoan:activeLoans.length===0&&monthlyUpToDate,
          note:activeLoans.length
            ?"You have a running loan — settle it before applying again or guaranteeing another member"
            :(monthlyUpToDate
              ?"Monthly savings are up to date — you can apply for a loan"
              :"Bring your monthly savings up to date to apply for a loan")
        };
      })()
    };
  }

  app.get("/api/member/command-center", auth, requireLinkedMember, asyncRoute(async (req, res) => {
    const payload = await buildMemberCommandCenter(req.user.member_id, { viewerUserId: req.user.id });
    if (!payload) return res.status(404).json({ error: "Linked member record not found" });
    res.json(payload);
  }));

  const memberOversightRoles = new Set(["Executive Officer", "Credits Officer", "Legal Officer", "Auditor", "Supervisory Officer", "System Admin"]);
  const memberPhotoRoles = new Set([...memberOversightRoles,"Finance Officer","Investment Officer","Welfare Officer"]);
  app.get("/api/members/:memberId/photo",auth,asyncRoute(async(req,res)=>{
    const memberId=Number(req.params.memberId);
    if(!Number.isInteger(memberId)||memberId<1)return res.status(400).json({error:"Choose a valid member"});
    if(Number(req.user.member_id)!==memberId&&!memberPhotoRoles.has(req.user.role))
      return res.status(403).json({error:"You cannot view this member photo"});
    const account=await one(`SELECT profile_photo_stored_name AS stored,profile_photo_mime_type AS mime
      FROM users WHERE member_id=$1 AND profile_photo_stored_name IS NOT NULL ORDER BY id LIMIT 1`,[memberId]);
    const bio=account?null:await one(`SELECT passport_photo_stored_name AS stored,passport_photo_mime_type AS mime
      FROM member_bio_data WHERE member_id=$1 AND passport_photo_stored_name IS NOT NULL`,[memberId]);
    const photo=account||bio;
    if(!photo?.stored)return res.status(404).json({error:"No photo uploaded"});
    const filePath=path.join(uploadsDir,path.basename(photo.stored));
    if(!fs.existsSync(filePath))return res.status(404).json({error:"No photo uploaded"});
    res.set("Cache-Control","private, max-age=300");
    res.type(photo.mime||"image/jpeg").sendFile(filePath);
  }));
  app.get("/api/members/:memberId/command-center", auth, asyncRoute(async (req, res) => {
    if (!memberOversightRoles.has(req.user.role)) {
      return res.status(403).json({ error: "Member account oversight is limited to leadership and membership officers" });
    }
    const memberId = Number(req.params.memberId);
    if (!Number.isInteger(memberId) || memberId < 1) return res.status(400).json({ error: "Choose a valid member" });
    const payload = await buildMemberCommandCenter(memberId);
    if (!payload) return res.status(404).json({ error: "Member record not found" });
    res.json({ ...payload, oversight: true, readOnly: true });
  }));

  const memberFinanceRoles = new Set(["Executive Officer", "Credits Officer", "System Admin"]);
  app.post("/api/members/:memberId/deposits", auth, upload.single("receipt"), asyncRoute(async (req, res) => {
    if (!memberFinanceRoles.has(req.user.role)) {
      removeStoredFile(req.file?.filename);
      return res.status(403).json({ error: "Only Executive or Credits can submit a deposit for another member" });
    }
    const memberId = Number(req.params.memberId);
    if (!Number.isInteger(memberId) || memberId < 1) {
      removeStoredFile(req.file?.filename);
      return res.status(400).json({ error: "Choose a valid member" });
    }
    req.user = { ...req.user, member_id: memberId };
    // Reuse linked-member deposit rules by forwarding body through the same validation path inline:
    const amount=Number(req.body.amount),method=String(req.body.method||"").trim(),externalReference=String(req.body.externalReference||"").trim();
    const contributionTypes={savings:"Savings deposit",shares:"Share purchase",subscription:"Annual subscription fee"};
    const transactionType=contributionTypes[String(req.body.contributionType||"savings")]||contributionTypes.savings;
    await ensureFinancialYears();
    const currentPolicy=await one(`SELECT EXTRACT(YEAR FROM ends_on)::int AS year,starts_on AS "startsOn",ends_on AS "endsOn",
      monthly_savings_target::float AS "monthlySavingsTarget",annual_share_target::float AS "annualShareTarget",
      annual_subscription_fee::float AS "annualSubscriptionFee",COALESCE(opening_share_credit,0)::float AS "openingShareCredit",
      LEAST(12,GREATEST(0,(EXTRACT(YEAR FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on)))*12+
        EXTRACT(MONTH FROM age(date_trunc('month',LEAST(CURRENT_DATE,ends_on+INTERVAL '1 day')),date_trunc('month',starts_on))))::int)) AS "monthsDue"
      FROM member_financial_year_policies WHERE status='active' AND CURRENT_DATE BETWEEN starts_on AND ends_on ORDER BY starts_on DESC LIMIT 1`);
    const previousPeriod=await one("SELECT fiscal_year AS year FROM financial_reporting_periods ORDER BY period_end DESC LIMIT 1");
    const lastClosedPolicy=await one(`SELECT EXTRACT(YEAR FROM ends_on)::int AS year FROM member_financial_year_policies WHERE ends_on<CURRENT_DATE ORDER BY ends_on DESC LIMIT 1`);
    let targetFiscalYear=Number(req.body.fiscalYear||currentPolicy?.year||new Date().getUTCFullYear());
    if((transactionType==="Share purchase"||transactionType==="Annual subscription fee")&&Number.isFinite(Number(currentPolicy?.year))){
      targetFiscalYear=Number(currentPolicy.year);
    }
    const allowedYears=[Number(currentPolicy?.year),Number(previousPeriod?.year),Number(lastClosedPolicy?.year),new Date().getUTCFullYear()].filter(Number.isFinite);
    if(!allowedYears.includes(targetFiscalYear)){removeStoredFile(req.file?.filename);return res.status(400).json({error:"Choose a valid current or previous financial year"});}
    const activeYear=Number(currentPolicy?.year);
    const isPreviousYear=Number.isFinite(activeYear)?targetFiscalYear!==activeYear:false;
    if(isPreviousYear&&transactionType!=="Savings deposit"){removeStoredFile(req.file?.filename);return res.status(400).json({error:"Previous-year allocation is available only for clearing savings arrears"});}
    if(!req.file)return res.status(400).json({error:"Upload a receipt photo or PDF showing the payment"});
    if(!receiptTypes.has(req.file.mimetype)){removeStoredFile(req.file.filename);return res.status(400).json({error:"Deposit evidence must be a JPG, PNG, WebP or PDF file"});}
    if(!Number.isFinite(amount)||amount<1000||!["Mobile Money","Bank transfer","Cheque","Cash"].includes(method)||externalReference.length<3){
      removeStoredFile(req.file.filename);
      return res.status(400).json({error:"Enter an amount of at least UGX 1,000, payment method and transaction reference"});
    }
    const active=await one("SELECT id FROM members WHERE id=$1 AND status='active'",[memberId]);
    if(!active){removeStoredFile(req.file.filename);return res.status(409).json({error:"Only an active member can receive a contribution"});}
    const reference=`MDP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    try {
      const row=await one(`INSERT INTO transactions
        (reference,member_id,type,method,amount,status,external_reference,notes,recorded_by,submission_source,
         evidence_stored_name,evidence_original_name,evidence_mime_type,target_fiscal_year)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'staff',$10,$11,$12,$13)
        RETURNING id,reference,status,created_at AS "createdAt"`,
      [reference,memberId,transactionType,method,amount,transactionType==="Savings deposit"?"pending_finance_review":"pending",externalReference,String(req.body.notes||"").trim()||null,req.user.id,
        req.file.filename,req.file.originalname,req.file.mimetype,targetFiscalYear]);
      const waiting=transactionType==="Savings deposit"?"Finance approval":"Credits verification";
      await query("INSERT INTO notifications (member_id,title,message) VALUES ($1,$2,$3)",
        [memberId,`${transactionType} submitted`,`${reference} is awaiting ${waiting}.`]);
      if(transactionType==="Savings deposit"){
        const member=await one("SELECT full_name AS name FROM members WHERE id=$1",[memberId]);
        await query(`INSERT INTO notifications (user_id,title,message)
          SELECT DISTINCT u.id,$1,$2 FROM department_assignments da
          JOIN departments d ON d.id=da.department_id AND d.code='finance'
          JOIN users u ON u.id=da.user_id AND u.active=true
          WHERE da.active=true AND da.can_view=true AND u.role<>'Auditor'`,
          ["Member savings awaiting approval",`${member?.name||"A member"} savings ${reference} for UGX ${Number(amount).toLocaleString()} is waiting in Finance → Approvals.`]);
      }
      await audit({userId:req.user.id,action:"MEMBER_DEPOSIT_SUBMITTED",entityType:"transaction",entityId:String(row.id),
        details:`${reference} - ${method} - UGX ${amount} (oversight)`,...metadata(req)});
      res.status(201).json(row);
    } catch(error){removeStoredFile(req.file.filename);throw error;}
  }));

  app.get("/api/member/passport-photo",auth,requireLinkedMember,asyncRoute(async(req,res)=>{
    const photo=await one(`SELECT passport_photo_stored_name AS stored,passport_photo_mime_type AS mime
      FROM member_bio_data WHERE member_id=$1`,[req.user.member_id]);
    if(!photo?.stored)return res.status(404).json({error:"Passport photo not found"});
    const filePath=path.join(uploadsDir,path.basename(photo.stored));
    if(!fs.existsSync(filePath))return res.status(404).json({error:"Passport photo not found"});
    res.type(photo.mime||"application/octet-stream").sendFile(filePath);
  }));

  app.post("/api/member/support",auth,requireLinkedMember,asyncRoute(async(req,res)=>{
    const category=String(req.body.category||"General help").trim(),subject=String(req.body.subject||"").trim(),
      description=String(req.body.description||"").trim();
    if(subject.length<3||description.length<10)return res.status(400).json({error:"Enter a subject and a clear description"});
    const legal=await one("SELECT id FROM departments WHERE code='legal'");
    const reference=`SUP-${Date.now().toString(36).toUpperCase()}`;
    const row=await one(`INSERT INTO member_support_requests
      (reference,member_id,category,subject,description,assigned_department_id)
      VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`,[reference,req.user.member_id,category,subject,description,legal?.id||null]);
    await audit({userId:req.user.id,action:"MEMBER_SUPPORT_REQUESTED",entityType:"member_support",entityId:String(row.id),details:reference,...metadata(req)});
    res.status(201).json({id:row.id,reference});
  }));
};






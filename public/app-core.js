const STORAGE_KEY = "kasangati-g40-organization-v1";

const icons = {
  logo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V9l8-5 8 5v10"/><path d="M8 19v-6h8v6M2 19h20"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>`,
  members: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  savings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10h16M6 6h12l2 4v8H4v-8l2-4Z"/><path d="M8 14h4M7 18v2M17 18v2"/></svg>`,
  loans: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5c-.7-.7-1.7-1-3-1-1.6 0-2.7.8-2.7 2s1 1.8 3 2.3 3 1.1 3 2.5-1.2 2.2-3 2.2c-1.4 0-2.5-.4-3.3-1.2M12.5 5.5v2M12.5 16.5v2"/></svg>`,
  withdraw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 15v4h14v-4"/></svg>`,
  approvals: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/></svg>`,
  audit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.08a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.08a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3h4v.08a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.2.6.8 1 1.55 1H21v4h-.08a1.7 1.7 0 0 0-1.55 1Z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>`,
  messages: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>`,
  help: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.7 2c-1.5.9-1.5 1.5-1.5 2.5M12 17h.01"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17v1a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v1"/><path d="M15 12H3m0 0 3-3m-3 3 3 3"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 19v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 5a3 3 0 0 1 0 6M17 13a4 4 0 0 1 4 4v2"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h14a2 2 0 0 1 2 2v12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13"/><path d="M15 11h7v5h-7a2.5 2.5 0 0 1 0-5Z"/></svg>`,
  receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2h8l4 4v16H6V2Z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1m-6 4h1m4 0h1m-4 7v-4h2v4"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 6v5h-5M4 18v-5h5"/><path d="M18 9a7 7 0 0 0-12-2L4 11m16 2-2 4a7 7 0 0 1-12 0"/></svg>`
  ,trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>`,
  maximize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4"/></svg>`,
  minimize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 9H5V5M15 9h4V5M9 15H5v4M15 15h4v4"/></svg>`
};

const roles = ["Member","Executive Officer","Finance Officer","Credits Officer","Investment Officer","Welfare Officer","Legal Officer","Auditor","Supervisory Officer","System Admin"];
const rolePages = {
  Member: ["member-dashboard"],
  Auditor: ["dashboard","messages","settings"],
  "System Admin": ["dashboard","technician-members","finance-income","finance-bank","finance-hosting-fee","finance-reports","users","audit","messages","settings"],
  "Finance Officer": ["dashboard","finance-income","finance-expenses","finance-vouchers","finance-receipts","finance-invoices",
    "finance-budgets","finance-bank","finance-unit-trust","finance-cashbook","finance-assets","finance-approvals",
    "finance-hosting-fee","finance-reports","finance-analytics","finance-documents","messages","settings"],
  "Investment Officer": ["dashboard","investment-projects","investment-portfolio","investment-proposals","investment-investors",
    "investment-revenue","investment-expenses","investment-pl","investment-budgets","investment-assets",
    "investment-contracts","investment-reports","investment-analytics","investment-documents","investment-notifications","messages","settings"],
  "Credits Officer": ["dashboard","credits-members","credits-savings","credits-applications","credits-approvals","credits-active",
    "credits-disbursement","credits-receipts","credits-repayments","credits-guarantors","credits-recovery","credits-statements",
    "credits-charges","credits-reports","credits-analytics","credits-documents","credits-notifications","messages","settings"],
  "Legal Officer": ["dashboard","settings"],
  "Welfare Officer": ["dashboard","settings"],
  "Executive Officer": ["dashboard","messages","members","departments","users","executive-finance","executive-credits","executive-investments","executive-welfare","executive-legal","executive-audit","executive-supervisory","executive-approvals","executive-meetings","executive-reports","executive-hosting-fee","notifications","executive-documents","settings"],
  "Supervisory Officer": ["dashboard","settings"]
};const pageMeta = {
  dashboard: ["Organization overview", "Dashboard"], departments: ["Organization structure", "Departmental dashboards"], messages: ["Communication", "Messages"], users: ["System accounts", "System accounts"], members: ["People", "Members"], savings: ["Credits", "Savings"],
  loans: ["Credit", "Loans"], withdrawals: ["Finance", "Withdrawals"], approvals: ["Workflow", "Approvals"],
  reports: ["Insights", "Reports"], audit: ["Compliance", "Audit log"], settings: ["Administration", "System settings"],
  "executive-finance":["Department summary","Finance"],"executive-credits":["Department summary","Credits (SACCO)"],
  "executive-investments":["Department summary","Investments"],"executive-welfare":["Department summary","Welfare"],
  "executive-legal":["Department summary","Legal"],"executive-audit":["Assurance","Audit"],
  "executive-supervisory":["Oversight","Supervisory"],"executive-approvals":["Executive authority","Approvals"],
  "executive-meetings":["Organization calendar","Meetings"],"executive-projects":["Strategic portfolio","Projects"],
  "executive-reports":["Decision support","Reports"],"executive-hosting-fee":["Member payments","Hosting fee"],
  notifications:["Executive alerts","Notifications"],"executive-documents":["Official records","Documents"],
  "executive-search":["Global search","Search results"],"credits-active":["Disbursed facilities","Active Loans"],
  "technician-members":["Live member books","Member savings & shares"]
};
Object.assign(pageMeta,{
  "finance-income":["Organization revenue","Income"],"finance-expenses":["Organization spending","Expenses"],
  "finance-vouchers":["Payment workflow","Payment Vouchers"],"finance-receipts":["Income evidence","Receipts"],
  "finance-invoices":["Supplier obligations","Invoices"],"finance-budgets":["Planning and control","Budgets"],
  "finance-bank":["Cash position","Bank Accounts"],"finance-unit-trust":["Investments","Unit Trust (UAP)"],"finance-cashbook":["Accounting records","Cashbook"],
  "finance-assets":["Organization property","Assets"],"finance-procurement":["Purchase workflow","Procurement"],
  "finance-approvals":["Finance authority","Approvals"],"finance-reports":["Financial reporting","Reports"],
  "finance-analytics":["Financial intelligence","Analytics"],"finance-documents":["Finance records","Documents"],
  "finance-search":["Finance search","Search results"],"finance-hosting-fee":["Member payments","Hosting fee"]
});
Object.assign(pageMeta,{
  "credits-members":["SACCO accounts","Members"],"credits-savings":["Member funds","Savings"],
  "credits-applications":["Credit workflow","Loan Applications"],"credits-approvals":["Credit authority","Loan Approvals"],
  "credits-disbursement":["Approved facilities","Loan Disbursement"],"credits-receipts":["Cash given out","Disbursement Receipts"],"credits-repayments":["Loan servicing","Repayments"],
  "credits-guarantors":["Loan security","Guarantors"],"credits-recovery":["Portfolio quality","Loan Recovery"],
  "credits-statements":["Member records","Statements"],"credits-charges":["Loan charges","Interest & Penalties"],
  "credits-reports":["SACCO reporting","Reports"],"credits-analytics":["Portfolio intelligence","Analytics"],
  "credits-documents":["Credit records","Documents"],"credits-notifications":["SACCO alerts","Notifications"],
  "credits-search":["Credits search","Search results"]
});
Object.assign(pageMeta,{
  "investment-projects":["Business portfolio","Projects"],"investment-portfolio":["Capital allocation","Investment Portfolio"],
  "investment-proposals":["Opportunity pipeline","Investment Proposals"],"investment-investors":["Funding sources","Investors"],
  "investment-revenue":["Project income","Revenue"],"investment-expenses":["Project costs","Expenses"],
  "investment-pl":["Performance accounting","Profit & Loss"],"investment-budgets":["Capital control","Budgets"],
  "investment-assets":["Project property","Assets"],"investment-contracts":["Commercial agreements","Contracts"],
  "investment-reports":["Decision support","Reports"],"investment-analytics":["Business intelligence","Analytics"],
  "investment-documents":["Investment records","Documents"],"investment-notifications":["Portfolio alerts","Notifications"],
  "investment-search":["Investment search","Search results"]
});

let state = { user: null, role: null, page: "dashboard", permissions: [], members: [], transactions: [], loans: [], withdrawals: [], audit: [], products: [], settings: {}, announcements: [], notifications: [], execHealthHidden:false, execHealthPickerOpen:false, execHealthVisible:null, welfareDepartmentTab:"overview", financeDepartmentTab:"overview", welfareMonthlyPeriod:null, welfareMonthly:null };
function loadExecHealthVisible(){
  try{
    const raw=localStorage.getItem("kg40k_exec_health");
    if(raw){const parsed=JSON.parse(raw);if(parsed&&typeof parsed==="object")return parsed;}
  }catch(_){/* ignore */}
  return {loans:true,investment:true,audit:true,membership:true,supervisory:true};
}
function saveExecHealthVisible(){
  try{localStorage.setItem("kg40k_exec_health",JSON.stringify(state.execHealthVisible||loadExecHealthVisible()));}catch(_){/* ignore */}
}
if(state.execHealthVisible==null)state.execHealthVisible=loadExecHealthVisible();
try{state.execHealthHidden=localStorage.getItem("kg40k_exec_health_hidden")==="1";}catch(_){/* ignore */}
let searchTerm = "";
let messagePoll = null;
let typingTimer = null;
let executiveSearchTimer = null;
let financeSearchTimer = null;
let creditsSearchTimer = null;
let investmentSearchTimer = null;
let pageHistory = [];
let previousNavKey = null;
let navigatingBack = false;

async function api(url, options = {}) {
  const isFormData=options.body instanceof FormData;
  const timeoutMs=Number(options.timeoutMs||45000);
  const controller=typeof AbortController!=="undefined"?new AbortController():null;
  const timer=controller?setTimeout(()=>controller.abort(),timeoutMs):null;
  try{
    const response = await fetch(url, {
      credentials: "same-origin",
      headers: { ...(isFormData?{}:{"Content-Type":"application/json"}), ...(options.headers || {}) },
      ...options,
      signal:controller?.signal
    });
    const type = response.headers.get("content-type") || "";
    const data = type.includes("application/json") ? await response.json() : await response.text().then(text=>{
      const tagged=text.match(/<pre>([\s\S]*?)<\/pre>/i)||text.match(/<title>([\s\S]*?)<\/title>/i);
      const plain=String(tagged?.[1]||text||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
      return {error:plain.slice(0,240)};
    });
    if (!response.ok) {
      const statusTip=response.status===413
        ?"Upload blocked by the host proxy (413). The app will retry in smaller pieces — refresh and try again if you still see this."
        :null;
      throw new Error(statusTip||(typeof data==="string"?data:data?.error)||`Request failed (${response.status})`);
    }
    return data;
  }catch(error){
    if(error?.name==="AbortError")throw new Error("Request timed out. Check your connection and try again.");
    throw error;
  }finally{
    if(timer)clearTimeout(timer);
  }
}
async function uploadDocumentVersion(documentId,file,version="1.0"){
  if(!(file instanceof File)||!file.size)throw new Error("Choose a document file");
  if(file.size>100*1024*1024)throw new Error("File is too large. Maximum upload size is 100 MB.");
  const chunkSize=512*1024;
  const total=Math.max(1,Math.ceil(file.size/chunkSize));
  const uploadId=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`;
  for(let index=0;index<total;index++){
    const chunk=file.slice(index*chunkSize,(index+1)*chunkSize);
    const payload=new FormData();
    payload.append("uploadId",uploadId);
    payload.append("index",String(index));
    payload.append("total",String(total));
    payload.append("version",String(version||"1.0"));
    payload.append("originalName",file.name||"document.bin");
    payload.append("mimeType",file.type||"");
    payload.append("file",chunk,file.name||"document.bin");
    await api(`/api/documents/${documentId}/versions/chunks`,{method:"POST",body:payload,timeoutMs:120000});
  }
  return api(`/api/documents/${documentId}/versions/complete`,{
    method:"POST",
    body:JSON.stringify({uploadId,version:String(version||"1.0"),originalName:file.name||"document.bin",mimeType:file.type||"",total}),
    timeoutMs:180000
  });
}
async function uploadDepartmentFile(file,departmentCode) {
  if(!(file instanceof File)||!file.size)return null;
  const payload=new FormData();payload.append("file",file);
  const response=await fetch(`/api/departments/${encodeURIComponent(departmentCode)}/files`,{method:"POST",credentials:"same-origin",body:payload});
  const result=await response.json();if(!response.ok)throw new Error(result.error||"File upload failed");return result;
}
function enhanceDepartmentRecordForm(form,{department,attachment=true,photo=false}={}) {
  if(!form)return;form.dataset.uploadDepartment=department||"";
  if(attachment){
    const current=form.querySelector('input[name="supportingDocument"],input[name="documentReference"]');
    if(current){current.type="file";current.accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,image/*";current.dataset.fileTarget=current.name;current.name="attachment";current.closest(".field")?.classList.add("record-file-field");}
    else form.querySelector(".form-grid")?.insertAdjacentHTML("beforeend",`<div class="field full record-file-field"><label>Supporting file</label><input name="attachment" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,image/*" data-file-target="supportingDocument"></div>`);
  }
  if(photo)form.querySelector(".form-grid")?.insertAdjacentHTML("beforeend",`<div class="field full record-file-field"><label>Photo</label><input name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></div>`);
}
async function departmentFormPayload(form) {
  const formData=new FormData(form),data={};
  for(const [key,value] of formData.entries())if(!(value instanceof File))data[key]=value;
  form.querySelectorAll('input[type="checkbox"][name]').forEach(input=>{data[input.name]=input.checked;});
  const department=form.dataset.uploadDepartment;
  const attachment=form.querySelector('input[name="attachment"]'),photo=form.querySelector('input[name="photo"]');
  if(attachment?.files?.[0]){const saved=await uploadDepartmentFile(attachment.files[0],department);data[attachment.dataset.fileTarget||"supportingDocument"]=saved.url;data.attachmentName=saved.fileName;}
  if(photo?.files?.[0]){const saved=await uploadDepartmentFile(photo.files[0],department);data.photoUrl=saved.url;}
  return data;
}
function normalize(data) {
  data.members = (data.members||[]).map(m => ({ ...m, initials: initials(m.name) }));
  data.transactions = (data.transactions||[]).map(t => ({ ...t }));
  data.loans = (data.loans||[]).map(l => ({ ...l, term: `${l.termMonths} months` }));
  data.withdrawals = (data.withdrawals||[]).map(w => ({ ...w }));
  data.audit = (data.audit||[]).map(a => ({ ...a, id: `AUD-${String(a.id).padStart(5,"0")}`, detail: a.details || `${a.entityType || ""} ${a.entityId || ""}` }));
  data.products = data.products||[];
  data.announcements = data.announcements||[];
  data.notifications = data.notifications||[];
  data.guarantorRequests = data.guarantorRequests||[];
  data.workspaces = data.workspaces||data.organization?.workspaces||[];
  return data;
}
function save() {}
function money(value) { return `UGX ${Math.abs(Number(value)).toLocaleString("en-US")}`; }
function initials(name) { return name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase(); }
function profileImage(userId,name,hasPhoto) { return hasPhoto?`<img class="profile-avatar-image" src="/api/users/${userId}/profile-photo?v=${state.profilePhotoVersion||0}" alt="${escapeHtml(name)}">`:initials(name); }
const STATUS_LABELS = {
  pending:"Pending", review:"Review", approved:"Approved", active:"Active", rejected:"Rejected",
  overdue:"Overdue", suspended:"Suspended", draft:"Draft", paid:"Paid", completed:"Completed",
  verified:"Verified", success:"Success", correction:"Correction",
  "pending-guarantors":"Guarantors", "officer-review":"Officer", "committee-review":"Committee",
  "finance-verification":"Finance", "executive-authorization":"Executive", "ready-disbursement":"Disburse",
  pending_finance_review:"Pending", information_requested:"Info requested"
};
function statusLabel(value) {
  const raw = String(value || "").trim();
  if (!raw) return "—";
  return STATUS_LABELS[raw] || raw.replaceAll("-", " ").replaceAll("_", " ");
}
function status(value) {
  const raw = String(value || "").trim();
  return `<span class="status ${escapeHtml(raw)}" title="${escapeHtml(statusLabel(raw))}">${escapeHtml(statusLabel(raw))}</span>`;
}
function displayRef(value) {
  return String(value || "").replace(/^([A-Za-z0-9]+)-/, (_, prefix) => `${prefix}\u2011`);
}
function shortRef(value) {
  const raw = String(value || "");
  if (raw.length <= 14) return displayRef(raw);
  const prefix = raw.match(/^([A-Za-z0-9]+)-/)?.[1] || "REF";
  return `${prefix}\u2011${raw.slice(prefix.length + 1, prefix.length + 5)}\u2026${raw.slice(-4)}`;
}
function chartBarHeight(value, max) {
  const amount = Number(value) || 0;
  if (!max || amount <= 0) return 0;
  return Math.max(8, Math.round((amount / max) * 100));
}
function actor() { return state.user?.full_name || "Organization User"; }
function canWrite() { return state.role!=="Auditor"; }
function addAudit() {}

const WORKSPACE_CENTER={
  "Executive Officer":"/api/executive/command-center",
  "Finance Officer":"/api/finance/command-center",
  "Credits Officer":"/api/credits/command-center",
  "Investment Officer":"/api/investment/command-center",
  "Welfare Officer":"/api/welfare/command-center",
  "Legal Officer":"/api/legal/command-center",
  "Auditor":"/api/audit/command-center",
  "Supervisory Officer":"/api/supervisory/command-center",
  "System Admin":"/api/technician/command-center"
};
const WORKSPACE_ICONS={
  executive:"building",finance:"wallet",credits:"loans",investment:"reports",
  welfare:"shield",legal:"file",audit:"audit",supervisory:"approvals",member:"users",admin:"settings"
};
function availableWorkspaces(){ return state.workspaces||state.organization?.workspaces||[]; }
function workspaceNeedsPicker(list=availableWorkspaces()){ return Array.isArray(list)&&list.length>1; }
function persistWorkspaceChoice(workspace){
  try{
    if(!workspace)sessionStorage.removeItem("kg40k_workspace");
    else sessionStorage.setItem("kg40k_workspace",JSON.stringify({id:workspace.id,type:workspace.type,code:workspace.code,role:workspace.role}));
  }catch{}
}
function readPersistedWorkspace(){ try{return JSON.parse(sessionStorage.getItem("kg40k_workspace")||"null");}catch{return null;} }
function persistUiState(){
  try{
    sessionStorage.setItem("kg40k_ui",JSON.stringify({
      page:state.page,
      executiveWorkspace:state.executiveWorkspace||null,
      memberContext:Boolean(state.memberContext),
      searchTerm:searchTerm||""
    }));
  }catch{}
}
function readUiState(){ try{return JSON.parse(sessionStorage.getItem("kg40k_ui")||"null");}catch{return null;} }
function navKey(){ return `${state.executiveWorkspace||""}::${state.memberContext?"m":"d"}::${state.page||"dashboard"}`; }
function historySnapshot(){
  return {kg40k:true,page:state.page,executiveWorkspace:state.executiveWorkspace||null,memberContext:Boolean(state.memberContext)};
}
function historyUrl(){
  const ctx=state.memberContext?"member":"app";
  const ws=encodeURIComponent(state.executiveWorkspace||"home");
  const page=encodeURIComponent(state.page||"dashboard");
  return `${location.pathname}${location.search}#/${ctx}/${ws}/${page}`;
}
function writeBrowserHistory(replace){
  if(!state.user)return;
  const url=historyUrl();
  try{
    if(replace)history.replaceState(historySnapshot(),"",url);
    else history.pushState(historySnapshot(),"",url);
  }catch{}
}
function overlayOpen(){
  return Boolean(
    document.querySelector(".document-viewer-backdrop")||
    document.getElementById("document-viewer-backdrop")||
    document.getElementById("modal-backdrop")||
    document.getElementById("sidebar")?.classList.contains("open")
  );
}
function homePage(){
  return state.memberContext||state.role==="Member"?"member-dashboard":"dashboard";
}
function canGoBackInApp(){
  if(overlayOpen())return true;
  if(pageHistory.length)return true;
  if(state.executiveWorkspace)return true;
  return state.page!==homePage();
}
function trackNavigation(){
  const key=navKey();
  if(previousNavKey&&previousNavKey!==key&&!navigatingBack){
    const parts=previousNavKey.split("::");
    const page=parts.length>=3?parts.slice(2).join("::"):(parts[1]||"dashboard");
    const ew=parts[0]||null;
    const memberContext=parts.length>=3?parts[1]==="m":Boolean(state.memberContext);
    pageHistory.push({page:page||"dashboard",executiveWorkspace:ew||null,memberContext});
    if(pageHistory.length>40)pageHistory.shift();
    writeBrowserHistory(false);
  }else if(!navigatingBack&&state.user){
    writeBrowserHistory(true);
  }
  navigatingBack=false;
  previousNavKey=key;
  persistUiState();
}
function goBackNavigation(){
  const viewer=document.querySelector(".document-viewer-backdrop")||document.getElementById("document-viewer-backdrop");
  if(viewer){viewer.remove();return true;}
  if(document.getElementById("modal-backdrop")){closeModal();return true;}
  const side=document.getElementById("sidebar");
  if(side?.classList.contains("open")){if(typeof window.setSidebarOpen==="function")window.setSidebarOpen(false);else side.classList.remove("open");return true;}
  const prev=pageHistory.pop();
  if(prev){
    navigatingBack=true;
    state.page=prev.page||"dashboard";
    state.executiveWorkspace=prev.executiveWorkspace||null;
    if("memberContext" in prev)state.memberContext=Boolean(prev.memberContext);
    persistUiState();
    render();
    window.scrollTo(0,0);
    return true;
  }
  if(state.executiveWorkspace){exitExecutiveWorkspace();return true;}
  if(state.page!==homePage()){
    navigatingBack=true;
    state.page=homePage();
    persistUiState();
    render();
    window.scrollTo(0,0);
    return true;
  }
  toast("You're at the home screen.");
  return false;
}
function handleInAppBack(){
  if(overlayOpen())return goBackNavigation();
  if(canGoBackInApp()){
    history.back();
    return true;
  }
  toast("You're at the home screen.");
  return false;
}
function onBrowserBack(){
  if(!state.user)return;
  if(overlayOpen()){
    goBackNavigation();
    writeBrowserHistory(false);
    return;
  }
  if(canGoBackInApp()){
    goBackNavigation();
    return;
  }
}
async function restoreExecutiveWorkspace(code){
  if(!code||!canOpenDepartmentDesks())return;
  const endpoints={executive:"/api/executive/command-center",credits:"/api/credits/command-center",finance:"/api/finance/command-center",investment:"/api/investment/command-center",welfare:"/api/welfare/command-center",legal:"/api/legal/command-center",audit:"/api/audit/command-center",supervisory:"/api/supervisory/command-center"};
  const stateKeys={executive:"executive",credits:"credits",finance:"finance",investment:"investment",welfare:"welfare",legal:"legal",audit:"auditCenter",supervisory:"supervisory"};
  if(!endpoints[code])return;
  try{
    state[stateKeys[code]]=await api(endpoints[code]);
    state.executiveWorkspace=code;
  }catch(error){console.warn("Could not restore executive workspace",code,error.message);}
}
function findWorkspace(idOrCode,list=availableWorkspaces()){
  if(!idOrCode)return null;
  return list.find(item=>item.id===idOrCode||item.code===idOrCode||`${item.type}:${item.code}`===idOrCode)||null;
}
function roleToDeptCode(role){
  return ({
    "Executive Officer":"executive","Finance Officer":"finance","Credits Officer":"credits",
    "Investment Officer":"investment","Welfare Officer":"welfare","Legal Officer":"legal",
    "Auditor":"audit","Supervisory Officer":"supervisory"
  })[role]||null;
}
function workspaceSwitcherHtml(){
  const list=availableWorkspaces();
  if(!workspaceNeedsPicker(list))return "";
  const currentId=state.activeWorkspace?.id||(state.memberContext?"member":`dept:${roleToDeptCode(state.role)}`);
  const buttons=list.map(item=>{
    const active=item.id===currentId||(item.type==="member"&&state.memberContext)||(item.type==="department"&&!state.memberContext&&item.role===state.role&&!state.executiveWorkspace);
    const icon=WORKSPACE_ICONS[item.code]||(item.type==="member"?"users":"dashboard");
    const label=item.type==="member"?"My Member Account":item.label;
    return `<button type="button" class="workspace-switch-item ${active?"active":""} ${item.type==="member"?"member":""}" data-workspace-id="${escapeHtml(item.id)}">${icons[icon]||icons.dashboard}<span>${escapeHtml(label)}</span></button>`;
  }).join("");
  return `<div class="workspace-switcher compact"><label>Switch workspace</label><div class="workspace-switch-list">${buttons}</div></div>`;
}
async function loadWorkspaceCenter(role){
  const url=WORKSPACE_CENTER[role];
  if(!url)return;
  try{
    const center=await api(url);
    if(role==="Executive Officer")state.executive=center;
    if(role==="Finance Officer")state.finance=center;
    if(role==="Credits Officer")state.credits=center;
    if(role==="Investment Officer")state.investment=center;
    if(role==="Welfare Officer")state.welfare=center;
    if(role==="Legal Officer")state.legal=center;
    if(role==="Auditor")state.auditCenter=center;
    if(role==="Supervisory Officer")state.supervisory=center;
  }catch(error){ console.warn("Workspace center failed",role,error.message); }
}
async function enterWorkspace(workspace,{skipRender=false,preserveNavigation=false}={}){
  if(!workspace)return;
  state.activeWorkspace=workspace;
  persistWorkspaceChoice(workspace);
  if(!preserveNavigation)state.executiveWorkspace=null;
  if(workspace.type==="member"){
    state.memberContext=true;
    state.memberOversight=false;
    if(!preserveNavigation)state.page="member-dashboard";
    if(state.user?.role&&state.user.role!=="Member")state.role=state.user.role;
    else state.role="Member";
    persistUiState();
    if(!skipRender){render();window.scrollTo(0,0);}
    if(!state.memberCenter){
      [state.memberCenter,state.memberSelfService]=await Promise.all([
        api("/api/member/command-center"),
        api("/api/member/self-service").catch(()=>({opportunities:[],applications:[]}))
      ]);
      if(!skipRender)render();
    }
    return;
  }
  state.memberContext=false;
  state.memberOversight=false;
  state.role=workspace.role;
  state.permissions=workspace.permissions||state.permissions||[];
  if(!preserveNavigation)state.page="dashboard";
  persistUiState();
  // Paint the shell immediately so the splash does not wait on the department payload.
  if(!skipRender){render();window.scrollTo(0,0);}
  await loadWorkspaceCenter(workspace.role);
  if(!skipRender)render();
}
function workspacePickerView(workspaces,error=""){
  const cards=workspaces.map(item=>{
    const icon=WORKSPACE_ICONS[item.code]||(item.type==="member"?"users":"dashboard");
    return `<button type="button" class="workspace-pick-card ${item.type==="member"?"member":""}" data-workspace-id="${escapeHtml(item.id)}">
      <span class="workspace-pick-icon">${icons[icon]||icons.dashboard}</span>
      <strong>${escapeHtml(item.title||item.label)}</strong>
      <span>${escapeHtml(item.subtitle||item.role)}</span>
      ${item.level?`<em>Authority L${item.level}</em>`:item.type==="member"?`<em>Personal membership</em>`:""}
    </button>`;
  }).join("");
  document.getElementById("app").innerHTML=`<div class="login-page workspace-picker-page">
    <section class="login-brand">
      <div class="login-brand-identity"><div class="login-organization-heading"><strong><span>KASANGATI</span> G40</strong><small>KWAGALANA</small></div><img src="/brand-logo-slogan.png?v=51" alt="Kasangati G40 Kwagalana"></div>
      <div class="login-message"><h1>Choose your<br><em>workspace</em></h1><p>This account has more than one role. Open the dashboard you need now — you can switch later without signing out.</p></div>
    </section>
    <section class="login-panel">
      <div class="login-box workspace-picker-box">
        <div class="login-organization-heading login-form-heading"><strong><span>KASANGATI</span> G40</strong><small>KWAGALANA</small></div>
        <h2>Welcome, ${escapeHtml(actor())}</h2>
        <p>Select a role dashboard to continue.</p>
        ${error?`<div class="login-error">${escapeHtml(error)}</div>`:""}
        <div class="workspace-pick-grid">${cards}</div>
        <button type="button" class="button secondary workspace-signout" data-workspace-signout>Sign out</button>
      </div>
    </section>
  </div>`;
  document.querySelectorAll("[data-workspace-id]").forEach(button=>button.addEventListener("click",async()=>{
    const workspace=findWorkspace(button.dataset.workspaceId,workspaces);
    if(!workspace)return;
    button.disabled=true;
    try{
      document.getElementById("app").innerHTML=`<div class="loading-screen"><div class="loading-mark"><div class="brand-mark">${icons.logo}</div>Opening ${escapeHtml(workspace.label)}<div class="spinner"></div></div></div>`;
      await enterWorkspace(workspace);
    }catch(err){workspacePickerView(workspaces,err.message||"Could not open that workspace");}
  }));
  document.querySelector("[data-workspace-signout]")?.addEventListener("click",async()=>{
    try{await api("/api/auth/logout",{method:"POST"});}catch{}
    clearIdleLock();
    try{sessionStorage.removeItem("kg40k_ui");sessionStorage.removeItem("kg40k_workspace");}catch{}
    pageHistory=[];previousNavKey=null;state.user=null;state.activeWorkspace=null;state.executiveWorkspace=null;loginView();
  });
}
function injectWorkspaceSwitcher(html){
  if(!workspaceNeedsPicker()||!html||html.includes("workspace-switcher"))return html;
  const block=workspaceSwitcherHtml();
  if(html.includes('class="role-picker"')){
    return html.replace(/<div class="role-picker">[\s\S]*?<\/div>\s*<div class="sidebar-user">/,`${block}<div class="sidebar-user">`);
  }
  if(html.includes("sidebar-bottom")){
    return html.replace(`<div class="sidebar-bottom">`,`<div class="sidebar-bottom">${block}`);
  }
  return html;
}
async function refreshData(seedUser=null,{skipCenter=false,lite=false}={}) {
  const knownRole=seedUser?.role||state.activeWorkspace?.role||state.role||state.user?.role||null;
  const centerByRole=WORKSPACE_CENTER;
  const centerUrl=!skipCenter?(centerByRole[knownRole]||null):null;
  const memberNeeded=!skipCenter&&(knownRole==="Member"||seedUser?.role==="Member");
  const bootUrl=lite||skipCenter?"/api/boot":"/api/bootstrap";
  const [data,center,memberCenter]=await Promise.all([
    api(bootUrl,{timeoutMs:lite||skipCenter?20000:60000}),
    centerUrl?api(centerUrl,{timeoutMs:60000}).catch(()=>null):Promise.resolve(null),
    memberNeeded?api("/api/member/command-center",{timeoutMs:60000}).catch(()=>null):Promise.resolve(null)
  ]);
  const previousWorkspace=state.activeWorkspace;
  const previousMemberContext=state.memberContext;
  state={...state,...normalize(data),role:previousWorkspace?.type==="department"?previousWorkspace.role:(data.user.role),page:state.page||"dashboard"};
  state.workspaces=data.workspaces||data.organization?.workspaces||[];
  state.primaryRole=data.user.role;
  if(memberCenter){
    state.memberCenter=memberCenter;
    if(data.user.role==="Member"&&state.page==="dashboard"&&!previousWorkspace)state.page="member-dashboard";
  }
  if(center){
    if(knownRole==="Executive Officer"||data.user.role==="Executive Officer")state.executive=center;
    if(knownRole==="Finance Officer"||data.user.role==="Finance Officer")state.finance=center;
    if(knownRole==="Credits Officer"||data.user.role==="Credits Officer")state.credits=center;
    if(knownRole==="Investment Officer"||data.user.role==="Investment Officer")state.investment=center;
    if(knownRole==="Welfare Officer")state.welfare=center;
    if(knownRole==="Legal Officer")state.legal=center;
    if(knownRole==="Auditor")state.auditCenter=center;
    if(knownRole==="Supervisory Officer")state.supervisory=center;
    if(knownRole==="System Admin"||data.user.role==="System Admin")state.technician=center;
  }
  if((knownRole==="System Admin"||data.user.role==="System Admin")&&!state.finance){
    try{state.finance=await api("/api/finance/command-center",{timeoutMs:60000});}catch(error){console.warn("Technician finance desk failed",error.message);}
  }
  if(previousWorkspace){
    state.activeWorkspace=findWorkspace(previousWorkspace.id)||previousWorkspace;
    if(previousWorkspace.type==="member")state.memberContext=true;
    else{state.memberContext=false;state.role=previousWorkspace.role;state.permissions=previousWorkspace.permissions||permissionsForRole(previousWorkspace.role)||state.permissions;}
  }else if(previousMemberContext){
    state.memberContext=true;
  }
}
function hydrateBootstrapInBackground(){
  // Fill remaining lists after the shell is visible; never block the splash on this.
  api("/api/bootstrap",{timeoutMs:90000}).then(data=>{
    if(!state.user)return;
    const normalized=normalize(data);
    state.members=normalized.members;
    state.transactions=normalized.transactions;
    state.loans=normalized.loans;
    state.withdrawals=normalized.withdrawals;
    state.products=normalized.products;
    state.announcements=normalized.announcements;
    state.notifications=normalized.notifications;
    state.guarantorRequests=normalized.guarantorRequests;
    state.audit=normalized.audit;
    state.settings={...state.settings,...(normalized.settings||{})};
    if(typeof data.unreadMessages==="number"){state.unreadMessages=data.unreadMessages;state.unreadChats=data.unreadMessages;}
  }).catch(error=>console.warn("Background bootstrap hydrate failed",error.message));
}
function permissionsForRole(role){
  // Bootstrap permissions stay on primary role; workspace payload carries its own permissions.
  return null;
}
async function login(event) {
  event.preventDefault();
  const button=event.currentTarget.querySelector("button[type=submit]"); button.disabled=true; button.innerHTML=`${icons.lock} Signing in...`;
  try {
    const values=Object.fromEntries(new FormData(event.currentTarget));
    const session=await api("/api/auth/login",{method:"POST",body:JSON.stringify(values),timeoutMs:20000});
    state.user=session.user; state.role=session.user.role; state.permissions=session.permissions||[];
    state.primaryRole=session.user.role; state.activeWorkspace=null; state.memberContext=false; state.executiveWorkspace=null;
    persistWorkspaceChoice(null);
    document.getElementById("app").innerHTML=`<div class="loading-screen"><div class="loading-mark"><div class="brand-mark">${icons.logo}</div>Opening your workspace<div class="spinner"></div></div></div>`;
    await refreshData(session.user,{skipCenter:true,lite:true});
    const workspaces=(session.workspaces&&session.workspaces.length)?session.workspaces:availableWorkspaces();
    state.workspaces=workspaces;
    if(workspaceNeedsPicker(workspaces)){
      workspacePickerView(workspaces);
      hydrateBootstrapInBackground();
      return;
    }
    const only=workspaces[0];
    if(only)await enterWorkspace(only);
    else{
      state.page=session.user.role==="Member"?"member-dashboard":"dashboard";
      render();
    }
    hydrateBootstrapInBackground();
  } catch(error) { loginView(error.message); }
}
async function init() {
  document.getElementById("app").innerHTML=`<div class="loading-screen"><div class="loading-mark"><div class="brand-mark">${icons.logo}</div>Kasangati G40 Kwagalana<div class="spinner"></div></div></div>`;
  try {
    await refreshData(null,{skipCenter:true,lite:true});
    const workspaces=availableWorkspaces();
    const saved=readPersistedWorkspace();
    const ui=readUiState();
    const savedWorkspace=saved?findWorkspace(saved.id,workspaces):null;
    if(ui?.page)state.page=ui.page;
    if(ui?.searchTerm)searchTerm=ui.searchTerm;
    if(ui?.executiveWorkspace)state.executiveWorkspace=ui.executiveWorkspace;
    if(savedWorkspace)await enterWorkspace(savedWorkspace,{preserveNavigation:true});
    else if(workspaces.length===1)await enterWorkspace(workspaces[0],{preserveNavigation:true});
    else if(workspaceNeedsPicker(workspaces)&&!savedWorkspace){
      workspacePickerView(workspaces);
      hydrateBootstrapInBackground();
      return;
    }else render();
    if(ui?.executiveWorkspace)restoreExecutiveWorkspace(ui.executiveWorkspace).then(()=>render()).catch(()=>{});
    previousNavKey=navKey();
    pageHistory=[];
    hydrateBootstrapInBackground();
  } catch { loginView(); }
}
function loginView(error = "") {
  document.getElementById("app").innerHTML = `<div class="login-page">
    <section class="login-brand">
      <div class="login-brand-identity"><div class="login-organization-heading"><strong><span>KASANGATI</span> G40</strong><small>KWAGALANA</small></div><img src="/brand-logo-slogan.png?v=51" alt="Kasangati G40 Kwagalana - Together in Love, United in Prosperity"></div>
      <div class="login-message"><h1>Together in <em>Love</em>,<br>United in <span>Prosperity.</span></h1><p>A secure platform for members, departments and leadership - working together for a stronger tomorrow.</p></div>
      <div class="login-features">
        <article><i>${icons.shield}</i><div><strong>Secure &amp; Reliable</strong><span>Your data is protected with enterprise-grade security.</span></div></article>
        <article><i>${icons.users}</i><div><strong>Role-Based Access</strong><span>Access only what you need, based on your role.</span></div></article>
        <article><i>${icons.reports}</i><div><strong>Transparency &amp; Accountability</strong><span>Real-time information, approvals and audit trail.</span></div></article>
      </div>
      <div class="login-trust">${icons.shield}<div><strong>Together in <em>Love</em>, United in <span>Prosperity.</span></strong></div></div>
    </section>
    <section class="login-panel">
      <div class="login-box">
        <div class="login-organization-heading login-form-heading"><strong><span>KASANGATI</span> G40</strong><small>KWAGALANA</small></div>
        <img class="login-form-logo" src="/brand-logo-slogan.png?v=51" alt="Kasangati G40 Kwagalana">
        <h2>Welcome back</h2><p>Sign in to your secure organization workspace.</p>
        ${error ? `<div class="login-error">${error}</div>` : ""}
        <div class="login-assistance" id="login-assistance" hidden></div>
        <form id="login-form">
          <div class="field"><label>Email address</label><div class="login-input-wrap"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><input name="email" type="email" autocomplete="username" required placeholder="Enter your email address"></div></div>
          <div class="field"><label>Password</label><div class="password-wrap login-input-wrap"><span>${icons.lock}</span><input id="login-password" name="password" type="password" autocomplete="current-password" required placeholder="Enter your password"><button type="button" class="password-toggle" id="password-toggle" aria-label="Show password">${icons.eye}</button></div></div>
          <div class="login-form-options"><label><input name="remember" type="checkbox" value="yes"> Remember me</label><button type="button" id="login-forgot">Forgot password?</button></div>
          <button class="button primary login-submit" type="submit">${icons.lock} Sign in securely</button>
        </form>
      </div>
      <footer class="login-footer"><span>${icons.shield} Secure access &nbsp;·&nbsp; Encrypted connection</span><small>&copy; ${new Date().getFullYear()} Kasangati G40 Kwagalana. All rights reserved.</small></footer>
    </section></div>`;
  document.getElementById("login-form").addEventListener("submit", login);
  document.getElementById("password-toggle").onclick = () => { const input=document.getElementById("login-password"); input.type=input.type==="password"?"text":"password"; };
  const assistance=document.getElementById("login-assistance");
  document.getElementById("login-forgot").onclick=()=>{assistance.hidden=false;assistance.textContent="Contact the Legal Department or system administrator to reset your password securely.";};
}

function executiveWorkspaceRole() {
  return ({executive:"Executive Officer",credits:"Credits Officer",finance:"Finance Officer",investment:"Investment Officer",welfare:"Welfare Officer",legal:"Legal Officer",audit:"Auditor",supervisory:"Supervisory Officer"})[state.executiveWorkspace]||state.role;
}
function canOpenDepartmentDesks() {
  return state.role==="Executive Officer"||state.role==="Auditor";
}
function oversightHomeName() {
  return state.role==="Auditor"?"Audit":"Executive";
}
function oversightExitLabel() {
  return `Back to ${oversightHomeName()}`;
}
function isExecutiveReadOnly() {
  if(state.role==="Auditor") return Boolean(state.executiveWorkspace&&state.executiveWorkspace!=="audit");
  if(state.role!=="Executive Officer"||!state.executiveWorkspace)return false;
  if(state.executiveWorkspace==="finance"&&(state.finance?.access?.canEdit||state.finance?.access?.canCreate))return false;
  return true;
}
function inFinanceDesk() {
  return state.role==="Finance Officer"||state.executiveWorkspace==="finance";
}
function canCreditsDisburse(){
  return Boolean(state.credits?.access?.canDisburse);
}
function navAlertDot(show){
  return show?`<span class="nav-alert-dot" aria-hidden="true"></span>`:"";
}
function unreadChatCount(conversations){
  return (conversations||[]).filter(c=>Number(c.unreadCount||0)>0).length;
}
function messagesNavBadge(){
  const n=Number(state.unreadChats||0);
  return n?`<span class="nav-badge">${n}</span>`:"";
}
let idleTimer=null;
let idleInstalled=false;
let sessionLocked=false;
const IDLE_LOCK_MS=10*60*1000;
function installIdleLock(){
  if(idleInstalled)return;
  idleInstalled=true;
  ["pointerdown","keydown","wheel","touchstart"].forEach(type=>{
    document.addEventListener(type,noteActivity,{passive:true,capture:true});
  });
}
function noteActivity(){
  if(sessionLocked||!state.user)return;
  armIdleLock();
}
function armIdleLock(){
  clearTimeout(idleTimer);
  idleTimer=setTimeout(returnToSignIn,IDLE_LOCK_MS);
}
function ensureIdleLock(){
  installIdleLock();
  if(!state.user)return clearIdleLock();
  if(sessionLocked)return;
  if(!idleTimer)armIdleLock();
}
function clearIdleLock(){
  clearTimeout(idleTimer);
  idleTimer=null;
  sessionLocked=false;
}
async function returnToSignIn(){
  if(!state.user||sessionLocked)return;
  sessionLocked=true;
  clearTimeout(idleTimer);
  idleTimer=null;
  try{await api("/api/auth/logout",{method:"POST"});}catch{}
  try{sessionStorage.removeItem("kg40k_ui");sessionStorage.removeItem("kg40k_workspace");}catch{}
  pageHistory=[];previousNavKey=null;
  state.user=null;state.activeWorkspace=null;state.executiveWorkspace=null;state.memberContext=false;
  sessionLocked=false;
  loginView();
}
function render() {
  const sidebarWasOpen=Boolean(document.getElementById("sidebar")?.classList.contains("open"));
  const workspaceRole=executiveWorkspaceRole();
  const allowed = rolePages[workspaceRole]||rolePages[state.role];
  const linkedMemberPage=Boolean(state.memberContext&&window.MemberPortal?.pages?.includes(state.page));
  if (!allowed.includes(state.page) && !linkedMemberPage && !(state.role==="Executive Officer"&&!state.executiveWorkspace&&state.page==="executive-search") &&
    !(state.role==="Finance Officer"&&state.page==="finance-search") && !(state.role==="Credits Officer"&&state.page==="credits-search") &&
    !(state.role==="Investment Officer"&&state.page==="investment-search")) state.page = allowed[0] || "dashboard";
  trackNavigation();
  let [eyebrow, title] = pageMeta[state.page]||["Organization","Dashboard"];
  if(state.page==="dashboard"&&state.role==="Executive Officer"&&!state.executiveWorkspace)[eyebrow,title]=["Executive Department Dashboard",""];
  if(state.page==="dashboard"&&(state.role==="Finance Officer"||state.executiveWorkspace==="finance"))[eyebrow,title]=["Finance Department Dashboard",""];
  if(state.page==="dashboard"&&(state.role==="Credits Officer"||state.executiveWorkspace==="credits"))[eyebrow,title]=["Credits Department Dashboard",""];
  if(state.page==="dashboard"&&(state.role==="Investment Officer"||state.executiveWorkspace==="investment"))[eyebrow,title]=["Investment Department Dashboard",""];
  if(state.page==="dashboard"&&state.role==="System Admin")[eyebrow,title]=["Computer technician dashboard",""];
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="app-shell ${state.executiveWorkspace?"executive-workspace-mode":""}">
      ${sidebar()}
      <main class="main">
        <header class="topbar">
          <button class="mobile-menu" data-action="menu" title="Menu" aria-label="Open menu">${icons.menu}</button>
          <button class="mobile-back" data-action="nav-back" title="Back" aria-label="Go back">${icons.arrowLeft}</button>
          <div class="top-search">${icons.search}<input id="global-search" value="${searchTerm}" placeholder="${state.role==="Executive Officer"&&!state.executiveWorkspace?"Search anything - members, loans, contracts, meetings...":state.role==="Finance Officer"||state.executiveWorkspace==="finance"?"Search receipts, vouchers, suppliers, invoices, amounts...":state.role==="Credits Officer"||state.executiveWorkspace==="credits"?"Search member, account, loan, guarantor, receipt...":state.role==="Investment Officer"||state.executiveWorkspace==="investment"?"Search projects, investors, proposals, contracts...":"Search members, departments, records..."}"></div>
          <div class="top-actions">
            ${state.executiveWorkspace?`<button class="button secondary desktop-only-back" data-executive-workspace-exit>${icons.arrowUp} ${oversightExitLabel()}</button>`:""}
            <button class="icon-button" data-action="help" title="Help">${icons.help}</button>
            <button class="icon-button" data-action="notifications" title="Notifications">${icons.bell}<span class="notification-dot"></span></button>
            ${state.role==="Executive Officer"?`<button class="icon-button exec-calendar-button" data-executive-page="executive-meetings">${icons.clock}</button><div class="exec-top-profile"><div class="avatar blue">${initials(actor())}</div><div><strong>${actor()}</strong><span>${state.executiveWorkspace?(isExecutiveReadOnly()?`Viewing ${state.executiveWorkspace} (read only)`:`${state.executiveWorkspace==="finance"?"Finance":state.executiveWorkspace}`):"Executive Department"}</span></div></div>`:""}
            ${state.role==="Auditor"&&state.executiveWorkspace?`<div class="exec-top-profile"><div class="avatar blue">${initials(actor())}</div><div><strong>${actor()}</strong><span>Viewing ${state.executiveWorkspace} (read only)</span></div></div>`:""}
            ${state.role==="Finance Officer"?`<div class="exec-top-profile"><div class="avatar blue">${initials(actor())}</div><div><strong>${actor()}</strong><span>Finance</span></div></div>`:""}
            ${state.role==="Credits Officer"?`<div class="exec-top-profile"><div class="avatar blue">${initials(actor())}</div><div><strong>${actor()}</strong><span>Credits Department</span></div></div>`:""}
            ${state.role==="Investment Officer"?`<div class="exec-top-profile"><div class="avatar blue">${initials(actor())}</div><div><strong>${actor()}</strong><span>Investment Department</span></div></div>`:""}
            <button class="icon-button mobile-signout" data-action="logout" title="Sign out" aria-label="Sign out">${icons.logout}</button>
            <button class="date-chip" data-action="logout">Sign out</button>
          </div>
        </header>
        <div class="content${state.page==="messages"?" messages-content":""}">
          <div class="page-head">
            <div><p class="eyebrow${state.page==="dashboard"?" eyebrow-lg":""}">${eyebrow}</p>${title?`<h1>${title}</h1>`:""}${subtitle()?`<p class="page-subtitle">${subtitle()}</p>`:""}</div>
            ${headActions()}
          </div>
          ${view()}
        </div>
      </main>
    </div>`;
  document.querySelectorAll(".sidebar-user .avatar,.exec-top-profile .avatar").forEach(node=>{node.innerHTML=profileImage(state.user.id,actor(),state.user.has_profile_photo);});
  if(state.page==="messages"&&state.messenger?.active?.type==="direct"){
    const other=state.messenger.active.other,node=document.querySelector(".chat-head .chat-avatar");
    if(node)node.innerHTML=`${profileImage(other.id,other.fullName,other.hasProfilePhoto)}${other.online?"<i></i>":""}`;
  }
  bind();
  if(sidebarWasOpen&&typeof setSidebarOpen==="function")setSidebarOpen(true);
  if(state.page==="executive-credits") ensureExecutiveCreditsDesk();
  ensureIdleLock();
}

function sidebar() {
  if(state.executiveWorkspace==="credits") return injectWorkspaceSwitcher(creditsSidebar());
  if(state.executiveWorkspace==="finance") return injectWorkspaceSwitcher(financeSidebar());
  if(state.executiveWorkspace==="investment") return injectWorkspaceSwitcher(investmentSidebar());
  if(state.executiveWorkspace==="executive") return injectWorkspaceSwitcher(executiveSidebar());
  if(state.role==="Executive Officer") return injectWorkspaceSwitcher(executiveSidebar());
  if(state.role==="Finance Officer") return injectWorkspaceSwitcher(financeSidebar());
  if(state.role==="System Admin") return injectWorkspaceSwitcher(technicianSidebar());
  if(state.role==="Credits Officer") return injectWorkspaceSwitcher(creditsSidebar());
  if(state.role==="Investment Officer") return injectWorkspaceSwitcher(investmentSidebar());
  const labels = { dashboard: "Organization", departments: "Departments", messages: "Messages", users: "User accounts", members: "Members", savings: "Savings", loans: "Loans", withdrawals: "Withdrawals", approvals: "Approvals", reports: "Reports", audit: "Audit log", settings: "Settings" };
  const allowed = rolePages[state.role];
  const badge = state.loans.filter(l => ["pending", "review"].includes(l.status)).length + state.withdrawals.filter(w => w.status === "pending").length;
  return injectWorkspaceSwitcher(`<aside class="sidebar" id="sidebar">
    <div class="brand"><div class="brand-mark">${icons.logo}</div><div><div class="brand-name">Kasangati G40</div><div class="brand-sub">Kwagalana</div></div></div>
    <div class="nav-label">Workspace</div>
    <nav class="nav">${allowed.map(page => `<button class="nav-item ${state.page === page ? "active" : ""}" data-page="${page}">${icons[page] || icons.dashboard}<span>${labels[page]}</span>${page === "approvals" && badge ? `<span class="nav-badge">${badge}</span>` : page==="messages"?messagesNavBadge():""}</button>`).join("")}</nav>
    <div class="sidebar-bottom">
      <div class="role-picker"><label>Secure session</label><div style="font-size:12px;font-weight:700">${state.role}</div><div style="margin-top:4px;color:#86a397;font-size:12px">${state.organization?.name || "Kasangati G40 Kwagalana"}</div></div>
      <div class="sidebar-user"><div class="avatar">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">${state.role}</div></div></div>
    </div>
  </aside>`);
}
function investmentSidebar() {
  const labels={dashboard:"Dashboard",messages:"Messages","investment-projects":"Projects","investment-portfolio":"Investment Portfolio",
    "investment-proposals":"Investment Proposals","investment-investors":"Investors","investment-revenue":"Revenue",
    "investment-expenses":"Expenses","investment-pl":"Profit & Loss","investment-budgets":"Budgets","investment-assets":"Assets",
    "investment-contracts":"Contracts","investment-reports":"Reports","investment-analytics":"Analytics",
    "investment-documents":"Documents","investment-notifications":"Notifications",settings:"Settings"};
  const iconMap={"investment-projects":"building","investment-portfolio":"reports","investment-proposals":"file",
    "investment-investors":"users","investment-revenue":"arrowDown","investment-expenses":"arrowUp","investment-pl":"reports",
    "investment-budgets":"wallet","investment-assets":"building","investment-contracts":"file","investment-reports":"reports",
    "investment-analytics":"reports","investment-documents":"file","investment-notifications":"bell"};
  const pending=state.investment?.stats?.pendingProposals||0;
  const pages=rolePages[executiveWorkspaceRole()]||rolePages[state.role];
  const sidebarPages=new Set(["dashboard","investment-projects","investment-revenue","investment-expenses","investment-reports","investment-documents","messages","settings"]);
  return `<aside class="sidebar executive-sidebar investment-sidebar" id="sidebar">
    <div class="executive-brand"><div class="executive-crest investment-crest">${icons.reports}</div><div><strong>KASANGATI G40<br>KWAGALANA</strong><span>INVESTMENT DEPARTMENT</span></div></div>
    <nav class="nav executive-nav">${[...sidebarPages].filter(page=>pages.includes(page)).map(page=>`<button class="nav-item ${state.page===page?"active":""}" data-page="${page}">${icons[iconMap[page]||page]||icons.dashboard}<span>${labels[page]}</span>${page==="messages"?messagesNavBadge():navAlertDot(page==="investment-proposals"&&pending)}</button>`).join("")}</nav>
    <div class="sidebar-bottom">${state.executiveWorkspace?`<button class="executive-quick" data-executive-workspace-exit>${icons.arrowUp}<span>${oversightExitLabel()}</span></button>`:`<button class="executive-quick" data-action="investment-quick">${icons.arrowUp}<span>Quick Actions</span><b>&gt;</b></button>`}
      <div class="sidebar-user"><div class="avatar blue">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">${state.executiveWorkspace?`${oversightHomeName()} read-only view`:"Investment Department"}</div></div></div></div>
  </aside>`;
}
function creditsSidebar() {
  const labels={dashboard:"Dashboard",messages:"Messages","credits-members":"Members","credits-savings":"Savings","credits-applications":"Loan Applications",
    "credits-approvals":"Loan Approvals","credits-active":"Active Loans","credits-disbursement":"Loan Disbursement","credits-receipts":"Disbursement Receipts","credits-repayments":"Repayments",
    "credits-guarantors":"Guarantors","credits-recovery":"Loan Recovery","credits-statements":"Statements",
    "credits-charges":"Interest & Penalties","credits-reports":"Reports","credits-analytics":"Analytics",
    "credits-documents":"Documents","credits-notifications":"Notifications",settings:"Settings"};
  const iconMap={"credits-members":"members","credits-savings":"savings","credits-applications":"file",
    "credits-approvals":"approvals","credits-active":"loans","credits-disbursement":"wallet","credits-receipts":"receipt","credits-repayments":"receipt",
    "credits-guarantors":"users","credits-recovery":"clock","credits-statements":"file","credits-charges":"loans",
    "credits-reports":"reports","credits-analytics":"reports","credits-documents":"file","credits-notifications":"bell"};
  const c=state.credits,applicationBadge=c?.stats?.pendingApplications||0,recoveryBadge=c?.stats?.overdueLoans||0,activeBadge=c?.stats?.activeLoans||0;
  const repaymentBadge=(c?.transactions||[]).filter(t=>t.type==="Loan repayment"&&t.status==="pending").length;
  const dangerBadge=(c?.loans||[]).filter(l=>l.inDangerPeriod&&Number(l.balance)>0).length;
  const guarantorBadge=c?.guarantorSummary?.pending||0;
  const disburseBadge=canCreditsDisburse()?(c?.stats?.awaitingDisbursement||0):0;
  const approvalBadge=(c?.loans||[]).filter(l=>["committee-review","officer-review"].includes(l.status)).length;
  const pages=rolePages[executiveWorkspaceRole()]||rolePages[state.role];
  const sidebarPages=new Set(["dashboard","credits-members","credits-savings","credits-applications","credits-approvals","credits-disbursement","credits-active","credits-repayments","credits-receipts","credits-guarantors","credits-recovery","credits-reports","credits-documents","credits-notifications","messages","settings"]);
  if(isExecutiveReadOnly()) sidebarPages.delete("credits-disbursement");
  if(!canCreditsDisburse()) sidebarPages.delete("credits-disbursement");
  const alertFor=page=>page==="credits-applications"&&applicationBadge||page==="credits-approvals"&&approvalBadge||page==="credits-active"&&activeBadge||page==="credits-disbursement"&&disburseBadge||page==="credits-repayments"&&repaymentBadge||page==="credits-guarantors"&&guarantorBadge||page==="credits-recovery"&&(recoveryBadge||dangerBadge);
  return `<aside class="sidebar executive-sidebar credits-sidebar" id="sidebar">
    <div class="executive-brand"><div class="executive-crest credits-crest">${icons.loans}</div><div><strong>KASANGATI G40<br>KWAGALANA</strong><span>SACCO - CREDITS DEPARTMENT</span></div></div>
    <nav class="nav executive-nav">${[...sidebarPages].filter(page=>pages.includes(page)).map(page=>`<button class="nav-item ${state.page===page?"active":""}" data-page="${page}">${icons[iconMap[page]||page]||icons.dashboard}<span>${labels[page]}</span>${page==="messages"?messagesNavBadge():navAlertDot(alertFor(page))}</button>`).join("")}</nav>
    <div class="sidebar-bottom">${state.executiveWorkspace?`<button class="executive-quick" data-executive-workspace-exit>${icons.arrowUp}<span>${oversightExitLabel()}</span></button>`:`<button class="executive-quick" data-action="credits-quick">${icons.arrowUp}<span>Quick Actions</span><b>&gt;</b></button>`}
      <div class="sidebar-user"><div class="avatar blue">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">${state.executiveWorkspace?`${oversightHomeName()} read-only view`:"Credits Department"}</div></div></div></div>
  </aside>`;
}
function technicianSidebar() {
  const labels={dashboard:"Dashboard","technician-members":"Member books","finance-income":"Income","finance-bank":"Bank accounts","finance-hosting-fee":"Hosting fee","finance-reports":"Reports",users:"User accounts",audit:"Audit log",messages:"Messages",settings:"Settings"};
  const iconMap={"technician-members":"savings","finance-income":"arrowDown","finance-bank":"building","finance-hosting-fee":"receipt","finance-reports":"reports",users:"users",audit:"audit"};
  const pages=rolePages["System Admin"]||[];
  return `<aside class="sidebar executive-sidebar finance-sidebar" id="sidebar">
    <div class="executive-brand"><div class="executive-crest finance-crest">${icons.settings}</div><div><strong>KASANGATI G40<br>KWAGALANA</strong><span>Computer technician</span></div></div>
    <nav class="nav executive-nav">${pages.map(page=>`<button class="nav-item ${state.page===page?"active":""}" data-page="${page}">${icons[iconMap[page]||page]||icons.dashboard}<span>${labels[page]||page}</span>${page==="messages"?messagesNavBadge():""}</button>`).join("")}</nav>
    <div class="sidebar-bottom">
      <div class="sidebar-user"><div class="avatar blue">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">Computer technician</div></div></div></div>
  </aside>`;
}
function financeSidebar() {
  const labels={dashboard:"Dashboard",messages:"Messages","finance-income":"Income","finance-hosting-fee":"Hosting fee","finance-expenses":"Expenses","finance-vouchers":"Payment Vouchers",
    "finance-receipts":"Receipts","finance-invoices":"Invoices","finance-budgets":"Budgets","finance-bank":"Bank Accounts","finance-unit-trust":"Unit Trust",
    "finance-cashbook":"Cashbook","finance-assets":"Assets","finance-procurement":"Procurement","finance-approvals":"Approvals",
    "finance-reports":"Reports","finance-analytics":"Analytics","finance-documents":"Documents",settings:"Settings"};
  const iconsByPage={"finance-income":"arrowDown","finance-hosting-fee":"receipt","finance-expenses":"arrowUp","finance-vouchers":"approvals","finance-receipts":"receipt",
    "finance-invoices":"file","finance-budgets":"reports","finance-bank":"building","finance-unit-trust":"building","finance-cashbook":"wallet","finance-assets":"building",
    "finance-procurement":"users","finance-approvals":"approvals","finance-reports":"reports","finance-analytics":"reports","finance-documents":"file"};
  const pending=state.finance?.stats?.pendingPaymentRequests||0;
  const entryPending=(state.finance?.pendingEntries||state.finance?.entries||[]).filter(x=>x.status==="pending_finance_review").length+(state.finance?.pendingSavings||[]).length;
  const investmentPending=(state.finance?.investmentAnalyses||[]).length;
  const pages=rolePages[executiveWorkspaceRole()]||rolePages[state.role];
  const sidebarPages=new Set(["dashboard","finance-approvals","finance-income","finance-hosting-fee","finance-expenses","finance-bank","finance-unit-trust","finance-budgets","finance-reports","finance-documents","messages","settings"]);
  const alertFor=page=>page==="finance-approvals"&&(pending||entryPending||investmentPending);
  return `<aside class="sidebar executive-sidebar finance-sidebar" id="sidebar">
    <div class="executive-brand"><div class="executive-crest finance-crest">${icons.wallet}</div><div><strong>KASANGATI G40<br>KWAGALANA</strong><span>Finance</span></div></div>
    <nav class="nav executive-nav">${[...sidebarPages].filter(page=>pages.includes(page)).map(page=>`<button class="nav-item ${state.page===page?"active":""}" data-page="${page}">${icons[iconsByPage[page]||page]||icons.dashboard}<span>${labels[page]}</span>${page==="messages"?messagesNavBadge():navAlertDot(alertFor(page))}</button>`).join("")}</nav>
    <div class="sidebar-bottom">${state.executiveWorkspace?`<button class="executive-quick" data-executive-workspace-exit>${icons.arrowUp}<span>${oversightExitLabel()}</span></button>`:`<button class="executive-quick" data-action="finance-quick">${icons.arrowUp}<span>Quick Actions</span><b>&gt;</b></button>`}
      <div class="sidebar-user"><div class="avatar blue">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">${isExecutiveReadOnly()?`${oversightHomeName()} read-only view`:"Finance"}</div></div></div></div>
  </aside>`;
}
function executiveSidebar() {
  const labels={dashboard:"Dashboard",messages:"Messages",members:"Members",departments:"Departments",users:"System accounts","executive-finance":"Finance","executive-credits":"Credits (SACCO)",
    "executive-investments":"Investments","executive-welfare":"Welfare","executive-legal":"Legal","executive-audit":"Audit",
    "executive-supervisory":"Supervisory","executive-approvals":"Approvals","executive-meetings":"Meetings","executive-projects":"Projects",
    "executive-reports":"Reports",notifications:"Notifications","executive-documents":"Documents",settings:"Settings"};
  const iconMap={"executive-finance":"wallet","executive-credits":"loans","executive-investments":"reports","executive-welfare":"users",
    "executive-legal":"file","executive-audit":"audit","executive-supervisory":"shield","executive-approvals":"approvals",
    "executive-meetings":"clock","executive-projects":"building","executive-reports":"reports",
    notifications:"bell","executive-documents":"file",users:"lock"};
  const pending=state.executive?.stats?.pendingApprovals||((state.executive?.approvals||[]).length+((state.executive?.documents||[]).filter(d=>d.status==="pending_executive").length));
  const sidebarPages=new Set(["dashboard","executive-approvals","members","departments","executive-meetings","executive-reports","executive-documents","users","notifications","messages","settings"]);
  if(state.role==="Auditor") sidebarPages.delete("users");
  const alertFor=page=>page==="executive-approvals"&&pending||page==="notifications"&&(state.notifications||[]).some(n=>!n.readAt);
  return `<aside class="sidebar executive-sidebar" id="sidebar">
    <div class="executive-brand"><div class="executive-crest">${icons.shield}</div><div><strong>KASANGATI G40<br>KWAGALANA</strong><span>Executive Department</span></div></div>
    <nav class="nav executive-nav">${[...sidebarPages].filter(page=>(rolePages[executiveWorkspaceRole()]||rolePages[state.role]||[]).includes(page)).map(page=>`<button class="nav-item ${state.page===page?"active":""}" data-page="${page}">${icons[iconMap[page]||page]||icons.dashboard}<span>${labels[page]}</span>${page==="messages"?messagesNavBadge():navAlertDot(alertFor(page))}</button>`).join("")}</nav>
    <div class="sidebar-bottom">${state.role==="Auditor"?`<button class="executive-quick" data-executive-workspace-exit>${icons.arrowUp}<span>${oversightExitLabel()}</span></button>`:`<button class="executive-quick" data-action="executive-quick">${icons.arrowUp}<span>Quick Actions</span><b>&gt;</b></button>`}
      <div class="sidebar-user"><div class="avatar blue">${initials(actor())}</div><div><div class="user-name">${actor()}</div><div class="user-role">Executive Department</div></div></div></div>
  </aside>`;
}

function subtitle() {
  return "";
}

function headActions() {
  if(isExecutiveReadOnly()) return "";
  if(state.role==="Investment Officer") {
    if(state.page==="investment-projects") return `<div class="head-actions"><button class="button primary" data-investment-modal="project">${icons.plus}Add project</button></div>`;
    if(state.page==="investment-proposals") return `<div class="head-actions"><button class="button primary" data-investment-modal="proposal">${icons.plus}Create proposal</button></div>`;
    if(state.page==="investment-investors") return `<div class="head-actions"><button class="button primary" data-investment-modal="investor">${icons.plus}Add funding source</button></div>`;
    if(state.page==="investment-revenue") return `<div class="head-actions"><button class="button primary" data-investment-modal="revenue">${icons.plus}Record revenue</button></div>`;
    if(state.page==="investment-expenses") return `<div class="head-actions"><button class="button primary" data-investment-modal="expense">${icons.plus}Record expense</button></div>`;
    if(state.page==="investment-assets") return `<div class="head-actions"><button class="button primary" data-investment-modal="asset">${icons.plus}Register asset</button></div>`;
    if(state.page==="investment-contracts") return `<div class="head-actions"><button class="button primary" data-investment-modal="contract">${icons.plus}Add contract</button></div>`;
    if(state.page==="investment-reports") return "";
  }
  if(state.role==="Credits Officer") {
    if(state.page==="credits-savings") return `<div class="head-actions"><button class="button secondary" data-credits-modal="withdrawal">${icons.withdraw}Request withdrawal</button><button class="button primary" data-credits-modal="deposit">${icons.plus}Record deposit</button></div>`;
    if(state.page==="credits-applications") return `<div class="head-actions"><button class="button primary" data-credits-modal="loan">${icons.plus}New application</button></div>`;
    if(state.page==="credits-repayments") return `<div class="head-actions"><button class="button primary" data-credits-modal="repayment">${icons.plus}Record repayment</button></div>`;
    if(state.page==="credits-recovery") return `<div class="head-actions"><button class="button primary" data-credits-modal="recovery">${icons.plus}Recovery action</button></div>`;
    if(state.page==="credits-charges") return `<div class="head-actions"><button class="button primary" data-credits-modal="charge">${icons.plus}Assess charge</button></div>`;
    if(state.page==="credits-reports") return "";
  }
  if(inFinanceDesk()) {
    if(state.page==="finance-income") return `<div class="head-actions"><button class="button primary" data-finance-modal="income">${icons.plus}Record income</button></div>`;
    if(state.page==="technician-members") return `<div class="head-actions"><button class="button primary" data-technician-books="transfer">${icons.wallet}Transfer books</button><button class="button secondary" data-technician-books="set">${icons.savings}Set balances</button></div>`;
    if(state.page==="finance-expenses") return `<div class="head-actions"><button class="button primary" data-finance-modal="expense">${icons.plus}New expense</button></div>`;
    if(state.page==="finance-invoices") return `<div class="head-actions"><button class="button primary" data-finance-modal="invoice">${icons.plus}Record invoice</button></div>`;
    if(state.page==="finance-budgets") return `<div class="head-actions"><button class="button primary" data-finance-modal="budget">${icons.plus}Create or update budget</button></div>`;
    if(state.page==="finance-bank") return canFinanceEditAccounts()?`<div class="head-actions"><button class="button primary" data-finance-modal="transfer-uap">${icons.arrowUp||icons.plus}Transfer to UAP</button><button class="button secondary" data-finance-modal="withdraw-uap">${icons.withdraw}Withdraw from UAP</button><button class="button secondary" data-finance-modal="account">${icons.plus}Add cash account</button></div>`:`<div class="head-actions"><button class="button secondary" data-finance-page="finance-unit-trust">${icons.reports}Open UAP</button></div>`;
    if(state.page==="finance-unit-trust"){
      const rec=state.unitTrust?.summary;
      const recorded=Boolean(rec?.profitRecorded);
      return canFinanceEditAccounts()&&!recorded?`<div class="head-actions"><button class="button primary" data-finance-modal="uap-interest">${icons.plus}Record ${escapeHtml(uapMonthName(state.unitTrust?.month||rec?.viewMonth)||"month")} profit</button></div>`:"";
    }
    if(state.page==="finance-assets") return `<div class="head-actions"><button class="button primary" data-finance-modal="asset">${icons.plus}Register asset</button></div>`;
    if(state.page==="finance-procurement") return `<div class="head-actions"><button class="button primary" data-finance-modal="procurement">${icons.plus}Procurement request</button></div>`;
    if(state.page==="finance-reports") return "";
  }
  if(state.role==="Executive Officer") {
    if(state.page==="executive-approvals") return `<div class="head-actions"><button class="button secondary" data-action="executive-refresh">${icons.refresh}Refresh</button></div>`;
    if(state.page==="executive-reports") return "";
    if(state.page==="executive-meetings") return `<div class="head-actions"><button class="button primary" data-action="schedule-meeting">${icons.plus}Schedule meeting</button></div>`;
  }
  if (state.page === "departments" && state.departmentData?.access?.canCreate) {
    return `<div class="head-actions"><button class="button secondary" data-action="back-departments">${icons.arrowUp}All departments</button><button class="button primary" data-modal="department-activity">${icons.plus}New activity</button></div>`;
  }
  if (state.page === "messages") {
    const canChannel=["Executive Officer","System Admin"].includes(state.role);
    return `<div class="head-actions">${canChannel?`<button class="button secondary" data-action="new-channel">${icons.bell}New channel</button>`:""}<button class="button secondary" data-action="new-group">${icons.users}New group</button><button class="button primary" data-action="new-message">${icons.plus}New message</button></div>`;
  }
  if (state.page === "users") return `<div class="head-actions"><button class="button primary" data-modal="user">${icons.plus}Create user</button></div>`;
  if (state.page === "members" && (state.permissions.includes("member:manage") || state.permissions.includes("user:manage"))) return `<div class="head-actions"><button class="button primary" data-modal="member">${icons.plus}New member</button></div>`;
  if (state.page === "members") return `<div class="head-actions"><button class="button secondary" data-action="export">${icons.download}Export</button></div>`;
  if (state.page === "savings" && state.role === "Member") return `<div class="head-actions"><button class="button primary" data-action="statement">${icons.file}Download statement</button></div>`;
  if (state.page === "savings" && state.permissions.includes("transaction:create")) return `<div class="head-actions"><button class="button secondary" data-action="statement">${icons.file}Statement</button><button class="button primary" data-modal="deposit">${icons.plus}Record deposit</button></div>`;
  if (state.page === "loans" && (state.permissions.includes("loan:create") || state.permissions.includes("loan:manage"))) return `<div class="head-actions"><button class="button secondary" data-action="export">${icons.download}Export</button><button class="button primary" data-modal="loan">${icons.plus}New application</button></div>`;
  if (state.page === "reports") return `<div class="head-actions"><button class="button primary" data-action="export">${icons.download}Export report</button></div>`;
  if (state.page === "audit") return `<div class="head-actions"><button class="button secondary" data-action="export">${icons.download}Export log</button></div>`;
  return "";
}

function view() {
  const views = { dashboard: dashboardView, departments: departmentsView, messages: messagesView, users: usersView, members: membersView, savings: savingsView, loans: loansView, withdrawals: withdrawalsView, approvals: approvalsView, reports: reportsView, audit: auditView, settings: settingsView };
  if(state.role==="Executive Officer"&&state.page==="settings") return executiveSettingsView();
  if(state.role==="Finance Officer"&&state.page==="settings") return financeSettingsView();
  if(state.role==="Credits Officer"&&state.page==="settings") return creditsSettingsView();
  if(state.role==="Investment Officer"&&state.page==="settings") return investmentSettingsView();
  if(state.page==="investment-projects") return investmentProjectsView();
  if(state.page==="investment-portfolio") return investmentPortfolioView();
  if(state.page==="investment-proposals") return investmentProposalsView();
  if(state.page==="investment-investors") return investmentInvestorsView();
  if(state.page==="investment-revenue") return investmentRevenueView();
  if(state.page==="investment-expenses") return investmentExpensesView();
  if(state.page==="investment-pl") return investmentProfitLossView();
  if(state.page==="investment-budgets") return investmentBudgetsView();
  if(state.page==="investment-assets") return investmentAssetsView();
  if(state.page==="investment-contracts") return investmentContractsView();
  if(state.page==="investment-reports") return investmentReportsView();
  if(state.page==="investment-analytics") return investmentAnalyticsView();
  if(state.page==="investment-documents") return investmentDocumentsView();
  if(state.page==="investment-notifications") return investmentNotificationsView();
  if(state.page==="investment-search") return investmentSearchView();
  if(state.page==="credits-members") return creditsMembersView();
  if(state.page==="credits-savings") return creditsSavingsView();
  if(state.page==="credits-applications") return creditsApplicationsView();
  if(state.page==="credits-approvals") return creditsApprovalsView();
  if(state.page==="credits-active") return creditsActiveLoansView();
  if(state.page==="credits-disbursement") return creditsDisbursementView();
  if(state.page==="credits-receipts") return creditsReceiptsView();
  if(state.page==="credits-repayments") return creditsRepaymentsView();
  if(state.page==="credits-guarantors") return creditsGuarantorsView();
  if(state.page==="credits-recovery") return creditsRecoveryView();
  if(state.page==="credits-statements") return creditsStatementsView();
  if(state.page==="credits-charges") return creditsChargesView();
  if(state.page==="credits-reports") return creditsReportsView();
  if(state.page==="credits-analytics") return creditsAnalyticsView();
  if(state.page==="credits-documents") return creditsDocumentsView();
  if(state.page==="credits-notifications") return creditsNotificationsView();
  if(state.page==="credits-search") return creditsSearchView();
  if(state.page==="finance-income") return financeIncomeView();
  if(state.page==="finance-hosting-fee") return hostingFeeRosterView("finance");
  if(state.page==="finance-expenses") return financeExpensesView();
  if(state.page==="finance-vouchers"||state.page==="finance-approvals") return financeVouchersView();
  if(state.page==="finance-receipts") return financeReceiptsView();
  if(state.page==="finance-invoices") return financeInvoicesView();
  if(state.page==="finance-budgets") return financeBudgetsView();
  if(state.page==="finance-bank") return financeBankView();
  if(state.page==="finance-unit-trust") return financeUnitTrustView();
  if(state.page==="finance-cashbook") return financeCashbookView();
  if(state.page==="finance-assets") return financeAssetsView();
  if(state.page==="finance-procurement") return financeProcurementView();
  if(state.page==="finance-reports") return financeReportsView();
  if(state.page==="finance-analytics") return financeAnalyticsView();
  if(state.page==="finance-documents") return financeDocumentsView();
  if(state.page==="finance-search") return financeSearchView();
  if(state.page==="technician-members") return technicianMembersView();
  if(views[state.page]) return views[state.page]();
  if(state.page==="executive-approvals") return executiveApprovalsView();
  if(state.page==="executive-meetings") return executiveMeetingsView();
  if(state.page==="executive-projects") return executiveProjectsView();
  if(state.page==="executive-reports") return executiveReportsView();
  if(state.page==="executive-hosting-fee") return hostingFeeRosterView("executive");
  if(state.page==="executive-documents") return executiveDocumentsView();
  if(state.page==="notifications") return executiveNotificationsView();
  if(state.page==="executive-search") return executiveSearchView();
  if(state.page?.startsWith("executive-")) return executiveModuleView(state.page.replace("executive-",""));
  return dashboardView();
}

function metric(label, value, icon, note, style = "") {
  return `<div class="metric ${style === "dark" ? "dark" : ""}"><div class="metric-top"><span class="metric-label">${label}</span><span class="metric-icon ${style}">${icons[icon]}</span></div><div class="metric-value">${value}</div><div class="metric-note">${note}</div></div>`;
}

const departmentModules = {
  welfare:["Monthly welfare","Welfare contributions","Assistance requests","Case review","Benefit approvals","Disbursement","Welfare reports"],
  investment:["Projects","Member participation","Capital raised","Performance","Returns","Assets"],
  finance:["Income & expenditure","Budgets","Member contributions","Payment verification","Financial statements","Department reports"],
  legal:["Contracts","Legal cases","Statutory records","Policy review","Disputes","Legal compliance"],
  executive:["Leadership","Membership records","Human resources","Communication","Meetings","Documents & elections"],
  supervisory:["Internal audit","Department supervision","Risk & controls","Investigations","Compliance findings","Follow-up actions"],
  credits:["Savings","Loan applications","Guarantors","Credit approvals","Disbursement","Repayment schedules"],
};
function departmentsView() {
  if(canOpenDepartmentDesks()) return executiveDepartmentsView();
  if(state.departmentData) return departmentDashboardView(state.departmentData);
  const departments=state.organization?.departments||[];
  if(!departments.length) return `<div class="permission-empty">${icons.lock}<h2>No departmental assignment</h2><p>Your account has no active department access. A manager or system administrator must assign your position and authority.</p></div>`;
  return `<div class="organization-hero"><div><p class="eyebrow">Central organization</p><h2>${state.organization.name}</h2><p>${state.organization.description||""}</p></div><div class="authority-summary">${icons.shield}<div><strong>${state.organization.leadership?.[0]?.positionTitle||state.role}</strong><span>${departments.length} authorized dashboard${departments.length===1?"":"s"}</span></div></div></div>
    <div class="department-grid">${departments.map((d,index)=>`<button class="department-card dept-${d.code}" data-department="${d.code}">
      <div class="department-number">0${index+1}</div><div class="department-icon">${icons[departmentIcon(d.code)]||icons.building}</div>
      <h3>${d.name}</h3><p>${d.description}</p><div class="department-access"><span>${d.positionTitle}</span><strong>Level ${d.authorityLevel}</strong></div>
      <div class="department-rights">${d.canCreate?"Create":""}${d.canEdit?" - Edit":""}${d.canApprove?" - Approve":""}${!d.canCreate&&!d.canEdit&&!d.canApprove?"View only":""}</div>
    </button>`).join("")}</div>
    <div class="notice">${icons.shield}<div><strong>Information is shared safely</strong><p>All departments use one verified member identity. Sensitive activities are filtered by department, assignment rights and leadership level.</p></div></div>`;
}
function departmentIcon(code) {
  return ({welfare:"users",investment:"reports",finance:"wallet",legal:"file",executive:"building",supervisory:"shield",credits:"loans",audit:"audit"})[code]||"building";
}
function departmentDashboardView(data) {
  const d=data.department,a=data.access,modules=departmentModules[d.code]||[];
  const special=departmentSpecialView(data);
  return `<button class="department-back" data-action="back-departments">? Back to all authorized departments</button>
    <div class="department-header dept-${d.code}"><div class="department-icon">${icons[departmentIcon(d.code)]}</div><div><p class="eyebrow">Department dashboard</p><h2>${d.name}</h2><p>${d.description}</p></div>
      <div class="authority-card"><span>Your assignment</span><strong>${a.positionTitle}</strong><small>Authority level ${a.authorityLevel} - ${a.canApprove?"Approval enabled":"No approval authority"}</small></div></div>
    <div class="metric-grid department-metrics">
      ${metric("Open activities",data.summary.pending,"clock","Within your visibility level","dark")}
      ${metric("Department members",data.summary.members,"members","Active member placements")}
      ${metric("Assigned staff",data.summary.staff,"users","Departmental users")}
      ${metric("Authority level",`${a.authorityLevel} / 5`,"shield",a.canCreate?"Create access enabled":"View-only access","blue")}
    </div>
    <div class="department-layout"><div>
      <div class="card"><div class="card-head"><div><h2 class="card-title">Department activity</h2><p class="card-subtitle">Records visible at authority level ${a.authorityLevel}</p></div></div>
      ${data.activities.length?`<div class="department-activity-list">${data.activities.map(item=>`<div class="department-activity"><div><span>${item.reference} - ${item.activityType}</span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.description||"No description")}</p></div><div class="activity-decision">${item.amount?`<b>${money(item.amount)}</b>`:""}${status(item.status)}${a.canApprove&&!["approved","rejected","completed"].includes(item.status)?`<button class="mini-btn approve" data-department-decision="${item.id}" data-decision="approved">${icons.check}</button><button class="mini-btn reject" data-department-decision="${item.id}" data-decision="rejected">${icons.x}</button>`:""}</div></div>`).join("")}</div>`:`<div class="empty-state">${icons.file}<p>No activities are visible at this authority level.</p></div>`}</div>
      ${special}
    </div><div><div class="card"><div class="card-head"><div><h2 class="card-title">Department modules</h2><p class="card-subtitle">Independent work areas</p></div></div><div class="module-list">${modules.map(name=>`<div>${icons.check}<span>${name}</span></div>`).join("")}</div></div>
      <div class="card stack"><div class="card-head"><div><h2 class="card-title">Assigned team</h2><p class="card-subtitle">Position and authority</p></div></div>${data.staff.map(person=>`<div class="department-person"><div class="avatar green">${initials(person.name)}</div><div><strong>${person.name}</strong><span>${person.position}</span></div><b>L${person.level}</b></div>`).join("")||`<p class="page-subtitle">No staff assignments.</p>`}</div>
    </div></div>`;
}
function departmentSpecialView(data) {
  if(data.department.code==="investment"&&data.investments.length) return `<div class="card stack"><div class="card-head"><div><h2 class="card-title">Investment projects</h2><p class="card-subtitle">Capital and project performance</p></div></div>${data.investments.map(p=>progress(p.name,`${money(p.raisedAmount)} / ${money(p.targetAmount)}`,Math.min(100,Math.round(p.raisedAmount/p.targetAmount*100)),"lime")).join("")}</div>`;
  if(data.department.code==="welfare"&&data.welfare.length) return `<div class="card stack"><div class="card-head"><div><h2 class="card-title">Welfare cases</h2><p class="card-subtitle">Member assistance requests</p></div></div>${data.welfare.map(w=>`<div class="setting-row"><div class="setting-copy"><strong>${w.member} - ${w.requestType}</strong><span>${w.reference} - ${money(w.amount)}</span></div>${status(w.status)}</div>`).join("")}</div>`;
  if(data.department.code==="executive"&&data.meetings.length) return `<div class="card stack"><div class="card-head"><div><h2 class="card-title">Meetings</h2><p class="card-subtitle">Agendas, attendance and resolutions</p></div></div>${data.meetings.map(m=>`<div class="setting-row"><div class="setting-copy"><strong>${m.title}</strong><span>${new Date(m.scheduledAt).toLocaleString()} - ${m.venue||"Venue pending"}</span></div>${status(m.status)}</div>`).join("")}</div>`;
  if(data.department.code==="supervisory"&&data.governance.length) return `<div class="card stack"><div class="card-head"><div><h2 class="card-title">Supervisory register</h2><p class="card-subtitle">Audit, risk, control and compliance records</p></div></div>${data.governance.map(g=>`<div class="setting-row"><div class="setting-copy"><strong>${g.title}</strong><span>${g.reference} - ${g.recordType}${g.severity?` - ${g.severity}`:""}</span></div>${status(g.status)}</div>`).join("")}</div>`;
  return "";
}

function executiveDashboardView() {
  const e=state.executive;if(!e)return `<div class="executive-loading">Loading organization overview…</div>`;
  const s=e.stats;
  const org=e.organizationStanding||{};
  const uap=Number(s.uapBalance??org.uapBalance??0);
  const bank=Number(s.bankBalance??org.bankBalance??0);
  const loansOut=Number(s.outstandingLoans??org.loansOutstanding??0);
  const company=Number(s.companyFunds??org.companyFunds??(uap+bank+loansOut));
  const welfareGross=Number(e.welfareStanding?.collectedSince||e.welfareStanding?.grossCollectedSince||e.welfare?.collectedSince||e.welfare?.grossCollectedSince||0);
  const cards=[
    ["Active Members",s.activeMembers,"members","members","Currently active"],
    ["Pending Approvals",s.pendingApprovals,"approvals","executive-approvals","Needs authority"],
    ["UAP account",money(uap),"building","finance-unit-trust","At rest until this month's profit is entered"],
    ["Centenary bank account",money(bank),"wallet","executive-finance","Company bank live balance"],
    ["Money in loans",money(loansOut),"loans","executive-credits","Principal + interest + penalties remaining"],
    ["Total Company Funds",money(company),"reports","executive-finance","UAP + Centenary + loans + welfare remaining"],
    ["Welfare since June 2024",money(welfareGross),"receipt","executive-welfare","Standing collected since June 2024"],
    ["Hosting fee",money(e.hostingFee?.collected||0),"receipt","executive-hosting-fee",`${e.hostingFee?.paidCount||0} paid · ${e.hostingFee?.unpaidCount||0} not paid`],
    ["Annual contribution",money(e.subscriptionProgress?.collected||e.stats?.annualSubscriptionsCollected||0),"receipt","executive-finance",`${e.subscriptionProgress?.membersPaid||0} paid · ${(e.subscriptionProgress?.activeMembers||0)-(e.subscriptionProgress?.membersPaid||0)} not paid`],
    ["Income this month",money(s.organizationReceiptsMonth??s.organizationIncomeMonth??0),"arrowDown","executive-finance","All Centenary receipts this month, including member savings and welfare"],
    ["Expenditure this month",money(s.organizationExpenditureMonth??s.organizationExpenditure),"arrowUp","executive-finance","Live operational payments"],
    ["Total SACCO Savings",money(s.totalSavings),"savings","executive-credits","Member savings"],
    ["Active Investments",s.activeInvestments,"reports","executive-investments","Running projects"],
    ["Legal Cases",s.legalCases,"file","executive-legal","Open matters"],
    ["Audit Issues",s.auditIssues,"audit","executive-audit","Open findings"],
    ["Supervisory Recommendations",s.supervisoryRecommendations,"shield","executive-supervisory","Pending follow-up"],
    ["Upcoming Meetings",s.upcomingMeetings,"clock","executive-meetings","Organization calendar"]
  ];
  return `<div class="exec-welcome"><div><h2>Good ${new Date().getHours()<12?"morning":new Date().getHours()<17?"afternoon":"evening"}, ${actor().split(" ")[0]}</h2></div><div class="dashboard-year-control"><label>Financial year</label><strong class="exec-fy-static">FY 26/27</strong></div></div>
    <div class="exec-stat-grid">${cards.slice(0,10).map((c,i)=>executiveStatCard(...c,i)).join("")}</div>
    <div class="exec-command-grid">
      ${executiveApprovalWidget(e.approvals.slice(0,5))}
      ${executiveActivityWidget(e.activities.slice(0,7))}
    </div>
    <div class="exec-health-controls">
      <div class="exec-health-controls-main">
        <div><h3>Department cards</h3><p>Show or hide Loan, Investment, Audit, Membership and Supervisory.</p></div>
        <div class="exec-health-controls-actions">
          <button type="button" class="button secondary" data-action="toggle-exec-health-picker">${state.execHealthPickerOpen?"Close picker":"Choose departments"}</button>
          <button type="button" class="button primary" data-action="toggle-exec-health">${state.execHealthHidden?"Show departments":"Hide departments"}</button>
        </div>
      </div>
      ${state.execHealthPickerOpen?`<div class="exec-health-picker">${[
        ["loans","Loan overview"],["investment","Investment"],["audit","Audit"],["membership","Membership"],["supervisory","Supervisory"]
      ].map(([key,label])=>`<button type="button" class="exec-health-chip ${(state.execHealthVisible||{})[key]!==false?"active":""}" data-exec-health-toggle="${key}">${label}</button>`).join("")}</div>`:""}
    </div>
    ${state.execHealthHidden?"":`<div class="exec-health-grid">
      ${(state.execHealthVisible||{}).loans===false?"":executiveHealthCard("Loan overview","executive-credits","loans",[
        ["Total savings",money(s.totalSavings)],["Active loans",e.loans.active],["Loans due today",e.loans.due_today],
        ["Loans in default",e.loans.defaults],["Money in loans",money(loansOut)]])}
      ${(state.execHealthVisible||{}).investment===false?"":executiveHealthCard("Investment","executive-investments","reports",[
        ["UAP account",money(e.investment.unitTrust?.balance??e.investment.current_value)],
        [e.investment.unitTrust?.lastInterestMonth?`Last profit · ${uapMonthName(e.investment.unitTrust.lastInterestMonth)}`:"Last profit recorded",money(e.investment.unitTrust?.lastInterestAmount||0)],
        ["Waiting for",uapMonthName(e.investment.unitTrust?.waitingMonth||uapNextMonth(e.investment.unitTrust?.lastInterestMonth))||"—"]])}
      ${(state.execHealthVisible||{}).audit===false?"":executiveHealthCard("Audit","executive-audit","audit",[
        ["Open audit issues",e.audit.open],["Resolved issues",e.audit.resolved],["Departments under review",e.audit.departmentsUnderReview],
        ["Compliance",`${e.audit.compliance}%`]])}
      ${(state.execHealthVisible||{}).membership===false?"":executiveHealthCard("Membership","members","users",[
        ["Total members",s.activeMembers||s.totalMembers||18],
        ["Active members",s.activeMembers||18]])}
      ${(state.execHealthVisible||{}).supervisory===false?"":executiveHealthCard("Supervisory","executive-supervisory","shield",[
        ["Recommendations",e.supervisory.recommendations],
        ["Pending follow-ups",e.supervisory.followups],["Departments below target",e.supervisory.departmentsBelowTarget]])}
    </div>`}
    <div class="exec-bottom-grid">${executiveNotificationsWidget(e.notifications.slice(0,6))}${executiveCalendarWidget(e.meetings.slice(0,7))}</div>
    ${isExecutiveReadOnly()?"":executiveQuickPanel()}`;
}
function executiveStatCard(label,value,icon,target,note,index) {
  const colors=["blue","green","violet","orange","red","teal"];
  return `<button type="button" class="exec-stat-card" data-executive-page="${target}" aria-label="Open ${escapeHtml(label)} details" title="Open ${escapeHtml(label)} details"><span class="exec-stat-icon ${colors[index%colors.length]}">${icons[icon]||icons.dashboard}</span><span><small>${label}</small><strong>${value}</strong><em>${note}</em></span><b>&gt;</b></button>`;
}
function executivePerformanceWidget(e) {
  const labels={executive:"Executive",finance:"Finance",credits:"Credits",investment:"Investment",welfare:"Welfare",legal:"Legal",audit:"Audit",supervisory:"Supervisory"};
  const sources=e.performanceSource||{};
  return `<section class="exec-panel exec-performance"><div class="exec-panel-head"><div><h3>Organization Performance</h3><p>Live operational scores — official assessments override when recorded</p></div><button data-executive-page="departments">View departments ></button></div>
    <div class="exec-performance-list">${Object.entries(e.performance).map(([key,value])=>{const score=Number(value)||0,live=sources[key]==="live";return `<div><div><span>${labels[key]||key}</span><strong>${score}%${live?`<em class="exec-perf-live">Live</em>`:""}</strong></div><div class="exec-track"><i class="${score<80?"low":score<88?"watch":""}" style="width:${Math.max(2,score)}%"></i></div></div>`;}).join("")}</div></section>`;
}
function executiveApprovalWidget(items) {
  const pendingDocuments=(state.executive?.documents||[]).filter(d=>d.status==="pending_executive");
  const merged=[
    ...pendingDocuments.map(d=>({id:`doc-${d.id}`,department:d.department||"Legal",title:d.title,amount:null,activityType:"document-publication",documentId:d.id,isDocument:true})),
    ...items
  ];
  const row=item=>{
    if(item.isDocument){
      return `<div><div class="exec-approval-copy"><span class="exec-type">${escapeHtml(item.department)}</span><strong>${escapeHtml(item.title)}</strong><small>Document publication</small></div><div><button class="approve" data-document-publication="${item.documentId}" data-decision="approve">Publish</button><button class="reject" data-document-publication="${item.documentId}" data-decision="reject">Return</button><button data-executive-page="executive-approvals">Open</button></div></div>`;
    }
    if(item.recordType==="loan"){
      const loanId=item.loanId||item.id;
      const canDecide=Boolean(item.canCurrentUserDecide)||(item.pendingReviewers||[]).some(r=>Number(r.userId)===Number(state.user?.id));
      return `<div><div class="exec-approval-copy"><span class="exec-type">${escapeHtml(item.department)}</span><strong>${escapeHtml(item.title)}</strong><small>${item.amount?money(item.amount):"Loan authorization"}</small></div><div>${canDecide?`<button type="button" class="approve" data-exec-loan-decision="${loanId}" data-decision="authorize">Approve</button><button type="button" class="reject" data-exec-loan-decision="${loanId}" data-decision="reject">Reject</button>`:`<span class="maker-checker-note">Pending your committee vote</span>`}<button type="button" data-loan-detail-id="${loanId}">Details</button></div></div>`;
    }
    return `<div><div class="exec-approval-copy"><span class="exec-type">${escapeHtml(item.department)}</span><strong>${escapeHtml(item.title)}</strong><small>${item.amount?money(item.amount):String(item.activityType||"").replaceAll("-"," ")}</small></div><div><button class="approve" data-exec-decision="${item.id}" data-decision="approve">Approve</button><button class="reject" data-exec-decision="${item.id}" data-decision="reject">Reject</button><button data-exec-details="${item.id}">Details</button></div></div>`;
  };
  return `<section class="exec-panel exec-approval-widget"><div class="exec-panel-head"><div><h3>Pending Approvals</h3><p>Major decisions requiring authority</p></div><button data-executive-page="executive-approvals">View all ></button></div>
    <div class="exec-approval-list">${merged.length?merged.slice(0,6).map(row).join(""):`<div class="exec-empty">No executive approvals are waiting.</div>`}</div></section>`;
}
function executiveActivityWidget(items) {
  const verbs={finance:"recorded finance activity",credits:"updated the loan portfolio",investment:"updated a project",legal:"reviewed a legal record",welfare:"reviewed welfare support",supervisory:"submitted an assurance update",executive:"updated an executive record"};
  return `<section class="exec-panel"><div class="exec-panel-head"><div><h3>Department Activity</h3><p>Latest verified updates</p></div><button data-executive-page="departments">All activity &gt;</button></div><div class="exec-activity-feed">${items.map((item,i)=>`<div><i class="dot-${i%6}"></i><span><strong>${item.department}</strong> ${verbs[item.departmentCode]||"updated an activity"}<small>${escapeHtml(item.title)} - ${new Date(item.createdAt).toLocaleDateString()}</small></span></div>`).join("")}</div></section>`;
}
function executiveFinancialWidget(e) {
  const months=e.monthly||[];
  const max=Math.max(...months.flatMap(m=>[m.income,m.expenses]),1);
  const org=e.organizationStanding||e.stats||{};
  const uap=Number(org.uapBalance||e.stats?.uapBalance||0);
  const bank=Number(org.bankBalance||e.stats?.bankBalance||0);
  const loans=Number(org.loansOutstanding||e.stats?.outstandingLoans||0);
  const company=Number(org.companyFunds||e.stats?.companyFunds||(uap+bank+loans));
  return `<section class="exec-panel exec-financial"><div class="exec-panel-head"><div><h3>Company funds (live)</h3><p>Same live positions as the Finance dashboard</p></div><button data-executive-page="executive-finance">Full summary ></button></div>
    <div class="exec-finance-summary"><span>UAP account<strong>${money(uap)}</strong></span><span>Centenary bank<strong>${money(bank)}</strong></span><span>Money in loans<strong>${money(loans)}</strong></span><span>Total company funds<strong>${money(company)}</strong></span></div>
    <div class="exec-bar-chart">${months.length?months.map(m=>`<div><div class="exec-bars"><i style="height:${m.income/max*100}%"></i><i class="expense" style="height:${m.expenses/max*100}%"></i></div><span>${m.month}</span></div>`).join(""):`<div class="exec-empty">No monthly history yet.</div>`}</div><div class="exec-legend"><span><i></i>Income</span><span><i class="expense"></i>Expenses</span></div></section>`;
}
function executiveHealthCard(title,target,icon,rows) {
  return `<button class="exec-health-card" data-executive-page="${target}"><div class="exec-health-head"><span>${icons[icon]}</span><h3>${title}</h3><b>&gt;</b></div>${rows.map(([label,value])=>`<div class="exec-health-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}</button>`;
}
function executiveNotificationsWidget(items) {
  return `<section class="exec-panel"><div class="exec-panel-head"><div><h3>Notifications</h3><p>Important executive alerts</p></div><button data-executive-page="notifications">View all ></button></div><div class="exec-notification-list">${items.map(n=>`<div><span>${icons.bell}</span><div><strong>${n.title}</strong><small>${n.detail} - ${relativeTime(n.createdAt||n.time)}</small></div></div>`).join("")}</div></section>`;
}
function executiveCalendarWidget(items) {
  return `<section class="exec-panel"><div class="exec-panel-head"><div><h3>Organization Calendar</h3><p>Upcoming meetings and deadlines</p></div><button data-executive-page="executive-meetings">Open calendar &gt;</button></div><div class="exec-calendar-list">${items.map(m=>{const date=new Date(m.scheduledAt);return `<div><time><strong>${date.getDate()}</strong><span>${date.toLocaleString("en",{month:"short"})}</span></time><div><strong>${m.title}</strong><small>${m.meetingType} - ${m.venue||"Venue pending"}</small></div><b>${escapeHtml(meetingHours(m))}</b></div>`}).join("")}</div></section>`;
}
function executiveQuickPanel() {
  return `<div class="exec-floating"><button class="exec-fab" data-action="executive-quick">${icons.plus}<span>Quick Actions</span></button>${state.execQuickOpen?`<div class="exec-quick-menu">
    <button data-executive-page="executive-approvals">${icons.approvals}Approve requests</button><button data-action="schedule-meeting">${icons.clock}Schedule meeting</button>
    <button data-action="new-channel">${icons.bell}Send announcement</button>
    <button data-executive-page="notifications">${icons.bell}Urgent notifications</button><button data-action="assign-task">${icons.users}Assign task</button>
    <button data-executive-page="executive-meetings">${icons.clock}Organization calendar</button></div>`:""}</div>`;
}
function executiveDepartmentsView() {
  const e=state.executive;
  if(!e?.stats) return `<div class="executive-loading">Loading department desks…</div>`;
  const auditOnly=state.role==="Auditor";
  const modules=[
    ["executive","Executive Department","Strategy and authority","Pending approvals",e.stats.pendingApprovals,"Upcoming meetings",e.stats.upcomingMeetings,"dashboard","executive"],
    ["finance","Finance Department","Budgets and finances","Income this month",money(e.stats.organizationReceiptsMonth??e.stats.organizationIncomeMonth??0),"Expenses this month",money(e.stats.organizationExpenditureMonth||0),"executive-finance","finance"],
    ["credits","Credits Department (SACCO)","Savings, loans and credit","Total savings",money(e.stats.totalSavings),"Outstanding loans",money(e.stats.outstandingLoans),"executive-credits","credits"],
    ["investment","Investment Department","Old Mutual unit trust","UAP account",money(e.investment.unitTrust?.balance??e.investment.current_value),"Last profit recorded",money(e.investment.unitTrust?.lastInterestAmount||0),"executive-investments","investment"],
    ["welfare","Welfare Department","Member welfare support","Since June 2024",money(e.welfareStanding?.collectedSince||e.welfareStanding?.grossCollectedSince||e.welfare?.collectedSince||0),"Members on standing",e.welfareStanding?.membersContributing||e.welfare?.membersContributing||0,"executive-welfare","welfare"],
    ["legal","Legal Department","Organization document registry","Documents filed",e.legal.open_cases,"Departments covered",e.legal.contracts,"executive-legal","legal"],
    ["audit","Audit Department","Financial integrity","Open audit issues",e.audit.open,"Resolved issues",e.audit.resolved,"executive-audit","audit"],
    ["supervisory","Supervisory Department","Oversight and accountability","Pending follow-ups",e.supervisory.followups,"Recommendations",e.supervisory.recommendations,"executive-supervisory","supervisory"]
  ];
  return `<div class="exec-department-cards" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr));margin-bottom:16px">${modules.map(m=>{
    const metrics=[[m[3],m[4]],[m[5],m[6]]].filter(([,value])=>{
      if(value==null||value==="")return false;
      if(typeof value==="number")return value!==0;
      const text=String(value).replace(/,/g,"").trim();
      return !/^(UGX\s*)?0+(\.0+)?$/.test(text);
    });
    return `<article class="exec-department-card"><div class="exec-dept-title"><span class="${m[0]==="finance"?"green":m[0]==="credits"?"blue":m[0]==="investment"?"violet":m[0]==="welfare"?"orange":m[0]==="legal"?"red":m[0]==="audit"?"teal":m[0]==="supervisory"?"amber":"blue"}">${icons[departmentIcon(m[0])]}</span><div><h3>${m[1]}</h3><p>${m[2]}</p></div></div>${metrics.length?`<div class="exec-dept-values"><div>${metrics.map(([label,value])=>`<small>${label}</small><strong>${value}</strong>`).join("")}</div></div>`:""}<div class="exec-dept-actions">${auditOnly?"":`<button type="button" data-executive-page="${m[7]}">View summary <b>&gt;</b></button>`}${m[8]?`<button type="button" class="primary" data-executive-workspace="${m[8]}">Open desk <b>&gt;</b></button>`:""}</div></article>`;
  }).join("")}</div>`;
}
function welfareCurrentPeriod(){return new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"}).slice(0,7);}
function welfareMonthOptions(selected){
  const current=welfareCurrentPeriod(),start="2024-06",options=[];
  let [year,month]=start.split("-").map(Number);const [endYear,endMonth]=current.split("-").map(Number);
  while(year<endYear||(year===endYear&&month<=endMonth)){
    const key=`${year}-${String(month).padStart(2,"0")}`;
    const label=new Date(Date.UTC(year,month-1,1)).toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"});
    options.push(`<option value="${key}" ${key===selected?"selected":""}>${label}</option>`);
    if(++month>12){month=1;year++;}
  }
  return options.reverse().join("");
}
function welfareTabs(active,scope="welfare"){
  const attribute=scope==="finance"?"data-finance-department-tab":"data-welfare-department-tab";
  return `<div class="module-actions" style="margin:0 0 14px"><button type="button" class="button ${active==="overview"?"primary":"secondary"}" ${attribute}="overview">Overview</button><button type="button" class="button ${active==="monthly"?"primary":"secondary"}" ${attribute}="monthly">Monthly welfare</button></div>`;
}
function monthlyWelfareContent(){
  const data=state.welfareMonthly,period=state.welfareMonthlyPeriod||welfareCurrentPeriod();
  if(!data)return `<section class="exec-panel"><div class="exec-panel-head"><div><h3>Monthly welfare</h3><p>Select a month to review savings and manually deduct UGX 25,000 per member.</p></div></div><div class="exec-empty">Loading monthly welfare member list…</div></section>`;
  const canDeduct=["Executive Officer","Finance Officer","System Admin"].includes(state.role)||Boolean(state.welfare?.access?.canCreate);
  const members=data.members||[],completed=members.filter(m=>Number(m.monthRecorded||0)>0).length;
  return `<section class="exec-panel">
    <div class="exec-panel-head"><div><h3>Monthly welfare</h3><p>${escapeHtml(data.period)} · ${money(data.perMember)} per member · ${completed} already recorded · ${members.length-completed} remaining</p></div><label class="field" style="margin:0;min-width:190px"><span>Welfare month</span><select data-welfare-month-select>${welfareMonthOptions(period)}</select></label></div>
    <p class="page-subtitle">Each action deducts UGX 25,000 from the member’s current savings and records it once for the selected month. Nothing is deducted until you press the button.</p>
    <div class="table-scroll"><table><thead><tr><th>Member</th><th>Member number</th><th>Current savings</th><th>Month recorded</th><th>Savings after deduction</th><th>Action</th></tr></thead><tbody>${members.map(member=>{
      const recorded=Number(member.monthRecorded||0)>0,savings=Number(member.savingsBalance||0),canCover=savings>=Number(data.perMember||25000);
      return `<tr><td><strong>${escapeHtml(member.member)}</strong></td><td>${escapeHtml(member.memberNumber||"—")}</td><td>${money(savings)}</td><td>${recorded?`${money(member.monthRecorded)} <span class="status active">Recorded</span>`:"—"}</td><td>${recorded?money(savings):"—"}</td><td>${recorded?`<span class="status active">Already recorded</span>`:canDeduct&&canCover?`<button type="button" class="button primary small" data-welfare-manual-deduct="${member.memberId}" data-member-name="${escapeHtml(member.member)}" data-savings="${savings}">Deduct UGX 25,000</button>`:canDeduct?`<span class="status pending">Insufficient savings</span>`:`<span class="page-subtitle">View only</span>`}</td></tr>`;
    }).join("")||`<tr><td colspan="6">No members found.</td></tr>`}</tbody></table></div>
  </section>`;
}
function welfareOfficerDashboardView(){
  const welfare=state.welfare||{},stats=welfare.stats||{},active=state.welfareDepartmentTab||"overview";
  const body=active==="monthly"?monthlyWelfareContent():`<div class="exec-module-metrics">${executiveModuleMetric("Current welfare standing",money(stats.remainingStanding||stats.remainingBalance||0),"green")}${executiveModuleMetric("This month recorded",money(stats.contributionsMonth||0),"blue")}${executiveModuleMetric("Members in arrears",stats.membersInArrears||0,"orange")}</div>
    <section class="exec-panel"><div class="exec-panel-head"><div><h3>Welfare department activity</h3><p>Assistance requests and contributions</p></div></div>${(welfare.requests||[]).slice(0,8).map(row=>`<div class="setting-row"><div class="setting-copy"><strong>${escapeHtml(row.member)} · ${escapeHtml(row.category)}</strong><span>${escapeHtml(row.reference)} · ${money(row.amount)}</span></div>${status(row.status)}</div>`).join("")||`<div class="exec-empty">No welfare requests recorded.</div>`}</section>`;
  return `${welfareTabs(active)}${body}`;
}
async function loadMonthlyWelfare(period=welfareCurrentPeriod()){
  state.welfareMonthlyPeriod=period;state.welfareMonthly=null;render();
  try{state.welfareMonthly=await api(`/api/welfare/monthly?period=${encodeURIComponent(period)}`);render();}
  catch(error){state.welfareMonthly=null;render();toast(error.message||"Could not load monthly welfare.");}
}
function executiveModuleView(module) {
  const e=state.executive;
  if(module==="finance") return executiveFinanceSummary(e);
  if(module==="credits") {
    const hasCreditsDesk=Boolean(state.credits?.loans);
    return `<div class="exec-module-metrics">${executiveModuleMetric("Total savings",money(e.stats.totalSavings),"green")}${executiveModuleMetric("Outstanding loans (principal)",money(e.stats.outstandingLoans),"red",null,"Money lent still to come back, before interest and penalties")}${executiveModuleMetric("Active loans",e.loans.active,"blue",null,"Running loans, including overdue ones")}${executiveModuleMetric("Recovery rate",`${e.loans.recoveryRate}%`,"violet",null,"Share of all principal lent that has been repaid")}</div>
      <section class="exec-panel" style="margin-bottom:16px"><div class="exec-panel-head"><div><h3>Active loans (Credits desk view)</h3><p>Same live cards Credits officers see — including overdue 5% principal penalties</p></div>
        <button class="button primary" data-executive-workspace="credits">${icons.loans} Open full Credits desk</button></div>
        ${hasCreditsDesk?creditsActiveLoansView():`<div class="exec-empty">Loading Credits portfolio… Open the Credits desk if this stays empty.</div>`}</section>`;
  }
  if(module==="investments") return executiveProjectsView();
  if(module==="welfare") {
    const standing=e.welfareStanding||e.welfare||{};
    const pool=standing.standingMembers||standing.byMember||e.welfare?.standingMembers||e.welfare?.byMember||[];
    const standingList=pool.filter(x=>!x.excluded&&Number(x.contributedSince||x.currentBalance||x.collected)>0);
    const sinceTotal=Number(standing.collectedSince||standing.grossCollectedSince||e.welfare?.collectedSince||0)
      ||standingList.reduce((sum,x)=>sum+Number(x.contributedSince||x.currentBalance||x.collected||0),0);
    const assistancePaid=Number(standing.assistancePaid||standing.historicalAssistancePaid||e.welfare?.assistancePaid||0)
      ||(e.welfareRequests||[]).filter(x=>["closed","paid","processed","approved"].includes(String(x.status||"").toLowerCase()))
        .reduce((sum,x)=>sum+Number(x.amount||0),0);
    const currentStanding=Number(standing.currentStandingAfterAssistance);
    const currentTotal=Number.isFinite(currentStanding)&&currentStanding>=0
      ?currentStanding
      :Math.max(0,sinceTotal-assistancePaid);
    const pending=Number(e.welfare?.pending||e.welfareProgress?.pendingRequests||0);
    const standingRows=standingList
      .slice()
      .sort((a,b)=>String(a.member||"").localeCompare(String(b.member||"")))
      .map(x=>[
      x.member,
      x.memberNumber||"",
      money(x.contributedSince||x.collected||0),
      money(x.currentBalance??Math.max(0,Number(x.contributedSince||x.collected||0)-(x.historicalShare||0))),
      escapeHtml(x.sinceLabel||"June 2024")
    ]);
    const open=Boolean(state.welfareStandingOpen?.executive);
    const metrics=[
      executiveModuleMetric("Since June 2024",money(sinceTotal),"violet"),
      executiveModuleMetric("Current welfare standing",money(currentTotal),"green"),
      executiveModuleMetric("Members on standing",standing.membersContributing||standingList.length,"blue")
    ];
    if(pending>0)metrics.push(executiveModuleMetric("Pending requests",pending,"orange"));
    const body=`<div class="exec-module-metrics">${metrics.join("")}</div>
      ${executiveRecordTable(`Welfare standing since June 2024 (${standing.membersContributing||standingList.length} members)`,["Member","Number","Welfare","Current balance","Since"],standingRows)}
      ${executiveRecordTable("Welfare assistance history",["Reference","Member","Request","Amount","Status"],(e.welfareRequests||[]).map(x=>[x.reference,x.member,x.requestType,money(x.amount),status(x.status)]))}`;
    return `${welfareTabs(state.welfareDepartmentTab||"overview")}${(state.welfareDepartmentTab||"overview")==="monthly"?monthlyWelfareContent():welfareStandingReveal("executive","Welfare overview","",body,open)}`;
  }
  if(["legal","audit","supervisory"].includes(module)) {
    const rows=e.governance.filter(x=>module==="legal"?x.departmentCode==="legal":x.departmentCode==="supervisory"&&(module==="audit"?x.recordType==="audit":true));
    const title=module==="legal"?"Legal cases, contracts and policies":module==="audit"?"Audit issues":"Supervisory recommendations and follow-ups";
    return `<div class="exec-module-metrics">${executiveModuleMetric("Open items",rows.filter(x=>x.status==="open").length,"red")}${executiveModuleMetric("Resolved",rows.filter(x=>x.status==="resolved").length,"green")}${executiveModuleMetric("High priority",rows.filter(x=>x.severity==="high").length,"orange")}${executiveModuleMetric("Performance",`${e.performance[module]}%`,"blue")}</div>${executiveRecordTable(title,["Reference","Type","Title","Severity","Status"],rows.map(x=>[x.reference,x.recordType,x.title,x.severity||"?",status(x.status)]))}`;
  }
  return executiveDashboardView();
}
function executiveFinanceSummary(e) {
  const f=e.finance,c=f.cashPosition||{};
  const accounts=(f.accounts||[]).filter(a=>a.accountCode==="GL-4104"||a.accountCode==="GL-4500"||Number(a.balance)>0);
  const org=e.organizationStanding||e.stats||{};
  const uap=Number(org.uapBalance||e.stats?.uapBalance||0);
  const bank=Number(org.bankBalance||c.bankBalance||0);
  const loans=Number(org.loansOutstanding||e.stats?.outstandingLoans||0);
  const company=Number(org.companyFunds||e.stats?.companyFunds||(uap+bank+loans));
  return `<div class="exec-module-metrics executive-finance-metrics">
    ${executiveModuleMetric("UAP account",money(uap),"violet")}
    ${executiveModuleMetric("Centenary bank account",money(bank),"green")}
    ${executiveModuleMetric("Money in loans",money(loans),"blue")}
    ${executiveModuleMetric("Total Company Funds",money(company),"orange")}
    ${executiveModuleMetric("Income this month",money(e.stats.organizationReceiptsMonth??e.stats.organizationIncomeMonth??e.stats.organizationIncome),"green")}
    ${executiveModuleMetric("Expenditure this month",money(e.stats.organizationExpenditureMonth??e.stats.organizationExpenditure),"red")}
    ${executiveModuleMetric("Centenary bank balance",money(bank),"blue")}
    ${executiveModuleMetric("Pending payments",money(f.pending_payments||0),"red")}
  </div>
  <section class="exec-panel executive-account-summary"><div class="exec-panel-head"><div><h3>Bank, Cash &amp; Fund Accounts</h3><p>Read-only Finance summary - same live balances as the Finance dashboard</p></div><span class="executive-readonly-badge">${icons.shield} Read only</span></div>
    <div class="executive-account-overview"><span>Registered accounts<strong>${accounts.length}</strong></span><span>UAP account<strong>${money(uap)}</strong></span><span>Centenary bank<strong>${money(bank)}</strong></span><span>Money in loans<strong>${money(loans)}</strong></span></div>
    <div class="executive-account-grid">${accounts.length?accounts.map(account=>`<article>${account.accountCode==="GL-4500"?`<button type="button" class="executive-account-open" data-executive-page="finance-unit-trust">`:`<div class="executive-account-open">`}<div class="executive-account-icon">${account.accountType==="bank"||account.accountCode==="GL-4500"?icons.building:icons.wallet}</div><div class="executive-account-title"><span>${escapeHtml(account.accountCode==="GL-4104"?"Centenary bank":account.accountCode==="GL-4500"?"Unit Trust (UAP)":String(account.accountType||"account").replaceAll("_"," "))}</span><h4>${escapeHtml(account.accountCode==="GL-4104"?"Centenary bank account":account.accountCode==="GL-4500"?"UAP account":account.accountName)}</h4><p>${escapeHtml(account.bankName||"Organization funds")} ${account.maskedAccountNumber?`· ${escapeHtml(account.maskedAccountNumber)}`:""}</p></div><strong>${money(account.balance)}</strong><div class="executive-account-meta"><span class="status ${account.restricted?"pending":"active"}">${account.restricted?"Restricted":"Available"}</span><small>${account.accountCode==="GL-4500"?"Open live movement":account.lastReconciledAt?`Reconciled ${new Date(account.lastReconciledAt).toLocaleDateString()}`:"Not yet reconciled"}</small></div>${account.accountCode==="GL-4500"?"</button>":"</div>"}</article>`).join(""):`<div class="exec-empty">Finance has not registered any bank, cash or fund accounts yet.</div>`}</div>
  </section>${executiveFinancialWidget(e)}${executiveRecordTable("Major finance entries",["Reference","Category","Description","Amount","Status"],e.financeEntries.filter(x=>!/management accounts import/i.test(x.paymentMethod||"")).map(x=>[x.reference,x.category,x.description,money(x.amount),status(x.status)]))}`;
}
function executiveModuleMetric(label,value,color,action,note) {
  const hint=action==="payers"?"Tap to see who paid":note||"Summary";
  if(action==="payers")return `<button type="button" class="exec-module-metric ${color} is-action" data-welfare-month-payers="1"><small>${label}</small><strong>${value}</strong><span>${hint}</span></button>`;
  return `<div class="exec-module-metric ${color}"><small>${label}</small><strong>${value}</strong><span>${hint}</span></div>`;
}
function formatLedgerDate(value){
  if(value==null||value==="")return "—";
  if(value instanceof Date&&!Number.isNaN(value.getTime())){
    const day=String(value.getUTCDate()).padStart(2,"0");
    const month=String(value.getUTCMonth()+1).padStart(2,"0");
    const year=value.getUTCFullYear();
    return `${day}/${month}/${year}`;
  }
  const raw=String(value);
  const iso=raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if(iso)return `${iso[3]}/${iso[2]}/${iso[1]}`;
  const parsed=new Date(raw);
  if(!Number.isNaN(parsed.getTime()))return formatLedgerDate(parsed);
  return "—";
}
function savingsSplitFromText(text){
  const raw=String(text||"");
  const amount=rawValue=>Number(String(rawValue||"").replace(/,/g,""));
  const savings=raw.match(/(?:^|[^\d])(?:ugx\s*)?([\d,]+(?:\.\d+)?)\s*savings\b/i)
    ||raw.match(/\bsavings\s*(?:=|:)?\s*(?:ugx\s*)?([\d,]+(?:\.\d+)?)/i);
  const received=raw.match(/\breceived\s*(?:=|:)?\s*(?:ugx\s*)?([\d,]+(?:\.\d+)?)/i)
    ||raw.match(/\brecorded\s+(?:ugx\s*)?([\d,]+)/i)
    ||raw.match(/\bdeposit\s+(?:ugx\s*)?([\d,]+)/i);
  const welfare=raw.match(/\b(?:ugx\s*)?([\d,]+(?:\.\d+)?)\s*welfare\b/i)
    ||raw.match(/\bwelfare\s*(?:share|taken)?\s*(?:=|:)?\s*(?:ugx\s*)?([\d,]+(?:\.\d+)?)/i);
  return {savings:amount(savings?.[1]),received:amount(received?.[1]),welfare:amount(welfare?.[1])};
}
function monthWelfarePayers(){
  return state.executive?.welfare?.monthPayers||state.finance?.welfareProgress?.payers||state.welfare?.stats?.monthPayers||[];
}
function monthWelfareLabel(){
  return state.executive?.welfare?.contributionMonthLabel||state.finance?.welfareProgress?.periodLabel||state.welfare?.stats?.contributionMonthLabel||"This month";
}
function openMonthWelfarePayers(){
  const rows=monthWelfarePayers();
  const label=monthWelfareLabel();
  const total=rows.reduce((sum,row)=>sum+Number(row.amount||0),0);
  const body=rows.length?`<div class="table-scroll"><table><thead><tr><th>Member</th><th>Number</th><th>Date</th><th>Amount</th></tr></thead><tbody>${rows.map(row=>`<tr><td><strong>${escapeHtml(row.member)}</strong></td><td>${escapeHtml(row.memberNumber||"—")}</td><td>${formatLedgerDate(row.date)}</td><td><strong>${money(row.amount)}</strong></td></tr>`).join("")}</tbody></table></div>`:`<div class="exec-empty">No welfare contributions have been posted this month yet.</div>`;
  closeModal();
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>${escapeHtml(label)} contributions</h2><p>${rows.length} member${rows.length===1?"":"s"} · ${money(total)}</p></div><button class="modal-close" data-close>${icons.x}</button></div>${body}</div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.getElementById("modal-backdrop")?.addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
}
function executiveRecordTable(title,headers,rows) {
  return `<section class="exec-panel exec-table-panel"><div class="exec-panel-head"><div><h3>${title}</h3></div></div><div class="table-scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${headers.length}">No records found.</td></tr>`}</tbody></table></div></section>`;
}
function executiveApprovalsView() {
  const items=state.executive.approvals||[];
  const pendingDocuments=(state.executive.documents||[]).filter(d=>d.status==="pending_executive");
  const groups=[["Loans","large-loan","Credits has already cleared these. Executive authorizes, returns or rejects."],["Documents to publish","documents","Legal files waiting for Executive to publish."],["Payments","finance-payment","Money leaving the organisation that needs Executive."],["Investment proposals","investment-proposal","Finance has analysed these. Executive decides."],["Department budgets","finance-budget","Spending plans for the year."],["Welfare payouts","welfare-request","Major welfare support that needs Executive."]];
  const known=new Set(groups.map(g=>g[1]));
  const itemTime=item=>new Date(item?.createdAt||item?.updatedAt||0).getTime()||0;
  const byNewest=(a,b)=>itemTime(b)-itemTime(a)||Number(b.id||b.loanId||0)-Number(a.id||a.loanId||0);
  const row=x=>{
    const canDecide=Boolean(x.canCurrentUserDecide)||(x.recordType==="loan"&&(x.pendingReviewers||[]).some(r=>Number(r.userId)===Number(state.user?.id)));
    return x.recordType==="loan"?`<div class="exec-approval-row executive-loan-approval"><div><span>${x.reference} - ${x.department}</span><strong>${escapeHtml(x.title)}</strong><p>${escapeHtml(x.description||"")}</p><small>${x.approvalProgress?`${x.approvalProgress.approvedCount}/${x.approvalProgress.requiredCount} Executive approvals recorded. Any remaining Executive member may decide. Credits already cleared this loan.`:`Credits already cleared this loan.`}</small></div><div class="exec-loan-actions">${x.amount?`<b>${money(x.amount)}</b>`:""}${status(x.status)}<button type="button" data-loan-detail-id="${x.loanId||x.id}">View details</button>${canDecide?`<button type="button" class="approve" data-exec-loan-decision="${x.loanId||x.id}" data-decision="authorize">Approve loan</button><button type="button" class="more" data-exec-loan-decision="${x.loanId||x.id}" data-decision="return">Request information</button><button type="button" class="reject" data-exec-loan-decision="${x.loanId||x.id}" data-decision="reject">Reject</button>`:`<span class="maker-checker-note">${(x.pendingReviewers||[]).length?`You already decided, or ${ (x.pendingReviewers||[]).length} other reviewer${(x.pendingReviewers||[]).length===1?"":"s"} still pending`:`Awaiting committee`}</span>`}</div></div>`:`<div class="exec-approval-row"><div><span>${x.reference} - ${x.department}</span><strong>${escapeHtml(x.title)}</strong><p>${escapeHtml(x.description||"")}${x.assignedTo?` - Reviewer: ${escapeHtml(x.assignedTo)}`:""}</p></div><div>${x.amount?`<b>${money(x.amount)}</b>`:""}${status(x.status)}<button type="button" data-exec-details="${x.id}">View details</button><button type="button" data-exec-reviewer="${x.id}">Assign reviewer</button><button type="button" class="approve" data-exec-decision="${x.id}" data-decision="approve">Approve</button><button type="button" class="more" data-exec-decision="${x.id}" data-decision="more_information">Request information</button><button type="button" class="reject" data-exec-decision="${x.id}" data-decision="reject">Reject</button></div></div>`;
  };
  const documentRows=pendingDocuments.slice().sort(byNewest).map(d=>`<div class="exec-approval-row executive-document-approval"><div><span>${escapeHtml(d.reference)} - ${escapeHtml(d.department||"Legal")}</span><strong>${escapeHtml(d.title)}</strong><p>${escapeHtml(d.documentType)} - Version ${escapeHtml(d.version)} awaiting Executive publication approval.</p></div><div>${status(d.status)}${d.hasFile?`<div class="document-actions"><a href="/api/documents/${d.id}/view" target="_blank" title="View document">${icons.eye}<span>View</span></a><a href="/api/documents/${d.id}/download" title="Download document">${icons.download}</a></div>`:`<span class="status pending no-file-badge">No file</span>`}<button class="approve" data-document-publication="${d.id}" data-decision="approve">Publish</button><button class="more" data-document-publication="${d.id}" data-decision="reject">Return</button></div></div>`);
  const other=items.filter(x=>!known.has(x.activityType));
  const sections=groups.map(([label,type,hint])=>{
    if(type==="documents")return pendingDocuments.length?{label,hint,body:documentRows.join(""),count:pendingDocuments.length}:null;
    const list=items.filter(x=>x.activityType===type).slice().sort(byNewest);
    return list.length?{label,hint,body:list.map(row).join(""),count:list.length}:null;
  }).filter(Boolean);
  if(other.length)sections.push({label:"Other decisions",hint:"Anything else sent to Executive.",body:other.slice().sort(byNewest).map(row).join(""),count:other.length});
  const waiting=items.length+pendingDocuments.length;
  if(!sections.length)return `<div class="exec-empty exec-approval-empty"><strong>Nothing needs Executive now</strong><p>Loans after Credits, documents to publish, payments, investment proposals, budgets and welfare payouts appear here when they are waiting.</p></div>`;
  return `<div class="exec-approval-summary">${executiveModuleMetric("Waiting now",waiting,"red")}</div><div class="exec-approval-page">${sections.map(s=>`<section class="exec-panel"><div class="exec-panel-head"><div><h3>${s.label}</h3><p>${escapeHtml(s.hint)} · ${s.count} waiting</p></div></div>${s.body}</section>`).join("")}</div>`;
}function executiveApprovalHistory(history) {
  const approved=history.filter(x=>x.status==="approved").length,rejected=history.filter(x=>x.status==="rejected").length,returned=history.filter(x=>x.status==="information_requested").length;
  return `<section class="exec-panel exec-approval-history"><div class="exec-panel-head"><div><h3>Approval History</h3><p>Permanent record of Executive requests, loan authorizations and responsible officers</p></div><div class="exec-history-counts"><span>${approved} approved</span><span>${rejected} rejected</span><span>${returned} information requests</span></div></div><div class="table-scroll"><table><thead><tr><th>Reference</th><th>Request</th><th>Requested by</th><th>Requested on</th><th>Decision</th><th>Decision by</th><th>Decision date</th><th>Action</th></tr></thead><tbody>${history.length?history.map(item=>`<tr><td><strong>${escapeHtml(item.reference)}</strong><small>${escapeHtml(item.department)}</small></td><td><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(String(item.activityType||"").replaceAll("-"," "))}${item.amount?` - ${money(item.amount)}`:""}</small></td><td>${escapeHtml(item.createdBy||"—")}</td><td>${item.createdAt?new Date(item.createdAt).toLocaleString():"—"}</td><td><span class="status ${item.status}">${escapeHtml(String(item.status||"").replaceAll("_"," "))}</span></td><td>${escapeHtml(item.decisionBy||(item.recordType==="loan"?"See loan process":"Recorded in audit log"))}</td><td>${item.decisionAt?new Date(item.decisionAt).toLocaleString():"—"}</td><td><button class="mini-btn" data-${item.recordType==="loan"?"loan-detail-id":"exec-details"}="${item.loanId||item.id}" title="View full process">${icons.eye}</button></td></tr>`).join(""):`<tr><td colspan="8">No Executive decisions have been recorded yet.</td></tr>`}</tbody></table></div></section>`;
}
function meetingHours(meeting){
  const start=meeting?.scheduledAt?new Date(meeting.scheduledAt):null;
  if(!start||Number.isNaN(start.getTime()))return "";
  const fmt=value=>{
    const date=value instanceof Date?value:new Date(value);
    const parts=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Africa/Kampala"}).formatToParts(date);
    const hour=Number(parts.find(p=>p.type==="hour")?.value||0);
    const minute=parts.find(p=>p.type==="minute")?.value||"00";
    const dayPeriod=(parts.find(p=>p.type==="dayPeriod")?.value||"").toLowerCase();
    if((hour===12||hour===0)&&minute==="00"&&dayPeriod!=="pm")return "12:00 midnight";
    const period=dayPeriod==="pm"||dayPeriod==="afternoon"||dayPeriod==="evening"?"PM":"AM";
    return `${hour}:${minute} ${period}`;
  };
  const startLabel=fmt(start);
  if(!meeting.endedAt)return startLabel;
  return `${startLabel} – ${fmt(meeting.endedAt)}`;
}
function executiveMeetingsView() {
  const items=state.executive.meetings||[];
  if(!items.length)return `<div class="exec-empty">No meetings on the calendar. Schedule the next sitting so members can see it and, if needed, pay hosting.</div>`;
  return `<p class="exec-report-preview-note">Last hosted meeting was 30 October 2026. Scheduling the next meeting notifies every member and opens a fresh hosting fee round.</p>
    <div class="exec-calendar-page">${items.map(m=>{const d=new Date(m.scheduledAt);const upcoming=d.getTime()>=Date.now()-3600000;return `<article><time><strong>${d.getDate()}</strong><span>${d.toLocaleString("en",{month:"long"})}</span><em>${d.getFullYear()}</em></time><div><span>${escapeHtml(m.meetingType)} - ${escapeHtml(m.department||"Organization-wide")}${upcoming?"":" · held"}</span><h3>${escapeHtml(m.title)}</h3><p style="white-space:pre-line">${escapeHtml(m.agenda||"Agenda pending")}</p><small>${icons.clock}${escapeHtml(meetingHours(m))} - ${escapeHtml(m.venue||"Venue pending")}${m.hostName?` · Host: ${escapeHtml(m.hostName)}`:""}</small></div><button data-action="meeting-details" data-id="${m.id}">View details ></button></article>`}).join("")}</div>`;
}
function executiveProjectsView() {
  const e=state.executive;
  const projects=e.investmentProjects||[];
  const u=e.investment.unitTrust;
  const others=projects.filter(p=>!(p.isUnitTrust||/unit trust|old mutual|INV-FUND-OM/i.test(`${p.reference||""} ${p.name||""}`)));
  return `<div class="exec-module-metrics">${financeUnitTrustMetric("UAP account",money(u?.balance??e.investment.current_value),"At rest until Finance records that month's profit","violet")}${financeUnitTrustMetric(u?.lastInterestMonth?`Last profit · ${uapMonthName(u.lastInterestMonth)}`:"Last profit recorded",money(u?.lastInterestAmount||0),u?.lastInterestAmount?"As Finance entered it":"Nothing recorded yet","green")}${financeUnitTrustMetric("Waiting for",uapMonthName(u?.waitingMonth||uapNextMonth(u?.lastInterestMonth))||"—","Stays until that month's profit is entered","blue")}</div>
    <section class="exec-panel executive-project-note"><div>${icons.shield}<div><strong>Same UAP as Finance</strong><span>The account stays at rest. Finance enters the profit gained in that month when it is known.</span></div><button class="button secondary" data-executive-page="finance-unit-trust">Open UAP</button></div></section>
    ${others.length?`<div class="exec-project-grid executive-governance-projects">${others.map(p=>`<article class="exec-project-card"><div><span>${escapeHtml(p.reference)} - ${escapeHtml(p.category||"Investment")}</span>${status(p.status)}</div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description)}</p><div class="exec-project-values"><span>Current value<strong>${money(p.currentValue)}</strong></span><span>Net position<strong>${money(p.profit||0)}</strong></span></div><button data-executive-project="${p.id}">${icons.eye} Open governance summary</button></article>`).join("")}</div>`:""}`;
}
async function openExecutiveProject(id) {
  try{
    const data=await api(`/api/executive/projects/${id}`),p=data.project,profit=Number(p.profit||0);
    const isUt=Boolean(p.isUnitTrust)||/unit trust|old mutual|INV-FUND-OM/i.test(`${p.reference||""} ${p.name||""}`);
    closeModal();document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal executive-project-modal"><div class="modal-head"><div><h2>${escapeHtml(p.name)}</h2><p>${escapeHtml(p.reference)} - Executive governance summary${isUt?" · live Unit Trust":""}</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="executive-project-detail">
      ${p.photoUrl?`<img class="executive-project-hero" src="${p.photoUrl}" alt="${escapeHtml(p.name)}">`:""}<div class="executive-project-kpis">${isUt?`<span>UAP account<strong>${money(p.unitTrust?.balance??p.currentValue)}</strong></span><span>Last profit<strong>${money(p.unitTrust?.lastInterestAmount||0)}</strong></span><span>Waiting for<strong>${escapeHtml(uapMonthName(p.unitTrust?.waitingMonth||uapNextMonth(p.unitTrust?.lastInterestMonth))||"—")}</strong></span><span>As of<strong>${escapeHtml(p.unitTrust?.asOf||"Today")}</strong></span>`:`<span>Budget<strong>${money(p.budget)}</strong></span><span>Spent<strong>${money(p.expenses)}</strong></span><span>Revenue<strong>${money(p.revenue)}</strong></span><span>Net position<strong class="${profit>=0?"positive":"negative"}">${money(profit)}</strong></span><span>ROI<strong>${p.roi}%</strong></span><span>Progress<strong>${p.progress}%</strong></span>`}</div>
      <div class="executive-project-columns"><section><h3>Project profile</h3><p>${escapeHtml(p.description)}</p><dl><dt>Status</dt><dd>${status(p.status)}</dd><dt>Manager</dt><dd>${escapeHtml(p.manager||"Not assigned")}</dd><dt>Location</dt><dd>${escapeHtml(p.location||"Not recorded")}</dd><dt>Period</dt><dd>${p.startsOn?new Date(p.startsOn).toLocaleDateString():"Not set"} - ${p.endsOn?new Date(p.endsOn).toLocaleDateString():"Not set"}</dd><dt>Funding</dt><dd>${escapeHtml(p.fundingSource||"Not recorded")}</dd><dt>${isUt?"Capital deployed":"Budget utilization"}</dt><dd>${p.budgetUtilization}%</dd></dl></section><section><h3>Approval and risk</h3><dl><dt>Proposal</dt><dd>${escapeHtml(p.proposalReference||"Legacy project")}</dd><dt>Approved by</dt><dd>${escapeHtml(p.proposalApprovedBy||"Historical record")}</dd><dt>Approved on</dt><dd>${p.proposalApprovedAt?new Date(p.proposalApprovedAt).toLocaleString():"Not recorded"}</dd><dt>Risk assessment</dt><dd>${escapeHtml(p.riskAssessment||"Not recorded")}</dd><dt>Finance analysis</dt><dd>${escapeHtml(p.financeAnalysis||"Not recorded")}</dd><dt>Finance recommendation</dt><dd>${escapeHtml(p.financeRecommendation||"Not recorded")}</dd></dl>${p.supportingDocument?`<a class="button secondary" href="${p.supportingDocument}" target="_blank">${icons.file} View supporting evidence</a>`:"<p>No project evidence uploaded.</p>"}</section></div>
      <section class="executive-project-related"><h3>Related records</h3><div><span>Transactions<strong>${data.transactions.length}</strong></span><span>Contracts<strong>${data.contracts.length}</strong></span><span>Assets<strong>${data.assets.length}</strong></span></div></section>
      <section><h3>Executive oversight history</h3><div class="executive-oversight-list">${data.oversight.map(o=>`<article><div>${status(o.actionType)}</div><strong>${escapeHtml(o.createdBy)}</strong><span>${new Date(o.createdAt).toLocaleString()}${o.targetDepartment?` - ${escapeHtml(o.targetDepartment)}`:""}</span><p>${escapeHtml(o.comment)}</p></article>`).join("")||`<div class="exec-empty">No Executive oversight actions recorded yet.</div>`}</div></section>
      <div class="executive-project-actions"><button data-project-action="comment">Add strategic comment</button><button data-project-action="escalate">Escalate concern</button>${p.status==="suspended"?`<button class="approve" data-project-action="reactivate">Reactivate</button>`:!(["completed"].includes(p.status))?`<button class="more" data-project-action="suspend">Suspend</button>`:""}${p.status!=="completed"?`<button class="reject" data-project-action="close">Authorize closure</button>`:""}</div></div></div></div>`);
    document.querySelector("[data-close]").onclick=closeModal;
    document.querySelectorAll("[data-project-action]").forEach(button=>button.onclick=()=>executiveProjectAction(p.id,button.dataset.projectAction));
  }catch(error){toast(error.message);}
}
async function executiveProjectAction(id,action){
  let targetDepartment=null;
  if(action==="escalate"){const choice=await promptDialog("Escalate to which department? Enter Audit, Legal, or Supervisory:","Audit");if(choice===null)return;targetDepartment=choice.trim().toLowerCase();}
  const labels={comment:"Strategic comment",suspend:"Reason for suspending this project",reactivate:"Reason for reactivating this project",close:"Final verification and reason for closure",escalate:"Describe the concern and required investigation"};
  const comment=await promptDialog(`${labels[action]}:`,"");if(!comment)return;
  if(action!=="comment"&&action!=="escalate"&&!await confirmDialog(`${action} this project? This Executive decision will be permanently audited.`))return;
  try{await api(`/api/executive/projects/${id}/actions`,{method:"POST",body:JSON.stringify({action,comment,targetDepartment})});closeModal();state.executive=await api("/api/executive/command-center");render();toast(`Executive project action recorded: ${action}.`);}catch(error){toast(error.message);}
}
function standingReportMonth(){
  if(state.standingReportMonth)return state.standingReportMonth;
  try{return new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"}).slice(0,7);}catch(_){return new Date().toISOString().slice(0,7);}
}
function standingReportMemberId(){
  const id=Number(state.standingReportMemberId||"");
  return Number.isInteger(id)&&id>0?id:null;
}
function standingReportMembers(){
  const seen=new Map();
  for(const m of [
    ...(state.standingReportMembers||[]),
    ...(state.credits?.members||[]),
    ...(state.finance?.hostingFee?.members||[]),
    ...(state.executive?.hostingFee?.members||[]),
    ...(state.members||[])
  ]){
    const id=m.id||m.memberId;
    const name=m.name||m.fullName||m.full_name;
    if(!id||!name||seen.has(String(id)))continue;
    seen.set(String(id),{id,name,memberNumber:m.memberNumber||m.member_number||""});
  }
  return [...seen.values()].sort((a,b)=>String(a.name).localeCompare(String(b.name),"en"));
}
function standingReportMemberName(){
  const id=standingReportMemberId();
  if(!id)return "";
  return standingReportMembers().find(m=>Number(m.id)===id)?.name||"";
}
function standingReportHref(kind,download=false,memberId=standingReportMemberId()){
  const person=Number(memberId)>0&&["savings","welfare","loans","active-loans"].includes(kind)?`&memberId=${Number(memberId)}`:"";
  return `/api/standing-reports/${kind}?asOf=${encodeURIComponent(standingReportMonth())}${download?"&download=1":""}${person}`;
}
function standingReportsSection() {
  const month=standingReportMonth();
  const max=(()=>{try{return new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"}).slice(0,7);}catch(_){return month;}})();
  const reports=[
    ["savings","Personal savings standing","Available/paid up vs expected at month end, with each member's share capital"],
    ["welfare","Welfare standings","UGX 25,000 each month from the month they joined through this month"],
    ["loans","Loans full analysis","Current facilities, outstanding balances and repayment standing"],
    ["company","Company standing","UAP, Centenary, current welfare money, money in loans, and the total"],
    ["assistance","Welfare assistance register","Designed PDF of people already given funeral or marriage support"],
    ["active-loans","Active loans and installments","When the loan was requested, how/when each installment was paid, principal and interest paid and remaining"],
    ["hosting-fee","Hosting fee payments","Members who have paid the hosting fee, and those who have not"],
    ["income-statement","Income statement","Income and expenses for the report month, with year-to-date totals"],
    ["debtors-aging","Who still owes on loans","Simple list of members with money still on a loan, and whether they are late"]
  ];
  const people=standingReportMembers();
  const selected=standingReportMemberId();
  const person=standingReportMemberName();
  const memberFilter=`<label class="standing-report-month">Member<select data-standing-report-member><option value="">All members</option>${people.map(m=>`<option value="${m.id}" ${Number(m.id)===selected?"selected":""}>${escapeHtml(m.name)}${m.memberNumber?` · ${escapeHtml(m.memberNumber)}`:""}</option>`).join("")}</select></label>`;
  return `<section class="standing-reports-block"><div class="exec-panel-head"><div><h3>Standing reports (PDF)</h3><p>Pick a month, then a member to view or download that person's savings or loan report. Leave member on All members for the full list.</p></div>
      <div class="standing-report-filters">${memberFilter}<label class="standing-report-month">Report month<input type="month" min="2024-06" max="${max}" value="${month}" data-standing-report-month></label></div></div>
    <div class="exec-report-grid">${reports.map(([kind,name,desc],i)=>{const personal=["savings","welfare","loans","active-loans"].includes(kind)&&person;return `<article><span class="${["blue","green","violet","orange","teal","blue","green","orange"][i%8]}">${icons.file}</span><div><h3>${name}</h3><p>${desc}</p><small>PDF · ${escapeHtml(month)}${personal?` · ${escapeHtml(person)}`:""}</small></div><div class="exec-report-actions"><button type="button" data-standing-report-view="${kind}">${icons.eye}View PDF</button><a class="button secondary" href="${standingReportHref(kind,true)}" download>${icons.download}Download</a></div></article>`;}).join("")}</div></section>`;
}
function openStandingReport(kind,memberId=standingReportMemberId()){
  const titles={savings:"Personal savings standing",welfare:"Welfare standings",loans:"Loans full analysis",company:"Company standing",assistance:"Welfare assistance register","active-loans":"Active loans and installments","hosting-fee":"Hosting fee payments","income-statement":"Income statement","debtors-aging":"Who still owes on loans"};
  const person=["savings","welfare","loans","active-loans"].includes(kind)?(standingReportMembers().find(m=>Number(m.id)===Number(memberId))?.name||""):"";
  const href=standingReportHref(kind,false,memberId);
  openSecureContentViewer(href,`${person?`${person} · `:""}${titles[kind]||"Standing report"} · ${standingReportMonth()}`,{downloadHref:standingReportHref(kind,true,memberId),replaceModal:false});
}
function executiveReportsView() {
  return standingReportsSection();
}
function executiveAnalyticsView() {
  const e=state.executive,series=[["Membership Growth","savings","green"],["Monthly Revenue","income","blue"],["Monthly Expenses","expenses","red"],["Loan Growth","loans","orange"],["Savings Growth","savings","violet"],["Investment Growth","investment","teal"]];
  return `<div class="exec-analytics-grid">${series.map(([title,key,color])=>`<section class="exec-panel"><div class="exec-panel-head"><div><h3>${title}</h3><p>Six-month organizational trend</p></div><strong class="trend-up">${key==="expenses"?"Controlled":"Growing"}</strong></div><div class="exec-line-chart ${color}">${e.monthly.map((m)=>`<div><i style="height:${Math.min(100,(m[key]||m.income)/(Math.max(...e.monthly.map(x=>x[key]||x.income),1))*100)}%"></i><span>${m.month}</span></div>`).join("")}</div></section>`).join("")}</div>`;
}
function executiveNotificationsView() {
  const items=state.executive.notifications||[],read=dismissedAlertKeys();
  return `<section class="exec-panel"><div class="exec-notification-page">${items.map(n=>{const isRead=read.has(alertKey(n));return `<article class="${isRead?"is-read":""}"><span>${icons.bell}</span><div><small>${escapeHtml(n.type||"")}</small><h3>${escapeHtml(n.title||"")}</h3><p>${escapeHtml(n.detail||"")}</p></div><time>${relativeTime(n.createdAt||n.time)}</time><div class="exec-notification-actions">${isRead?`<span class="exec-notification-read">Read</span>`:`<button type="button" data-dismiss-alert="${escapeHtml(alertKey(n))}">Mark read</button>`}${n.deletable&&n.key?`<button type="button" class="danger" data-delete-notification="${escapeHtml(n.key)}">${icons.trash}Delete</button>`:""}</div></article>`;}).join("")||`<div class="exec-empty">No notifications.</div>`}</div></section>`;
}
function documentLibraryBucket(d){
  const t=`${d.documentType||""} ${d.title||""}`.toLowerCase();
  if(/constitution/.test(t))return "Constitution";
  if(/bylaw/.test(t))return "Bylaws";
  if(/minute/.test(t))return "Minutes";
  if(/audit/.test(t))return "Audit reports";
  if(/policy|loan application/.test(t))return "Policies";
  if(/resolution/.test(t))return "Resolutions";
  if(/attorney|deed|surrender/.test(t))return "Legal instruments";
  if(/contract|agreement/.test(t))return "Agreements";
  if(/welfare/.test(t))return "Welfare";
  if(/financial statement|bank recon|payment support/.test(t))return "Finance records";
  if(/report|action point/.test(t))return "Reports";
  const known={"Policies":"Policies","Minutes":"Minutes","Board Minutes":"Minutes","Meeting Minutes":"Minutes","Signed Contracts":"Agreements","Annual Reports":"Reports","Audit Reports":"Audit reports","Legal Documents":"Legal instruments","Constitution":"Constitution","Bylaws":"Bylaws"};
  return known[d.documentType]||"Other";
}
function documentLibraryRow(d){
  const who=d.visibilityLevel!=null?` · ${Number(d.visibilityLevel)<=1?"Members":Number(d.visibilityLevel)===3?"Selected departments":"All departments"}`:"";
  return `<div class="exec-document-row doc-row"><span>${icons.file}</span><div class="exec-document-copy"><strong>${escapeHtml(d.title)}</strong><small>${escapeHtml(d.documentType)}${d.department?` · ${escapeHtml(d.department)}`:""}${who}</small></div><div class="exec-document-controls">${d.hasFile?`<div class="document-actions"><a href="/api/documents/${d.id}/view" target="_blank" title="View">${icons.eye}<span>View</span></a><a href="/api/documents/${d.id}/download" title="Download">${icons.download}</a></div>`:`<span class="status pending no-file-badge">No file</span>`}<button type="button" class="document-delete" data-delete-document="${d.id}" data-document-title="${escapeHtml(d.title)}" title="Delete">${icons.trash}</button></div></div>`;
}
function documentLibraryView(docs,pendingCount=0,openApprovals=false){
  const order=["Constitution","Bylaws","Policies","Resolutions","Minutes","Agreements","Legal instruments","Audit reports","Reports","Finance records","Welfare","Other"];
  const grouped=new Map();
  docs.forEach(d=>{const bucket=documentLibraryBucket(d);if(!grouped.has(bucket))grouped.set(bucket,[]);grouped.get(bucket).push(d);});
  const sections=order.filter(name=>(grouped.get(name)||[]).length).map(name=>`<section class="exec-panel"><div class="exec-panel-head"><div><h3>${name}</h3><p>${grouped.get(name).length}</p></div></div>${grouped.get(name).map(documentLibraryRow).join("")}</section>`).join("");
  return `${pendingCount?`<div class="credits-verification-banner"><div>${icons.info}<span><strong>${pendingCount} document${pendingCount===1?"":"s"} awaiting publication</strong><small>Review them from Approvals.</small></span></div>${openApprovals?`<button class="button small primary" data-executive-page="executive-approvals">Open Approvals</button>`:""}</div>`:""}<div class="exec-document-groups doc-library">${sections||`<div class="exec-empty">No published documents yet.</div>`}</div>`;
}
function executiveDocumentsView() {
  const libraryDocs=(state.executive.documents||[]).filter(d=>d.status!=="pending_executive");
  const pendingCount=(state.executive.documents||[]).filter(d=>d.status==="pending_executive").length;
  return documentLibraryView(libraryDocs,pendingCount,true);
}
function financialYearsCard() {
  const data=state.financialYears;
  if(!data){
    if(!state.financialYearsLoading){state.financialYearsLoading=true;api("/api/financial-years").then(result=>{state.financialYears=result;}).catch(error=>{state.financialYears={years:[],canEdit:false,error:error.message};}).finally(()=>{state.financialYearsLoading=false;render();});}
    return `<div class="card setting-card"><div class="executive-loading">Loading financial years…</div></div>`;
  }
  const rows=(data.years||[]).map(y=>{
    const editable=data.canEdit&&!y.closed;
    const tag=y.current?`<span class="status active">This year</span>`:y.closed?`<span class="status completed">Closed</span>`:`<span class="status pending">Upcoming</span>`;
    const formatDate=value=>new Date(value).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"Africa/Kampala"});
    const input=(name,value)=>editable?`<input type="number" min="0" step="any" name="${name}" value="${Number(value||0)}">`:`<strong>${money(value)}</strong>`;
    return `<form class="setting-row fy-policy-row" data-fy-policy="${y.id}"><div class="setting-icon">${icons.building}</div>
      <div class="setting-copy"><strong>FY ${escapeHtml(y.fiscalYear)} ${tag}</strong><span>${escapeHtml(formatDate(y.startsOn))} – ${escapeHtml(formatDate(y.endsOn))}</span></div>
      <label class="fy-policy-field"><span>Annual subscription</span>${input("annualSubscriptionFee",y.annualSubscriptionFee)}</label>
      <label class="fy-policy-field"><span>Annual shares</span>${input("annualShareTarget",y.annualShareTarget)}</label>
      ${editable?`<button type="submit" class="button primary small">Save</button>`:""}</form>`;
  }).join("");
  return `<div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Member financial years</h2><p class="card-subtitle">Targets members see each year. A new year opens automatically on 1 July using the previous year's targets.</p></div>
    ${data.canEdit?`<button type="button" class="button secondary small" data-fy-open-next>Open next year</button>`:""}</div>
    ${data.error?`<p class="form-error">${escapeHtml(data.error)}</p>`:""}${rows||`<div class="empty">No financial years yet.</div>`}</div>`;
}
function executiveSettingsView() {
  return `<div class="settings-grid">${financialYearsCard()}<div class="card setting-card"><div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Executive preferences</h2><p class="card-subtitle">Command-center display and alerts</p></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.bell}</div><div class="setting-copy"><strong>Urgent approval alerts</strong><span>Enabled for large loans, payments, contracts and policies</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.clock}</div><div class="setting-copy"><strong>Meeting reminders</strong><span>Notify 24 hours before executive and board meetings</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.reports}</div><div class="setting-copy"><strong>Weekly performance digest</strong><span>Every Monday at 8:00 AM</span></div>${status("active")}</div></div>
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Authority safeguards</h2><p class="card-subtitle">Read-only policy summary</p></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.shield}</div><div class="setting-copy"><strong>Executive authority level</strong><span>Level 4 - Strategic approvals and organization oversight</span></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.audit}</div><div class="setting-copy"><strong>Decision audit trail</strong><span>Every approval, rejection, comment and reviewer assignment is permanent</span></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.lock}</div><div class="setting-copy"><strong>Operational separation</strong><span>Executive cannot post routine savings, expenses or departmental transactions</span></div></div></div></div>`;
}
function financeDashboardView() {
  const f=state.finance;if(!f)return `<div class="executive-loading">Loading Finance workspace?</div>`;
  const activeTab=state.financeDepartmentTab||"overview";
  if(activeTab==="monthly")return `${welfareTabs(activeTab,"finance")}${monthlyWelfareContent()}`;
  const s=f.stats;
  const historical=f.historicalPeriod;
  const cards=historical?[
    ["Cash & bank at period end",money(s.currentBankBalance),"wallet","finance-bank","Centenary balance when the period closed"],
    ["UAP account",money(s.uapBalance||0),"building","finance-unit-trust","Old Mutual unit trust at period end"],
    ["Total assets",money(s.totalAssets),"building","finance-assets","Everything the company owned"],
    ["Total liabilities",money(s.totalLiabilities),"file","finance-invoices","Everything the company owed"]
  ]:[
    ["Income this month",money(s.monthlyReceipts??s.monthlyIncome),"arrowDown","finance-income","All Centenary receipts this month, including member savings and welfare"],
    ["Expenses this month",money(s.monthlyExpenses),"arrowUp","finance-expenses","All payments out of Centenary this month, including loan disbursements"],
    ["Hosting fee",money(f.hostingFee?.collected||0),"receipt","finance-hosting-fee",`${f.hostingFee?.paidCount||0} paid · ${f.hostingFee?.unpaidCount||0} not paid`],
    ["Annual contribution",money(f.subscriptionProgress?.collected||s.annualSubscriptionsCollected||0),"receipt","finance-income",`${f.subscriptionProgress?.membersPaid||0} paid · ${(f.subscriptionProgress?.activeMembers||0)-(f.subscriptionProgress?.membersPaid||0)} not paid`],
    ["Pending payment requests",String(s.pendingPaymentRequests||0),"approvals","finance-approvals","Payments waiting for approval"]
  ];
  const liveYears=(f.availableFiscalYears||[]).filter(y=>String(y.mode||"live")==="live"||!/FY ended/i.test(String(y.label||"")));
  const yearOptions=(liveYears.length?liveYears:[{key:f.selectedFiscalKey||"live:2027",label:"FY 26/27",year:2027,mode:"live"}]).map(y=>{
    const value=y.key||y.year;
    const selected=(f.selectedFiscalKey||String(f.selectedFiscalYear))===String(value)?"selected":"";
    const label=/26\/27|2026\/27|2027/i.test(String(y.label||""))?"FY 26/27":(y.label||"FY 26/27");
    return `<option value="${escapeHtml(String(value))}" ${selected}>${escapeHtml(label)}</option>`;
  }).join("");
  const hour=new Date().getHours();
  const greeting=hour<12?"morning":hour<17?"afternoon":"evening";
  const firstName=escapeHtml((actor()||"there").split(" ")[0]);
  return `${welfareTabs(activeTab,"finance")}<div class="finance-title-strip finance-welcome-strip"><div><h2>Good ${greeting}, ${firstName}</h2></div><div class="dashboard-year-control"><label>Financial year</label><select data-finance-fy>${yearOptions}</select></div></div>
    ${financeHistoricalSnapshot(f)}
    <div class="exec-stat-grid finance-card-grid cols-${cards.length===3?3:4}">${cards.map((card,index)=>financeStatCard(...card,index)).join("")}</div>
    ${financeSavingsApprovalQueue(f)}
    ${financePendingEntriesWidget(f)}
    ${financeSubscriptionProgressWidget(f)}
    ${financeWelfareStandingSection(f)}
    <div class="finance-dashboard-grid">
      ${financeApprovalWidget(f)}
      ${financeIncomeWidget(f)}
    </div>
    <div class="finance-lower-grid">${financeCashPositionWidget(f)}</div>
    ${financeQuickPanel()}`;
}
function financeWelfareStandingSection(f){
  const standing=f.welfareStanding||{};
  const pool=standing.standingMembers||standing.byMember||[];
  const standingList=pool.filter(x=>!x.excluded&&Number(x.contributedSince||x.currentBalance||x.collected)>0);
  const sinceTotal=Number(standing.collectedSince||standing.grossCollectedSince||0)||standingList.reduce((sum,x)=>sum+Number(x.contributedSince||x.currentBalance||x.collected||0),0);
  const assistancePaid=Number(standing.assistancePaid||standing.historicalAssistancePaid||0);
  const currentStanding=Number(standing.currentStandingAfterAssistance);
  const currentTotal=Number.isFinite(currentStanding)&&currentStanding>=0
    ?currentStanding
    :Math.max(0,sinceTotal-assistancePaid);
  const standingRows=standingList
    .slice()
    .sort((a,b)=>String(a.member||"").localeCompare(String(b.member||"")))
    .map(x=>[
    x.member,
    x.memberNumber||"",
    money(x.contributedSince||x.collected||0),
    money(x.currentBalance??Math.max(0,Number(x.contributedSince||x.collected||0)-(x.historicalShare||0))),
    escapeHtml(x.sinceLabel||"June 2024")
  ]);
  const pending=Number(f.welfareProgress?.pendingRequests??0);
  const open=Boolean(state.welfareStandingOpen?.finance);
  const metrics=[
      executiveModuleMetric("Since June 2024",money(sinceTotal),"violet"),
      executiveModuleMetric("Current welfare standing",money(currentTotal),"green"),
      executiveModuleMetric("Members on standing",standing.membersContributing||standingList.length,"blue")
  ];
  if(pending>0)metrics.push(executiveModuleMetric("Pending requests",pending,"orange"));
  const body=`<div class="exec-module-metrics" style="margin-bottom:14px">
      ${metrics.join("")}
    </div>
    ${executiveRecordTable(`Welfare standing since June 2024 (${standing.membersContributing||standingList.length} members)`,["Member","Number","Welfare","Current balance","Since"],standingRows)}`;
  return welfareStandingReveal("finance","Welfare overview","",body,open);
}
function welfareStandingReveal(key,title,subtitle,body,open){
  return `<section class="welfare-standing-reveal${open?" open":""}">
    <button type="button" class="welfare-standing-toggle${open?" open":""}" data-welfare-standing-toggle="${escapeHtml(key)}" aria-expanded="${open?"true":"false"}">
      <span>${icons.shield||icons.users}</span>
      <div><strong>${escapeHtml(title)}</strong>${subtitle?`<small>${escapeHtml(subtitle)}</small>`:""}</div>
      <em>${open?"Hide":"Show"}</em>
    </button>
    ${open?`<div class="welfare-standing-panel" data-welfare-standing-panel="${escapeHtml(key)}">${body}</div>`:""}
  </section>`;
}
function financeHistoricalSnapshot(f) {
  const s=f.stats||{},org=f.organizationStanding||{};
  const uap=Number(s.uapBalance??org.uapBalance??0);
  const bank=Number(s.currentBankBalance??org.bankBalance??0);
  const loans=Number(s.loansOutstanding??org.loansOutstanding??0);
  const total=Number(s.companyFunds??org.companyFunds??(uap+bank+loans));
  const cards=[
    ["UAP account",money(uap),"building","finance-unit-trust","At rest until this month's profit is entered"],
    ["Centenary bank account",money(bank),"wallet","finance-bank","Company bank live balance"],
    ["Money in loans",money(loans),"loans","credits-active","Principal + interest + penalties remaining"],
    ["Total Company Funds",money(total),"reports","finance-bank","UAP + Centenary + loans + welfare remaining"]
  ];
  return `<section class="finance-snapshot-block"><div class="finance-period-heading"><div><strong>Company positions</strong></div><div class="head-actions"><button class="button secondary small" data-finance-page="finance-unit-trust">${icons.reports}Unit Trust</button><button class="button secondary small" data-finance-page="finance-bank">${icons.building}Bank accounts</button></div></div><div class="exec-stat-grid finance-card-grid cols-4">${cards.map((card,index)=>financeStatCard(...card,index)).join("")}</div></section>`;
}
function financeStatCard(label,value,icon,target,note,index) {
  const colors=["blue","green","violet","orange","red","teal"];
  return `<button type="button" class="exec-stat-card" data-finance-page="${target}" aria-label="Open ${escapeHtml(label)} details" title="Open ${escapeHtml(label)} details"><span class="exec-stat-icon ${colors[index%colors.length]}">${icons[icon]||icons.dashboard}</span><span><small>${label}</small><strong>${value}</strong><em>${note}</em></span><b>&gt;</b></button>`;
}
function financeCanApproveSavings(f=state.finance){
  return f?.access?.canApproveSavings!==false&&state.role!=="Auditor"&&state.user?.role!=="Auditor";
}
function financeCanDeleteSavings(f=state.finance){
  return f?.access?.canDeleteSavings!==false&&state.role!=="Auditor"&&state.user?.role!=="Auditor"&&state.role!=="Member"&&state.user?.role!=="Member";
}
function savingsRequestAmount(row){
  const split=savingsSplitFromText(row.notes||row.description||"");
  const stored=Number(row.savingsAmount||row.amount||0);
  const received=split.received||Number(row.amount||0);
  if(split.welfare>0&&stored>=received-0.5){
    const savings=Math.max(0,received-split.welfare);
    return `${money(savings)}<small class="table-sub">Savings · received ${money(received)} · welfare ${money(split.welfare)}</small>`;
  }
  if(split.welfare>0&&stored>0&&stored<received-0.5){
    return `${money(stored)}<small class="table-sub">Savings · received ${money(received)} · welfare ${money(split.welfare)}</small>`;
  }
  if(row.type==="Savings deposit"&&/welfare already taken this month/i.test(String(row.notes||""))){
    const month=row.createdAt?new Date(row.createdAt).toLocaleDateString("en-GB",{month:"long",timeZone:"Africa/Kampala"}):"this month";
    return `${money(row.amount)}<small class="table-sub">All savings · ${escapeHtml(month)} welfare was already taken</small>`;
  }
  return money(row.amount);
}
function financeIncomeAmountCell(row){
  if(!/member\s*savings|savings deposit/i.test(String(row.category||"")))return money(row.amount);
  const split=savingsSplitFromText(row.description||"");
  const received=Number(row.amount||0);
  const welfare=split.welfare>0&&split.welfare<received?split.welfare:0;
  const savings=Number(row.savingsAmount)>0&&Number(row.savingsAmount)<=received
    ?Number(row.savingsAmount)
    :(split.savings>0&&split.savings<=received?split.savings:(welfare?Math.max(0,received-welfare):received));
  if(welfare>0)return `${money(received)}<small class="table-sub">On Centenary · savings ${money(savings)} · welfare ${money(welfare)}</small>`;
  return `${money(received)}<small class="table-sub">On Centenary</small>`;
}
function financeSavingsApprovalQueue(f){
  const rows=(f.savingsRequests||f.pendingSavings||[]).filter(x=>x.status!=="voided");
  if(!rows.length)return "";
  const canApprove=financeCanApproveSavings(f);
  const canDelete=financeCanDeleteSavings(f);
  const waiting=rows.filter(x=>["pending","pending_finance_review"].includes(x.status)).length;
  return `<section class="finance-panel finance-entry-review"><div class="finance-panel-head"><div><h3>Member savings requests</h3><p>Approve to post the full receipt to Centenary as savings only. Welfare is recorded separately under Income → Welfare contributions.</p></div><strong>${waiting} waiting</strong></div>
    <div class="finance-voucher-list">${rows.map(x=>{
      const open=["pending","pending_finance_review"].includes(x.status);
      const label=["completed","verified","approved"].includes(x.status)?"approved":x.status;
      return `<article><div class="finance-voucher-main"><span>${escapeHtml(x.reference)} · Member savings</span><h3>${escapeHtml(x.member||"Member")}</h3><p>${escapeHtml(x.memberNumber||"")} · ${escapeHtml(x.method||"")} · ${escapeHtml(x.paymentReference||"No payment reference")}</p><small>${x.createdAt?new Date(x.createdAt).toLocaleString():""} · ${escapeHtml(x.submittedBy||"Member submission")}</small></div><div class="finance-voucher-value"><strong>${savingsRequestAmount(x)}</strong>${status(label)}</div><div class="finance-voucher-actions">${x.hasEvidence?`<a class="button small secondary" href="/api/transactions/${x.id}/evidence" target="_blank">Receipt</a>`:""}${open&&canApprove?`<button type="button" class="approve" data-finance-savings-review="${x.id}" data-decision="approve">Approve</button><button type="button" class="reject" data-finance-savings-review="${x.id}" data-decision="reject">Reject</button>`:""}${canDelete?`<button type="button" class="reject" data-finance-savings-delete="${x.id}">Delete</button>`:""}</div></article>`;
    }).join("")}</div></section>`;
}
function financePendingEntriesWidget(f) {
  const rows=(f.pendingEntries||f.entries||[]).filter(x=>x.status==="pending_finance_review");
  if(!rows.length)return "";
  const accountOptions=(f.accounts||[]).map(a=>`<option value="${a.id}">${escapeHtml(a.accountName)} (${money(a.balance)})</option>`).join("");
  return `<section class="finance-panel finance-entry-review"><div class="finance-panel-head"><div><h3>Payments awaiting Finance verification</h3><p>Welfare, investment and subscription receipts that must be posted to an account</p></div><strong>${rows.length} waiting</strong></div>
    <div class="finance-voucher-list">${rows.map(x=>`<article><div class="finance-voucher-main"><span>${escapeHtml(x.reference)} · ${escapeHtml(x.entryType||"")}</span><h3>${escapeHtml(x.category||"Payment")}</h3><p>${escapeHtml(x.description||"")} · ${escapeHtml(x.counterparty||"—")}</p><small>${x.transactionDate?new Date(x.transactionDate).toLocaleDateString():""} · ${escapeHtml(x.recordedBy||"")}</small></div><div class="finance-voucher-value"><strong>${money(x.amount)}</strong>${status(x.status)}</div><div class="finance-voucher-actions">${f.access?.canApprove?`<select data-finance-entry-account="${x.id}"><option value="">Post to account…</option>${accountOptions}</select><button class="approve" data-finance-entry-review="${x.id}" data-decision="approve">Verify &amp; post</button><button class="reject" data-finance-entry-review="${x.id}" data-decision="reject">Reject</button>`:`<span class="maker-checker-note">Awaiting Finance approver</span>`}</div></article>`).join("")}</div></section>`;
}
function financeSubscriptionProgressWidget(f){
  const s=f.subscriptionProgress;if(!s)return "";
  const percent=Number(s.percent||0);
  return `<section class="finance-panel finance-subscription-progress">
    <button type="button" class="finance-subscription-bar" data-finance-subscriptions>
      <div class="finance-panel-head"><div><h3>Total annual subscriptions</h3><p>${escapeHtml(s.fiscalYear||"Current year")} · ${s.membersPaid||0} of ${s.activeMembers||0} members paid</p></div><strong>${percent}%</strong></div>
      <div class="finance-subscription-track"><em style="width:${percent}%"></em></div>
      <div class="finance-subscription-meta"><span>${money(s.collected)} collected</span><span>${money(s.expected)} expected</span><span>Click to view members by date</span></div>
    </button>
  </section>`;
}
function financeWelfareProgressWidget(f){
  const w=f.welfareProgress;if(!w)return "";
  const standing=f.welfareStanding||{};
  const percent=Number(w.percent||0);
  const newRows=(standing.newMembers||[]).slice(0,6).map(m=>`<tr><td><strong>${escapeHtml(m.member)}</strong><small>${escapeHtml(m.memberNumber||"")}${m.isNewMember?" · new":""}</small></td><td>${m.joinedAt?new Date(m.joinedAt).toLocaleDateString("en-GB"):"—"}</td><td>${money(m.collected)}</td><td>${money(m.savingsBalance||0)}</td><td>${escapeHtml(m.sinceLabel||"—")}</td></tr>`).join("")
    ||`<tr><td colspan="5"><div class="member-empty">No new-member welfare rows yet.</div></td></tr>`;
  return `<section class="finance-panel finance-subscription-progress">
    <div class="finance-subscription-bar">
      <div class="finance-panel-head"><div><h3>Monthly welfare contributions</h3><p>${escapeHtml(w.periodLabel||"This month")} · ${money(w.perMember)} available for manual deduction from savings · ${(w.dueMembers||[]).length} not yet recorded</p></div><strong>${percent}%</strong></div>
      <div class="finance-subscription-track"><em style="width:${percent}%"></em></div>
      <div class="finance-subscription-meta"><span>${money(w.collected)} collected</span><span>${money(w.expected)} expected</span><span>${w.membersPaid||0} of ${w.activeMembers||0} members</span></div>
    </div>
  </section>
  <section class="finance-panel finance-welfare-standing">
    <div class="finance-panel-head"><div><h3>Welfare savings since June 2024</h3><p>${escapeHtml(standing.note||"Remaining standing after historical burial and wedding payouts. Vicent holds UGX 50,000 since July 2026.")}</p></div><strong>${money(standing.collectedSince||0)}</strong></div>
    <div class="finance-subscription-meta" style="margin-bottom:12px"><span>${standing.membersContributing||0} members on standing</span><span>${money(standing.standardMemberTarget||0)} each</span><span>Vicent since July 2026</span></div>
    <div class="table-scroll"><table class="finance-compact-table"><thead><tr><th>New / recent member</th><th>Joined</th><th>Welfare collected</th><th>Personal savings</th><th>Since</th></tr></thead><tbody>${newRows}</tbody></table></div>
  </section>`;
}
function openFinanceSubscriptionMembers(){
  const s=state.finance?.subscriptionProgress;if(!s)return toast("Subscription progress is not available.");
  const payments=(s.payments||[]).slice().sort((a,b)=>new Date(b.verifiedAt||b.paidAt||0)-new Date(a.verifiedAt||a.paidAt||0));
  const rows=payments.map(p=>`<tr><td><strong>${escapeHtml(p.member)}</strong><small>${escapeHtml(p.memberNumber||"")}</small></td><td>${escapeHtml(p.reference)}</td><td>${money(p.amount)}</td><td>${p.verifiedAt||p.paidAt?new Date(p.verifiedAt||p.paidAt).toLocaleString():"—"}</td></tr>`).join("")||`<tr><td colspan="4"><div class="member-empty">No annual subscription payments verified yet.</div></td></tr>`;
  closeModal();
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>Annual subscription payments</h2><p>${money(s.collected)} collected of ${money(s.expected)} · fee ${money(s.fee)} per member · ${payments.length} paid</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="finance-subscription-detail"><div class="table-scroll"><table><thead><tr><th>Member</th><th>Reference</th><th>Amount</th><th>Paid / verified</th></tr></thead><tbody>${rows}</tbody></table></div></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.getElementById("modal-backdrop")?.addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
}
async function reviewFinanceSavings(id,decision){
  if(!financeCanApproveSavings())return toast("Auditors cannot approve savings.");
  let comment="";
  if(decision==="reject"){
    comment=await promptDialog("Reason for rejecting this savings submission:","");
    if(comment===null)return;
    comment=String(comment).trim()||"Rejected";
  }else if(!await confirmDialog("Approve this savings submission? The full amount posts to Centenary as savings only."))return;
  try{
    const result=await api(`/api/finance/savings/${id}/review`,{method:"POST",body:JSON.stringify({decision,comment})});
    closeModal();
    if(state.page?.startsWith("credits"))await refreshCredits();
    else state.finance=await api("/api/finance/command-center");
    render();
    toast(result.message||(decision==="approve"?"Savings approved and posted to Centenary.":"Savings submission rejected."));
  }catch(error){toast(error.message||"Could not update this savings request.");}
}
async function deleteFinanceSavings(id){
  if(!financeCanDeleteSavings())return toast("You cannot delete this request.");
  if(!await confirmDialog("Delete this request? It will be removed from Finance approvals and from the member's requests. If already approved, its Centenary receipt and savings deposit will be reversed."))return;
  try{
    const result=await api(`/api/finance/savings/${id}`,{method:"DELETE"});
    closeModal();
    if(state.page?.startsWith("credits"))await refreshCredits();
    if(state.finance)state.finance=await api("/api/finance/command-center");
    render();
    toast(result.message||"Request deleted.");
  }catch(error){toast(error.message||"Could not delete this request.");}
}
async function reviewFinanceEntry(id,decision){
  if(!state.finance?.access?.canApprove)return toast("Finance approval authority is required.");
  const accountSelect=document.querySelector(`[data-finance-entry-account="${id}"]`);
  const accountId=accountSelect?Number(accountSelect.value):null;
  if(decision==="approve"&&!accountId)return toast("Choose the Finance account that received or paid this amount.");
  let comment="";
  if(decision==="reject"){comment=await promptDialog("Reason for rejecting this payment verification:","");if(comment===null)return;}
  else if(!await confirmDialog("Verify and post this payment to the selected account?"))return;
  try{
    await api(`/api/finance/entries/${id}/review`,{method:"POST",body:JSON.stringify({decision,accountId,comment})});
    state.finance=await api("/api/finance/command-center");
    render();
    toast(decision==="approve"?"Payment verified and posted to the selected account.":"Payment verification rejected.");
  }catch(error){toast(error.message);}
}
function financeMonthSortKey(row){
  if(row.monthKey)return String(row.monthKey);
  const map={Jan:"01",Feb:"02",Mar:"03",Apr:"04",May:"05",Jun:"06",Jul:"07",Aug:"08",Sep:"09",Oct:"10",Nov:"11",Dec:"12"};
  const label=String(row.month||"").slice(0,3);
  return map[label]||"99";
}
function financeShortText(value,limit=72){
  const text=String(value||"").replace(/\s+/g," ").trim();
  if(!text)return "—";
  return text.length>limit?`${escapeHtml(text.slice(0,limit-1))}…`:`${escapeHtml(text)}`;
}
function financeRevenueGraph(f) {
  const months=[...(f.monthly||[])].sort((a,b)=>financeMonthSortKey(a).localeCompare(financeMonthSortKey(b)));
  const max=Math.max(...months.flatMap(row=>[Number(row.income||0),Number(row.expenses||0)]),1);
  return `<section class="finance-panel finance-revenue"><div class="finance-panel-head"><div><h3>Revenue vs Expenses</h3><p>Monthly income, expenses and net position</p></div><button data-finance-page="finance-analytics">View analytics &gt;</button></div>
    <div class="finance-summary-row"><span>Income<strong class="positive">${money(f.stats.monthlyReceipts??f.stats.monthlyIncome)}</strong></span><span>Expenses<strong class="negative">${money(f.stats.monthlyExpenses)}</strong></span><span>Net position<strong>${money((f.stats.monthlyReceipts??f.stats.monthlyIncome)-f.stats.monthlyExpenses)}</strong></span></div>
    <div class="finance-chart">${months.length?months.map(row=>`<div><div><i class="income" style="height:${Math.max(3,(Number(row.income||0)/max)*100)}%"></i><i class="expense" style="height:${Math.max(Number(row.expenses||0)?3:0,(Number(row.expenses||0)/max)*100)}%"></i></div><span>${escapeHtml(row.month)}</span></div>`).join(""):`<div class="exec-empty">No financial history recorded yet.</div>`}</div><div class="exec-legend"><span><i class="income"></i>Income</span><span><i class="expense"></i>Expenses</span></div></section>`;
}
function financeBudgetWidget(f) {
  return `<section class="finance-panel finance-budget-widget"><div class="finance-panel-head"><div><h3>Budget Utilization by Department</h3><p>FY 2026 approved budgets</p></div><button data-finance-page="finance-budgets">View all ></button></div>
    <div class="finance-budget-table"><div class="head"><span>Department</span><span>Budget</span><span>Used</span><span>Utilization</span></div>${f.budgets.map(b=>`<div><strong>${b.department}</strong><span>${money(b.allocated)}</span><span>${money(b.used)}</span><span><i class="${b.utilization>=100?"danger":b.utilization>=80?"warning":""}" style="width:${Math.min(b.utilization,100)}%"></i><b>${b.utilization}%</b></span></div>`).join("")}</div></section>`;
}
function financeApprovalActions(v,compact=false) {
  if(v.status!=="finance_review"||!state.finance.access.canApprove)return "";
  if(Number(v.requestedById)===Number(state.user.id))return `<span class="maker-checker-note" title="A different authorized Finance user must review this request">Created by you - awaiting another approver</span>`;
  return compact?`<button data-finance-voucher="${v.id}" data-decision="approve">Approve</button>`:`<button class="approve" data-finance-voucher="${v.id}" data-decision="approve">Approve</button><button class="return" data-finance-voucher="${v.id}" data-decision="return">Return</button><button class="reject" data-finance-voucher="${v.id}" data-decision="reject">Reject</button>`;
}
function financeApprovalWidget(f) {
  const items=f.vouchers.filter(v=>v.status==="finance_review").slice(0,5);
  return `<section class="finance-panel finance-approvals-panel"><div class="finance-panel-head"><div><h3>Payment Approvals</h3></div><button data-finance-page="finance-approvals">View all ></button></div>
    <div class="finance-approval-list">${items.map(item=>`<div><span>${icons.file}</span><div><strong>${item.voucherNumber}</strong><small>${item.supplier} - ${item.category}</small></div><b>${money(item.amount)}</b>${financeApprovalActions(item,true)}</div>`).join("")||`<div class="exec-empty">No vouchers await Finance review.</div>`}</div></section>`;
}
function financeCashPositionWidget(f) {
  const c=f.cashPosition||{},available=Number(c.bankBalance||0)+Number(c.cashBalance||0)+Number(c.pettyCash||0);
  const liquidityTotal=available+Number(c.restrictedFunds||0),liquidity=liquidityTotal?Math.round(Number(c.availableFunds||0)/liquidityTotal*100):0;
  const items=[
    ["Centenary bank",c.bankBalance],
    ["UAP account",c.uapBalance||0],
    ["Money in loans",c.loansOutstanding||0],
    ["Total company funds",c.companyFunds||((Number(c.bankBalance||0)+Number(c.uapBalance||0)+Number(c.loansOutstanding||0)))],
    ["Available bank/cash",c.availableFunds]
  ];
  return `<section class="finance-panel finance-cash-strip"><div class="finance-panel-head"><div><h3>Company funds position</h3></div><button data-finance-page="finance-unit-trust">Open UAP ></button></div>
    <div class="finance-position-grid finance-position-strip">${items.map(([label,value])=>`<div><span>${label}</span><strong>${money(value)}</strong></div>`).join("")}</div>
    ${progress("Available liquidity",`${liquidity}%`,liquidity,"lime")}</section>`;
}
function financeIncomeWidget(f) {
  const sources=[...(f.incomeBySource||[])].sort((a,b)=>Number(b.amount||0)-Number(a.amount||0));
  const max=Math.max(...sources.map(x=>Number(x.amount||0)),1);
  return `<section class="finance-panel finance-income-panel"><div class="finance-panel-head"><div><h3>Income by Source</h3></div><button data-finance-page="finance-income">Income ledger ></button></div>
    <div class="finance-category-list">${sources.length?sources.map(x=>`<div><span title="${escapeHtml(x.label)}">${escapeHtml(x.label)}</span><i><b style="width:${Number(x.amount||0)/max*100}%"></b></i><strong>${money(x.amount)}</strong></div>`).join(""):`<div class="exec-empty">No income posted yet.</div>`}</div></section>`;
}
function financeExpenseWidget(f) {
  const cats=[...(f.expensesByCategory||[])].sort((a,b)=>Number(b.amount||0)-Number(a.amount||0));
  const max=Math.max(...cats.map(x=>Number(x.amount||0)),1);
  return `<section class="finance-panel finance-expense-panel"><div class="finance-panel-head"><div><h3>Expenses by Category</h3></div><button data-finance-page="finance-expenses">Expense ledger ></button></div>
    <div class="finance-category-list expenses">${cats.length?cats.map(x=>`<div><span title="${escapeHtml(x.label)}">${escapeHtml(x.label)}</span><i><b style="width:${Number(x.amount||0)/max*100}%"></b></i><strong>${money(x.amount)}</strong></div>`).join(""):`<div class="exec-empty">No expenses posted yet.</div>`}</div></section>`;
}
function financeRecentTransactionsWidget(f) {
  const rows=(f.entries||[]).slice(0,8);
  return `<section class="finance-panel finance-recent-panel"><div class="finance-panel-head"><div><h3>Recent Transactions</h3></div><button data-finance-page="finance-cashbook">View all ></button></div>
    <div class="table-scroll"><table class="finance-compact-table"><thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Category</th><th>Amount</th><th>Status</th></tr></thead><tbody>${rows.length?rows.map(x=>`<tr><td>${formatLedgerDate(x.transactionDate)}</td><td>${status(x.entryType==="income"?"receipt":x.entryType==="transfer"?"transfer":"payment")}</td><td title="${escapeHtml(x.description||"")}"><span class="finance-desc-clip">${financeShortText(x.description,64)}</span></td><td>${escapeHtml(x.category||"—")}</td><td class="cell-main">${money(x.amount)}</td><td>${status(x.status)}</td></tr>`).join(""):`<tr><td colspan="6"><div class="exec-empty">No transactions yet.</div></td></tr>`}</tbody></table></div></section>`;
}
function financeDepartmentSpendingWidget(f) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Department Spending</h3></div><button data-finance-page="finance-budgets">Budgets &gt;</button></div><div class="finance-spending-list">${[...f.budgets].sort((a,b)=>b.used-a.used).map(b=>`<div><div><span>${b.department}</span><strong>${money(b.used)}</strong></div><div class="exec-track"><i class="${b.utilization>=100?"low":b.utilization>=80?"watch":""}" style="width:${Math.min(100,b.utilization)}%"></i></div><small>${b.utilization}% of ${money(b.allocated)}</small></div>`).join("")}</div></section>`;
}
function financeNotificationsWidget(f) {
  const notes=f.notifications||[];
  return `<section class="finance-panel finance-notes-panel"><div class="finance-panel-head"><div><h3>Notifications</h3></div></div><div class="finance-notifications">${notes.length?notes.map(n=>`<div class="${n.level}"><span>${n.level==="success"?icons.check:icons.info}</span><strong>${escapeHtml(n.title)}</strong><time>${relativeTime(n.createdAt||n.time)}</time></div>`).join(""):`<div class="exec-empty">No finance alerts right now.</div>`}</div></section>`;
}
function financeQuickPanel() {
  return `<div class="exec-floating"><button class="exec-fab finance-fab" data-action="finance-quick">${icons.plus}<span>Quick Actions</span></button>${state.financeQuickOpen?`<div class="exec-quick-menu">
    <button data-finance-modal="income">${icons.arrowDown}Record income</button><button data-finance-modal="expense">${icons.arrowUp}Expense request</button>
    <button data-finance-page="finance-approvals">${icons.approvals}Review vouchers</button><button data-finance-modal="invoice">${icons.file}Record invoice</button>
    <button data-finance-report="Financial Statement">${icons.reports}Generate report</button><button data-finance-page="finance-bank">${icons.building}Reconcile bank</button></div>`:""}</div>`;
}
function hostingFeeRosterView(source="finance") {
  const standing=(source==="executive"?state.executive?.hostingFee:state.finance?.hostingFee)||state.executive?.hostingFee||state.finance?.hostingFee||{members:[],collected:0,expected:50000,paidCount:0,unpaidCount:0,partialCount:0};
  const members=standing.members||[];
  const paid=members.filter(x=>x.status==="paid"||x.status==="partial");
  const unpaid=members.filter(x=>x.status==="unpaid");
  const date=value=>value?new Date(value).toLocaleDateString("en-GB"):"—";
  const paidRows=paid.map(x=>[x.name,x.memberNumber||"",money(x.paid),date(x.lastPaidOn),x.receiptNumber||"—",status(x.status)]);
  const unpaidRows=unpaid.map(x=>[x.name,x.memberNumber||"",money(x.expected||standing.expected||50000),"Not paid"]);
  const note=standing.reminderActive
    ?`Hosting fee of ${money(standing.expected||50000)} is due for ${escapeHtml(standing.meetingLabel||"the upcoming meeting")}. Every member pays, including the host. Record payments from Finance → Income → Hosting fee.`
    :`No hosting fee is due until Executive schedules the next meeting. Last sitting: 30 October 2026 at Banumba Francis's place. Every member pays hosting fee, including the host.`;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Collected",money(standing.collected||0),"green")}${executiveModuleMetric("Paid",standing.paidCount||paid.filter(x=>x.status==="paid").length,"blue")}${executiveModuleMetric("Not paid",standing.reminderActive?standing.unpaidCount||unpaid.length:0,"orange")}${executiveModuleMetric("Expected each",money(standing.expected||50000),"violet")}</div>
    <p class="exec-report-preview-note">${note}</p>
    ${standing.reminderActive?`${financeDataTable("Members who have paid",["Member","Number","Amount","Date","Receipt","Status"],paidRows)}
    ${financeDataTable("Members who have not paid",["Member","Number","Expected","Status"],unpaidRows)}`:`<div class="exec-empty">Hosting is collected when a member hosts a meeting. Schedule the next meeting to open a new hosting fee round.</div>`}`;
}
function financeIncomeView() {
  const f=state.finance;
  const rows=f.entries.filter(x=>x.entryType==="income"&&!/management accounts import/i.test(x.paymentMethod||""));
  const topSource=[...(f.incomeBySource||[])].sort((a,b)=>b.amount-a.amount)[0];
  const canDelete=f.access?.canDeleteIncome!==false&&state.role!=="Auditor"&&state.user?.role!=="Auditor";
  return `<div class="exec-module-metrics">${executiveModuleMetric("Today",money(f.stats.receiptsToday??f.stats.incomeToday),"green")}${executiveModuleMetric("This month",money(f.stats.monthlyReceipts??f.stats.monthlyIncome),"blue")}${executiveModuleMetric("Receipts",rows.length,"violet")}${executiveModuleMetric("Top source",topSource?topSource.label:"—","orange")}</div>
    <p class="exec-report-preview-note">Every receipt posts to the Centenary bank account. Savings, welfare, hosting, shares and annual contribution are recorded as their own categories. Dates show as DD/MM/YYYY. Deleting a receipt takes that amount back off Centenary.</p>
    ${financeIncomeWidget(f)}${financeDataTable("Income ledger",["Receipt","Date","Payer / Organization","Category","Method","Amount","Status",...(canDelete?["Actions"]:[])],rows.map(x=>[x.receiptNumber||x.reference,formatLedgerDate(x.transactionDate),x.counterparty||"?",x.category,x.paymentMethod||"?",financeIncomeAmountCell(x),status(x.status),...(canDelete?[`<button type="button" class="danger-action" data-finance-income-delete="${x.id}">Delete</button>`]:[])]))}`;
}
function financeExpensesView() {
  const f=state.finance,rows=f.entries.filter(x=>x.entryType==="expense"&&!/management accounts import/i.test(x.paymentMethod||""));
  return `<div class="exec-module-metrics">${executiveModuleMetric("Today",money(f.stats.expensesToday),"red")}${executiveModuleMetric("This month",money(f.stats.monthlyExpenses),"orange")}${executiveModuleMetric("Pending requests",f.stats.pendingPaymentRequests,"blue")}${executiveModuleMetric("Outstanding",money(f.stats.outstandingPayments),"violet")}</div>${financeExpenseWidget(f)}${financeDataTable("Completed organization expenses",["Voucher","Date","Supplier","Category","Budget line","Method","Amount"],rows.map(x=>[x.voucherNumber||x.reference,new Date(x.transactionDate).toLocaleDateString(),x.counterparty||"?",x.category,x.budgetLine||"?",x.paymentMethod||"?",money(x.amount)]))}`;
}
function financeVouchersView() {
  const f=state.finance;
  const actionable=new Set(["finance_review","executive_approval","finance_approved","executive_approved","returned_for_correction"]);
  const open=(f.vouchers||[]).filter(v=>actionable.has(v.status));
  const queues=`${financeSavingsApprovalQueue(f)}${financeInvestmentAnalysisQueue(f)}${financePendingEntriesWidget(f)}`;
  if(!open.length&&!queues)return `<div class="exec-empty exec-approval-empty"><strong>Nothing waiting in Finance</strong><p>Member savings to post, expenses to approve, and investment analyses appear here.</p></div>`;
  const chips=["finance_review","executive_approval","finance_approved","executive_approved","returned_for_correction"].map(value=>{
    const count=open.filter(v=>v.status===value).length;
    return count?`<span>${value.replaceAll("_"," ")} <b>${count}</b></span>`:"";
  }).join("");
  return `${queues}${open.length?`${chips?`<div class="finance-voucher-filters">${chips}</div>`:""}
    <div class="finance-voucher-list">${open.map(v=>`<article><div class="finance-voucher-main"><span>${v.voucherNumber} - ${v.department}</span><h3>${v.supplier}</h3><p>${v.description} - ${v.category}${v.budgetLine?` - ${v.budgetLine}`:""}</p><small>Requested by ${v.requestedBy}${v.reviewedBy?` - Reviewed by ${v.reviewedBy}`:""}</small></div><div class="finance-voucher-value"><strong>${money(v.amount)}</strong>${status(v.status)}</div><div class="finance-voucher-actions">${financeApprovalActions(v)}${["executive_approved"].includes(v.status)?`<button class="process" data-finance-process="${v.id}">Process payment</button>`:""}<button data-finance-voucher-detail="${v.id}">Details</button></div></article>`).join("")}</div>`:""}`;
}
function financeInvestmentAnalysisQueue(f){
  const items=f.investmentAnalyses||[];
  if(!items.length)return "";
  return `<section class="finance-panel finance-analysis-queue"><div class="finance-panel-head"><div><h3>Investment analysis</h3><p>Review before a proposal goes to Executive</p></div><strong>${items.length} waiting</strong></div>${items.map(p=>`<article><div><span>${p.reference} - ${escapeHtml(p.category)}</span><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p><small>Submitted by ${escapeHtml(p.createdBy)} - Risk: ${escapeHtml(p.riskAssessment)}</small></div><div><strong>${money(p.estimatedCost)}</strong><small>Expected revenue ${money(p.expectedRevenue)} - ROI ${p.expectedRoi}%</small>${p.supportingDocument?`<a href="${p.supportingDocument}" target="_blank">${icons.file} Evidence</a>`:""}</div><div class="record-actions"><button data-finance-investment="${p.id}" data-decision="approve">Approve analysis</button><button data-finance-investment="${p.id}" data-decision="more_information">More information</button><button class="danger-action" data-finance-investment="${p.id}" data-decision="reject">Reject</button></div></article>`).join("")}</section>`;
}
async function financeInvestmentDecision(id,decision){
  let analysis="",recommendation="";
  if(decision==="approve"){
    if(!await confirmDialog("Approve this financial analysis and send the proposal to Executive?"))return;
    analysis="Financial analysis reviewed and accepted.";
    recommendation="Financially viable and recommended for Executive review.";
  }else{
    const reason=await promptDialog(decision==="more_information"?"What additional information is required?":"Reason for rejecting:","");
    if(reason===null)return;
    if(!String(reason).trim())return toast("A reason is required.");
    analysis=String(reason).trim();
    recommendation=decision==="more_information"?"More information required before Finance can recommend.":analysis;
  }
  try{
    const result=await api(`/api/finance/investment-proposals/${id}/review`,{method:"POST",body:JSON.stringify({decision,analysis,recommendation})});
    state.finance=await api("/api/finance/command-center");render();
    toast(result.status==="executive_approval"?"Finance analysis completed; proposal sent to Executive.":"Finance decision recorded.");
  }catch(error){toast(error.message);}
}
function financeReceiptsView() {
  const rows=state.finance.entries.filter(x=>x.entryType==="income");
  return financeDataTable("Issued organization receipts",["Receipt number","Date","Received from","Category","Method","Amount","Actions"],rows.map(x=>[x.receiptNumber||x.reference,formatLedgerDate(x.transactionDate),x.counterparty||"?",x.category,x.paymentMethod||"?",money(x.amount),`<button class="button small secondary" data-finance-receipt="${x.id}">Download receipt</button>`]));
}
function financeInvoicesView() {
  const f=state.finance;
  const invoices=f.invoices||[];
  return `<div class="exec-module-metrics">${executiveModuleMetric("Total liabilities",money(f.stats?.totalLiabilities||0),"red")}${executiveModuleMetric("Unpaid",invoices.filter(i=>i.status==="unpaid").length,"orange")}${executiveModuleMetric("Overdue",invoices.filter(i=>new Date(i.dueDate)<new Date()&&i.status!=="paid").length,"red")}${executiveModuleMetric("Part paid",invoices.filter(i=>i.status==="part_paid").length,"blue")}</div>${financeDataTable("Supplier invoices",["Invoice","Supplier","Description","Invoice date","Due date","Amount","Status"],invoices.map(i=>[i.invoiceNumber,i.supplier,i.description,new Date(i.invoiceDate).toLocaleDateString(),new Date(i.dueDate).toLocaleDateString(),money(i.amount),status(i.status)]))}`;
}
function financeBudgetsView() {
  const f=state.finance;
  const canEdit=Boolean(f.access?.canEdit||f.access?.canCreate);
  return `<div class="finance-budget-cards">${f.budgets.map(b=>`<article class="${b.utilization>=100?"danger":b.utilization>=80?"warning":""}"><div><span>${b.department}</span></div><h3>${money(b.allocated)}</h3><p>Used ${money(b.used)} - Remaining ${money(b.remaining)}</p>${progress("Budget utilization",`${b.utilization}%`,Math.min(100,b.utilization),b.utilization>=90?"amber":"lime")}<small>${b.utilization>=100?"Budget exceeded — spending must stop":b.utilization>=90?"Critical: 90% threshold reached":b.utilization>=80?"Warning: 80% threshold reached":"Within approved budget"}</small>${canEdit?`<div class="finance-account-actions"><button class="danger-action" data-finance-budget-delete="${b.id}">Delete budget</button></div>`:""}</article>`).join("")||`<div class="exec-empty">No department budgets for this period.</div>`}</div>`;
}
function canFinanceEditAccounts(){
  if(state.role==="Auditor"||state.user?.role==="Auditor"||state.role==="Member")return false;
  return Boolean(state.finance?.access?.canEdit||state.finance?.access?.canCreate);
}
function financeBankView() {
  const f=state.finance;
  const shellZero=new Set(["GL-4101","GL-4102","GL-4103","GL-4105"]);
  const accounts=(f.accounts||[]).filter(a=>{
    if(a.accountCode==="GL-4104"||a.accountCode==="GL-4500")return true;
    if(shellZero.has(a.accountCode)&&Number(a.balance)<=0)return false;
    return Number(a.balance)>0;
  });
  const historical=Boolean(f.historicalPeriod);
  const canEdit=canFinanceEditAccounts();
  const welfareOnBank=Number(f.cashPosition?.welfareOnCentenaryThisMonth||f.welfareProgress?.collected||0);
  const welfareLabel=f.cashPosition?.welfareMonthLabel||f.welfareProgress?.periodLabel||"This month";
  const centenaryRows=(f.entries||[]).filter(x=>x.entryType==="income"&&["completed","approved"].includes(x.status)&&/member\s*savings/i.test(x.category||"")).slice(0,12);
  return `${canEdit&&!historical?`<div class="module-actions" style="margin-bottom:14px"><button class="button primary" data-finance-modal="transfer-uap">${icons.arrowUp||icons.wallet}Transfer to UAP</button><button class="button secondary" data-finance-modal="withdraw-uap">${icons.withdraw}Withdraw from UAP</button><button class="button secondary" data-finance-page="finance-unit-trust">${icons.reports}Open UAP</button></div>`:`<div class="module-actions" style="margin-bottom:14px"><button class="button secondary" data-finance-page="finance-unit-trust">${icons.reports}Open UAP</button></div>`}
  <p class="exec-report-preview-note">Member savings receipts are posted in full to savings and Centenary. An authorized officer may separately deduct UGX 25,000 from savings once for a selected month. That is an internal transfer, not another Centenary receipt.</p>
  <div class="exec-module-metrics" style="margin-bottom:14px">${executiveModuleMetric("Centenary bank",money(f.stats?.currentBankBalance||f.cashPosition?.bankBalance||0),"green")}${executiveModuleMetric(`${welfareLabel} welfare in Centenary`,money(welfareOnBank),"blue")}${executiveModuleMetric("UAP account",money(f.stats?.uapBalance||f.cashPosition?.uapBalance||0),"violet")}${executiveModuleMetric("Money in loans",money(f.stats?.loansOutstanding||f.cashPosition?.loansOutstanding||0),"orange")}</div>
  <div class="finance-account-grid">${accounts.map(a=>{
    const isCentenary=a.accountCode==="GL-4104";
    const isUap=a.accountCode==="GL-4500";
    const actions=historical
      ?`<span class="status pending">Historical statement</span>`
      :`${isUap?`<button data-finance-page="finance-unit-trust">Open UAP</button>`:""}${canEdit&&a.accountType==="bank"?`<button data-finance-reconcile="${a.id}">Reconcile</button>`:""}${canEdit?`<button data-finance-account-edit="${a.id}">${isCentenary||isUap?"Edit balance":"Edit"}</button>`:""}${canEdit&&!isCentenary&&!isUap?`<button class="danger-action" data-finance-account-delete="${a.id}">Delete</button>`:""}${!canEdit?`<span class="status pending">Finance only</span>`:""}`;
    return `<article><div><span>${icons[a.accountType==="bank"||isUap?"building":"wallet"]}</span><div><small>${isUap?"Unit Trust (UAP)":isCentenary?"Centenary bank":(a.accountType||"account").replaceAll("_"," ")}</small><h3>${isUap?"UAP account":isCentenary?"Centenary bank account":a.accountName}</h3><p>${a.bankName||"Organization cash"} ${a.accountNumber||""}</p></div></div><strong>${money(a.balance)}</strong><small>${isCentenary?`Includes ${welfareLabel.toLowerCase()} welfare share ${money(welfareOnBank)} from member deposits`:isUap?`Live book. Edit like Centenary. It does not move until you record interest.`:`Opening balance: ${money(a.openingBalance||0)} - ${a.openingBalanceDate?formatLedgerDate(a.openingBalanceDate):"Date unavailable"}`}</small><small>${historical?`Statement period: ${f.selectedFiscalLabel||f.selectedFiscalYear}`:`Last reconciled: ${a.lastReconciledAt?formatLedgerDate(a.lastReconciledAt):"Never"}`}</small><div class="finance-account-actions">${actions}</div></article>`;
  }).join("")||`<div class="exec-empty">No funded accounts yet.</div>`}</div>
  ${historical?"":`${financeCashPositionWidget(f)}${financeDataTable("Recent Centenary member receipts",["Receipt","Date","Member","On Centenary","Split"],centenaryRows.map(x=>{const split=savingsSplitFromText(x.description||"");const welfare=split.welfare||0;const savings=Number(x.savingsAmount)>0?Number(x.savingsAmount):Math.max(0,Number(x.amount||0)-welfare);return [x.receiptNumber||x.reference,formatLedgerDate(x.transactionDate),escapeHtml(x.counterparty||"—"),money(x.amount),welfare?`Savings ${money(savings)} · welfare ${money(welfare)}`:"Full amount savings"];}))}`}`;
}
async function loadFinanceUnitTrust(month){
  const q=month?`?month=${encodeURIComponent(month)}`:"";
  state.unitTrust=await api(`/api/finance/unit-trust${q}`);
  state.unitTrustError=null;
  return state.unitTrust;
}
function financeUnitTrustMetric(label,value,note,color){
  return `<div class="exec-module-metric ${color}"><small>${label}</small><strong>${value}</strong><span>${note||"Live position"}</span></div>`;
}
function uapMonthName(month){
  return month?new Date(`${month}-01T00:00:00`).toLocaleDateString("en-GB",{month:"long",year:"numeric"}):"";
}
function uapNextMonth(month){
  if(!month)return null;
  const [y,m]=month.split("-").map(Number);
  return m===12?`${y+1}-01`:`${y}-${String(m+1).padStart(2,"0")}`;
}
function financeUnitTrustView(){
  const report=state.unitTrust;
  if(!report){
    if(state.unitTrustError)return `<div class="executive-loading">Could not load UAP: ${escapeHtml(state.unitTrustError)} <button class="button secondary small" data-finance-page="finance-unit-trust">Try again</button></div>`;
    if(!state.unitTrustLoading){
      state.unitTrustLoading=true;
      loadFinanceUnitTrust(defaultUnitTrustMonth())
        .catch(error=>{state.unitTrustError=error.message||"Request failed";})
        .finally(()=>{state.unitTrustLoading=false;if(state.page==="finance-unit-trust")render();});
    }
    return `<div class="executive-loading">Loading UAP…</div>`;
  }
  const s=report.summary||{};
  const canEdit=Boolean(report.canRecord||state.finance?.access?.canEdit||state.finance?.access?.canCreate);
  const month=report.month||s.viewMonth||defaultUnitTrustMonth();
  const recorded=Boolean(s.profitRecorded);
  const monthOptions=(report.availableMonths||[]).map(m=>`<option value="${m}" ${month===m?"selected":""}>${uapMonthName(m)}</option>`).join("");
  const books=report.profits||[];
  const recordPanel=canEdit&&!recorded?`<section class="finance-panel uap-record-panel"><div class="finance-panel-head"><div><h3>Profit gained in ${escapeHtml(uapMonthName(month))}</h3><p>Type only the profit for this month. Standing balance stays ${money(s.standingBalance||s.currentBalance)} until you record the current month. After you save, this month will not ask again.</p></div></div>
    <form class="uap-record-form" data-uap-inline-form data-month="${month}"><input name="amount" type="number" min="0" step="0.01" required placeholder="Profit gained (UGX)" aria-label="Profit gained in ${escapeHtml(uapMonthName(month))}"><button class="button primary" type="submit">${icons.plus}Save ${escapeHtml(uapMonthName(month))} profit</button></form></section>`:
    `<section class="finance-panel uap-record-panel"><div class="finance-panel-head"><div><h3>${recorded?`${escapeHtml(uapMonthName(month))} profit is recorded`:"UAP month"}</h3><p>${recorded?`Profit ${money(s.profitEarned)} stays on its own card. Next month opens from this closing only — profit is not added again.`:"Choose a month from August onward."}</p></div></div></section>`;
  const bookRows=books.map(p=>`<tr class="${p.month===month?"pending-receipt":""}"><td>${escapeHtml(uapMonthName(p.month))}</td><td>${money(p.opening)}</td><td>${Number(p.deposits)?money(p.deposits):"—"}</td><td>${p.profitRecorded?money(p.profit||p.amount||0):"—"}</td><td>${p.profitRecorded&&p.closing!=null?money(p.closing):"—"}</td><td>${p.profitRecorded?"Recorded":"Waiting"}</td></tr>`).join("");
  return `<div class="finance-title-strip"><div><p class="eyebrow">Unit Trust / Old Mutual</p><h2>UAP account</h2><p>Standing is the live book. Opening is last month's closing. Profit sits on its own card and is not added onto next month's opening. Closing is how the month ended.</p></div>
    <div class="dashboard-year-control"><label>Month</label><select data-unit-trust-month>${monthOptions}</select></div></div>
    <div class="exec-module-metrics">
      ${financeUnitTrustMetric("Standing balance",money(s.standingBalance||s.currentBalance),"Current UAP book","violet")}
      ${financeUnitTrustMetric(`Opening · ${uapMonthName(month)}`,money(s.openingBalance),"Last month's closing. Profit is not added on top.","blue")}
      ${financeUnitTrustMetric(`Profit · ${uapMonthName(month)}`,recorded?money(s.profitEarned):"Not recorded",recorded?"On its own card — not added to next opening":"Type the profit gained in this month","green")}
      ${financeUnitTrustMetric(`Closing · ${uapMonthName(month)}`,s.closingBalance!=null?money(s.closingBalance):"—",recorded?"Next month opens from this figure":"Shows after you record this month's profit","orange")}
    </div>
    ${recordPanel}
    <section class="finance-panel"><div class="finance-panel-head"><div><h3>Months from August</h3><p>Profit stays separate. After a month is recorded, coming back does not ask for profit again.</p></div></div>
    <div class="table-scroll"><table><thead><tr><th>Month</th><th>Opening</th><th>Transferred in</th><th>Profit</th><th>Closing</th><th>Status</th></tr></thead>
    <tbody>${bookRows||`<tr><td colspan="6">No months yet.</td></tr>`}</tbody></table></div></section>`;
}
function financeCashbookView() {
  const f=state.finance;
  return financeDataTable("Organization cashbook",["Reference","Date","Account","Entry","Counterparty","Description","Debit / Expense","Credit / Funds In","Status"],f.entries.map(x=>[x.reference,new Date(x.transactionDate).toLocaleDateString(),x.accountName||"Not assigned",x.entryType.replaceAll("_"," "),x.counterparty||"?",x.description,x.entryType==="expense"||(x.entryType==="transfer"&&/to UAP/i.test(x.category||""))?money(x.amount):"?",x.entryType==="income"||x.entryType==="opening_balance"||(x.entryType==="transfer"&&/from company/i.test(x.category||""))?money(x.amount):"?",status(x.status)]));
}
function financeAssetsView() {
  const f=state.finance;
  const assets=f.assets||[];
  return `<div class="exec-module-metrics">${executiveModuleMetric("Asset value",money(f.stats?.totalAssets||0),"green")}${executiveModuleMetric("Registered assets",assets.length,"blue")}${executiveModuleMetric("Active",assets.filter(a=>a.status==="active").length,"violet")}${executiveModuleMetric("Departments",new Set(assets.map(a=>a.department)).size,"orange")}</div>${financeDataTable("Organization asset register",["Asset code","Asset","Type","Purchase date","Purchase value","Current value","Department","Location","Status"],assets.map(a=>[a.assetCode,a.assetName,a.assetType,new Date(a.purchaseDate).toLocaleDateString(),money(a.purchaseValue),money(a.currentValue),a.department||"?",a.location||"?",status(a.status)]))}`;
}
function financeProcurementView() {
  const stages=["department_request","finance_review","executive_approval","purchase_order","goods_received","invoice","payment","closed"];
  return `<div class="finance-procurement-flow">${stages.map((stage,index)=>`<span><b>${index+1}</b>${stage.replaceAll("_"," ")}</span>`).join("<i>&gt;</i>")}</div><div class="finance-procurement-list">${state.finance.procurements.map(p=>`<article><div><span>${p.reference} - ${p.department}</span><h3>${p.itemDescription}</h3><p>${p.supplier||"Supplier not selected"} - Requested by ${p.requestedBy}</p></div><strong>${money(p.estimatedAmount)}</strong>${status(p.stage)}<button data-procurement-advance="${p.id}">Advance stage &gt;</button></article>`).join("")}</div>`;
}
function financeReportsView() {
  return standingReportsSection();
}
function financeAnalyticsView() {
  const f=state.finance;
  return `<div class="exec-analytics-grid">${financeRevenueGraph(f)}${financeIncomeWidget(f)}${financeExpenseWidget(f)}${financeForecastWidget(f)}</div>`;
}
function financeForecastWidget(f) {
  const avg=f.monthly.length?f.monthly.reduce((sum,m)=>sum+m.net,0)/f.monthly.length:0;
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Financial Forecast</h3><p>Projected next-quarter net position</p></div></div><div class="finance-forecast"><strong>${money(avg*3)}</strong><span>Projected three-month surplus</span>${progress("Forecast confidence","82%",82,"lime")}<p>Based on six-month revenue and expenditure trends.</p></div></section>`;
}
function financeDocumentsView() {
  return documentLibraryView(state.finance.documents||[]);
}
function financeSettingsView() {
  return `<div class="settings-grid">${financialYearsCard()}</div>`;
}
function financeSearchView() {
  const results=state.financeSearchResults||[];
  return `<div class="exec-search-summary">${icons.search}<div><strong>${results.length} finance result${results.length===1?"":"s"}</strong><span>for &quot;${escapeHtml(state.financeSearchTerm||"")}&quot;</span></div></div><section class="finance-panel"><div class="exec-global-results">${results.map(r=>`<button data-finance-page="${r.target}"><span>${r.type}</span><div><strong>${r.title}</strong><small>${r.reference} - ${r.detail||""}</small></div><b>&gt;</b></button>`).join("")||`<div class="exec-empty">Type at least two characters to search Finance.</div>`}</div></section>`;
}
function financeDataTable(title,headers,rows) {
  return `<section class="finance-panel finance-data-panel"><div class="finance-panel-head"><div><h3>${title}</h3><p>${rows.length} record${rows.length===1?"":"s"}</p></div></div><div class="table-scroll credits-card-scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.map(row=>`<tr>${row.map(value=>`<td>${value}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${headers.length}">No records found.</td></tr>`}</tbody></table></div></section>`;
}
function financeAccountOptions() {
  return state.finance.accounts.map(a=>`<option value="${a.id}" data-account-type="${a.accountType}" data-account-code="${escapeHtml(a.accountCode||"")}">${escapeHtml(a.accountName)} - ${money(a.balance)}</option>`).join("");
}
function financeDepartmentOptions() {
  return (state.finance.departments||[]).map(department=>`<option value="${department.id}">${escapeHtml(department.name)}</option>`).join("");
}
function openFinanceModal(type) {
  const forms={
    income:["Record income","Posted immediately to Centenary. Savings, welfare, hosting, shares and annual contribution are recorded separately. Dates show as DD/MM/YYYY.",`<form class="form" data-finance-form="income"><div class="form-grid"><div class="field"><label>Income category</label><select name="category"><option>Member savings</option><option>Hosting fee</option><option>Welfare contributions</option><option>Annual share contribution</option><option>Annual contribution</option></select></div><div class="field" data-savings-member><label>Member</label><select name="memberId"></select><small data-member-help></small></div><div class="field" data-welfare-period hidden><label>Welfare month</label><select name="period"></select><small>Record this month or a future month so members stay up to date.</small></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" required></div><div class="field full"><label>Member / Organization paying</label><input name="counterparty" required></div><div class="field"><label>Payment method</label><select name="paymentMethod"><option>Bank transfer</option><option>Cash</option><option>Mobile Money</option><option>Cheque</option></select></div><div class="field"><label>Receiving account</label><select name="accountId" required>${financeAccountOptions()}</select><small data-account-help>Select where the money was received.</small></div><div class="field"><label>Date (DD/MM/YYYY)</label><input name="date" type="date" value="${new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"})}" required></div><div class="field full"><label>Description</label><textarea name="description" required></textarea></div><div class="field full"><label>Supporting document</label><input name="supportingDocument"></div></div>${formActions("Record income")}</form>`],
    account:["Add finance cash account","Register a bank, cash, petty cash, mobile money or restricted-fund account",`<form class="form" data-finance-form="account"><div class="form-grid"><div class="field"><label>Account type</label><select name="accountType"><option value="bank">Bank account</option><option value="cash">Cash account</option><option value="petty_cash">Petty cash</option><option value="mobile_money">Mobile money</option><option value="restricted">Restricted funds</option></select></div><div class="field"><label>Account code (optional)</label><input name="accountCode" placeholder="Generated if empty"></div><div class="field full"><label>Account name</label><input name="accountName" required placeholder="e.g. Stanbic Operating Account"></div><div class="field"><label>Bank / provider name</label><input name="bankName"></div><div class="field"><label>Account / wallet number</label><input name="accountNumber"></div><div class="field"><label>Opening balance (UGX)</label><input name="openingBalance" type="number" min="0" value="0" required></div><div class="field"><label>Opening balance date</label><input name="openingBalanceDate" type="date" max="${new Date().toISOString().slice(0,10)}" value="${new Date().toISOString().slice(0,10)}" required></div><div class="field"><label class="check-field"><input name="restricted" type="checkbox"> Restricted funds</label></div><div class="field full"><label>Notes / balance description</label><textarea name="notes" placeholder="Explain the source and date of the starting balance"></textarea></div><div class="field full"><label>Opening statement or supporting document</label><input name="supportingDocument"><small>Required when the opening balance is greater than zero.</small></div></div>${formActions("Add account")}</form>`],
    expense:["Record an organization expense","Use this when money leaves Centenary or cash for group work. It goes for Finance then Executive approval before it is paid.",`<form class="form" data-finance-form="expense"><div class="form-grid"><div class="field full"><label>Paid to</label><input name="supplier" required placeholder="Member, supplier or office being paid"></div><div class="field"><label>Department</label><select name="departmentId">${financeDepartmentOptions()}</select></div><div class="field"><label>What this payment is for</label><select name="category"><option>Meeting / AGM</option><option>Welfare assistance</option><option>Member savings withdrawal</option><option>Loan-related cost</option><option>Bank charges</option><option>Transport</option><option>Legal / registration</option><option>Stationery and printing</option><option>Communication</option><option>Training</option><option>Investment related</option><option>Other group expense</option></select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" required></div><div class="field"><label>Paid from</label><select name="paymentMethod"><option>Bank transfer</option><option>Cash</option><option>Mobile Money</option><option>Cheque</option></select></div><div class="field full"><label>Reason</label><textarea name="description" required placeholder="What happened, which meeting or member, and why the group is paying"></textarea></div><div class="field full"><label>Receipt or supporting document</label><input name="supportingDocument" placeholder="Optional receipt number or file"></div></div>${formActions("Send for approval")}</form>`],
    invoice:["Record supplier invoice","Track an obligation and its due date",`<form class="form" data-finance-form="invoice"><div class="form-grid"><div class="field"><label>Invoice number</label><input name="invoiceNumber" required></div><div class="field"><label>Supplier</label><input name="supplier" required></div><div class="field full"><label>Description</label><input name="description" required></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" required></div><div class="field"><label>Invoice date</label><input name="invoiceDate" type="date" required></div><div class="field"><label>Due date</label><input name="dueDate" type="date" required></div><div class="field full"><label>Supporting document</label><input name="supportingDocument"></div></div>${formActions("Record invoice")}</form>`],
    budget:["Create or update department budget","Submit a spending plan for Executive approval; alerts appear at 80%, 90% and 100% utilization",`<form class="form" data-finance-form="budget"><div class="form-grid"><div class="field"><label>Department</label><select name="departmentId" required>${financeDepartmentOptions()}</select></div><div class="field"><label>Fiscal period</label><input name="fiscalPeriod" value="FY 2026" required></div><div class="field full"><label>Budget allocation (UGX)</label><input name="allocatedAmount" type="number" min="1" required></div></div>${formActions("Submit budget for approval")}</form>`],
    asset:["Register organization asset","Maintain the official asset register",`<form class="form" data-finance-form="asset"><div class="form-grid"><div class="field"><label>Asset code</label><input name="assetCode" required></div><div class="field"><label>Asset name</label><input name="assetName" required></div><div class="field"><label>Asset type</label><select name="assetType"><option>Land</option><option>Building</option><option>Vehicle</option><option>Furniture</option><option>Computers</option><option>Project Equipment</option></select></div><div class="field"><label>Purchase date</label><input name="purchaseDate" type="date" required></div><div class="field"><label>Purchase value</label><input name="purchaseValue" type="number" min="1" required></div><div class="field"><label>Current value</label><input name="currentValue" type="number" min="0"></div><div class="field"><label>Assigned department</label><select name="departmentId"><option value="">Organization-wide</option>${financeDepartmentOptions()}</select></div><div class="field"><label>Location</label><input name="location"></div><div class="field full"><label>Custodian</label><input name="custodian"></div></div>${formActions("Register asset")}</form>`],
    procurement:["Create procurement request","Begin the controlled request-to-payment workflow",`<form class="form" data-finance-form="procurement"><div class="form-grid"><div class="field"><label>Department</label><select name="departmentId">${financeDepartmentOptions()}</select></div><div class="field"><label>Estimated amount (UGX)</label><input name="estimatedAmount" type="number" min="1" required></div><div class="field full"><label>Item or service description</label><textarea name="itemDescription" required></textarea></div><div class="field full"><label>Suggested supplier</label><input name="supplier"></div></div>${formActions("Create procurement request")}</form>`],
    "transfer-uap":["Transfer to UAP / Unit Trust","Move surplus company bank funds into Old Mutual Unit Trust. Finance keeps a running UAP balance with movement history.",`<form class="form" data-finance-form="transfer-uap"><div class="form-grid"><div class="field"><label>From company account</label><select name="fromAccountId" required>${(state.finance?.accounts||[]).filter(a=>a.accountCode!=="GL-4500"&&a.accountType==="bank").map(a=>`<option value="${a.id}">${escapeHtml(a.accountName)} - ${money(a.balance)}</option>`).join("")}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" step="any" required placeholder="e.g. 10000000"></div><div class="field"><label>Transfer date</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required></div><div class="field full"><label>Note</label><textarea name="note" placeholder="e.g. Surplus Centenary balance moved to Unit Trust"></textarea></div></div>${formActions("Transfer to UAP")}</form>`],
    "uap-interest":["Record this month's UAP profit","Type only the profit gained in that month. Opening and closing are separate. A recorded month will not ask again.",`<form class="form" data-finance-form="uap-interest"><div class="form-grid"><div class="field"><label>Month</label><input name="month" type="month" min="2026-08" max="${new Date().toISOString().slice(0,7)}" value="${state.unitTrust?.month||defaultUnitTrustMonth()}" required></div><div class="field"><label>Profit gained (UGX)</label><input name="amount" type="number" min="0" step="0.01" required placeholder="e.g. 1450000"></div></div>${formActions("Save month profit")}</form>`],
    "withdraw-uap":["Withdraw from UAP / Unit Trust","Move Unit Trust funds back into the company Centenary bank account. This updates the live UAP balance and movement history.",`<form class="form" data-finance-form="withdraw-uap"><div class="form-grid"><div class="field"><label>To company account</label><select name="toAccountId" required>${(state.finance?.accounts||[]).filter(a=>a.accountCode!=="GL-4500"&&a.accountType==="bank").map(a=>`<option value="${a.id}">${escapeHtml(a.accountName)} - ${money(a.balance)}</option>`).join("")}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" step="any" required placeholder="e.g. 5000000"></div><div class="field"><label>Withdrawal date</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required></div><div class="field full"><label>Note</label><textarea name="note" placeholder="e.g. Withdrawal from Unit Trust to Centenary for operations"></textarea></div></div>${formActions("Withdraw from UAP")}</form>`]
  };
  const [title,subtitle,form]=forms[type]||forms.income;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close>${icons.x}</button></div>${form}</div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;const financeForm=document.querySelector("[data-finance-form]");
  enhanceDepartmentRecordForm(financeForm,{department:"finance",attachment:["income","account","expense","invoice","asset"].includes(type),photo:type==="asset"});
  if(type==="income")configureFinanceIncomeAccounts(financeForm);
  financeForm.onsubmit=submitFinanceForm;
}
function financeIncomeMemberList(kind,period){
  const all=(state.finance.savingsMembers||[]).filter(isSelectableActiveMember);
  if(kind==="hosting"){
    const unpaid=(state.finance.hostingFee?.unpaidMembers||state.finance.hostingFee?.members||[]).filter(m=>m.status!=="paid");
    return (unpaid.length?unpaid:all).map(m=>({id:m.id,memberNumber:m.memberNumber,name:m.name||m.fullName,due:Number(m.due??Math.max(0,Number(m.expected||state.finance.hostingFee?.expected||50000)-Number(m.paid||0)))}));
  }
  if(kind==="welfare"){
    const months=state.finance.welfareRecordMonths||[];
    const chosen=months.find(m=>m.period===period)||months.find(m=>Number(m.dueCount||m.dueMembers?.length||0)>0)||months[0];
    const due=(chosen?.dueMembers||state.finance.welfareDueMembers||all);
    return due.map(m=>({id:m.id,memberNumber:m.memberNumber,name:m.name,due:Number(m.due||state.finance.welfareProgress?.perMember||25000),period:chosen?.period||period}));
  }
  if(kind==="annual")return (state.finance.subscriptionDueMembers||all).map(m=>({id:m.id,memberNumber:m.memberNumber,name:m.name,due:Number(m.due||state.finance.subscriptionProgress?.fee||0)}));
  return all.map(m=>({id:m.id,memberNumber:m.memberNumber,name:m.name,due:0}));
}
function configureFinanceIncomeAccounts(form) {
  const method=form.elements.paymentMethod,account=form.elements.accountId,category=form.elements.category;
  const map={"Bank transfer":["bank"],Cheque:["bank"],Cash:["cash","petty_cash"],"Mobile Money":["mobile_money"]};
  const fillWelfareMonths=(keepPeriod)=>{
    const select=form.elements.period;if(!select)return "";
    const months=state.finance.welfareRecordMonths||[];
    select.innerHTML=months.map(m=>`<option value="${escapeHtml(m.period)}">${escapeHtml(m.label)} · ${Number(m.dueCount||m.dueMembers?.length||0)} to record</option>`).join("");
    const fallback=(months.find(m=>Number(m.dueCount||m.dueMembers?.length||0)>0)||months[0]||{}).period||"";
    if(keepPeriod&&[...select.options].some(o=>o.value===String(keepPeriod)))select.value=String(keepPeriod);
    else if(fallback)select.value=fallback;
    return select.value;
  };
  const fillMembers=(kind,keepId,period)=>{
    const select=form.elements.memberId;if(!select)return [];
    const members=financeIncomeMemberList(kind,period);
    select.innerHTML=members.map(m=>`<option value="${m.id}" data-due="${Number(m.due||0)}">${escapeHtml(m.memberNumber)} — ${escapeHtml(m.name)}</option>`).join("")||`<option value="">No members left to record</option>`;
    if(keepId&&[...select.options].some(o=>o.value===String(keepId)))select.value=String(keepId);
    const help=form.querySelector("[data-member-help]");
    if(help)help.textContent=kind==="savings"?`${members.length} active members`:`${members.length} member${members.length===1?"":"s"} not yet recorded`;
    return members;
  };
  const refresh=()=>{
    const value=category?.value||"";
    const savings=/member savings/i.test(value);
    const hosting=/hosting\s*fee/i.test(value);
    const shares=/annual\s*share/i.test(value);
    const welfare=/welfare\s*contribution/i.test(value);
    const annual=/^annual contribution$/i.test(value);
    const memberPick=savings||hosting||shares||welfare||annual;
    const kind=hosting?"hosting":welfare?"welfare":annual?"annual":"savings";
    const memberField=form.querySelector("[data-savings-member]");
    const welfarePeriodField=form.querySelector("[data-welfare-period]");
    const payerField=form.elements.counterparty?.closest(".field");
    if(memberField)memberField.hidden=!memberPick;
    if(welfarePeriodField)welfarePeriodField.hidden=!welfare;
    if(form.elements.memberId)form.elements.memberId.required=memberPick;
    if(form.elements.period)form.elements.period.required=welfare;
    if(payerField)payerField.hidden=memberPick;
    if(form.elements.counterparty)form.elements.counterparty.required=!memberPick;
    if(memberPick){
      const period=welfare?fillWelfareMonths(form.elements.period?.value):"";
      if(welfare&&period&&form.elements.date&&!String(form.elements.date.value||"").startsWith(period))form.elements.date.value=`${period}-01`;
      fillMembers(kind,form.elements.memberId?.value,period);
      const selected=form.elements.memberId?.selectedOptions?.[0];
      if(form.elements.counterparty&&selected)form.elements.counterparty.value=selected.textContent.trim();
      const due=Number(selected?.dataset.due||0);
      const centenary=[...account.options].find(option=>option.dataset.accountCode==="GL-4104");
      [...account.options].forEach(option=>{option.hidden=Boolean(centenary)&&option!==centenary;option.disabled=option.hidden;});
      if(centenary)account.value=centenary.value;
      if(hosting){
        if(form.elements.amount)form.elements.amount.value=String(due||state.finance?.hostingFee?.expected||50000);
        if(form.elements.description)form.elements.description.value=selected?`Hosting fee from ${selected.textContent.trim()}`:"Hosting fee";
        form.querySelector("[data-account-help]").textContent="Always the Centenary bank account. The amount posts immediately and marks the member hosting-fee card paid.";
      }else if(shares){
        if(form.elements.description)form.elements.description.value=selected?`Annual share contribution from ${selected.textContent.trim()}`:"Annual share contribution";
        form.querySelector("[data-account-help]").textContent="Always the Centenary bank account. Annual shares post immediately and update the member share-capital card.";
      }else if(welfare){
        if(form.elements.amount)form.elements.amount.value=String(due||25000);
        const monthLabel=form.elements.period?.selectedOptions?.[0]?.textContent?.split("·")[0]?.trim()||"";
        if(form.elements.description)form.elements.description.value=selected?`Welfare contribution from ${selected.textContent.trim()}${monthLabel?` for ${monthLabel}`:""}`:"Welfare contribution";
        form.querySelector("[data-account-help]").textContent="Always the Centenary bank account. Choose a current or future month. This is separate from savings and updates the member welfare card.";
      }else if(annual){
        if(due>0&&form.elements.amount)form.elements.amount.value=String(due);
        if(form.elements.description)form.elements.description.value=selected?`Annual contribution from ${selected.textContent.trim()}`:"Annual contribution";
        form.querySelector("[data-account-help]").textContent="Always the Centenary bank account. This updates the member annual contribution card.";
      }else{
        form.querySelector("[data-account-help]").textContent="Always the Centenary bank account. The full amount is member savings only — welfare is recorded separately.";
      }
      return;
    }
    const allowed=map[method.value]||[];
    [...account.options].forEach(option=>{option.hidden=!allowed.includes(option.dataset.accountType);option.disabled=option.hidden;});
    const first=[...account.options].find(option=>!option.disabled);
    if(![...account.options].some(option=>option.selected&&!option.disabled))account.value=first?.value||"";
    form.querySelector("[data-account-help]").textContent=first?`Showing registered ${method.value.toLowerCase()} accounts.`:`No compatible account exists. Add one from Bank Accounts first.`;
  };
  method.addEventListener("change",refresh);
  category?.addEventListener("change",()=>{if(form.elements.amount)form.elements.amount.value="";if(form.elements.description)form.elements.description.value="";refresh();});
  form.elements.period?.addEventListener("change",()=>{
    const period=form.elements.period.value;
    if(period&&form.elements.date)form.elements.date.value=`${period}-01`;
    fillMembers("welfare",null,period);
    refresh();
  });
  form.elements.memberId?.addEventListener("change",()=>{
    const selected=form.elements.memberId.selectedOptions?.[0];
    if(form.elements.counterparty&&selected)form.elements.counterparty.value=selected.textContent.trim();
    const due=Number(selected?.dataset.due||0);
    if(due>0&&form.elements.amount)form.elements.amount.value=String(due);
    refresh();
  });
  refresh();
}
async function submitFinanceForm(event) {
  event.preventDefault();const form=event.currentTarget,type=form.dataset.financeForm;
  if(type==="uap-interest"){
    const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Saving…";
    try{
      const data=Object.fromEntries(new FormData(form).entries());
      const result=await api("/api/finance/unit-trust/monthly-interest",{method:"POST",body:JSON.stringify(data)});
      closeModal();
      state.finance=await api("/api/finance/command-center");
      state.unitTrust=await loadFinanceUnitTrust(result.month);
      render();
      toast(`UAP profit for ${result.month} saved: ${money(result.amount)}. UAP balance ${money(result.balance)}.`);
    }catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
    return;
  }
  if(type==="transfer-uap"||type==="withdraw-uap"){
    const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent=type==="withdraw-uap"?"Withdrawing…":"Transferring…";
    try{
      const data=Object.fromEntries(new FormData(form).entries());
      const result=await api(type==="withdraw-uap"?"/api/finance/withdraw-from-uap":"/api/finance/transfer-to-uap",{method:"POST",body:JSON.stringify(data)});
      closeModal();
      state.finance=await api("/api/finance/command-center");
      state.unitTrust=await loadFinanceUnitTrust(state.unitTrust?.month||defaultUnitTrustMonth(state.unitTrust?.availableMonths));
      render();
      toast(type==="withdraw-uap"
        ?`Withdrew ${money(result.amount)} from UAP. Unit Trust balance ${money(result.uapBalance)}.`
        :`Transferred ${money(result.amount)} to UAP. Unit Trust balance ${money(result.uapBalance)}.`);
    }catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
    return;
  }
  const endpoints={income:"/api/finance/income",account:"/api/finance/accounts",expense:"/api/finance/expenses",invoice:"/api/finance/invoices",budget:"/api/finance/budgets",asset:"/api/finance/assets",procurement:"/api/finance/procurements"};
  const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Saving?";
  try {
    const data=await departmentFormPayload(form);
    const accountId=form.dataset.accountId;
    const result=await api(accountId?`/api/finance/accounts/${accountId}`:endpoints[type],{method:accountId?"PATCH":"POST",body:JSON.stringify(data)});
    closeModal();state.finance=await api("/api/finance/command-center");render();
    toast(type==="income"?`Income recorded on Centenary. Receipt ${result.receiptNumber}.`:type==="expense"?`Payment voucher ${result.voucherNumber} created.`:`${type[0].toUpperCase()+type.slice(1)} record saved.`);
  } catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
}
async function financeVoucherDecision(id,decision) {
  let comment="";
  if(decision!=="approve"){comment=await promptDialog(decision==="reject"?"Reason for rejection:":"Correction required:","");if(comment===null||!comment.trim())return;}
  else if(!await confirmDialog("Approve this voucher at Finance review? It will then go to Executive for final approval before payment."))return;
  try{const result=await api(`/api/finance/vouchers/${id}/decision`,{method:"POST",body:JSON.stringify({decision,comment})});state.finance=await api("/api/finance/command-center");render();toast(result.status==="executive_approval"?"Finance review complete; sent to Executive.":"Voucher decision recorded.");}catch(error){toast(error.message);}
}
function editFinanceAccount(id) {
  if(!canFinanceEditAccounts())return toast("Only Finance can edit bank and cash account values.");
  const account=state.finance.accounts.find(item=>String(item.id)===String(id));if(!account)return;
  openFinanceModal("account");
  const form=document.querySelector('[data-finance-form="account"]');form.dataset.accountId=account.id;
  const title=document.querySelector("#modal-backdrop .modal-head h2");
  const sub=document.querySelector("#modal-backdrop .modal-head p");
  if(title)title.textContent=account.accountCode==="GL-4104"?"Edit Centenary bank account":account.accountCode==="GL-4500"?"Edit UAP account":"Edit cash account";
  if(sub)sub.textContent=account.accountCode==="GL-4500"?"Change the live UAP book. It stays until you record interest from the statement.":"Change the live balance, account details and last reconciled date. Other departments cannot do this.";
  form.elements.accountType.value=account.accountType;form.elements.accountCode.value=account.accountCode;form.elements.accountCode.disabled=true;
  form.elements.accountName.value=account.accountName;form.elements.bankName.value=account.bankName||"";form.elements.accountNumber.value=account.accountNumber||"";
  form.elements.openingBalance.closest(".field").remove();form.elements.openingBalanceDate.closest(".field").remove();
  form.elements.restricted.checked=Boolean(account.restricted);
  form.elements.notes.value=account.notes||"";
  const grid=form.querySelector(".form-grid");
  const recon=account.lastReconciledAt?new Date(account.lastReconciledAt).toISOString().slice(0,10):"";
  grid.insertAdjacentHTML("beforeend",`<div class="field"><label>Current balance (UGX)</label><input name="balance" type="number" min="0" step="0.01" value="${Number(account.balance||0)}" required><small>This is the live amount shown on ${account.accountCode==="GL-4500"?"UAP":"Centenary / cash"} cards.</small></div><div class="field"><label>Last reconciled</label><input name="lastReconciledAt" type="date" max="${new Date().toISOString().slice(0,10)}" value="${recon}"><small>Leave blank to keep ${account.lastReconciledAt?formatLedgerDate(account.lastReconciledAt):"Never"}.</small></div>`);
  form.querySelector("button[type=submit]").textContent="Save account";
}
async function deleteFinanceIncome(id){
  const entry=(state.finance?.entries||[]).find(item=>String(item.id)===String(id));
  if(!entry)return toast("Receipt not found.");
  const savings=/member\s*savings|savings\s*deposit|^savings$/i.test(entry.category||"");
  const label=entry.receiptNumber||entry.reference;
  const account=entry.accountName||"the receiving account";
  const message=savings
    ?`Delete receipt ${label} for ${money(entry.amount)}? Centenary will be reduced by this full receipt amount. Member savings, share capital, hosting fee and any welfare taken from this receipt will also be reversed.`
    :`Delete receipt ${label} for ${money(entry.amount)}? ${account} will be reduced by this receipt amount.`;
  if(!await confirmDialog(message))return;
  try{
    const result=await api(`/api/finance/income/${id}`,{method:"DELETE"});
    const fy=state.finance?.selectedFiscalKey||state.finance?.selectedFiscalYear||"";
    state.finance=await api(`/api/finance/command-center${fy?`?fy=${encodeURIComponent(fy)}`:""}`);
    render();
    toast(result.message||`Receipt deleted. ${money(entry.amount)} deducted from ${account}.`);
  }catch(error){toast(error.message);}
}
async function deactivateFinanceAccount(id) {
  if(!canFinanceEditAccounts())return toast("Only Finance can delete cash accounts.");
  const account=state.finance.accounts.find(item=>String(item.id)===String(id));if(!account)return;
  if(["GL-4104","GL-4500"].includes(account.accountCode))return toast("Centenary and UAP cannot be deleted. Edit the live balance instead.");
  if(!await confirmDialog(`Delete ${account.accountName}? Existing ledger history will remain available.`))return;
  try{await api(`/api/finance/accounts/${id}`,{method:"DELETE"});state.finance=await api("/api/finance/command-center");render();toast("Finance account deleted.");}catch(error){toast(error.message);}
}
async function deleteFinanceBudget(id){
  const budget=(state.finance?.budgets||[]).find(item=>String(item.id)===String(id));
  if(!budget)return toast("Budget not found.");
  if(Number(budget.used||0)>0&&!await confirmDialog(`${budget.department} already used ${money(budget.used)}. Delete this budget anyway?`))return;
  else if(Number(budget.used||0)<=0&&!await confirmDialog(`Delete the ${budget.department} budget (${money(budget.allocated)})?`))return;
  try{
    const fy=state.finance?.selectedFiscalKey||state.finance?.selectedFiscalYear||"";
    await api(`/api/finance/budgets/${id}`,{method:"DELETE"});
    state.finance=await api(`/api/finance/command-center${fy?`?fy=${encodeURIComponent(fy)}`:""}`);
    render();
    toast(`${budget.department} budget deleted.`);
  }catch(error){toast(error.message);}
}
async function deleteUnitTrustMovement(id){
  if(!await confirmDialog("Delete this Unit Trust movement row? Deleting an interest row recalculates the UAP balance."))return;
  try{
    await api(`/api/finance/unit-trust/movements/${id}`,{method:"DELETE"});
    await loadFinanceUnitTrust(state.unitTrust?.month||"");
    state.finance=await api("/api/finance/command-center");
    render();
    toast("Unit Trust movement deleted.");
  }catch(error){toast(error.message);}
}
function downloadUnitTrustReport(month){
  const q=month?`?month=${encodeURIComponent(month)}`:"";
  const stamp=month||"all";
  fetch(`/api/finance/unit-trust/export.csv${q}`,{credentials:"same-origin"})
    .then(async response=>{
      if(!response.ok){
        const type=response.headers.get("content-type")||"";
        const data=type.includes("application/json")?await response.json():{};
        throw new Error(data.error||"Download failed");
      }
      return response.blob();
    })
    .then(blob=>{
      const url=URL.createObjectURL(blob);
      const a=document.createElement("a");
      a.href=url;a.download=`uap-unit-trust-${stamp}.csv`;
      document.body.appendChild(a);a.click();a.remove();
      URL.revokeObjectURL(url);
      toast("Unit Trust report downloaded.");
    })
    .catch(error=>toast(error.message));
}
function unitTrustReportMonthLabel(month){
  if(!month||!/^\d{4}-\d{2}$/.test(month))return "All recorded periods";
  const [y,m]=month.split("-").map(Number);
  return new Date(y,m-1,1).toLocaleDateString("en-GB",{month:"long",year:"numeric"});
}
function unitTrustStatementHtml(report){
  const s=report.summary||{},rows=report.movements||[];
  const account=report.account||{};
  const monthLabel=unitTrustReportMonthLabel(report.month);
  const interestDays=rows.filter(r=>Number(r.interest)>0).length;
  const body=rows.map(r=>{
    const interest=Number(r.interest||0),deposit=Number(r.deposit||0),withdrawal=Number(r.withdrawal||0);
    const kind=/opening/i.test(r.description||"")?"Opening"
      :interest>0?"Daily interest"
      :deposit>0?"Transfer in"
      :withdrawal>0?"Withdrawal"
      :escapeHtml(r.description||"Movement");
    return `<tr>
      <td>${new Date(r.date).toLocaleDateString("en-GB")}</td>
      <td><strong>${kind}</strong><small>${escapeHtml(r.description||"")}</small></td>
      <td class="num">${deposit?money(deposit):"—"}</td>
      <td class="num positive">${interest?money(interest):"—"}</td>
      <td class="num negative">${withdrawal?money(withdrawal):"—"}</td>
      <td class="num">${r.rate!=null?`${Number(r.rate).toFixed(2)}%`:"—"}</td>
      <td class="num"><strong>${money(r.balance)}</strong></td>
    </tr>`;
  }).join("")||`<tr><td colspan="7">No Unit Trust movements for this period.</td></tr>`;
  return `<div class="exec-html-report-preview unit-trust-statement">
    <div class="exec-report-preview-meta">
      <div><strong>Kasangati G40 Kwagalana</strong><span>Old Mutual Unit Trust (UAP) · live movement statement</span></div>
      <span>${escapeHtml(monthLabel)} · generated ${new Date().toLocaleString()}</span>
    </div>
    <p class="unit-trust-statement-account">${escapeHtml(account.accountName||"Old Mutual Unit Trust (UAP)")} · ${escapeHtml(account.accountNumber||"99171-CKA1073440")} · ${escapeHtml(account.bankName||"Old Mutual Investment Group")}</p>
    <div class="exec-report-preview-metrics">
      <article><span>Opening / prior balance</span><strong>${money(s.openingBalance)}</strong></article>
      <article><span>Daily interest days</span><strong>${interestDays}</strong></article>
      <article><span>Interest earned</span><strong>${money(s.interestEarned)}</strong></article>
      <article><span>Transfers in</span><strong>${money(s.deposits)}</strong></article>
      <article><span>Withdrawals</span><strong>${money(s.withdrawals)}</strong></article>
      <article><span>Closing / live balance</span><strong>${money(s.currentBalance||s.closingBalance)}</strong></article>
    </div>
    <div class="exec-report-preview-table">
      <table>
        <thead><tr><th>Date</th><th>Movement</th><th>Deposit</th><th>Interest</th><th>Withdrawal</th><th>Rate</th><th>Balance</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
    <p class="exec-report-preview-note">Only days that have already arrived are shown. Tomorrow's interest is calculated when that day comes. Use Download for CSV, or print this view from the browser.</p>
  </div>`;
}
async function openUnitTrustReportView(month){
  try{
    let report=state.unitTrust;
    const preferred=month||report?.month||defaultUnitTrustMonth(report?.availableMonths);
    // Prefer a month that has daily interest when "all" was selected.
    const viewMonth=month||(report?.month?report.month:(report?.availableMonths||[]).includes("2026-09")?"2026-09":(report?.availableMonths||[]).includes("2026-08")?"2026-08":preferred);
    if(!report||String(report.month||"")!==String(viewMonth||"")){
      report=await loadFinanceUnitTrust(viewMonth||"");
    }
    closeModal();
    const monthLabel=unitTrustReportMonthLabel(report.month||viewMonth);
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop document-viewer-backdrop" id="modal-backdrop"><div class="modal document-viewer-modal unit-trust-report-modal" role="dialog" aria-modal="true" aria-labelledby="unit-trust-report-title"><div class="modal-head"><div><h2 id="unit-trust-report-title">UAP Unit Trust movement report</h2><p>${escapeHtml(monthLabel)} — interest, transfers and balance</p></div><button class="modal-close" data-report-preview-close aria-label="Close report">${icons.x}</button></div><div class="document-viewer-frame report-preview-frame" aria-live="polite">${unitTrustStatementHtml(report)}</div><div class="document-viewer-actions"><span>${icons.reports} Live Old Mutual / UAP ledger</span><button class="button secondary" data-unit-trust-download-modal="${escapeHtml(report.month||viewMonth||"")}">${icons.download}Download CSV</button><button class="button secondary" data-unit-trust-print>Print</button><button class="button primary" data-report-preview-close>Close</button></div></div></div>`);
    document.querySelectorAll("[data-report-preview-close]").forEach(button=>button.addEventListener("click",closeModal));
    document.querySelector("[data-unit-trust-download-modal]")?.addEventListener("click",()=>downloadUnitTrustReport(report.month||viewMonth||""));
    document.querySelector("[data-unit-trust-print]")?.addEventListener("click",()=>{
      const frame=document.querySelector("#modal-backdrop .report-preview-frame");
      if(!frame)return;
      const win=window.open("","_blank","noopener,noreferrer");
      if(!win)return toast("Allow pop-ups to print the report.");
      win.document.write(`<!doctype html><html><head><title>UAP Unit Trust report</title><style>
        body{font-family:Segoe UI,Arial,sans-serif;color:#122b3a;padding:24px}
        table{width:100%;border-collapse:collapse;font-size:12px}th,td{border-bottom:1px solid #d7e1e6;padding:8px;text-align:left}
        .num{text-align:right}small{display:block;color:#6d7f8b}.positive{color:#0f6b3c}.negative{color:#9b1c1c}
        .exec-report-preview-metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}
        article{border:1px solid #d9e4e8;padding:10px;border-radius:8px}span{display:block;color:#687b88;font-size:12px}strong{font-size:15px}
      </style></head><body>${frame.innerHTML}</body></html>`);
      win.document.close();win.focus();win.print();
    });
    document.getElementById("modal-backdrop")?.addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
  }catch(error){toast(error.message);}
}
function defaultUnitTrustMonth(available){
  if(state.unitTrust?.month)return state.unitTrust.month;
  const now=new Date();
  const current=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`;
  const months=available||[];
  if(months.includes(current))return current;
  return months[0]||current;
}
async function processFinanceVoucher(id) {
  const voucher=state.finance.vouchers.find(v=>String(v.id)===String(id));if(!voucher)return;
  const accounts=state.finance.accounts.filter(a=>!a.restricted&&a.balance>=voucher.amount);
  const list=accounts.map((a,index)=>`${index+1}. ${a.accountName} - ${money(a.balance)}`).join("\n");
  const choice=await promptDialog(`Select the paying account:\n\n${list}`,"1");if(choice===null)return;
  const account=accounts[Number(choice)-1];if(!account)return toast("Invalid account selection.");
  if(!await confirmDialog(`Process ${money(voucher.amount)} to ${voucher.supplier} from ${account.accountName}?`))return;
  try{await api(`/api/finance/vouchers/${id}/process`,{method:"POST",body:JSON.stringify({accountId:account.id,paymentMethod:voucher.paymentMethod})});state.finance=await api("/api/finance/command-center");render();toast("Payment processed and posted to the cashbook.");}catch(error){toast(error.message);}
}
function financeVoucherDetails(id) {
  const v=state.finance.vouchers.find(x=>String(x.id)===String(id));if(!v)return;
  detailModal("Payment voucher",`${v.voucherNumber} - ${v.department}`,[["Supplier",v.supplier],["Description",v.description],["Category",v.category],["Budget line",v.budgetLine],["Amount",money(v.amount)],["Requested by",v.requestedBy],["Status",v.status],["Finance comment",v.financeComment||"?"]]);
}
function downloadFinanceReceipt(id) {
  const row=state.finance.entries.find(x=>String(x.id)===String(id));if(!row)return;
  const text=`KASANGATI G40 KWAGALANA\nOFFICIAL RECEIPT\n\nReceipt: ${row.receiptNumber}\nDate: ${new Date(row.transactionDate).toLocaleDateString()}\nReceived from: ${row.counterparty}\nCategory: ${row.category}\nPayment method: ${row.paymentMethod}\nAmount: ${money(row.amount)}\nDescription: ${row.description}\n\nRecorded by: ${row.recordedBy}`;
  const link=document.createElement("a");link.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));link.download=`${row.receiptNumber}.txt`;link.click();URL.revokeObjectURL(link.href);toast("Receipt downloaded.");
}
async function reconcileFinanceAccount(id) {
  if(!canFinanceEditAccounts())return toast("Only Finance can reconcile bank accounts.");
  const account=state.finance.accounts.find(a=>String(a.id)===String(id));if(!account)return;
  if(!await confirmDialog(`Confirm that ${account.accountName} has been reconciled against the bank statement?`))return;
  try{await api(`/api/finance/accounts/${id}/reconcile`,{method:"POST",body:"{}"});state.finance=await api("/api/finance/command-center");render();toast("Bank reconciliation recorded.");}catch(error){toast(error.message);}
}
async function advanceProcurement(id) {
  try{const result=await api(`/api/finance/procurements/${id}/advance`,{method:"POST",body:"{}"});state.finance=await api("/api/finance/command-center");render();toast(`Procurement advanced to ${result.stage.replaceAll("_"," ")}.`);}catch(error){toast(error.message);}
}
function downloadGeneratedReport(scope,name,format="excel") {
  const extension=format==="pdf"?"pdf":"xml";
  const link=document.createElement("a");
  link.href=`/api/department-reports/${scope}.${extension}?name=${encodeURIComponent(name)}`;
  link.download="";document.body.appendChild(link);link.click();link.remove();
  toast(`${name} ${extension==="pdf"?"PDF":"Excel"} export started.`);
}
function operationalReportRows(scope,name){
  const lower=String(name).toLowerCase();
  if(scope==="investment"){const i=state.investment;if(lower.includes("revenue"))return i.transactions.filter(x=>x.transactionType==="revenue").map(x=>[x.reference,x.project,x.category,money(x.amount),new Date(x.transactionDate).toLocaleDateString()]);if(lower.includes("expense")||lower.includes("profit"))return i.transactions.map(x=>[x.reference,x.project,x.transactionType,money(x.amount),new Date(x.transactionDate).toLocaleDateString()]);if(lower.includes("investor"))return i.investors.map(x=>[x.investorName,x.project,x.fundingSource,money(x.amountInvested),x.status]);return i.projects.map(x=>[x.reference,x.name,x.status,money(x.currentValue),`${x.roi}% ROI`]);}
  if(scope==="welfare"){const w=state.welfare;if(lower.includes("contribution"))return w.contributions.map(x=>[x.reference,x.member,x.contributionType,money(x.amount),x.status]);if(lower.includes("payment")||lower.includes("beneficiary"))return w.payments.map(x=>[x.reference,x.beneficiary,x.category,money(x.amount),x.status]);return w.requests.map(x=>[x.reference,x.member,x.category,money(x.amount),x.status]);}
  if(scope==="finance")return (state.finance?.entries||[]).map(x=>[x.reference,x.counterparty,x.category,money(x.amount),x.status]);
  if(scope==="credits"){const c=state.credits||{},transactions=c.transactions||[],loans=c.loans||[],guarantors=c.guarantors||[],members=c.members||[],recovery=c.recovery||[],charges=c.charges||[];
    if(lower.includes("saving"))return transactions.filter(x=>/savings deposit|withdrawal/i.test(x.type)).map(x=>[x.receiptNumber||x.reference,x.member,x.type,money(x.amount),`${x.status} - ${new Date(x.createdAt).toLocaleDateString()}`]);
    if(lower.includes("daily transaction"))return transactions.map(x=>[x.receiptNumber||x.reference,x.member,x.type,money(x.amount),`${x.status} - ${new Date(x.createdAt).toLocaleDateString()}`]);
    if(lower.includes("guarantor"))return guarantors.map(x=>[x.loanReference,x.guarantor,`Guarantee for ${x.borrower}`,money(x.guaranteedAmount),x.status]);
    if(lower.includes("recovery"))return recovery.map(x=>[x.loanReference,x.member,x.actionType,money(x.outstanding),x.recoveryStatus]);
    if(lower.includes("defaulter"))return loans.filter(x=>x.status==="overdue"||Number(x.daysOverdue)>0).map(x=>[x.reference,x.member,x.product,money(x.balance),`${x.daysOverdue} days overdue`]);
    if(lower.includes("interest"))return charges.map(x=>[x.loanReference,x.member,x.chargeType,money(x.amount),x.status]);
    if(lower.includes("statement"))return members.map(x=>[x.memberNumber,x.name,"Member account",money(x.savings),x.status]);
    return loans.map(x=>[x.reference,x.member,x.product,money(x.amount),x.status]);}
  const center=scope==="legal"?state.legal:scope==="audit"?state.auditCenter:scope==="supervisory"?state.supervisory:null;
  const source=center?.cases||center?.findings||center?.recommendations||center?.contracts||[];
  return source.map(x=>[x.reference||x.caseNumber||x.findingNumber||x.recommendationNumber||"?",x.title||x.subject||x.description||"Record",x.department||x.category||scope,x.amount?money(x.amount):"?",x.status||x.riskLevel||"active"]);
}
function relativeTime(value){if(!value)return "Time unavailable";const timestamp=new Date(value).getTime();if(!Number.isFinite(timestamp))return String(value);const seconds=Math.max(0,Math.floor((Date.now()-timestamp)/1000));if(seconds<60)return "just now";if(seconds<3600){const n=Math.floor(seconds/60);return `${n} minute${n===1?"":"s"} ago`;}if(seconds<86400){const n=Math.floor(seconds/3600);return `${n} hour${n===1?"":"s"} ago`;}if(seconds<604800){const n=Math.floor(seconds/86400);return `${n} day${n===1?"":"s"} ago`;}return new Date(timestamp).toLocaleString();}
function openOperationalReportPreview(scope,name){const rows=operationalReportRows(scope,name),headers=["Reference","Record","Category / Type","Value","Status / Date"];closeModal();document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop document-viewer-backdrop" id="modal-backdrop"><div class="modal document-viewer-modal"><div class="modal-head"><div><h2>${escapeHtml(name)}</h2><p>Live in-system preview - ${rows.length} current record${rows.length===1?"":"s"}</p></div><button class="modal-close" data-report-preview-close>${icons.x}</button></div><div class="document-viewer-frame report-preview-frame"><div class="exec-html-report-preview"><div class="exec-report-preview-meta"><strong>Kasangati G40 Kwagalana</strong><span>Generated ${new Date().toLocaleString()}</span></div><div class="exec-report-preview-table"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.slice(0,100).map(row=>`<tr>${row.map(value=>`<td>${escapeHtml(String(value??"?"))}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="5">No current records.</td></tr>`}</tbody></table></div><p class="exec-report-preview-note">Preview shows up to 100 live records. Downloads contain the complete report.</p></div></div><div class="document-viewer-actions"><span>${icons.shield} Generated from current authorized records</span><button class="button secondary" data-operational-report-download="excel">${icons.download}Excel</button><button class="button secondary" data-operational-report-download="pdf">${icons.download}PDF</button><button class="button primary" data-report-preview-close>Close</button></div></div></div>`);document.querySelectorAll("[data-report-preview-close]").forEach(x=>x.onclick=closeModal);document.querySelectorAll("[data-operational-report-download]").forEach(x=>x.onclick=()=>downloadGeneratedReport(scope,name,x.dataset.operationalReportDownload));}
function downloadFinanceReport(name,format) { downloadGeneratedReport("finance",name,format); }
function executiveSearchView() {
  const results=state.executiveSearchResults||[];
  return `<div class="exec-search-summary">${icons.search}<div><strong>${results.length} result${results.length===1?"":"s"}</strong><span>for &quot;${escapeHtml(state.executiveSearchTerm||"")}&quot; across the organization</span></div></div><section class="exec-panel"><div class="exec-global-results">${results.map(r=>`<button data-executive-page="${r.target}"><span>${r.type}</span><div><strong>${r.title}</strong><small>${r.reference} - ${r.detail||""}</small></div><b>&gt;</b></button>`).join("")||`<div class="exec-empty">Type at least two characters in the global search bar.</div>`}</div></section>`;
}
async function executiveLoanDecision(id,decision) {
  const item=(state.executive.approvals||[]).find(x=>String(x.loanId||x.id)===String(id));
  if(!item)return toast("Loan authorization is no longer available.");
  const canDecide=Boolean(item.canCurrentUserDecide)||(item.pendingReviewers||[]).some(r=>Number(r.userId)===Number(state.user?.id));
  if(!canDecide)return toast("You are not an assigned Executive reviewer for this loan, or you already decided.");
  let comment="";
  if(decision!=="authorize") { comment=await promptDialog(decision==="reject"?"Reason for rejecting this loan:":"What information should Credits provide:",""); if(comment===null||!comment.trim())return; }
  else { if(!await confirmDialog(`Approve ${item.reference} for ${money(item.amount)}? Other Executive members may still need to record their decisions.`))return; }
  try {
    const result=await api(`/api/loans/${id}/decision`,{method:"POST",body:JSON.stringify({decision,comment})});
    state.executive=await api("/api/executive/command-center");
    render();
    toast(decision==="authorize"?"Executive approval recorded.":decision==="reject"?(result.advisoryReject?"Rejection recorded with reason. Loan continues — only Tabula can finally reject.":result.finalReject?"Loan finally rejected by Tabula Robert.":"Loan rejected."):"Loan returned to Credits for another full review.");
  } catch(error){toast(error.message);}
}async function executiveDecision(id,decision) {
  const item=state.executive.approvals.find(x=>String(x.id)===String(id)||String(x.loanId)===String(id));
  if(!item)return toast("Approval item is no longer available.");
  if(item.recordType==="loan")return executiveLoanDecision(item.loanId||item.id,decision==="approve"?"authorize":decision);
  let comment="";
  if(decision!=="approve") {
    comment=await promptDialog(decision==="reject"?"Reason for rejecting this request:":"What additional information is required:","");
    if(comment===null||!comment.trim())return;
  } else {
    if(!await confirmDialog(`Approve ${item.title}${item.amount?` for ${money(item.amount)}`:""}? This decision will be audited.`)) return;
    comment="";
  }
  try {
    await api(`/api/executive/approvals/${id}/decision`,{method:"POST",body:JSON.stringify({decision,comment})});
    state.executive=await api("/api/executive/command-center");render();
    toast(decision==="approve"?"Request approved.":decision==="reject"?"Request rejected.":"More information requested.");
  } catch(error){toast(error.message);}
}
async function executiveAssignReviewer(id) {
  try {
    if(!state.users) {
      const response=await api("/api/users");
      state.users=response.users;
    }
    const candidates=state.users.filter(user=>user.active&&user.id!==state.user.id).slice(0,25);
    const list=candidates.map((user,index)=>`${index+1}. ${user.fullName} - ${user.role}`).join("\n");
    const choice=await promptDialog(`Choose a reviewer by number:\n\n${list}`,"1");
    if(choice===null)return;
    const reviewer=candidates[Number(choice)-1];
    if(!reviewer)return toast("That reviewer number is invalid.");
    const comment=await promptDialog("Instructions for the reviewer:","Review the supporting information and submit a recommendation.");
    if(comment===null)return;
    const result=await api(`/api/executive/approvals/${id}/reviewer`,{method:"POST",body:JSON.stringify({reviewerId:reviewer.id,comment})});
    state.executive=await api("/api/executive/command-center");
    render();
    toast(`${result.reviewer} assigned as reviewer.`);
  } catch(error){toast(error.message);}
}
function executiveApprovalDetails(id) {
  const item=[...(state.executive.approvals||[]),...(state.executive.approvalHistory||[])].find(x=>String(x.id)===String(id)||String(x.loanId)===String(id));
  if(!item)return toast("Approval details are unavailable.");
  if(item.recordType==="loan")return openLoanDetails(item.loanId||item.id||item.reference);
  detailModal("Executive approval",`${item.reference} - ${item.department}`,[["Request",item.title],["Category",item.activityType.replaceAll("-"," ")],
    ["Amount",item.amount?money(item.amount):"Not financial"],["Requested by",item.createdBy],["Requested on",item.createdAt?new Date(item.createdAt).toLocaleDateString():"—"],
    ["Details",item.description||"—"],["Assigned reviewer",item.assignedTo||"Not assigned"],["Authority level",item.visibilityLevel],["Status",item.status.replaceAll("_"," ")],
    ["Decision by",item.decisionBy||"Pending"],["Decision date",item.decisionAt?new Date(item.decisionAt).toLocaleString():"Pending"],["Decision comment",item.decisionComment||"—"]]);
}
function downloadExecutiveReport(name,format="excel") { downloadGeneratedReport("executive",name,format); }
function executiveReportPreviewContent(name) {
  const e=state.executive,s=e.stats;
  let metrics=[],columns=[],rows=[];
  if(name==="Financial Report") {
    metrics=[["Approved income",money(s.organizationIncome)],["Approved expenditure",money(s.organizationExpenditure)],["Net balance",money(s.netBalance)],["Pending payments",money(e.finance.pending_payments)],["Budget utilized",`${e.finance.budgetUtilization}%`]];
    columns=["Reference","Type","Description","Department","Amount","Status"];
    rows=e.financeEntries.map(x=>[x.reference,x.entryType,x.description,x.department,money(x.amount),x.status]);
  } else if(name==="Loan Report") {
    metrics=[["Total savings",money(s.totalSavings)],["Outstanding loans",money(s.outstandingLoans)],["Active loans",e.loans.active],["Loans in default",e.loans.defaults],["Recovery rate",`${e.loans.recoveryRate}%`]];
    columns=["Loan","Member","Product","Amount","Balance","Status"];
    rows=e.recentLoans.map(x=>[x.reference,x.member,x.product,money(x.amount),money(x.balance),x.status]);
  } else if(name==="Investment Report") {
    metrics=[["UAP account",money(e.investment.unitTrust?.balance??e.investment.current_value)],[e.investment.unitTrust?.lastInterestMonth?`Last profit · ${uapMonthName(e.investment.unitTrust.lastInterestMonth)}`:"Last profit recorded",money(e.investment.unitTrust?.lastInterestAmount||0)],["Waiting for",uapMonthName(e.investment.unitTrust?.waitingMonth||uapNextMonth(e.investment.unitTrust?.lastInterestMonth))||"—"]];
    columns=["Project","Name","Status","Performance","Current value","Expected return"];
    rows=e.investmentProjects.map(x=>[x.reference,x.name,x.status,x.performanceStatus,money(x.currentValue),money(x.expectedReturn)]);
  } else if(name==="Welfare Report") {
    metrics=[["Since June 2024",money(e.welfare.collectedSince||e.welfareStanding?.collectedSince||0)],[`${e.welfare.contributionMonthLabel||"This month"} contributions`,money(e.welfare.monthlyContributions)],["Pending requests",e.welfare.pending],["Approved requests",e.welfare.approved],["Approved assistance",money(e.welfare.approved_amount)]];
    columns=["Reference","Member","Category","Amount","Status","Submitted"];
    rows=e.welfareRequests.map(x=>[x.reference,x.member,x.requestType,money(x.amount),x.status,new Date(x.createdAt).toLocaleDateString()]);
  } else if(name==="Legal Report") {
    metrics=[["Open legal cases",s.legalCases],["Contracts under review",e.legal.contracts],["Policies awaiting review",e.legal.policies],["Compliance alerts",e.legal.alerts]];
  } else if(name==="Audit Report") {
    metrics=[["Open findings",s.auditIssues],["Resolved findings",e.audit.resolved],["Departments under review",e.audit.departmentsUnderReview],["Compliance score",`${Number(e.audit.compliance).toFixed(1)}%`]];
  } else if(name==="Supervisory Report") {
    metrics=[["Pending recommendations",s.supervisoryRecommendations],["Pending follow-ups",e.supervisory.followups],["Departments below target",e.supervisory.departmentsBelowTarget],["Department performance",`${Math.round(Object.values(e.performance).reduce((a,b)=>a+b,0)/Math.max(1,Object.values(e.performance).length))}%`]];
  } else if(name==="Department Performance Report") {
    metrics=[["Departments",s.totalDepartments],["Below target",e.supervisory.departmentsBelowTarget],["Open audit issues",s.auditIssues],["Pending recommendations",s.supervisoryRecommendations]];
    columns=["Department","Performance","Status"];
    rows=Object.entries(e.performance).map(([department,value])=>[department.replace(/^./,c=>c.toUpperCase()),`${value}%`,value>=85?"On target":value>=80?"Needs monitoring":"Needs attention"]);
  } else {
    metrics=[["Total members",s.totalMembers],["Active members",s.activeMembers],["Organization net balance",money(s.netBalance)],["Total SACCO savings",money(s.totalSavings)],["Outstanding loans",money(s.outstandingLoans)],["Active investments",s.activeInvestments],["Welfare fund",money(s.welfareFundBalance)],["Pending approvals",s.pendingApprovals],["Open legal cases",s.legalCases],["Open audit issues",s.auditIssues],["Upcoming meetings",s.upcomingMeetings]];
    columns=["Department","Performance"];
    rows=Object.entries(e.performance).map(([department,value])=>[department.replace(/^./,c=>c.toUpperCase()),`${value}%`]);
  }
  const table=columns.length?`<div class="exec-report-preview-table"><table><thead><tr>${columns.map(x=>`<th>${escapeHtml(x)}</th>`).join("")}</tr></thead><tbody>${rows.slice(0,25).map(row=>`<tr>${row.map(value=>`<td>${escapeHtml(String(value??"?"))}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${columns.length}">No records are currently available.</td></tr>`}</tbody></table></div>`:"";
  return `<div class="exec-html-report-preview"><div class="exec-report-preview-meta"><strong>Kasangati G40 Kwagalana</strong><span>Generated ${new Date().toLocaleString()} - Live verified system data</span></div><div class="exec-report-preview-metrics">${metrics.map(([label,value])=>`<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong></article>`).join("")}</div>${table}<p class="exec-report-preview-note">Preview shows up to 25 current records. Use PDF or Excel to export the complete report.</p></div>`;
}
function openExecutiveReportPreview(name) {
  closeModal();
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop document-viewer-backdrop" id="modal-backdrop"><div class="modal document-viewer-modal" role="dialog" aria-modal="true" aria-labelledby="report-preview-title"><div class="modal-head"><div><h2 id="report-preview-title">${escapeHtml(name)}</h2><p>Live verified report preview generated from current system records</p></div><button class="modal-close" data-report-preview-close aria-label="Close preview">${icons.x}</button></div><div class="document-viewer-frame report-preview-frame" aria-live="polite">${executiveReportPreviewContent(name)}</div><div class="document-viewer-actions"><span>${icons.shield} Figures follow the same rules as the dashboard cards</span><button class="button secondary" data-report-download-format="excel">${icons.download}Excel</button><button class="button secondary" data-report-download-format="pdf">${icons.download}PDF</button><button class="button primary" data-report-preview-close>Close</button></div></div></div>`);
  document.querySelectorAll("[data-report-preview-close]").forEach(button=>button.addEventListener("click",closeModal));
  document.querySelectorAll("[data-report-download-format]").forEach(button=>button.addEventListener("click",()=>downloadExecutiveReport(name,button.dataset.reportDownloadFormat)));
  document.getElementById("modal-backdrop")?.addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
}
function openExecutiveMeetingModal() {
  const today=(()=>{try{return new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"});}catch(_){return new Date().toISOString().slice(0,10);}})();
  const hosts=(state.executive?.hostingFee?.members||state.finance?.hostingFee?.members||[]).map(m=>`<option value="${m.id}">${escapeHtml(m.name)}</option>`).join("");
  const expected=Number(state.executive?.hostingFee?.expected||state.finance?.hostingFee?.expected||50000);
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Schedule organization meeting</h2><p>Members see this on their dashboards. If hosting fee is collected, the last round is closed and a new one starts for this date.</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <form class="form" id="executive-meeting-form"><div class="form-grid"><div class="field full"><label>Meeting title</label><input name="title" required placeholder="e.g. November members meeting"></div><div class="field"><label>Meeting type</label><select name="meetingType"><option>Member meeting</option><option>Board Meeting</option><option>Executive Meeting</option><option>Loan Committee</option><option>Welfare Meeting</option><option>Investment Meeting</option><option>Training</option></select></div><div class="field"><label>Venue / host home</label><input name="venue" placeholder="Where members will meet"></div><div class="field"><label>Host member</label><select name="hostMemberId"><option value="">Not specified</option>${hosts}</select><small>The host also pays the hosting fee.</small></div><div class="field"><label>Date</label><input name="date" type="date" value="${today}" required></div><div class="field"><label>Start time</label><input name="time" type="time" value="21:00" required></div><div class="field"><label>End time</label><input name="endTime" type="time" value="00:00"></div><div class="field"><label>Hosting fee (UGX)</label><input name="hostingFeeAmount" type="number" step="any" value="${expected}"></div><div class="field full"><label class="check-field"><input name="alreadyHeld" type="checkbox"><span>This meeting already took place</span></label></div><div class="field full"><label class="check-field"><input name="collectHostingFee" type="checkbox" checked><span>Collect hosting fee for this meeting from every member, including the host</span></label><small>For a new sitting this notifies every member, including the host, and starts a fresh hosting round.</small></div><div class="field full"><label>Agenda</label><textarea name="agenda" rows="10" placeholder="1. Opening prayer"></textarea></div></div>${formActions("Save meeting")}</form></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;document.getElementById("executive-meeting-form").onsubmit=submitExecutiveMeeting;
}
async function submitExecutiveMeeting(event) {
  event.preventDefault();
  const form=event.currentTarget;
  const data=Object.fromEntries(new FormData(form));
  data.scheduledAt=`${data.date}T${data.time}:00+03:00`;
  data.collectHostingFee=Boolean(form.elements.collectHostingFee?.checked);
  data.alreadyHeld=Boolean(form.elements.alreadyHeld?.checked);
  data.hostingFeeAmount=Number(data.hostingFeeAmount||50000);
  try{await api("/api/executive/meetings",{method:"POST",body:JSON.stringify(data)});closeModal();state.executive=await api("/api/executive/command-center");state.page="executive-meetings";render();toast(data.collectHostingFee?"Meeting scheduled. Hosting fee round opened and members notified.":"Meeting scheduled. Members notified.");}
  catch(error){toast(error.message);}
}
function openExecutiveTaskModal() {
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Assign executive task</h2><p>Create a traceable task for executive follow-up</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <form class="form" id="executive-task-form"><div class="form-grid"><div class="field full"><label>Task title</label><input name="title" required></div><div class="field full"><label>Instructions</label><textarea name="description" required></textarea></div><div class="field"><label>Visibility</label><select name="visibilityLevel"><option value="2">Operational</option><option value="3" selected>Officer</option><option value="4">Executive only</option></select></div></div>${formActions("Assign task")}</form></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;document.getElementById("executive-task-form").onsubmit=async event=>{event.preventDefault();const data=Object.fromEntries(new FormData(event.currentTarget));data.activityType="executive-task";try{await api("/api/organization/departments/executive/activities",{method:"POST",body:JSON.stringify(data)});closeModal();state.executive=await api("/api/executive/command-center");render();toast("Executive task assigned and added to the audit trail.");}catch(error){toast(error.message);}};
}

function investmentDashboardView() {
  const i=state.investment;if(!i)return `<div class="executive-loading">Loading Investment workspace?</div>`;
  const s=i.stats,u=i.unitTrust;
  const cards=u?[
    ["UAP account",money(u.balance),"building","investment-projects","Live book — does not move until interest is entered"],
    [u.lastInterestMonth?`Last profit · ${uapMonthName(u.lastInterestMonth)}`:"Last profit recorded",money(u.lastInterestAmount||0),"arrowUp","investment-projects",u.lastInterestAmount?"As Finance entered it":"Nothing recorded yet"],
    ["Waiting for",uapMonthName(u.waitingMonth||uapNextMonth(u.lastInterestMonth))||"—","clock","investment-projects","Stays until that month's profit is entered"]
  ]:[
    ["Total Portfolio",money(s.totalPortfolio),"building","investment-portfolio","Current portfolio value"],
    ["Active Projects",s.activeProjects,"reports","investment-projects","Income-generating projects"],
    ["Under Construction",s.underConstruction,"building","investment-projects","Implementation stage"],
    ["Completed Projects",s.completedProjects,"check","investment-projects","Closed implementation"]
  ];
  return `<div class="finance-title-strip finance-welcome-strip"><div><h2>Good ${new Date().getHours()<12?"morning":new Date().getHours()<17?"afternoon":"evening"}, ${escapeHtml((actor()||"there").split(" ")[0])}</h2></div><time>${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</time></div>
    <div class="exec-module-metrics" style="margin-bottom:14px">${cards.map((card,index)=>financeUnitTrustMetric(card[0],card[1],card[4],["violet","green","blue","orange"][index])).join("")}</div>
    ${u?"":`<div class="finance-stat-grid investment-stat-grid">${cards.map((card,index)=>investmentStatCard(...card,index)).join("")}</div>`}
    <div class="investment-dashboard-grid">
      ${investmentPortfolioWidget(i)}${investmentActiveProjectsWidget(i)}${investmentTrendWidget(i)}${investmentNotificationsWidget(i)}
      ${investmentProfitLossWidget(i)}${investmentTopProjectsWidget(i)}${investmentBudgetWidget(i)}${investmentProposalWidget(i)}
    </div>
    <div class="investment-lower-grid">${investmentTransactionsWidget(i)}${investmentMilestonesWidget(i)}${investmentQuickStatsWidget(i)}</div>
    ${investmentQuickPanel()}`;
}
function investmentStatCard(label,value,icon,target,note,index) {
  const colors=["blue","green","violet","orange","green","red","orange","teal","violet","blue","red","green"];
  return `<button class="finance-stat-card investment-stat-card" data-investment-page="${target}"><span class="${colors[index]}">${icons[icon]}</span><div><small>${label}</small><strong>${value}</strong><em>${note}</em></div><b>View details ></b></button>`;
}
function investmentPortfolioWidget(i) {
  const total=Math.max(i.categories.reduce((s,x)=>s+x.value,0),1),colors=["blue","green","violet","orange","red","teal"];
  let cursor=0;const stops=i.categories.map((x,index)=>{const start=cursor;cursor+=x.value/total*100;return `${["#2372d8","#d89b00","#724bdc","#ed8e09","#ec3349","#0aa0a8"][index%6]} ${start}% ${cursor}%`}).join(",");
  return `<section class="finance-panel investment-portfolio-panel"><div class="finance-panel-head"><div><h3>Investment Portfolio Overview</h3><p>Capital allocation and current value</p></div><button data-investment-page="investment-portfolio">Open portfolio &gt;</button></div>
    <div class="investment-portfolio-layout"><div class="investment-donut" style="background:radial-gradient(circle,#fff 0 52%,transparent 53%),conic-gradient(${stops||"#ddd 0 100%"})"><strong>${money(i.portfolio.portfolioValue)}</strong><span>Total portfolio</span></div><div class="investment-allocation">${i.categories.map((x,index)=>`<div><i class="${colors[index%colors.length]}"></i><span>${x.category}</span><strong>${money(x.value)} - ${Math.round(x.value/total*100)}%</strong></div>`).join("")}</div></div>
    <div class="investment-portfolio-metrics"><span>UAP account<strong>${money(i.unitTrust?.balance??i.portfolio.portfolioValue)}</strong></span><span>Last profit${i.unitTrust?.lastInterestMonth?` · ${uapMonthName(i.unitTrust.lastInterestMonth)}`:""}<strong>${money(i.unitTrust?.lastInterestAmount??0)}</strong></span><span>Waiting for<strong>${uapMonthName(i.unitTrust?.waitingMonth||uapNextMonth(i.unitTrust?.lastInterestMonth))||"—"}</strong></span></div></section>`;
}
function investmentActiveProjectsWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Active Projects</h3><p>Live unit trust first, then other projects</p></div><button data-investment-page="investment-projects">View all ></button></div><div class="investment-project-mini">${i.projects.slice(0,4).map(p=>{
    const live=Boolean(p.isUnitTrust);
    return `<article><div class="investment-project-icon ${p.category?.toLowerCase().replaceAll(" ","-")}">${icons.building}</div><div><span>${live?"Old Mutual":(p.category||"Investment")}</span><strong>${p.name}</strong>${live?`<p>At rest ${money(p.currentValue)}. Waiting for ${uapMonthName(p.unitTrust?.waitingMonth||uapNextMonth(p.unitTrust?.lastInterestMonth))||"this month"}'s profit.</p>`:progress(`Completion - ${p.progress}%`,money(p.budget),p.progress,p.progress<50?"amber":"lime")}</div><div><small>${live?"Last profit":"Profit"}</small><b class="${p.profit>=0?"positive":"negative"}">${money(live?(p.unitTrust?.lastInterestAmount??0):p.profit)}</b></div></article>`;
  }).join("")}</div></section>`;
}
function investmentTrendWidget(i) {
  const max=Math.max(...i.monthly.flatMap(x=>[x.revenue,x.expenses,x.profit]),1);
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Investment Performance</h3><p>Revenue, expenses and profit trend</p></div><button data-investment-page="investment-analytics">Analytics ></button></div><div class="investment-trend-chart">${i.monthly.map(x=>`<div><div><i class="revenue" style="height:${x.revenue/max*100}%"></i><i class="expense" style="height:${x.expenses/max*100}%"></i><i class="profit" style="height:${Math.max(2,x.profit/max*100)}%"></i></div><span>${x.month}</span></div>`).join("")}</div><div class="exec-legend"><span><i class="revenue"></i>Revenue</span><span><i class="expense"></i>Expenses</span><span><i class="profit"></i>Profit</span></div></section>`;
}
function investmentNotificationsWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Alerts & Notifications</h3><p>Portfolio attention items</p></div><button data-investment-page="investment-notifications">View all ></button></div><div class="finance-notifications">${i.notifications.map(n=>`<div class="${n.level}"><span>${n.level==="success"?icons.check:icons.info}</span><strong>${n.title}</strong><time>${relativeTime(n.createdAt||n.time)}</time></div>`).join("")}</div></section>`;
}
function investmentProfitLossWidget(i) {
  const revenue=i.transactions.filter(t=>t.transactionType==="revenue").reduce((s,t)=>s+t.amount,0),expenses=i.transactions.filter(t=>t.transactionType==="expense").reduce((s,t)=>s+t.amount,0),profit=revenue-expenses;
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Profit & Loss Summary</h3><p>Current recorded investment activity</p></div><button data-investment-page="investment-pl">Full P&L &gt;</button></div><div class="investment-pl-flow"><div><span>Total Revenue</span><strong>${money(revenue)}</strong></div><i>-</i><div><span>Expenses</span><strong class="negative">${money(expenses)}</strong></div><i>=</i><div><span>Net Profit</span><strong class="positive">${money(profit)}</strong></div></div>${progress("Profit margin",`${revenue?Math.round(profit/revenue*100):0}%`,revenue?Math.max(0,profit/revenue*100):0,"lime")}</section>`;
}
function investmentTopProjectsWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Top Performing Projects</h3><p>ROI and current profitability</p></div><button data-investment-page="investment-projects">All projects &gt;</button></div><div class="investment-ranking">${[...i.projects].sort((a,b)=>b.roi-a.roi).map((p,index)=>`<div><b>${index+1}</b><div><strong>${p.name}</strong><small>${p.performanceStatus.replaceAll("_"," ")}</small></div><span>${p.roi}% ROI</span><strong>${money(p.profit)}</strong></div>`).join("")}</div></section>`;
}
function investmentBudgetWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Budget Utilization by Project</h3><p>Project costs against approved budget</p></div><button data-investment-page="investment-budgets">View budgets &gt;</button></div><div class="finance-budget-table investment-budget-table"><div class="head"><span>Project</span><span>Budget</span><span>Spent</span><span>Utilization</span></div>${i.projects.map(p=>`<div><strong>${p.name}</strong><span>${money(p.budget)}</span><span>${money(p.expenses)}</span><span><i class="${p.budgetUtilization>=100?"danger":p.budgetUtilization>=80?"warning":""}" style="width:${Math.min(100,p.budgetUtilization)}%"></i><b>${p.budgetUtilization}%</b></span></div>`).join("")}</div></section>`;
}
function investmentProposalWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Pending Investment Proposals</h3><p>Opportunity approval pipeline</p></div><button data-investment-page="investment-proposals">View all ></button></div><div class="investment-proposal-mini">${i.proposals.filter(p=>!["approved","rejected","closed"].includes(p.status)).slice(0,5).map(p=>`<div><div><strong>${p.title}</strong><small>${p.reference} - ${p.expectedRoi}% expected ROI</small></div><b>${money(p.estimatedCost)}</b>${status(p.status)}</div>`).join("")||`<div class="exec-empty">No pending proposals.</div>`}</div></section>`;
}
function investmentTransactionsWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Recent Investment Transactions</h3><p>Project revenue and expenses</p></div><button data-investment-page="investment-revenue">View all ></button></div><div class="table-scroll"><table class="finance-compact-table"><thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Project</th><th>Amount</th><th>By</th></tr></thead><tbody>${i.transactions.slice(0,8).map(t=>`<tr><td>${new Date(t.transactionDate).toLocaleDateString()}</td><td>${status(t.transactionType)}</td><td>${t.description}</td><td>${t.project}</td><td class="${t.transactionType==="revenue"?"positive":"negative"}">${money(t.amount)}</td><td>${t.recordedBy}</td></tr>`).join("")}</tbody></table></div></section>`;
}
function investmentMilestonesWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Project Timeline & Milestones</h3><p>Upcoming completion targets</p></div><button data-investment-page="investment-projects">Open timeline &gt;</button></div><div class="investment-milestones">${[...i.projects].sort((a,b)=>new Date(a.endsOn)-new Date(b.endsOn)).map(p=>`<div><span>${icons.clock}</span><div><strong>${p.name}</strong><small>${p.endsOn?`Expected ${new Date(p.endsOn).toLocaleDateString()}`:"Completion date pending"}</small></div><div class="exec-track"><i style="width:${p.progress}%"></i></div><b>${p.progress}%</b></div>`).join("")}</div></section>`;
}
function investmentQuickStatsWidget(i) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Quick Investment Stats</h3><p>Portfolio composition</p></div></div><div class="investment-quick-stats">${[
    ["Total projects",i.projects.length],["Profitable projects",i.projects.filter(p=>p.profit>0).length],["Loss-making projects",i.projects.filter(p=>p.profit<0).length],
    ["Projects in planning",i.projects.filter(p=>p.status==="planning").length],["Projects completed",i.stats.completedProjects],["Average ROI",`${i.stats.roi}%`]
  ].map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join("")}</div></section>`;
}
function investmentQuickPanel() {
  return `<div class="exec-floating"><button class="exec-fab investment-fab" data-action="investment-quick">${icons.plus}<span>Quick Actions</span></button>${state.investmentQuickOpen?`<div class="exec-quick-menu">
    <button data-investment-modal="project">${icons.building}Add project</button><button data-investment-modal="proposal">${icons.file}Create proposal</button>
    <button data-investment-modal="revenue">${icons.arrowDown}Record revenue</button><button data-investment-modal="expense">${icons.arrowUp}Record expense</button>
    <button data-investment-report="Project Performance Report" data-format="pdf">${icons.reports}Generate report</button></div>`:""}</div>`;
}
function investmentProjectsView() {
  const i=state.investment;
  return `<div class="investment-project-grid">${i.projects.map(p=>`<article class="investment-project-card"><div class="investment-card-banner ${p.category?.toLowerCase().replaceAll(" ","-")}" ${p.photoUrl?`style="background-image:linear-gradient(135deg,rgba(8,37,70,.75),rgba(35,113,215,.58)),url('${p.photoUrl}')"`:""}><span>${p.category||"Investment"}</span><b>${p.reference}</b></div><div class="investment-card-body"><div><h3>${p.name}</h3>${status(p.status)}</div><p>${p.description}</p><div class="investment-project-facts"><span>Location<strong>${p.location||"?"}</strong></span><span>Manager<strong>${p.manager||"?"}</strong></span><span>Budget<strong>${money(p.budget)}</strong></span><span>Profit<strong class="${p.profit>=0?"positive":"negative"}">${money(p.profit)}</strong></span></div>${progress(`Project progress - ${p.progress}%`,p.performanceStatus.replaceAll("_"," "),p.progress,p.progress<50?"amber":"lime")}<div class="record-actions"><button data-investment-project="${p.id}">${icons.eye} View</button><button data-investment-edit="project" data-record-id="${p.id}">Edit</button><button class="danger-action" data-investment-delete="project" data-record-id="${p.id}">${icons.trash} Delete</button></div></div></article>`).join("")}</div>`;
}
function investmentPortfolioView() {
  const i=state.investment;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Capital invested",money(i.portfolio.totalInvested),"blue")}${executiveModuleMetric("Current value",money(i.portfolio.portfolioValue),"green")}${executiveModuleMetric("Profit",money(i.portfolio.profit),"violet")}${executiveModuleMetric("Growth",`${i.portfolio.growth}%`,"orange")}</div>
    <div class="exec-analytics-grid">${investmentPortfolioWidget(i)}${investmentTrendWidget(i)}${investmentTopProjectsWidget(i)}${investmentBudgetWidget(i)}</div>`;
}
function investmentProposalsView() {
  const stages=["investment_review","financial_analysis","executive_approval","approved","funded","project_started","monitoring","closed"];
  return `<div class="credits-workflow investment-workflow">${["Proposal","Investment Review","Financial Analysis","Executive Approval","Funding","Project Starts","Monitoring","Closed"].map((x,index)=>`<span><b>${index+1}</b>${x}</span>`).join("<i>&gt;</i>")}</div><div class="investment-proposal-list">${state.investment.proposals.map(p=>`<article><div><span>${p.reference} - ${p.category}</span><h3>${p.title}</h3><p>${p.description}</p><small>Risk: ${p.riskAssessment} - Created by ${p.createdBy}</small></div><div><strong>${money(p.estimatedCost)}</strong><small>Revenue ${money(p.expectedRevenue)} - ROI ${p.expectedRoi}%</small></div>${status(p.status)}<div>${!["executive_approval","approved","rejected","closed"].includes(p.status)?`<button class="advance" data-investment-proposal="${p.id}">Advance to ${stages[stages.indexOf(p.status)+1]?.replaceAll("_"," ")||"next stage"} &gt;</button>`:""}<button data-investment-proposal-detail="${p.id}">Details</button></div></article>`).join("")}</div>`;
}
function investmentInvestorsView() {
  const i=state.investment;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Funding sources",i.stats.totalInvestors,"blue")}${executiveModuleMetric("Capital provided",money(i.investors.reduce((s,x)=>s+x.amountInvested,0)),"green")}${executiveModuleMetric("Expected returns",money(i.investors.reduce((s,x)=>s+x.expectedReturns,0)),"violet")}${executiveModuleMetric("Outstanding returns",money(i.investors.reduce((s,x)=>s+x.outstandingReturns,0)),"orange")}</div>
    ${financeDataTable("Member investment applications",["Reference","Member","Project","Amount","Payment","Submitted","Status","Evidence / Actions"],(i.memberApplications||[]).map(x=>[x.reference,`${x.member}<small>${x.memberNumber}</small>`,x.project,money(x.amount),`${x.paymentMethod}<small>${x.paymentReference}</small>`,new Date(x.createdAt).toLocaleString(),status(x.status),`<div class="record-actions">${x.hasEvidence?`<a href="/api/member/investments/${x.id}/evidence" target="_blank">${icons.eye} Proof</a>`:""}${x.status==="investment_review"?`<button data-member-investment-decision="approve" data-application-id="${x.id}">Approve</button><button data-member-investment-decision="more_information" data-application-id="${x.id}">More info</button><button class="danger-action" data-member-investment-decision="reject" data-application-id="${x.id}">Reject</button>`:""}</div>`]))}
    ${financeDataTable("Investors and funding sources",["Investor / Source","Project","Funding type","Investment date","Amount","Ownership","Expected returns","Paid","Outstanding","Status"],i.investors.map(x=>[x.investorName,x.project,x.fundingSource,new Date(x.investmentDate).toLocaleDateString(),money(x.amountInvested),`${x.ownershipPercentage}%`,money(x.expectedReturns),money(x.paymentsReceived),money(x.outstandingReturns),status(x.status)]))}`;
}
function investmentRevenueView() {
  const i=state.investment,rows=i.transactions.filter(t=>t.transactionType==="revenue");
  return `<div class="exec-module-metrics">${executiveModuleMetric("Monthly revenue",money(rows.reduce((s,x)=>s+x.amount,0)),"green")}${executiveModuleMetric("Transactions",rows.length,"blue")}${executiveModuleMetric("Top project",[...i.projects].sort((a,b)=>b.revenue-a.revenue)[0]?.name||"?","violet")}${executiveModuleMetric("Revenue sources",new Set(rows.map(x=>x.category)).size,"orange")}</div>
    ${financeDataTable("Investment revenue ledger",["Reference","Date","Project","Category","Description","Amount","Recorded by","Actions"],rows.map(x=>[x.reference,new Date(x.transactionDate).toLocaleDateString(),x.project,x.category,x.description,money(x.amount),x.recordedBy,`<div class="record-actions"><button data-investment-transaction="${x.id}">${icons.eye} View</button>${x.supportingDocument?`<a href="${x.supportingDocument}" target="_blank">${icons.file} File</a>`:""}<button class="danger-action" data-investment-delete="transaction" data-record-id="${x.id}">${icons.trash}</button></div>`]))}`;
}
function investmentExpensesView() {
  const i=state.investment,rows=i.transactions.filter(t=>t.transactionType==="expense");
  return `<div class="exec-module-metrics">${executiveModuleMetric("Monthly expenses",money(rows.reduce((s,x)=>s+x.amount,0)),"red")}${executiveModuleMetric("Cost records",rows.length,"blue")}${executiveModuleMetric("Highest-cost project",[...i.projects].sort((a,b)=>b.expenses-a.expenses)[0]?.name||"?","violet")}${executiveModuleMetric("Cost categories",new Set(rows.map(x=>x.category)).size,"orange")}</div>
    ${financeDataTable("Investment expense ledger",["Reference","Date","Project","Category","Description","Amount","Recorded by","Actions"],rows.map(x=>[x.reference,new Date(x.transactionDate).toLocaleDateString(),x.project,x.category,x.description,money(x.amount),x.recordedBy,`<div class="record-actions"><button data-investment-transaction="${x.id}">${icons.eye} View</button>${x.supportingDocument?`<a href="${x.supportingDocument}" target="_blank">${icons.file} File</a>`:""}<button class="danger-action" data-investment-delete="transaction" data-record-id="${x.id}">${icons.trash}</button></div>`]))}`;
}
function investmentProfitLossView() {
  const i=state.investment;
  return `<div class="exec-analytics-grid">${investmentProfitLossWidget(i)}${investmentTrendWidget(i)}${investmentTopProjectsWidget(i)}
    ${financeDataTable("Project profit and loss",["Project","Revenue","Expenses","Net profit","ROI","Performance"],i.projects.map(p=>[p.name,money(p.revenue),money(p.expenses),`<strong class="${p.profit>=0?"positive":"negative"}">${money(p.profit)}</strong>`,`${p.roi}%`,status(p.performanceStatus)]))}</div>`;
}
function investmentBudgetsView() {
  const i=state.investment;
  return `<div class="finance-budget-cards investment-budget-cards">${i.projects.map(p=>`<article class="${p.budgetUtilization>=100?"danger":p.budgetUtilization>=80?"warning":""}"><div><span>${p.reference}</span>${status(p.status)}</div><h3>${p.name}</h3><p>Budget ${money(p.budget)} - Invested ${money(p.capitalInvested)}</p>${progress("Actual project spending",`${p.budgetUtilization}%`,Math.min(100,p.budgetUtilization),p.budgetUtilization>=80?"amber":"lime")}<small>Spent ${money(p.expenses)} - Budget remaining ${money(Math.max(0,p.budget-p.expenses))}</small></article>`).join("")}</div>`;
}
function investmentAssetsView() {
  const i=state.investment;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Registered assets",i.assets.length,"blue")}${executiveModuleMetric("Acquisition value",money(i.assets.reduce((s,x)=>s+x.acquisitionValue,0)),"violet")}${executiveModuleMetric("Current value",money(i.assets.reduce((s,x)=>s+x.currentValue,0)),"green")}${executiveModuleMetric("Locations",new Set(i.assets.map(x=>x.location)).size,"orange")}</div>
    ${financeDataTable("Investment asset register",["Photo","Asset code","Asset","Type","Project","Acquisition value","Current value","Location","Status","Actions"],i.assets.map(a=>[a.photoUrl?`<img class="asset-table-photo" src="${a.photoUrl}" alt="${escapeHtml(a.assetName)}">`:"?",a.assetCode,a.assetName,a.assetType,a.project||"Portfolio-wide",money(a.acquisitionValue),money(a.currentValue),a.location||"?",status(a.status),`<div class="record-actions"><button data-investment-asset="${a.id}">${icons.eye} View</button><button data-investment-edit="asset" data-record-id="${a.id}">Edit</button><button class="danger-action" data-investment-delete="asset" data-record-id="${a.id}">${icons.trash}</button></div>`]))}`;
}
function investmentContractsView() {
  return financeDataTable("Investment contracts",["Reference","Agreement","Type","Project","Counterparty","Value","Start","End","Status","Document"],state.investment.contracts.map(c=>[c.reference,c.title,c.contractType,c.project||"Portfolio-wide",c.counterparty,money(c.contractValue),c.startsOn?new Date(c.startsOn).toLocaleDateString():"?",c.endsOn?new Date(c.endsOn).toLocaleDateString():"?",status(c.status),c.documentReference||"?"]));
}
function investmentReportsView() {
  return standingReportsSection();
}
function investmentAnalyticsView() {
  const i=state.investment;
  return `<div class="exec-analytics-grid">${investmentTrendWidget(i)}${investmentPortfolioWidget(i)}${investmentTopProjectsWidget(i)}${investmentBudgetWidget(i)}
    <section class="finance-panel"><div class="finance-panel-head"><div><h3>Project Progress</h3><p>Completion comparison</p></div></div><div class="finance-spending-list">${i.projects.map(p=>`<div><div><span>${p.name}</span><strong>${p.progress}%</strong></div><div class="exec-track"><i style="width:${p.progress}%"></i></div><small>${p.status} - ${p.performanceStatus.replaceAll("_"," ")}</small></div>`).join("")}</div></section>
    <section class="finance-panel"><div class="finance-panel-head"><div><h3>ROI Comparison</h3><p>Return by project</p></div></div><div class="finance-category-list">${i.projects.map(p=>`<div><span>${p.name}</span><i><b style="width:${Math.max(0,Math.min(100,p.roi*4))}%"></b></i><strong>${p.roi}%</strong></div>`).join("")}</div></section></div>`;
}
function investmentDocumentsView() {
  const known=["Policies","Signed Contracts","Investment Proposals","Performance Reports","Agreements","Minutes"];
  const docs=state.investment.documents||[];
  const other=docs.filter(d=>!known.includes(d.documentType));
  const row=(d)=>`<div class="exec-document-row"><span>${icons.file}</span><div><strong>${escapeHtml(d.title)}</strong><small>${escapeHtml(d.reference)} - ${escapeHtml(d.documentType)} - Version ${escapeHtml(d.version)}${d.visibilityLevel!=null?` · Who can see: ${Number(d.visibilityLevel)<=1?"Members":Number(d.visibilityLevel)===3?"Selected departments":"All departments"}`:""}</small></div>${status(d.status)}${d.hasFile?`<div class="document-actions"><a href="/api/documents/${d.id}/view" target="_blank">${icons.eye}View</a><a href="/api/documents/${d.id}/download">${icons.download}</a></div>`:`<span class="status pending">No file</span>`}</div>`;
  return `<div class="exec-document-groups">${known.map(type=>{const rows=docs.filter(d=>d.documentType===type);return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>${type}</h3><p>${rows.length} investment document${rows.length===1?"":"s"}</p></div></div>${rows.map(row).join("")||`<div class="exec-empty">No documents in this category.</div>`}</section>`;}).join("")}${other.length?`<section class="finance-panel"><div class="finance-panel-head"><div><h3>Other documents</h3><p>${other.length} custom-typed document${other.length===1?"":"s"}</p></div></div>${other.map(row).join("")}</section>`:""}</div>`;
}
function investmentNotificationsView() {
  const items=visibleAlerts(state.investment.notifications);
  return `<section class="finance-panel"><div class="exec-notification-page">${items.map(n=>`<article><span>${icons.bell}</span><div><small>${n.level}</small><h3>${n.title}</h3><p>Investment Department portfolio alert</p></div><time>${relativeTime(n.createdAt||n.time)}</time><button type="button" data-dismiss-alert="${escapeHtml(alertKey(n))}">Mark read</button></article>`).join("")||`<div class="exec-empty">No unread notifications.</div>`}</div></section>`;
}
function investmentSettingsView() {
  return `<div class="settings-grid"><div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Portfolio controls</h2><p class="card-subtitle">Performance and monitoring rules</p></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.reports}</div><div class="setting-copy"><strong>ROI monitoring</strong><span>Project revenue, expenses and invested capital update ROI automatically</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.clock}</div><div class="setting-copy"><strong>Milestone alerts</strong><span>Upcoming completion dates and underperforming progress are highlighted</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.approvals}</div><div class="setting-copy"><strong>Executive proposal authority</strong><span>Financially analyzed proposals require Executive decision before funding</span></div>${status("active")}</div></div>
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Department boundaries</h2><p class="card-subtitle">Enforced by server permissions</p></div></div>
    <div class="setting-row"><div class="setting-icon">${icons.lock}</div><div class="setting-copy"><strong>Credits isolation</strong><span>Investment cannot access member savings, loans, guarantors or repayments</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.lock}</div><div class="setting-copy"><strong>Finance isolation</strong><span>Project tracking does not permit editing organization cashbooks or bank accounts</span></div>${status("active")}</div>
    <div class="setting-row"><div class="setting-icon">${icons.audit}</div><div class="setting-copy"><strong>Audit trail</strong><span>Projects, proposals, income, costs and decisions are permanently logged</span></div>${status("active")}</div></div></div>`;
}
function investmentSearchView() {
  const results=state.investmentSearchResults||[];
  return `<div class="exec-search-summary">${icons.search}<div><strong>${results.length} investment result${results.length===1?"":"s"}</strong><span>for &quot;${escapeHtml(state.investmentSearchTerm||"")}&quot;</span></div></div><section class="finance-panel"><div class="exec-global-results">${results.map(r=>`<button data-investment-page="${r.target}"><span>${r.type}</span><div><strong>${r.title}</strong><small>${r.reference} - ${r.detail||""}</small></div><b>&gt;</b></button>`).join("")||`<div class="exec-empty">Type at least two characters to search Investment.</div>`}</div></section>`;
}
function investmentProjectOptions() {
  return state.investment.projects.map(p=>`<option value="${p.id}">${p.reference} - ${p.name}</option>`).join("");
}
function approvedInvestmentProposalOptions(){const used=new Set(state.investment.projects.map(p=>p.proposalId).filter(Boolean).map(String));return state.investment.proposals.filter(p=>["approved","funded"].includes(p.status)&&!used.has(String(p.id))).map(p=>`<option value="${p.id}">${p.reference} - ${escapeHtml(p.title)} - ${money(p.estimatedCost)}</option>`).join("");}
function openInvestmentModal(type,existing=null) {
  const transactionType=type==="expense"?"expense":"revenue";
  const forms={
    project:["Add investment project","Register a monitored income-generating venture",`<form class="form" data-investment-form="project"><div class="form-grid"><div class="field full"><label>Project name</label><input name="name" required></div><div class="field"><label>Category</label><select name="category"><option>Real Estate</option><option>Agriculture</option><option>Transport</option><option>Retail & Trade</option><option>Manufacturing</option><option>Hospitality</option><option>Other</option></select></div><div class="field"><label>Location</label><input name="location" required></div><div class="field"><label>Budget (UGX)</label><input name="budget" type="number" min="1" required></div><div class="field"><label>Capital invested</label><input name="capitalInvested" type="number" min="0"></div><div class="field"><label>Current value</label><input name="currentValue" type="number" min="0"></div><div class="field"><label>Expected return</label><input name="expectedReturn" type="number" min="0"></div><div class="field"><label>Status</label><select name="status"><option>planning</option><option>active</option><option>construction</option><option>completed</option></select></div><div class="field"><label>Progress (%)</label><input name="progress" type="number" min="0" max="100" value="0"></div><div class="field"><label>Manager</label><input name="manager"></div><div class="field"><label>Funding source</label><input name="fundingSource" value="Organization Capital"></div><div class="field"><label>Start date</label><input name="startDate" type="date"></div><div class="field"><label>Completion date</label><input name="completionDate" type="date"></div><div class="field full"><label>Description</label><textarea name="description" required></textarea></div><div class="field full"><label>Document reference</label><input name="supportingDocument"></div></div>${formActions("Register project")}</form>`],
    proposal:["Create investment proposal","Begin the review and Executive approval workflow",`<form class="form" data-investment-form="proposal"><div class="form-grid"><div class="field full"><label>Proposal title</label><input name="title" required></div><div class="field"><label>Category</label><select name="category"><option>Real Estate</option><option>Agriculture</option><option>Transport</option><option>Retail & Trade</option><option>Manufacturing</option><option>Hospitality</option><option>Other</option></select></div><div class="field"><label>Estimated cost</label><input name="estimatedCost" type="number" min="1" required></div><div class="field"><label>Expected revenue</label><input name="expectedRevenue" type="number" min="0" required></div><div class="field"><label>Expected ROI (%)</label><input name="expectedRoi" type="number" step=".1" required></div><div class="field full"><label>Description</label><textarea name="description" required></textarea></div><div class="field full"><label>Risk assessment</label><textarea name="riskAssessment" required></textarea></div><div class="field full"><label>Recommendation</label><textarea name="recommendation"></textarea></div><div class="field full"><label>Supporting document</label><input name="supportingDocument"></div></div>${formActions("Create proposal")}</form>`],
    revenue:[`Record project revenue`,`Post income to a specific investment project`,`<form class="form" data-investment-form="transaction"><input type="hidden" name="transactionType" value="${transactionType}"><div class="form-grid"><div class="field full"><label>Project</label><select name="projectId">${investmentProjectOptions()}</select></div><div class="field"><label>Revenue category</label><select name="category"><option>Rental Income</option><option>Sales Revenue</option><option>Service Income</option><option>Agricultural Income</option><option>Dividends</option><option>Interest Earned</option><option>Other Investment Income</option></select></div><div class="field"><label>Amount</label><input name="amount" type="number" min="1" required></div><div class="field"><label>Date</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div class="field full"><label>Description</label><textarea name="description" required></textarea></div><div class="field full"><label>Supporting document</label><input name="supportingDocument"></div></div>${formActions("Record revenue")}</form>`],
    expense:[`Record project expense`,`Track a cost against a specific project`,`<form class="form" data-investment-form="transaction"><input type="hidden" name="transactionType" value="${transactionType}"><div class="form-grid"><div class="field full"><label>Project</label><select name="projectId">${investmentProjectOptions()}</select></div><div class="field"><label>Expense category</label><select name="category"><option>Construction Costs</option><option>Maintenance</option><option>Salaries</option><option>Utilities</option><option>Repairs</option><option>Marketing</option><option>Taxes</option><option>Insurance</option><option>Operational Costs</option></select></div><div class="field"><label>Amount</label><input name="amount" type="number" min="1" required></div><div class="field"><label>Date</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div class="field full"><label>Description</label><textarea name="description" required></textarea></div><div class="field full"><label>Supporting document</label><input name="supportingDocument"></div></div>${formActions("Record expense")}</form>`],
    investor:["Add investor or funding source","Track capital, ownership and expected returns",`<form class="form" data-investment-form="investor"><div class="form-grid"><div class="field full"><label>Project</label><select name="projectId">${investmentProjectOptions()}</select></div><div class="field"><label>Investor / Funding source name</label><input name="investorName" required></div><div class="field"><label>Funding type</label><select name="fundingSource"><option>Member investment</option><option>Organizational capital</option><option>Grant</option><option>Partnership capital</option><option>Loan funding</option></select></div><div class="field"><label>Amount invested</label><input name="amountInvested" type="number" min="1" required></div><div class="field"><label>Ownership percentage</label><input name="ownershipPercentage" type="number" min="0" max="100" step=".01"></div><div class="field"><label>Expected returns</label><input name="expectedReturns" type="number" min="0"></div><div class="field"><label>Investment date</label><input name="investmentDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div></div>${formActions("Add funding source")}</form>`],
    contract:["Add investment contract","Store a commercial agreement and renewal dates",`<form class="form" data-investment-form="contract"><div class="form-grid"><div class="field"><label>Project</label><select name="projectId"><option value="">Portfolio-wide</option>${investmentProjectOptions()}</select></div><div class="field"><label>Contract type</label><select name="contractType"><option>Contractor Agreement</option><option>Supplier Contract</option><option>Lease Agreement</option><option>Partnership Agreement</option><option>Insurance Document</option></select></div><div class="field full"><label>Agreement title</label><input name="title" required></div><div class="field"><label>Counterparty</label><input name="counterparty" required></div><div class="field"><label>Contract value</label><input name="contractValue" type="number" min="0"></div><div class="field"><label>Start date</label><input name="startDate" type="date"></div><div class="field"><label>End date</label><input name="endDate" type="date"></div><div class="field full"><label>Document reference</label><input name="documentReference"></div></div>${formActions("Register contract")}</form>`],
    asset:["Register investment asset","Track property assigned to the portfolio",`<form class="form" data-investment-form="asset"><div class="form-grid"><div class="field"><label>Asset code</label><input name="assetCode" required></div><div class="field"><label>Project</label><select name="projectId"><option value="">Portfolio-wide</option>${investmentProjectOptions()}</select></div><div class="field full"><label>Asset name</label><input name="assetName" required></div><div class="field"><label>Asset type</label><select name="assetType"><option>Building</option><option>Land</option><option>Vehicle</option><option>Equipment</option><option>Furniture</option></select></div><div class="field"><label>Acquisition value</label><input name="acquisitionValue" type="number" min="0" required></div><div class="field"><label>Current value</label><input name="currentValue" type="number" min="0"></div><div class="field"><label>Location</label><input name="location"></div></div>${formActions("Register asset")}</form>`]
  };
  const [title,subtitle,form]=forms[type]||forms.project;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close>${icons.x}</button></div>${form}</div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;const investmentForm=document.querySelector("[data-investment-form]");
  if(type==="project"&&!existing)investmentForm.querySelector(".form-grid").insertAdjacentHTML("afterbegin",`<div class="field full"><label>Executive-approved proposal</label><select name="proposalId" required><option value="">Select approved proposal</option>${approvedInvestmentProposalOptions()}</select><small>Finance analysis and Executive approval must be completed first.</small></div>`);
  if(type==="project")investmentForm.querySelector(".form-grid").insertAdjacentHTML("beforeend",`<label class="field check-field"><input name="openToMembers" type="checkbox" checked><span>Open this project to member investments</span></label><div class="field"><label>Minimum member investment</label><input name="minimumMemberInvestment" type="number" min="0" step="any" value="50000"></div><div class="field"><label>Expected member return (%)</label><input name="memberExpectedReturnRate" type="number" min="0" step=".1" value="10"></div><div class="field"><label>Member investment deadline</label><input name="memberInvestmentDeadline" type="date"></div>`);
  enhanceDepartmentRecordForm(investmentForm,{department:"investment",attachment:["project","proposal","transaction","contract","asset"].includes(type),photo:["project","asset"].includes(type)});
  if(existing){investmentForm.dataset.recordId=existing.id;document.querySelector("#modal-backdrop .modal-head h2").textContent=`Edit ${type}`;populateInvestmentForm(investmentForm,type,existing);}
  investmentForm.onsubmit=submitInvestmentForm;
}
function populateInvestmentForm(form,type,record) {
  const mappings=type==="project"?{name:"name",category:"category",location:"location",budget:"budget",capitalInvested:"capitalInvested",currentValue:"currentValue",expectedReturn:"expectedReturn",status:"status",progress:"progress",manager:"manager",fundingSource:"fundingSource",startDate:"startsOn",completionDate:"endsOn",description:"description",minimumMemberInvestment:"minimumMemberInvestment",memberExpectedReturnRate:"memberExpectedReturnRate",memberInvestmentDeadline:"memberInvestmentDeadline"}:
    type==="asset"?{assetCode:"assetCode",projectId:"projectId",assetName:"assetName",assetType:"assetType",acquisitionValue:"acquisitionValue",currentValue:"currentValue",location:"location",status:"status"}:
    type==="proposal"?{title:"title",category:"category",estimatedCost:"estimatedCost",expectedRevenue:"expectedRevenue",expectedRoi:"expectedRoi",description:"description",riskAssessment:"riskAssessment",recommendation:"recommendation"}:
    type==="investor"?{projectId:"projectId",investorName:"investorName",fundingSource:"fundingSource",amountInvested:"amountInvested",ownershipPercentage:"ownershipPercentage",expectedReturns:"expectedReturns",investmentDate:"investmentDate",status:"status"}:
    type==="contract"?{projectId:"projectId",contractType:"contractType",title:"title",counterparty:"counterparty",contractValue:"contractValue",startDate:"startsOn",endDate:"endsOn"}:{};
  Object.entries(mappings).forEach(([name,key])=>{const input=form.elements[name],value=record[key];if(input&&value!==null&&value!==undefined)input.value=input.type==="date"?String(value).slice(0,10):value;});
  if(type==="project"&&form.elements.openToMembers)form.elements.openToMembers.checked=Boolean(record.openToMembers);
}
async function submitInvestmentForm(event) {
  event.preventDefault();const form=event.currentTarget,type=form.dataset.investmentForm,recordId=form.dataset.recordId;
  const endpoints={project:"/api/investment/projects",proposal:"/api/investment/proposals",transaction:"/api/investment/transactions",investor:"/api/investment/investors",contract:"/api/investment/contracts",asset:"/api/investment/assets"};
  const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Saving?";
  try{const data=await departmentFormPayload(form);const url=recordId?`${endpoints[type]}/${recordId}`:endpoints[type];const result=await api(url,{method:recordId?"PATCH":"POST",body:JSON.stringify(data)});closeModal();state.investment=await api("/api/investment/command-center");render();toast(`${type==="transaction"?data.transactionType:type} record ${recordId?"updated":"saved"}${result.reference?` - ${result.reference}`:""}.`);}catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
}
async function advanceInvestmentProposal(id) {
  if(!await confirmDialog("Advance this proposal to the next controlled workflow stage?"))return;
  try{const result=await api(`/api/investment/proposals/${id}/advance`,{method:"POST",body:"{}"});state.investment=await api("/api/investment/command-center");render();toast(result.status==="executive_approval"?"Proposal sent to Executive Approvals.":`Proposal advanced to ${result.status.replaceAll("_"," ")}.`);}catch(error){toast(error.message);}
}
async function decideMemberInvestment(id,decision){let comment="";if(decision!=="approve"){comment=await promptDialog(decision==="reject"?"Reason for rejecting this investment request:":"What more information should the member provide?","");if(comment===null)return;}if(!await confirmDialog(`${decision.replaceAll("_"," ")} this member investment request?`))return;try{const result=await api(`/api/investment/member-applications/${id}/decision`,{method:"POST",body:JSON.stringify({decision,comment})});state.investment=await api("/api/investment/command-center");render();toast(`Member investment moved to ${result.status.replaceAll("_"," ")}.`);}catch(error){toast(error.message);}}
async function investmentProjectDetails(id) {
  const i=state.investment,p=i.projects.find(x=>String(x.id)===String(id));if(!p)return;
  let summary=null;
  try{summary=await api(`/api/investment/projects/${p.id}/summary`);}catch(error){toast(error.message);}
  if(summary){
    const tile=(label,value,tone="")=>`<div class="project-summary-tile ${tone}"><span>${label}</span><strong>${value}</strong></div>`;
    const unit=summary.kind==="unit-trust";
    const tiles=unit
      ?[tile("Standing balance",money(summary.balance),"blue"),
        tile(`Last profit${summary.lastInterestMonth?` (${uapMonthName(summary.lastInterestMonth)})`:""}`,money(summary.lastInterestAmount),"green"),
        tile("Waiting for",uapMonthName(summary.waitingMonth||uapNextMonth(summary.lastInterestMonth))||"—")]
      :[tile("Budget",money(p.budget),"blue"),tile("Capital invested",money(p.capitalInvested)),tile("Current value",money(p.currentValue),"blue"),
        tile("Revenue",money(p.revenue),"green"),tile("Expenses",money(p.expenses),"orange"),tile("Net profit",money(p.profit),p.profit>=0?"green":"orange")];
    const head=unit?["Month","Opening","Profit","Closing"]:["Month","Revenue","Expenses","Net"];
    const rows=(summary.months||[]).map(m=>unit
      ?[uapMonthName(m.month),money(m.opening),m.profitRecorded?money(m.profit||m.interest||0):"—",m.closing!=null?money(m.closing):"—"]
      :[uapMonthName(m.month),money(m.revenue),money(m.expenses),money(m.revenue-m.expenses)]);
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal project-summary-modal"><div class="modal-head"><div><h2>${escapeHtml(p.name)}</h2><p>${escapeHtml(p.reference)} · ${escapeHtml(p.category||"Investment")} · Managed by ${escapeHtml(p.manager||"—")}</p></div><button class="modal-close" data-close>${icons.x}</button></div>
      <div class="form"><div class="project-summary-grid">${tiles.join("")}</div>
      <h3 class="project-summary-title">Last ${rows.length||""} months</h3>
      ${rows.length?`<div class="table-scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p class="cell-sub">${unit?"No monthly profit recorded yet. UAP is at rest.":"No movement recorded yet."}</p>`}
      ${p.supportingDocument?`<a class="button secondary small" href="${p.supportingDocument}" target="_blank">${icons.eye} Supporting file</a>`:""}
      <div class="form-actions"><button class="button primary" data-close-2>Done</button></div></div></div></div>`);
    document.querySelector("[data-close]").onclick=closeModal;document.querySelector("[data-close-2]").onclick=closeModal;
    document.getElementById("modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal();});
    return;
  }
  detailModal("Investment project",`${p.reference} - ${p.category}`,[["Project",p.name],["Photo",p.photoUrl?`<img class="record-photo-preview" src="${p.photoUrl}" alt="${escapeHtml(p.name)}">`:"No photo uploaded"],["Description",p.description],["Location",p.location||"?"],["Manager",p.manager||"?"],["Funding source",p.fundingSource||"?"],["Budget",money(p.budget)],["Capital invested",money(p.capitalInvested)],["Current value",money(p.currentValue)],["Revenue",money(p.revenue)],["Expenses",money(p.expenses)],["Net profit",money(p.profit)],["ROI",`${p.roi}%`],["Progress",`${p.progress}%`],["Performance",p.performanceStatus],["Supporting file",p.supportingDocument?`<a class="button secondary" href="${p.supportingDocument}" target="_blank">${icons.eye} View file</a>`:"No file uploaded"]]);
}
function investmentAssetDetails(id){const a=state.investment.assets.find(x=>String(x.id)===String(id));if(!a)return;detailModal("Investment asset",`${a.assetCode} - ${a.assetName}`,[["Photo",a.photoUrl?`<img class="record-photo-preview" src="${a.photoUrl}" alt="${escapeHtml(a.assetName)}">`:"No photo uploaded"],["Type",a.assetType],["Project",a.project||"Portfolio-wide"],["Acquisition value",money(a.acquisitionValue)],["Current value",money(a.currentValue)],["Location",a.location||"?"],["Status",a.status],["Supporting file",a.supportingDocument?`<a class="button secondary" href="${a.supportingDocument}" target="_blank">${icons.eye} View file</a>`:"No file uploaded"]]);}
function investmentTransactionDetails(id){const t=state.investment.transactions.find(x=>String(x.id)===String(id));if(!t)return;detailModal("Investment transaction",`${t.reference} - ${t.transactionType}`,[["Project",t.project],["Category",t.category],["Description",t.description],["Amount",money(t.amount)],["Date",new Date(t.transactionDate).toLocaleDateString()],["Recorded by",t.recordedBy],["Supporting file",t.supportingDocument?`<a class="button secondary" href="${t.supportingDocument}" target="_blank">${icons.eye} View file</a>`:"No file uploaded"]]);}
async function deleteInvestmentRecord(type,id){const labels={project:"project",asset:"asset",transaction:"revenue/expense record"};if(!await confirmDialog(`Delete this ${labels[type]||type}? The action is retained in the audit log.`))return;try{await api(`/api/investment/${type==="project"?"projects":type==="asset"?"assets":"transactions"}/${id}`,{method:"DELETE"});state.investment=await api("/api/investment/command-center");render();toast(`${labels[type]||type} removed from active records.`);}catch(error){toast(error.message);}}
function investmentProposalDetails(id) {
  const p=state.investment.proposals.find(x=>String(x.id)===String(id));if(!p)return;
  detailModal("Investment proposal",`${p.reference} - ${p.category}`,[["Title",p.title],["Description",p.description],["Estimated cost",money(p.estimatedCost)],["Expected revenue",money(p.expectedRevenue)],["Expected ROI",`${p.expectedRoi}%`],["Risk assessment",p.riskAssessment],["Recommendation",p.recommendation||"?"],["Status",p.status],["Created by",p.createdBy]]);
}
function downloadInvestmentReport(name,format="excel") { downloadGeneratedReport("investment",name,format); }
function creditsDashboardView() {
  const c=state.credits;if(!c)return `<div class="executive-loading">Loading Credits workspace?</div>`;
  const s=c.stats;
  const pendingRepays=(c.verificationQueue||[]).filter(x=>x.type==="Loan repayment");
  const pendingQueue=c.verificationQueue||[];
  const hour=new Date().getHours();
  const greeting=hour<12?"morning":hour<17?"afternoon":"evening";
  const firstName=escapeHtml((actor()||"there").split(" ")[0]);
  const cards=[
    ["SACCO Members",s.totalMembers,"members","credits-members","Active SACCO accounts"],
    ["Total Savings",money(s.totalSavings),"wallet","credits-savings",`${s.savingsGrowth}% growth this month`],
    ["Active Loans",s.activeLoans,"loans","credits-active",money(c.portfolio.outstanding)],
    ["Repayment on active loans",money(s.totalRepaidActive||c.portfolio?.totalRepaidActive||0),"receipt","credits-repayments","Paid on loans still running"],
    ["History recovery",money(s.historyRecovery||c.portfolio?.historyRecovery||0),"receipt","credits-repayments","Recovered on cleared loans"],
    ["Pending Applications",s.pendingApplications,"file","credits-applications","Across approval stages"],
    ["Repayments to approve",s.pendingRepaymentVerifications||pendingRepays.length,"receipt","credits-repayments","Member payments awaiting verification"],
    ["Overdue Loans",s.overdueLoans,"clock","credits-recovery","Recovery attention"]
  ];
  return `<div class="finance-title-strip finance-welcome-strip"><div><h2>Good ${greeting}, ${firstName}</h2></div><div class="dashboard-year-control"><label>Financial year</label><select disabled aria-label="Financial year"><option selected>FY 26/27</option></select></div></div>
    <div class="finance-stat-grid credits-stat-grid">${cards.map((card,index)=>creditsStatCard(...card,index)).join("")}</div>
    ${creditsApprovalQueueWidget(c,pendingQueue)}
    <div class="credits-lower-grid credits-lower-notifications">${creditsNotificationsWidget(c)}</div>
    ${creditsQuickPanel()}`;
}
function creditsApprovalQueueWidget(c,rows=[]) {
  if(!rows.length)return "";
  return `<section class="finance-panel credits-approval-queue"><div class="finance-panel-head"><div><h3>Payments awaiting approval</h3><p>${rows.length} pending verification${rows.length===1?"":"s"}</p></div><button data-credits-page="credits-repayments">Open repayments ></button></div>
    <div class="credits-card-scroll credits-application-list">${rows.map(t=>`<article class="credits-app-card"><div class="credits-app-top"><strong title="${escapeHtml(t.member)}">${escapeHtml(t.member)}</strong><b>${money(t.amount)}</b></div><div class="credits-app-bottom"><small><span class="credits-ref" title="${escapeHtml(t.reference)}">${escapeHtml(shortRef(t.reference))}</span>${t.loanReference?`<span class="credits-ref" title="${escapeHtml(t.loanReference)}">${escapeHtml(shortRef(t.loanReference))}</span>`:""}<span>${escapeHtml(t.type)}</span></small><div class="credits-row-actions">${status("pending")}<button type="button" class="credits-review-btn" data-credits-transaction="${t.id}">${icons.eye}<span>Review</span></button></div></div></article>`).join("")}</div></section>`;
}
function creditsStatCard(label,value,icon,target,note,index) {
  const colors=["blue","green","violet","red","orange","violet","red","teal","green","blue","violet","orange"];
  return `<button class="finance-stat-card credits-stat-card" data-credits-page="${target}"><span class="${colors[index]}">${icons[icon]}</span><div><small>${label}</small><strong>${value}</strong><em>${note}</em></div><b>View details ></b></button>`;
}
function creditsContributionProgress(c) {
  const p=c.contributionProgress,past=c.pastContributionProgress;if(!p&&!past)return "";
  const variance=p?Number(p.verifiedSavings)-Number(p.expectedSavingsToDate):0,rate=p?.expectedSavingsToDate?Math.round(p.verifiedSavings/p.expectedSavingsToDate*100):0;
  const pastVariance=Number(past?.variance||0),pastRate=past?.expected?Math.round(Number(past.totalPaid)/Number(past.expected)*100):0;
  return `<section class="finance-panel credits-contribution-panel"><div class="finance-panel-head"><div><h3>Member Savings Targets by Financial Year</h3><p>Past-year arrears stay separate from the current target; lifetime savings includes both.</p></div><button data-credits-page="credits-members">Member progress &gt;</button></div>
    <div class="credits-year-progress-grid">
      ${past?`<article class="credits-year-card past"><header><span>${past.fiscalYear}</span><strong>Past-year completion</strong></header><div class="credits-year-metrics"><div><span>Paid by 30 June</span><strong>${money(past.paidAtClose)}</strong></div><div><span>Arrears cleared later</span><strong>${money(past.arrearsPaid)}</strong></div><div><span>Adjusted total</span><strong>${money(past.totalPaid)}</strong></div><div><span>Expected target</span><strong>${money(past.expected)}</strong></div></div>${progress("Past-year collection",`${pastRate}%`,Math.min(100,pastRate),pastVariance<0?"orange":"lime")}<small class="${pastVariance<0?"negative":"positive"}">${pastVariance<0?`Outstanding arrears: ${money(Math.abs(pastVariance))}`:`Surplus: ${money(pastVariance)}`}</small></article>`:""}
      ${p?`<article class="credits-year-card current"><header><span>${p.fiscalYear}</span><strong>Current-year target</strong></header><div class="credits-year-metrics"><div><span>Completed months due</span><strong>${money(p.expectedSavingsToDate)}</strong></div><div><span>Verified savings</span><strong>${money(p.verifiedSavings)}</strong></div><div><span>Annual shares</span><strong>${money(p.verifiedShares)} / ${money(p.expectedShares)}</strong></div><div><span>Subscriptions</span><strong>${money(p.verifiedSubscriptions)} / ${money(p.expectedSubscriptions)}</strong></div></div>${progress("Current-year collection",`${rate}%`,Math.min(100,rate),variance<0?"orange":"lime")}<small class="${variance<0?"negative":"positive"}">${variance<0?`Short by ${money(Math.abs(variance))}`:`Ahead by ${money(variance)}`}</small></article>`:""}
    </div><div class="credits-lifetime-total"><span>Total lifetime member funds</span><strong>${money(p?.totalMemberFunds||0)}</strong><small>All verified savings since joining plus share capital</small></div></section>`;
}function creditsSavingsLoanChart(c) {
  const max=Math.max(...(c.monthly||[]).flatMap(x=>[Number(x.savings)||0,Number(x.loans)||0]),1);
  return `<section class="finance-panel credits-chart-panel"><div class="finance-panel-head"><div><h3>Savings vs Loan Portfolio</h3><p>Six-month SACCO position</p></div><button data-credits-page="credits-analytics">Analytics ></button></div>
    <div class="finance-summary-row"><span>Total savings<strong class="positive">${money(c.savings.totalSavings)}</strong></span><span>Outstanding loans<strong>${money(c.portfolio.outstanding)}</strong></span><span>Available to lend<strong>${money(c.stats.availableFunds)}</strong></span></div>
    <div class="credits-combo-chart">${(c.monthly||[]).map(x=>`<div><div><i style="height:${chartBarHeight(x.savings,max)}%" title="Savings ${money(x.savings)}"></i><i class="loan" style="height:${chartBarHeight(x.loans,max)}%" title="Loans ${money(x.loans)}"></i></div><span>${escapeHtml(x.month)}</span></div>`).join("")||`<div class="exec-empty">No monthly history yet.</div>`}</div>
    <div class="exec-legend"><span><i class="saving"></i>Savings</span><span><i class="loan"></i>Loans</span></div></section>`;
}
function creditsPortfolioWidget(c) {
  const active=Number(c.portfolio.active)||0,arrears=Number(c.portfolio.arrears)||0,pending=Number(c.portfolio.pending)||0;
  const completed=Number(c.portfolio.completed)||0,rejected=Number(c.portfolio.rejected)||0;
  const performing=Math.max(0,active-arrears);
  const slices=[["Performing",performing,"#d89b00"],["In arrears",arrears,"#ef334a"],["Pending",pending,"#f09a0a"],["Completed",completed,"#2173df"],["Rejected",rejected,"#7548e5"]];
  const total=Math.max(1,slices.reduce((sum,[,value])=>sum+value,0));
  let cursor=0;
  const gradient=slices.filter(([,value])=>value>0).map(([,value,color])=>{
    const start=cursor,end=cursor+(value/total*100);cursor=end;
    return `${color} ${start}% ${end}%`;
  }).join(",")||`#edf1f5 0% 100%`;
  return `<section class="finance-panel credits-portfolio-panel"><div class="finance-panel-head"><div><h3>Loan Portfolio Overview</h3><p>Status and portfolio quality</p></div><button data-credits-page="credits-approvals">View loans ></button></div>
    <div class="credits-portfolio"><div class="credits-donut" style="background:radial-gradient(circle at center,#fff 0 52%,transparent 53%),conic-gradient(${gradient})"><strong>${total}</strong><span>Total loans</span></div><div class="credits-portfolio-legend">
      ${slices.map(([label,value,color])=>`<div><i style="background:${color}"></i><span>${label}</span><strong>${value} - ${Math.round(value/total*100)}%</strong></div>`).join("")}</div></div></section>`;
}
function creditsPendingApplicationsWidget(c) {
  const rows=c.loans.filter(l=>["pending","review","pending-guarantors","officer-review","committee-review","correction","finance-verification","executive-authorization"].includes(l.status)).slice(0,5);
  return `<section class="finance-panel credits-pending-apps"><div class="finance-panel-head"><div><h3>Pending Loan Applications</h3><p>Applications requiring progress</p></div><button data-credits-page="credits-applications">View all ></button></div>
    <div class="credits-application-list">${rows.map(l=>`<article class="credits-app-card"><div class="credits-app-top"><strong title="${escapeHtml(l.member)}">${escapeHtml(l.member)}</strong><b>${money(l.amount)}</b></div><div class="credits-app-bottom"><small><span class="credits-ref" title="${escapeHtml(l.reference)}">${escapeHtml(shortRef(l.reference))}</span><span>${new Date(l.createdAt).toLocaleDateString()}</span></small><div class="credits-row-actions">${status(l.status)}<button type="button" class="credits-icon-btn" data-loan-detail-id="${l.id}" title="View full process">${icons.eye}</button></div></div></article>`).join("")||`<div class="exec-empty">No pending applications.</div>`}</div></section>`;
}
function creditsSavingsOverviewWidget(c) {
  const s=c.savings;
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Savings Overview</h3><p>Member deposits and withdrawals</p></div><button data-credits-page="credits-savings">Savings ledger ></button></div><div class="credits-summary-cards">
    ${[["Total savings",s.totalSavings,"green"],["Today's deposits",s.depositsToday,"blue"],["Monthly deposits",s.monthlyDeposits,"violet"],["Withdrawals",s.withdrawals,"orange"]].map(([label,value,color])=>`<div class="${color}"><span>${label}</span><strong>${money(value)}</strong></div>`).join("")}</div>${progress("Savings growth",`${s.growth}%`,Math.max(0,Math.min(100,s.growth*5)),"lime")}</section>`;
}
function creditsRecoveryWidget(c) {
  const danger=c.loans.filter(l=>l.inDangerPeriod&&Number(l.balance)>0).slice(0,5);
  const rows=c.loans.filter(l=>l.status==="overdue"||l.daysOverdue>0&&l.balance>0).slice(0,5);
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Loan Recovery & overdue alerts</h3><p>Penalty starts the day after due date — 5% of unpaid principal, once per installment</p></div><button data-credits-page="credits-recovery">Recovery desk ></button></div>
    ${danger.length?`<div class="credits-danger-banner"><strong>${danger.length} loan${danger.length===1?"":"s"} past due</strong><small>Penalty starts the day after the due date — 5% of unpaid principal, once per overdue installment.</small></div>
      <div class="credits-recovery-list danger">${danger.map(l=>{const penalty=Math.max(0,Number(l.penaltyAmount||0))+Math.max(0,Number(l.pendingPenaltyAmount||0));return `<div><div><strong>${l.member}</strong><small>${l.reference} · due ${l.nextDueDate?new Date(l.nextDueDate).toLocaleDateString():"—"} · next ${money(l.nextPaymentAmount||0)}${penalty?` · penalty ${money(penalty)}`:""}</small></div><b>${money(l.balance)}</b><button data-credits-recover="${l.id}">Remind</button></div>`;}).join("")}</div>`:""}
    <div class="credits-recovery-list">${rows.map(l=>`<div><div><strong>${l.member}</strong><small>${l.reference} - ${l.daysOverdue} days overdue</small></div><b>${money(l.balance)}</b><button data-credits-recover="${l.id}">Follow up</button></div>`).join("")||(danger.length?"":`<div class="exec-empty">No overdue loans.</div>`)}</div></section>`;
}
function creditsGuarantorWidget(c) {
  const g=c.guarantorSummary;
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Guarantors Overview</h3><p>Capacity and confirmation status</p></div><button data-credits-page="credits-guarantors">View all ></button></div><div class="credits-guarantor-summary">
    ${[["Active guarantees",g.totalActive,"green"],["Guaranteed amount",money(g.guaranteedAmount),"blue"],["Pending confirmations",g.pending,"orange"],["Declined requests",g.rejected,"red"],["Over-guaranteed members",g.overGuaranteed,"violet"]].map(([label,value,color])=>`<div><span class="${color}">${icons.users}</span><strong>${label}</strong><b>${value}</b></div>`).join("")}</div></section>`;
}
function creditsTransactionsWidget(c) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Recent Savings Transactions</h3><p>Deposits, withdrawals and repayments</p></div><button data-credits-page="credits-savings">View all ></button></div><div class="table-scroll"><table class="finance-compact-table"><thead><tr><th>Receipt</th><th>Member</th><th>Type</th><th>Amount</th><th>Financial year</th><th>Date</th><th>Officer</th><th>Status</th></tr></thead><tbody>${c.transactions.slice(0,8).map(t=>`<tr><td>${t.receiptNumber}</td><td class="cell-main">${t.member}</td><td>${t.type}</td><td>${money(t.amount)}</td><td>${t.targetFiscalYear?`FY ending ${t.targetFiscalYear}`:"By transaction date"}</td><td>${new Date(t.createdAt).toLocaleDateString()}</td><td>${t.officer}</td><td>${status(t.status)}</td></tr>`).join("")}</tbody></table></div></section>`;
}
function creditsDisbursementWidget(c) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Disbursement & Repayments</h3><p>This month's SACCO movement</p></div><button data-credits-page="credits-disbursement">Open desk ></button></div><div class="credits-summary-cards">
    <div class="violet"><span>Amount disbursed</span><strong>${money(c.portfolio.disbursedMonth)}</strong></div>
    <div class="green"><span>Amount repaid</span><strong>${money(c.transactions.filter(t=>t.type==="Loan repayment"&&new Date(t.createdAt).getMonth()===new Date().getMonth()).reduce((n,t)=>n+t.amount,0))}</strong></div>
    <div class="blue"><span>Recovery rate</span><strong>${c.stats.recoveryRate}%</strong></div>
    <div class="orange"><span>Interest earned</span><strong>${money(c.stats.interestEarned)}</strong></div></div></section>`;
}
function creditsNotificationsWidget(c) {
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Notifications</h3></div><button data-credits-page="credits-notifications">View all ></button></div><div class="finance-notifications credits-card-scroll">${(c.notifications||[]).map(n=>`<button type="button" class="finance-notification-item ${n.level}" ${n.target?`data-credits-page="${n.target}"`:""} ${n.transactionId?`data-credits-transaction="${n.transactionId}"`:""}><span>${n.level==="success"?icons.check:icons.info}</span><div><strong>${escapeHtml(n.title)}</strong>${n.detail?`<small>${escapeHtml(n.detail)}</small>`:""}</div><time>${relativeTime(n.createdAt||n.time)}</time></button>`).join("")||`<div class="exec-empty">No current Credits notifications.</div>`}</div></section>`;
}
function creditsQuickPanel() {
  if(isExecutiveReadOnly()) return `<div class="notice"><div>${icons.shield}</div><div><strong>${oversightHomeName()} read-only mode</strong><p>You can inspect the live Credits dashboard. Recording deposits, loans and repayments remains with Credits officers.</p></div></div>`;
  return `<div class="exec-floating"><button class="exec-fab credits-fab" data-action="credits-quick">${icons.plus}<span>Quick Actions</span></button>${state.creditsQuickOpen?`<div class="exec-quick-menu">
    <button data-credits-modal="deposit">${icons.savings}Record deposit</button><button data-credits-modal="loan">${icons.loans}New loan application</button>
    <button data-credits-modal="repayment">${icons.receipt}Record repayment</button><button data-open-loan-calculator>${icons.reports}Loan calculator</button><button data-credits-page="credits-approvals">${icons.approvals}Review loans</button>
    <button data-credits-modal="recovery">${icons.clock}Recovery follow-up</button><button data-credits-report="Monthly Performance Report" data-format="pdf">${icons.reports}Generate report</button></div>`:""}</div>`;
}
function creditsMembersView() {
  const c=state.credits,p=c.contributionPolicy;
  const members=(c.members||[]).filter(isSelectableActiveMember);
  const row=m=>`<tr><td><div class="cell-main">${escapeHtml(m.name)}</div><div class="cell-sub">${escapeHtml(m.memberNumber||"")}</div></td><td>${escapeHtml(memberPhoneLabel(m.phone))}</td><td class="mono">${money(m.savings)}</td><td class="mono">${money(m.shares)}</td><td class="mono">${money(m.outstandingBalance)}</td><td>${Number(m.activeLoans||0)}</td><td>${status(m.status||"active")}</td><td><button class="mini-btn" title="Open member account" data-open-member-dashboard="${m.id}">${icons.eye}</button></td></tr>`;
  const cards=members.map(m=>`<article class="credits-member-card"><header><strong>${escapeHtml(m.name)}</strong>${status(m.status||"active")}</header><small>${escapeHtml(m.memberNumber||"")} · ${escapeHtml(memberPhoneLabel(m.phone))}</small><dl><div><dt>Savings</dt><dd>${money(m.savings)}</dd></div><div><dt>Shares</dt><dd>${money(m.shares)}</dd></div><div><dt>Outstanding loan</dt><dd>${money(m.outstandingBalance)}</dd></div><div><dt>Active loans</dt><dd>${Number(m.activeLoans||0)}</dd></div></dl><button class="button small secondary" data-open-member-dashboard="${m.id}">${icons.eye} Open account</button></article>`).join("");
  return `<div class="exec-module-metrics">${executiveModuleMetric("Active members",members.length,"blue")}${executiveModuleMetric("Savings + capital",money(c.contributionProgress?.totalMemberFunds||0),"green")}${executiveModuleMetric("Savings for completed months",money(c.contributionProgress?.expectedSavingsToDate||0),"violet")}${executiveModuleMetric("Verified this year",money(c.contributionProgress?.verifiedSavings||0),"orange")}</div>
    <div class="credits-policy-explainer"><strong>${p?.fiscalYear||"Current year"} rules</strong><span>Monthly savings ${money(p?.monthlySavingsTarget||0)}</span><span>Welfare UGX 25,000 recorded separately</span><span>Annual shares ${money(p?.annualShareTarget||0)}</span><span>Annual contribution ${money(p?.annualSubscriptionFee||0)}</span><small>A savings payment of 425,000 stays in savings. Welfare is recorded on its own income category and member card.</small></div>
    <section class="finance-panel"><div class="finance-panel-head"><div><h3>Member accounts</h3><p>Active members only — open any account for savings, loans and repayments</p></div></div>
      <div class="table-scroll credits-members-desktop"><table><thead><tr><th>Member</th><th>Contact</th><th>Savings</th><th>Share capital</th><th>Outstanding loan</th><th>Active loans</th><th>Status</th><th></th></tr></thead><tbody>${members.map(row).join("")||`<tr><td colspan="8">No active members.</td></tr>`}</tbody></table></div>
      <div class="credits-member-cards">${cards||`<div class="exec-empty">No active members.</div>`}</div>
    </section>`;
}
function creditsSavingsView() {
  const c=state.credits,rows=c.transactions.filter(t=>["Savings deposit","Withdrawal","Share purchase","Annual subscription fee"].includes(t.type));
  const pendingReview=rows.filter(t=>t.type==="Savings deposit"&&["pending","pending_finance_review"].includes(t.status));
  const canVerify=Boolean(c.access?.canApprove||c.access?.canEdit)&&!isExecutiveReadOnly();
  const canApproveSavings=state.role!=="Auditor"&&state.user?.role!=="Auditor";
  return `<div class="exec-module-metrics">${executiveModuleMetric("Total savings",money(c.savings.totalSavings),"green")}${executiveModuleMetric("Deposits today",money(c.savings.depositsToday),"blue")}${executiveModuleMetric("Monthly deposits",money(c.savings.monthlyDeposits),"violet")}${executiveModuleMetric("Monthly withdrawals",money(c.savings.withdrawals),"orange")}</div>
    ${pendingReview.length?`<div class="credits-verification-banner"><div>${icons.info}<span><strong>${pendingReview.length} savings deposit${pendingReview.length===1?"":"s"} awaiting Finance approval</strong><small>Approve or Reject here. The full receipt posts to the Centenary account. Anyone signed in to Finance can approve.</small></span></div></div>`:""}
    ${financeDataTable("Savings transaction ledger",["Submission / receipt","Date","Member","Method","Payment reference","Submitted by","Amount","Evidence","Status","Review"],rows.map(t=>{
      const savingsPending=t.type==="Savings deposit"&&["pending","pending_finance_review"].includes(t.status);
      const other=t.status==="pending"&&["Share purchase","Annual subscription fee"].includes(t.type);
      const actions=savingsPending&&canApproveSavings
        ?`<div class="credits-verify-actions"><button type="button" class="button small primary" data-finance-savings-review="${t.id}" data-decision="approve">Approve</button><button type="button" class="button small danger" data-finance-savings-review="${t.id}" data-decision="reject">Reject</button><button type="button" class="button small danger" data-finance-savings-delete="${t.id}">Delete</button><button type="button" class="button small secondary" data-credits-transaction="${t.id}">Details</button></div>`
        :other&&canVerify
        ?`<div class="credits-verify-actions"><button type="button" class="button small primary" data-deposit-decision-row="${t.id}" data-decision="approve">Approve</button><button type="button" class="button small danger" data-deposit-decision-row="${t.id}" data-decision="reject">No</button><button type="button" class="button small secondary" data-credits-transaction="${t.id}">Details</button></div>`
        :`<button type="button" class="button small ${savingsPending||other?"primary":"secondary"}" data-credits-transaction="${t.id}">${savingsPending||other?"Review":"Details"}</button>`;
      return [
      t.receiptNumber||(savingsPending||other?`<span class="pending-receipt">Awaiting approval</span>`:"—"),new Date(t.createdAt).toLocaleString(),`${t.member}<small class="table-sub">${t.memberNumber}</small>`,t.method,t.externalReference||"—",`${t.officer}<small class="table-sub">${t.submissionSource==="member"?"Member submission":"Credits entry"}</small>`,savingsRequestAmount(t),t.hasEvidence?`<a class="mini-btn" href="/api/transactions/${t.id}/evidence" target="_blank" title="View receipt evidence">${icons.eye}</a>`:"—",["completed","verified","approved"].includes(t.status)&&t.type==="Savings deposit"?status("approved"):(savingsPending?status("pending_finance_review"):status(t.status)),actions
    ];}))}`;
}

function parseRepaymentSplit(notes){
  const raw=String(notes||"");
  const grab=label=>{const m=raw.match(new RegExp(`${label}\\s*=\\s*([\\d,.]+)`,"i"));return m?Number(String(m[1]).replace(/,/g,"")):null;};
  const principal=grab("principal"),interest=grab("interest"),charges=grab("charges")??grab("penalty");
  const human=raw.replace(/charges\s*=\s*[\d,.]+/gi,"").replace(/interest\s*=\s*[\d,.]+/gi,"").replace(/principal\s*=\s*[\d,.]+/gi,"").replace(/penalty\s*=\s*[\d,.]+/gi,"").replace(/[;|,]+/g," ").replace(/\s+/g," ").trim();
  return {principal,interest,charges,human};
}
function creditsTransactionDetails(id) {
  const t=state.credits.transactions.find(item=>String(item.id)===String(id));if(!t)return;
  const pending=t.status==="pending";
  const isLoanRepayment=t.type==="Loan repayment";
  const savingsPending=t.type==="Savings deposit"&&["pending","pending_finance_review"].includes(t.status);
  const canVerify=Boolean(state.credits?.access?.canApprove||state.credits?.access?.canEdit)&&!isExecutiveReadOnly();
  const canApproveSavings=state.role!=="Auditor"&&state.user?.role!=="Auditor";
  const proof=t.hasEvidence?(String(t.evidenceName||"").toLowerCase().endsWith(".pdf")?`<a class="button secondary" href="/api/transactions/${t.id}/evidence" target="_blank">${icons.eye} Open receipt PDF</a>`:`<a class="deposit-proof" href="/api/transactions/${t.id}/evidence" target="_blank"><img src="/api/transactions/${t.id}/evidence" alt="Uploaded payment receipt for ${escapeHtml(t.member)}"></a>`):`<div class="exec-empty">No payment evidence was uploaded.</div>`;
  const actions=savingsPending&&canApproveSavings
    ?`<button type="button" class="button danger" data-finance-savings-review="${t.id}" data-decision="reject">Reject</button><button type="button" class="button danger" data-finance-savings-delete="${t.id}">Delete</button><button type="button" class="button primary" data-finance-savings-review="${t.id}" data-decision="approve">Approve and post to Centenary</button>`
    :pending&&canVerify
    ?`<button class="button danger" data-deposit-decision="reject">No / Reject</button><button class="button primary" data-deposit-decision="approve">${isLoanRepayment?"Confirm money received & update loan":"Approve / Confirm money received"}</button>`
    :`<button class="button secondary" data-close-footer>Close</button>`;
  const split=isLoanRepayment?parseRepaymentSplit(t.notes):{human:t.notes};
  const loan=(state.credits.loans||[]).find(l=>String(l.id)===String(t.loanId)||String(l.reference)===String(t.loanReference));
  const remaining=loan?loanBreakdown(loan):null;
  const repaymentGrid=isLoanRepayment?`<div><span>Amount received</span><strong>${money(t.amount)}</strong></div>
      <div><span>Applied to principal</span><strong>${split.principal!=null?money(split.principal):"—"}</strong></div>
      <div><span>Applied to interest</span><strong>${split.interest!=null?money(split.interest):"—"}</strong></div>
      <div><span>Applied to penalty</span><strong>${split.charges!=null?money(split.charges):money(0)}</strong></div>
      <div><span>Loan</span><strong>${escapeHtml(t.loanReference||loan?.reference||"—")}</strong></div>
      ${remaining?`<div><span>Still remaining on loan</span><strong>${money(remaining.total)}</strong></div>`:""}
      <div><span>Payment method</span><strong>${escapeHtml(t.method||"—")}</strong></div>
      <div><span>Bank / mobile reference</span><strong>${escapeHtml(t.externalReference||"—")}</strong></div>
      <div><span>Official receipt</span><strong>${escapeHtml(t.receiptNumber||"Issued only after approval")}</strong></div>
      <div><span>Status</span><strong>${status(t.status)}</strong></div>
      <div><span>Recorded by</span><strong>${escapeHtml(t.officer||t.member)}</strong></div>
      <div><span>Received</span><strong>${new Date(t.createdAt).toLocaleString()}</strong></div>
      <div><span>Verified by</span><strong>${escapeHtml(t.verifiedBy||(t.verifiedAt?"Credits":"Not yet verified"))}</strong></div>
      <div><span>Verified</span><strong>${t.verifiedAt?new Date(t.verifiedAt).toLocaleString():"Not yet verified"}</strong></div>
      ${split.human?`<div class="full"><span>Notes</span><strong>${escapeHtml(split.human)}</strong></div>`:""}
      ${t.verificationComment?`<div class="full"><span>Decision</span><strong>${escapeHtml(t.verificationComment)}</strong></div>`:""}`
    :`<div><span>Amount</span><strong>${money(t.amount)}</strong></div><div><span>Payment method</span><strong>${escapeHtml(t.method||"—")}</strong></div><div><span>Payment reference</span><strong>${escapeHtml(t.externalReference||"—")}</strong></div><div><span>Submitted by</span><strong>${escapeHtml(t.officer||t.member)}</strong></div><div><span>Submitted</span><strong>${new Date(t.createdAt).toLocaleString()}</strong></div><div><span>Status</span><strong>${savingsPending?status("pending_finance_review"):status(t.status)}</strong></div><div><span>Official receipt</span><strong>${escapeHtml(t.receiptNumber||"Issued only after approval")}</strong></div><div><span>Verified</span><strong>${t.verifiedAt?new Date(t.verifiedAt).toLocaleString():"Not yet verified"}</strong></div><div class="full"><span>Notes</span><strong>${escapeHtml(t.notes||"No notes provided")}</strong></div>${t.verificationComment?`<div class="full"><span>Decision</span><strong>${escapeHtml(t.verificationComment)}</strong></div>`:""}`;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal loan-detail-modal"><div class="modal-head"><div><h2>${isLoanRepayment?"Loan repayment":savingsPending?"Savings awaiting Finance approval":"Contribution verification"}</h2><p>${escapeHtml(t.member)} - ${escapeHtml(t.memberNumber||"")}</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form"><div class="transaction-detail-grid">${repaymentGrid}</div><h3 class="loan-section-title">Payment evidence</h3>${proof}<div class="modal-actions">${actions}</div></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;const footer=document.querySelector("[data-close-footer]");if(footer)footer.onclick=closeModal;
  document.querySelectorAll("[data-deposit-decision]").forEach(button=>button.onclick=()=>decideCreditsDeposit(t.id,button.dataset.depositDecision,isLoanRepayment));
  document.querySelectorAll("[data-finance-savings-review]").forEach(button=>button.onclick=event=>{event.preventDefault();reviewFinanceSavings(t.id,button.dataset.decision);});
  document.querySelectorAll("[data-finance-savings-delete]").forEach(button=>button.onclick=event=>{event.preventDefault();deleteFinanceSavings(t.id);});
}

async function decideCreditsDeposit(id,decision,isLoanRepayment=false) {
  let comment=decision==="approve"?"Funds received and uploaded receipt evidence matched":"";
  if(decision==="reject"){comment=await promptDialog(`Reason for rejecting this ${isLoanRepayment?"loan payment":"deposit"}:`,"");if(comment===null||!comment.trim())return;}
  else if(!await confirmDialog(isLoanRepayment?"Confirm that the money was received and the uploaded receipt matches this loan payment? The loan progress and schedule will update immediately.":"Confirm that the money was received and the uploaded receipt matches this contribution? The correct member obligation will update immediately."))return;
  try{await api(`/api/transactions/${id}/verify`,{method:"POST",body:JSON.stringify({decision,comment})});closeModal();await refreshCredits();render();toast(decision==="approve"?(isLoanRepayment?"Loan repayment verified. The member loan progress and official receipt are now updated.":"Contribution verified. The member record and official receipt are now updated."):(isLoanRepayment?"Loan payment rejected. The loan balance was not changed.":"Contribution rejected. The member record was not changed."));}catch(error){toast(error.message);}
}

function creditsApplicationsView() {
  const rows=state.credits.loans;
  return `<div class="module-actions"><button class="button primary" data-open-loan-calculator>${icons.reports}Loan calculator</button></div><div class="credits-workflow">${["Member applies","Guarantors confirm","Credit Committee (3)","Executive Committee (5)","Chairperson Tabula final","Credits disbursement","Repayment","Closed"].map((x,i)=>`<span><b>${i+1}</b>${x}</span>`).join("<i>&gt;</i>")}</div>
    <div class="credits-loan-list">${rows.map(l=>creditsLoanRow(l,true)).join("")}</div>`;
}
function creditsApprovalsView() {
  const rows=state.credits.loans.filter(l=>!["active","completed","rejected","overdue","closed"].includes(l.status));
  const history=state.credits.loans.filter(l=>["ready-disbursement","active","overdue","completed","closed","rejected"].includes(l.status)
    ||(l.approvalProgress&&(l.approvalProgress.approvedCount>0||(l.approvalProgress.advisoryRejects||[]).length)));
  const decided=history.filter(l=>["ready-disbursement","active","overdue","completed","closed","rejected"].includes(l.status));
  return `<div class="exec-module-metrics">${executiveModuleMetric("Pending",state.credits.stats.pendingApplications,"orange")}${executiveModuleMetric("Credits review",rows.filter(l=>["officer-review","pending","review","correction"].includes(l.status)).length,"blue")}${executiveModuleMetric("Awaiting Executive",rows.filter(l=>l.status==="executive-authorization").length,"gold")}${executiveModuleMetric("History records",decided.length,"green")}</div>
    <div class="notice"><div>${icons.shield}</div><div><strong>Who approves a loan?</strong><p>Credit Committee then Executive Committee, with Chairperson Tabula Robert last and final on rejection.</p></div></div>
    <div class="credits-loan-list">${rows.map(l=>creditsLoanRow(l,true)).join("")||`<div class="exec-empty">No applications await approval.</div>`}</div>
    <section class="exec-panel exec-approval-history" style="margin-top:16px"><div class="exec-panel-head"><div><h3>Loan process history</h3><p>Completed and decided loans — open View details for the full Credit and Executive process</p></div></div>
      <div class="table-scroll"><table><thead><tr><th>Loan</th><th>Member</th><th>Amount</th><th>Stage</th><th>Action</th></tr></thead><tbody>
      ${decided.length?decided.map(l=>`<tr><td><strong>${escapeHtml(l.reference)}</strong><small>${escapeHtml(l.product||"")}</small></td><td>${escapeHtml(l.member)}</td><td>${money(l.amount)}</td><td>${status(l.status)}</td><td><button class="mini-btn" data-loan-detail-id="${l.id}" title="View full process">${icons.eye}</button></td></tr>`).join(""):`<tr><td colspan="5">No completed loan process records yet.</td></tr>`}
      </tbody></table></div></section>`;
}
function loanRepaymentProgress(l) {
  const totalDue=Number(l.totalDue||l.amount||0),totalPaid=Number(l.totalPaid||Math.max(0,Number(l.amount||0)-Number(l.balance||0))),totalInterest=Number(l.totalInterest||Math.max(0,totalDue-Number(l.amount||0)));
  const remaining=Math.max(0,totalDue-totalPaid);
  const progressPct=totalDue?Math.min(100,Math.round(totalPaid/totalDue*100)):0;
  return {totalDue,totalPaid,totalInterest,remaining,progressPct};
}
function loanBreakdown(l){
  const round=n=>Math.round(n*100)/100;
  const hasSplit=l.principalRemaining!=null&&l.interestRemaining!=null;
  const scheduleLeft=Math.max(0,Number(l.totalDue||l.amount||0)-Number(l.totalPaid||0));
  const principal=hasSplit?Math.max(0,Number(l.principalRemaining)):Math.max(0,Number(l.balance||0));
  const interest=hasSplit?Math.max(0,Number(l.interestRemaining)):Math.max(0,scheduleLeft-principal);
  const penalty=Math.max(0,Number(l.outstandingCharges||0))+Math.max(0,Number(l.pendingPenaltyAmount||0));
  const principalPaid=Math.max(0,Number(l.principalPaid||0)),interestPaid=Math.max(0,Number(l.interestPaid||0)),penaltyPaid=Math.max(0,Number(l.penaltyPaid||0));
  return {principal:round(principal),interest:round(interest),penalty:round(penalty),total:round(principal+interest+penalty),
    principalPaid:round(principalPaid),interestPaid:round(interestPaid),penaltyPaid:round(penaltyPaid),paid:round(principalPaid+interestPaid+penaltyPaid)};
}
function loanAmountOwed(l){return loanBreakdown(l).total;}
function loanLatePenaltyAmount(l){
  return Math.max(0,Number(l.penaltyAmount||0))+Math.max(0,Number(l.pendingPenaltyAmount||0));
}
function loanPenaltyBanner(l){
  const penalty=loanLatePenaltyAmount(l);
  if(!(l.inDangerPeriod||l.status==="overdue"||penalty>0)) return "";
  if(penalty>0){
    const assessed=Number(l.penaltyAmount||0)>0;
    return `<div class="credits-danger-banner"><strong>${escapeHtml(l.member||"Member")} — late payment penalty ${money(penalty)}</strong><small>${assessed?"5% of unpaid principal is already assessed and included in the next amount due.":"Installment is past due — 5% of unpaid principal will be charged automatically."}</small></div>`;
  }
  return `<div class="credits-danger-banner"><strong>${escapeHtml(l.member||"Member")} — installment past due</strong><small>From the day after the due date, a 5% penalty applies on unpaid principal.</small></div>`;
}
function creditsActiveLoansView() {
  if(!state.credits?.loans)return `<div class="exec-empty">Loading active loans…</div>`;
  const rows=state.credits?.loans?.filter(l=>["active","overdue"].includes(l.status))||[];
  const penaltyWatch=rows.filter(l=>l.inDangerPeriod||l.status==="overdue"||loanLatePenaltyAmount(l)>0).length;
  const parts=rows.map(l=>({l,b:loanBreakdown(l)}));
  const sum=key=>Math.round(parts.reduce((n,x)=>n+x.b[key],0)*100)/100;
  const t={principal:sum("principal"),interest:sum("interest"),penalty:sum("penalty"),total:sum("total"),principalPaid:sum("principalPaid"),interestPaid:sum("interestPaid"),penaltyPaid:sum("penaltyPaid"),paid:sum("paid")};
  const lent=rows.reduce((n,l)=>n+Number(l.amount||0),0);
  const breakdown=rows.length?`<section class="exec-panel loan-math-panel"><div class="exec-panel-head"><div><h3>How the remaining amount adds up</h3>
      <p>Principal left + interest left + unpaid penalties = total remaining. Principal left plus principal paid equals the amount lent (${money(lent)}).</p></div></div>
      <div class="table-wrap loan-math-desktop"><table class="loan-math-table"><thead><tr><th>Loan</th><th>Principal left</th><th>Interest left</th><th>Penalties unpaid</th><th>Total remaining</th><th>Already repaid</th></tr></thead>
      <tbody>${parts.map(({l,b})=>`<tr><td><strong>${escapeHtml(l.member)}</strong><small>${escapeHtml(l.reference)} · lent ${money(l.amount)}</small></td><td>${money(b.principal)}</td><td>${money(b.interest)}</td><td>${money(b.penalty)}</td><td><strong>${money(b.total)}</strong></td><td>${money(b.paid)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td>Total (${rows.length} loan${rows.length===1?"":"s"})</td><td>${money(t.principal)}</td><td>${money(t.interest)}</td><td>${money(t.penalty)}</td><td>${money(t.total)}</td><td>${money(t.paid)}</td></tr></tfoot></table></div>
      <div class="loan-math-cards">${parts.map(({l,b})=>`<article class="loan-math-card"><header><strong>${escapeHtml(l.member)}</strong><small>${escapeHtml(l.reference)} · lent ${money(l.amount)}</small></header><dl><div><dt>Principal left</dt><dd>${money(b.principal)}</dd></div><div><dt>Interest left</dt><dd>${money(b.interest)}</dd></div><div><dt>Penalties unpaid</dt><dd>${money(b.penalty)}</dd></div><div class="is-total"><dt>Total remaining</dt><dd>${money(b.total)}</dd></div><div><dt>Already repaid</dt><dd>${money(b.paid)}</dd></div></dl></article>`).join("")}
        <article class="loan-math-card is-sum"><header><strong>All ${rows.length} loan${rows.length===1?"":"s"}</strong></header><dl><div><dt>Principal left</dt><dd>${money(t.principal)}</dd></div><div><dt>Interest left</dt><dd>${money(t.interest)}</dd></div><div><dt>Penalties unpaid</dt><dd>${money(t.penalty)}</dd></div><div class="is-total"><dt>Total remaining</dt><dd>${money(t.total)}</dd></div><div><dt>Already repaid</dt><dd>${money(t.paid)}</dd></div></dl></article></div></section>`:"";
  return `<div class="exec-module-metrics loan-money-metrics">${executiveModuleMetric("Active loans",rows.length,"blue",null,penaltyWatch?`${penaltyWatch} late or with a penalty`:"All on time")}
    ${executiveModuleMetric("Principal remaining",money(t.principal),"red",null,`Money lent still to come back · ${money(t.principalPaid)} of ${money(lent)} already repaid`)}
    ${executiveModuleMetric("Interest remaining",money(t.interest),"green",null,`Interest still to be paid · ${money(t.interestPaid)} interest already paid`)}
    ${executiveModuleMetric("Penalties unpaid",money(t.penalty),"orange",null,`5% late penalties not yet paid · ${money(t.penaltyPaid)} penalties already paid`)}
    ${executiveModuleMetric("Total amount remaining",money(t.total),"violet",null,`${money(t.principal)} principal + ${money(t.interest)} interest + ${money(t.penalty)} penalties`)}
    ${executiveModuleMetric("Repaid so far",money(t.paid),"blue",null,`${money(t.principalPaid)} principal + ${money(t.interestPaid)} interest + ${money(t.penaltyPaid)} penalties`)}</div>
    ${breakdown}
    <div class="credits-loan-list">${rows.map(l=>{
      const p=loanRepaymentProgress(l);
      const fee=Number(l.processingFee||0),netDisbursed=Math.max(0,Number(l.amount||0)-fee);
      const penalty=loanLatePenaltyAmount(l);
      const b=loanBreakdown(l);
      return `<article class="credits-active-loan${l.inDangerPeriod||l.status==="overdue"||penalty>0?" danger-period":""}">
        <div class="credits-loan-main">
          <span>${escapeHtml(l.reference)} · ${escapeHtml(l.product)}</span>
          <h3>${escapeHtml(l.member)}</h3>
          <p class="credits-borrower-meta"><strong>${escapeHtml(l.memberNumber||"No member number")}</strong>${l.phone?` · ${escapeHtml(l.phone)}`:""}${l.email?` · ${escapeHtml(l.email)}`:""}</p>
          <small>${l.termMonths} months · Applied ${new Date(l.createdAt).toLocaleDateString()} · Cash given ${money(netDisbursed)}</small>
        </div>
        <div class="credits-loan-status">${status(l.status)}</div>
        <div class="credits-active-figures">
          <div><span>Repaid so far</span><strong>${money(p.totalPaid)}</strong></div>
          <div><span>Principal left</span><strong>${money(b.principal)}</strong></div>
          <div><span>Interest left</span><strong>${money(b.interest)}</strong></div>
          <div class="${b.penalty>0?"is-penalty":""}"><span>Penalty unpaid</span><strong>${money(b.penalty)}</strong></div>
          <div class="is-total"><span>Total remaining</span><strong>${money(b.total)}</strong></div>
        </div>
        <div class="credits-row-progress"><div><span>Repayment progress</span><strong>${p.progressPct}%</strong></div><i><u style="width:${p.progressPct}%"></u></i>
          <small>Paid ${money(p.totalPaid)} of ${money(p.totalDue)} · Fee ${money(fee)} · Next ${money(l.nextPaymentAmount||0)}${l.nextDueDate?` on ${new Date(l.nextDueDate).toLocaleDateString()}`:""} (principal + interest + penalty)</small></div>
        ${loanPenaltyBanner(l)}
        <div class="credits-loan-actions"><button data-credits-member="${l.memberId}">${icons.users} Member</button><button data-loan-detail-id="${l.id}">View details</button>${b.total<=1&&b.principal<=0.01&&b.penalty<=0.01&&state.credits?.access?.canEdit?`<button class="approve" data-complete-rounding="${l.id}">Complete loan</button>`:""}${!isExecutiveReadOnly()&&state.credits?.access?.canEdit?`<button class="approve" data-credits-modal="repayment">Record repayment</button>`:""}</div>
      </article>`;
    }).join("")||`<div class="exec-empty">No active loans.</div>`}</div>`;
}
function loanApprovalQueue(l) {
  const p=l.approvalProgress;if(!p?.reviewers?.length)return "";
  const body=p.body||(p.stage==="credits"?"Credit Committee":"Executive Committee");
  const pending=p.pendingReviewers||p.reviewers.filter(r=>!r.decision);
  const tabulaWaiting=p.stage==="executive"&&p.reviewers.some(r=>r.isFinalRejector&&!r.decision&&p.reviewers.some(o=>!o.isFinalRejector&&!o.decision));
  const next=`<strong>${tabulaWaiting?`Waiting for other Executive votes — Tabula Robert decides last`:pending.length?`${pending.length} pending · any remaining member may decide`:`${escapeHtml(body)} complete`}</strong>`;
  return `<div class="loan-approval-queue"><div><span>${escapeHtml(body)} · ${p.approvedCount}/${p.requiredCount} approved</span>${next}</div>
    <ol>${p.reviewers.map(r=>{
      const cls=r.decision||"pending";
      let mark=" · pending";
      if(r.decision==="approve")mark=` · approved${r.comment?`: ${escapeHtml(r.comment)}`:""}`;
      else if(r.advisoryReject)mark=` · advisory reject${r.comment?`: ${escapeHtml(r.comment)}`:""}`;
      else if(r.decision==="reject"&&r.isFinalRejector)mark=` · final reject${r.comment?`: ${escapeHtml(r.comment)}`:""}`;
      else if(r.decision)mark=` · ${r.decision}${r.comment?`: ${escapeHtml(r.comment)}`:""}`;
      return `<li class="${cls}${r.advisoryReject?" advisory-reject":""}">${escapeHtml(r.fullName)}${r.positionTitle?` · ${escapeHtml(r.positionTitle)}`:""}${mark}</li>`;
    }).join("")}</ol></div>`;
}
function creditsLoanRow(l,actions=false) {
  const inCreditsReview=["officer-review","pending","review","correction","committee-review"].includes(l.status);
  const canDecide=inCreditsReview&&l.canCurrentUserDecide&&!isExecutiveReadOnly()&&(state.credits.access.canEdit||state.credits.access.canApprove);
  const active=["active","overdue"].includes(l.status),p=loanRepaymentProgress(l);
  const pendingCount=(l.pendingReviewers||l.approvalProgress?.pendingReviewers||[]).length;
  const nextLine=inCreditsReview?(pendingCount?`${pendingCount} Credit Committee vote${pendingCount===1?"":"s"} still needed · any remaining member may decide`:`Credit Committee complete`):(l.status==="executive-authorization"?"Awaiting Executive Committee":"");
  const repayment=active?`<div class="credits-row-progress"><div><span>Repayment progress</span><strong>${p.progressPct}%</strong></div><i><u style="width:${p.progressPct}%"></u></i><small>${money(p.totalPaid)} of ${money(p.totalDue)} · Next ${money(l.nextPaymentAmount||0)}</small></div>`:"";
  const officerActions=`${canDecide?`<button class="approve" data-credits-loan="${l.id}" data-credit-decision="approve">Approve</button><button class="return" data-credits-loan="${l.id}" data-credit-decision="return">Request information</button><button class="reject" data-credits-loan="${l.id}" data-credit-decision="reject">Reject</button>`:""}${actions&&(state.permissions||[]).includes("loan:manage")&&["pending","review","pending-guarantors","officer-review","committee-review","correction","executive-authorization"].includes(l.status)?`<button class="approve" data-loan-fast-track="${l.id}">Approve for disbursement</button>`:""}`;
  return `<article class="credits-loan-card">
    <div class="credits-loan-main">
      <span>${escapeHtml(l.reference)} · ${escapeHtml(l.product)}</span>
      <h3>${escapeHtml(l.member)}</h3>
      <p>${escapeHtml(l.memberNumber||"")}${l.purpose?` · ${escapeHtml(l.purpose)}`:""} · ${l.termMonths} months</p>
      <small>Applied ${new Date(l.createdAt).toLocaleDateString()}${nextLine?` · ${nextLine}`:""}</small>
      ${repayment}
    </div>
    <div class="credits-loan-meta">
      <strong>${money(l.amount)}</strong>
      ${status(l.status)}
    </div>
    <div class="credits-loan-actions">${officerActions}<button data-loan-detail-id="${l.id}">View details</button></div>
  </article>`;
}
function creditsDisbursementView() {
  if(!canCreditsDisburse()){
    state.page="credits-receipts";
    return creditsReceiptsView();
  }
  const rows=state.credits.loans.filter(l=>["ready-disbursement","executive-authorization"].includes(l.status));
  const receipts=(state.credits.transactions||[]).filter(t=>t.type==="Loan disbursement"&&t.status==="completed");
  return `<div class="credits-workflow">${["Credit Committee approved","Executive authorized","Credits Officer disburses","Schedule created"].map((x,i)=>`<span><b>${i+1}</b>${x}</span>`).join("<i>&gt;</i>")}</div>
    <div class="credits-loan-list">${rows.map(l=>{
      const fee=Number(l.processingFee||Math.round(Number(l.verifiedAmount||l.amount)*0.02));
      const net=Math.max(0,Number(l.verifiedAmount||l.amount)-fee);
      return `<article><div class="credits-loan-main"><span>${l.reference} - ${l.product}</span><h3>${l.member}</h3><p>${l.purpose||"Purpose not provided"} - ${l.termMonths} months</p>
        <small>Approved ${money(l.verifiedAmount||l.amount)} · Fee ${money(fee)} · Cash to send ${money(net)}</small></div>
        <div><strong>${money(net)}</strong><small>Cash to member</small></div>${status(l.status)}
      <div class="credits-loan-actions">${l.status==="ready-disbursement"&&canCreditsDisburse()?`<button class="approve" data-credits-disburse="${l.id}">Disburse</button>`:""}${l.reference==="LN-EF43124C"?`<button class="danger" data-delete-loan="${l.id}">Delete and restart</button>`:""}<button data-loan-detail-id="${l.id}">View details</button></div></article>`;
    }).join("")||`<div class="exec-empty">No loans currently await disbursement.</div>`}</div>
    <section class="exec-panel exec-approval-history" style="margin-top:16px"><div class="exec-panel-head"><div><h3>Disbursement receipts</h3><p>Money actually given to members after the processing fee</p></div><button data-credits-page="credits-receipts">Open receipts &gt;</button></div>
      <div class="table-scroll"><table><thead><tr><th>Receipt / Ref</th><th>Member</th><th>Loan</th><th>Cash given</th><th>Method</th><th>Date</th></tr></thead><tbody>
      ${receipts.length?receipts.slice(0,8).map(t=>`<tr><td><strong>${escapeHtml(t.receiptNumber||t.reference)}</strong></td><td>${escapeHtml(t.member)}</td><td>${escapeHtml(t.loanReference||"—")}</td><td>${money(t.amount)}</td><td>${escapeHtml(t.method||"—")}</td><td>${new Date(t.verifiedAt||t.createdAt).toLocaleString()}</td></tr>`).join(""):`<tr><td colspan="6">No disbursement receipts yet.</td></tr>`}
      </tbody></table></div></section>`;
}
function creditsReceiptsView() {
  const rows=(state.credits.transactions||[]).filter(t=>t.type==="Loan disbursement"&&t.status==="completed");
  const totalCash=rows.reduce((n,t)=>n+Number(t.amount||0),0);
  return `<div class="exec-module-metrics">${executiveModuleMetric("Receipts",rows.length,"blue")}${executiveModuleMetric("Cash given out",money(totalCash),"green")}${executiveModuleMetric("This month",money(rows.filter(t=>new Date(t.verifiedAt||t.createdAt).getMonth()===new Date().getMonth()).reduce((n,t)=>n+Number(t.amount||0),0)),"orange")}</div>
    <div class="notice"><div>${icons.wallet}</div><div><strong>Net cash after processing fee</strong><p>Each receipt shows the money actually sent to the member. The processing fee stays with the organization and is not part of this cash figure.</p></div></div>
    ${financeDataTable("Loan disbursement receipts",["Receipt / Ref","Date","Member","Loan","Method","Destination / notes","Net paid","Status"],rows.map(t=>[
      t.receiptNumber||t.reference,new Date(t.verifiedAt||t.createdAt).toLocaleString(),`${escapeHtml(t.member)}<small class="table-sub">${escapeHtml(t.memberNumber||"")}</small>`,
      escapeHtml(t.loanReference||"—"),escapeHtml(t.method||"—"),escapeHtml(t.externalReference||t.notes||"—"),money(t.amount),status(t.status)
    ]))}`;
}
function creditsRepaymentsView() {
  const c=state.credits;
  const activeLoanIds=new Set((c.loans||[]).filter(l=>["active","overdue"].includes(l.status)).map(l=>String(l.id)));
  const activeLoanRefs=new Set((c.loans||[]).filter(l=>["active","overdue"].includes(l.status)).map(l=>String(l.reference||"")));
  const isActiveRepayment=t=>{
    if(String(t.loanReference||"").startsWith("LN-HIST-"))return false;
    if(t.loanId!=null&&activeLoanIds.has(String(t.loanId)))return true;
    return activeLoanRefs.has(String(t.loanReference||""));
  };
  const rows=(c.transactions||[]).filter(t=>t.type==="Loan repayment"&&isActiveRepayment(t));
  const pendingReview=rows.filter(t=>t.status==="pending");
  const canVerify=Boolean(c.access?.canApprove||c.access?.canEdit)&&!isExecutiveReadOnly();
  const activeRepaid=Number(c.stats?.totalRepaidActive||c.portfolio?.totalRepaidActive||0);
  const historyRecovery=Number(c.stats?.historyRecovery||c.portfolio?.historyRecovery||0);
  return `<div class="exec-module-metrics">${executiveModuleMetric("Repayment on active loans",money(activeRepaid),"green")}${executiveModuleMetric("Outstanding",money(c.portfolio.outstanding),"violet")}${executiveModuleMetric("Recovery rate",`${c.stats.recoveryRate}%`,"blue")}${executiveModuleMetric("History recovery",money(historyRecovery),"red")}</div>
    ${pendingReview.length?`<section class="finance-panel credits-approval-queue" style="margin-bottom:16px"><div class="finance-panel-head"><div><h3>Pending verifications</h3><p>${pendingReview.length} payment${pendingReview.length===1?"":"s"} awaiting review</p></div></div>
      <div class="credits-card-scroll">${pendingReview.map(t=>`<article class="credits-app-card"><div class="credits-app-top"><strong>${escapeHtml(t.member)}</strong><b>${money(t.amount)}</b></div><div class="credits-app-bottom"><small><span class="credits-ref">${escapeHtml(shortRef(t.loanReference||t.reference))}</span><span>${new Date(t.createdAt).toLocaleString()}</span></small><div class="credits-row-actions">${status("pending")}${canVerify?`<button class="button small primary" data-deposit-decision-row="${t.id}" data-decision="approve">Approve</button><button class="button small danger" data-deposit-decision-row="${t.id}" data-decision="reject">No</button>`:""}<button class="button small secondary" data-credits-transaction="${t.id}">Details</button></div></div></article>`).join("")}</div></section>`:""}
    ${financeDataTable("Active loan repayments",["Receipt","Date","Member","Loan","Method","Reference","Submitted by","Amount","Evidence","Status","Review"],rows.filter(t=>t.status!=="pending").map(t=>{
      const pending=t.status==="pending";
      const actions=pending&&canVerify
        ?`<div class="credits-verify-actions"><button class="button small primary" data-deposit-decision-row="${t.id}" data-decision="approve">Approve</button><button class="button small danger" data-deposit-decision-row="${t.id}" data-decision="reject">No</button><button class="button small secondary" data-credits-transaction="${t.id}">Details</button></div>`
        :`<button class="button small ${pending?"primary":"secondary"}" data-credits-transaction="${t.id}">${pending?"Review":"Details"}</button>`;
      return [
      t.receiptNumber||(pending?`<span class="pending-receipt">Pending verification</span>`:escapeHtml(t.reference||"—")),new Date(t.createdAt).toLocaleString(),`${t.member}<small class="table-sub">${t.memberNumber||""}</small>`,t.loanReference||"—",t.method,t.externalReference||"—",`${t.officer}<small class="table-sub">${t.submissionSource==="member"?"Member submission":"Credits entry"}</small>`,money(t.amount),t.hasEvidence?`<a class="mini-btn" href="/api/transactions/${t.id}/evidence" target="_blank" title="View receipt evidence">${icons.eye}</a>`:"—",status(t.status),actions
    ];}))}`;
}
function creditsGuarantorsView() {
  const c=state.credits;
  const activeRows=(c.guarantors||[]).filter(g=>!["completed","closed","rejected"].includes(String(g.loanStatus||"")));
  const pending=activeRows.filter(g=>g.status==="pending").length;
  const accepted=activeRows.filter(g=>g.status==="accepted").length;
  const declined=activeRows.filter(g=>g.status==="rejected").length;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Pending",pending,"orange")}${executiveModuleMetric("Accepted",accepted,"green")}${executiveModuleMetric("Declined",declined,"red")}${executiveModuleMetric("Over-guaranteed",c.guarantorSummary.overGuaranteed,"violet")}</div>
    <div class="notice"><div>${icons.info}</div><div><strong>Active guarantee track</strong><p>Accepted guarantees stay here with loan status until the loan is completed. Pending requests needing a response show a red alert on the Guarantors tab.</p></div></div>
    ${financeDataTable("Guarantor register",["Guarantor","Membership","Borrower","Loan","Loan status","Guaranteed share","Savings capacity","Available capacity","Response","Date"],activeRows.map(g=>{const committed=activeRows.filter(x=>x.memberId===g.memberId&&x.status==="accepted").reduce((n,x)=>n+x.guaranteedAmount,0);return [g.guarantor,g.memberNumber,g.borrower,g.loanReference,status(g.loanStatus||"—"),money(g.guaranteedAmount),money(g.savings),money(Math.max(0,g.savings-committed)),status(g.status),g.respondedAt?new Date(g.respondedAt).toLocaleDateString():"Pending"];}))}`;
}
function creditsRecoveryView() {
  const c=state.credits;
  const danger=c.loans.filter(l=>l.inDangerPeriod&&Number(l.balance)>0);
  const overdue=c.loans.filter(l=>l.status==="overdue"||l.daysOverdue>0&&l.balance>0);
  return `<div class="exec-module-metrics">${executiveModuleMetric("Past due",danger.length,"orange")}${executiveModuleMetric("Overdue loans",overdue.length,"red")}${executiveModuleMetric("Amount outstanding",money(overdue.reduce((n,l)=>n+l.balance,0)),"orange")}${executiveModuleMetric("Recovery rate",`${c.stats.recoveryRate}%`,"green")}</div>
    ${danger.length?`<section class="finance-panel" style="margin-bottom:16px"><div class="finance-panel-head"><div><h3>Past-due installments</h3><p>On the due date the installment is due only. From the next day, a one-time 5% penalty applies on unpaid principal (not interest).</p></div></div>
      <div class="credits-recovery-cards">${danger.map(l=>{const penalty=Math.max(0,Number(l.penaltyAmount||0))+Math.max(0,Number(l.pendingPenaltyAmount||0));return `<article class="danger-period"><div><span>${l.reference}</span><h3>${l.member}</h3><p>Due ${l.nextDueDate?new Date(l.nextDueDate).toLocaleDateString():"—"} · installment ${money(l.nextPaymentAmount||0)}${penalty?` · penalty ${money(penalty)}`:""} · principal ${money(l.balance)}</p></div><span class="status review">Past due</span><button data-credits-recover="${l.id}">Record reminder</button></article>`;}).join("")}</div></section>`:""}
    <div class="credits-recovery-cards">${overdue.map(l=>{const history=c.recovery.filter(r=>r.loanId===l.id);return `<article><div><span>${l.reference}</span><h3>${l.member}</h3><p>${l.daysOverdue} days overdue - ${money(l.balance)}</p></div>${status(l.status)}<div class="credits-recovery-history">${history.map(r=>`<div><strong>${r.actionType}</strong><span>${r.notes}</span><small>${new Date(r.createdAt).toLocaleDateString()} - Follow-up ${r.followUpDate?new Date(r.followUpDate).toLocaleDateString():"not set"}</small></div>`).join("")||"<small>No recovery action recorded yet.</small>"}</div><button data-credits-recover="${l.id}">Record follow-up</button></article>`}).join("")||`<div class="exec-empty">No defaulted loans.</div>`}</div>`;
}
function creditsStatementsView() {
  return `<div class="credits-statement-grid">${state.credits.members.map(m=>`<article><div class="avatar blue">${initials(m.name)}</div><div><span>${m.memberNumber}</span><h3>${m.name}</h3><p>Savings ${money(m.savings)} - Loans ${money(m.outstandingBalance)}</p></div><div class="exec-report-actions"><button type="button" data-standing-report-view="savings" data-member-id="${m.id}">${icons.eye}View savings</button><button type="button" data-standing-report-view="active-loans" data-member-id="${m.id}">${icons.eye}View loans</button><a class="button secondary" href="${standingReportHref("savings",true,m.id)}" download>${icons.download}Savings</a><a class="button secondary" href="${standingReportHref("active-loans",true,m.id)}" download>${icons.download}Loans</a></div></article>`).join("")}</div>`;
}
function creditsChargesView() {
  const c=state.credits;
  return `<div class="exec-module-metrics">${executiveModuleMetric("Interest earned",money(c.stats.interestEarned),"green")}${executiveModuleMetric("Outstanding charges",money(c.charges.filter(x=>x.status==="outstanding").reduce((n,x)=>n+x.amount,0)),"orange")}${executiveModuleMetric("Penalties",c.charges.filter(x=>x.chargeType.toLowerCase().includes("penalty")).length,"red")}${executiveModuleMetric("Waived",c.charges.filter(x=>x.status==="waived").length,"blue")}</div>
    ${financeDataTable("Interest, fees and penalties",["Loan","Member","Charge","Reason","Assessed","Amount","Status","Action"],c.charges.map(x=>[x.loanReference,x.member,x.chargeType,x.reason||"?",new Date(x.assessedAt).toLocaleDateString(),money(x.amount),status(x.status),x.status==="outstanding"&&c.access.canApprove?`<button class="button small secondary" data-credits-waive="${x.id}">Waive</button>`:"?"]))}`;
}
function creditsReportsView() {
  return standingReportsSection();
}
function creditsAnalyticsView() {
  const c=state.credits;
  return `<div class="exec-analytics-grid">${creditsSavingsLoanChart(c)}${creditsPortfolioWidget(c)}${creditsSavingsOverviewWidget(c)}${creditsRecoveryWidget(c)}${creditsGuarantorWidget(c)}
    <section class="finance-panel"><div class="finance-panel-head"><div><h3>Loan Category Distribution</h3><p>Outstanding balance by loan product</p></div></div><div class="finance-category-list">${[...new Set(c.loans.map(l=>l.product))].map(product=>{const amount=c.loans.filter(l=>l.product===product).reduce((n,l)=>n+l.balance,0);return `<div><span>${product}</span><i><b style="width:${c.portfolio.outstanding?amount/c.portfolio.outstanding*100:0}%"></b></i><strong>${money(amount)}</strong></div>`}).join("")}</div></section></div>`;
}
function creditsDocumentsView() {
  const known=["Policies","Credit Reports","Loan Supporting Documents","Agreements","Minutes","Annual Reports"];
  const docs=state.credits.documents||[];
  const other=docs.filter(d=>!known.includes(d.documentType));
  const row=(d)=>`<div class="exec-document-row"><span>${icons.file}</span><div><strong>${escapeHtml(d.title)}</strong><small>${escapeHtml(d.reference)} - ${escapeHtml(d.documentType)} - Version ${escapeHtml(d.version)}${d.visibilityLevel!=null?` · Who can see: ${Number(d.visibilityLevel)<=1?"Members":Number(d.visibilityLevel)===3?"Selected departments":"All departments"}`:""}</small></div>${status(d.status)}${d.hasFile?`<div class="document-actions"><a href="/api/documents/${d.id}/view" target="_blank">${icons.eye}View</a><a href="/api/documents/${d.id}/download">${icons.download}</a></div>`:`<span class="status pending">No file</span>`}</div>`;
  return `<div class="exec-document-groups">${known.map(type=>{const rows=docs.filter(d=>d.documentType===type);return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>${type}</h3><p>${rows.length} Credits document${rows.length===1?"":"s"}</p></div></div>${rows.map(row).join("")||`<div class="exec-empty">No documents in this category yet.</div>`}</section>`;}).join("")}${other.length?`<section class="finance-panel"><div class="finance-panel-head"><div><h3>Other documents</h3><p>${other.length} custom-typed document${other.length===1?"":"s"}</p></div></div>${other.map(row).join("")}</section>`:""}</div>`;
}
function creditsNotificationsView() {
  const items=state.credits.notifications||[];
  return `<section class="finance-panel"><div class="exec-notification-page">${items.map(n=>`<article><span>${icons.bell}</span><div><small>${escapeHtml(n.level||"")}</small><h3>${escapeHtml(n.title)}</h3><p>${escapeHtml(n.detail||"Credits Department notification")}</p></div><time>${relativeTime(n.createdAt||n.time)}</time><div class="exec-notification-actions"><button type="button" class="danger" data-delete-notification="${escapeHtml(n.key||"")}">${icons.trash}Delete</button></div></article>`).join("")||`<div class="exec-empty">No current Credits notifications.</div>`}</div></section>`;
}
function creditsSettingsView() {
  return `<div class="notice"><div>${icons.shield}</div><div><strong>Credits workspace</strong><p>Loan, savings and repayment rules run automatically from live member records. There are no extra department cards to configure on this page.</p></div></div>`;
}
function creditsSearchView() {
  const results=state.creditsSearchResults||[];
  return `<div class="exec-search-summary">${icons.search}<div><strong>${results.length} Credits result${results.length===1?"":"s"}</strong><span>for &quot;${escapeHtml(state.creditsSearchTerm||"")}&quot;</span></div></div><section class="finance-panel"><div class="exec-global-results">${results.map(r=>`<button data-credits-page="${r.target}"><span>${r.type}</span><div><strong>${r.title}</strong><small>${r.reference} - ${r.detail||""}</small></div><b>&gt;</b></button>`).join("")||`<div class="exec-empty">Type at least two characters to search Credits.</div>`}</div></section>`;
}
function creditsMemberOptions(selected="") {
  return (state.credits.members||[]).filter(isSelectableActiveMember).map(m=>`<option value="${m.id}" ${String(m.id)===String(selected)?"selected":""}>${m.memberNumber} - ${m.name} - ${money(m.savings)}</option>`).join("");
}
function creditsLoanOptions(filter=()=>true,selected="") {
  return state.credits.loans.filter(filter).map(l=>`<option value="${l.id}" ${String(l.id)===String(selected)?"selected":""}>${l.reference} - ${l.member} - ${money(l.balance)}</option>`).join("");
}
async function openCreditsModal(type,context="") {
  if(isExecutiveReadOnly()) return toast(`${oversightHomeName()} is viewing this dashboard read-only. Operational posting stays with the department officers.`);
  if(type==="loan"&&!state.guarantorCandidates) {
    try{state.guarantorCandidates=(await api("/api/loans/guarantor-candidates")).candidates;}catch{state.guarantorCandidates=[];}
  }
  const forms={
    deposit:["Record savings deposit","A pending transaction and receipt will be created for verification",`<form class="form" data-credits-form="deposit"><div class="form-grid"><div class="field full"><label>Member SACCO account</label><select name="memberId" required><option value="">Select member</option>${creditsMemberOptions()}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" required></div><div class="field"><label>Payment method</label><select name="method"><option>Cash</option><option>Mobile Money</option><option>Bank transfer</option><option>Cheque</option></select></div><div class="field full"><label>Transaction reference</label><input name="externalReference" placeholder="Mobile money, bank or cheque reference"></div><div class="field full"><label>Notes</label><textarea name="notes"></textarea></div></div>${formActions("Record deposit and issue receipt")}</form>`],
    withdrawal:["Request savings withdrawal","Savings and active loan security rules are checked automatically",`<form class="form" data-credits-form="withdrawal"><div class="form-grid"><div class="field full"><label>Member SACCO account</label><select name="memberId" required><option value="">Select member</option>${creditsMemberOptions()}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1000" required></div><div class="field"><label>Payment method</label><select name="method"><option>Mobile Money</option><option>Cash</option><option>Bank transfer</option></select></div><div class="field full"><label>Reason</label><textarea name="reason" required></textarea></div></div>${formActions("Submit controlled withdrawal")}</form>`],
    repayment:["Record loan repayment","The loan balance and installment schedule update immediately",`<form class="form" data-credits-form="repayment"><div class="form-grid"><div class="field full"><label>Active loan</label><select name="loanId" required><option value="">Select loan</option>${creditsLoanOptions(l=>["active","overdue"].includes(l.status))}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" required></div><div class="field"><label>Payment method</label><select name="method"><option>Cash</option><option>Mobile Money</option><option>Bank transfer</option></select></div><div class="field full"><label>Payment reference</label><input name="externalReference"></div><div class="field full"><label>Notes</label><textarea name="notes"></textarea></div></div>${formActions("Post repayment and issue receipt")}</form>`],
    recovery:["Record recovery follow-up","Keep a permanent reminder and action history",`<form class="form" data-credits-form="recovery"><div class="form-grid"><div class="field full"><label>Overdue loan</label><select name="loanId" required><option value="">Select loan</option>${creditsLoanOptions(l=>l.status==="overdue"||l.daysOverdue>0&&l.balance>0,context)}</select></div><div class="field"><label>Action type</label><select name="actionType"><option>Phone reminder</option><option>SMS reminder</option><option>Demand notice</option><option>Guarantor contact</option><option>Recovery meeting</option><option>Legal referral</option><option>Payment arrangement</option></select></div><div class="field"><label>Next follow-up</label><input name="followUpDate" type="date"></div><div class="field full"><label>Action notes</label><textarea name="notes" required></textarea></div></div>${formActions("Record recovery action")}</form>`],
    charge:["Assess interest, fee or penalty","Charges remain outstanding until settled or formally waived",`<form class="form" data-credits-form="charge"><div class="form-grid"><div class="field full"><label>Loan</label><select name="loanId" required><option value="">Select loan</option>${creditsLoanOptions(l=>["active","overdue"].includes(l.status))}</select></div><div class="field"><label>Charge type</label><select name="chargeType"><option>Late payment penalty</option><option>Service charge</option><option>Processing fee</option><option>Additional interest</option></select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" required></div><div class="field full"><label>Reason</label><textarea name="reason" required></textarea></div></div>${formActions("Assess charge")}</form>`],
    loan:["New loan application","Eligibility and guarantor capacity are checked automatically",`<form class="form" data-credits-form="loan"><div class="form-grid"><div class="field full"><label>Member</label><select name="memberId" required><option value="">Select member</option>${creditsMemberOptions()}</select></div><div class="field"><label>Loan product</label><select name="productId" data-loan-product>${state.products.map(p=>`<option value="${p.id}" data-product-name="${p.name}">${p.name} - ${p.annualRate}% p.a.</option>`).join("")}</select></div><div class="field full" data-other-loan-fields hidden><label>Specify loan product</label><input name="customProductName" maxlength="120" placeholder="Type the loan product name"></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="100000" step="50000" required></div><div class="field"><label>Repayment term</label><select name="termMonths"><option value="6">6 months</option><option value="12">12 months</option><option value="18">18 months</option><option value="24">24 months</option></select></div><div class="field full"><label>Choose guarantors (1-3)</label><div class="group-member-picker">${(state.guarantorCandidates||[]).map(g=>`<label class="group-member-option"><input type="checkbox" name="guarantorIds" value="${g.id}"><div class="chat-avatar">${initials(g.fullName)}</div><div><strong>${g.fullName}</strong><span>${g.memberNumber} - Savings ${money(g.savings)}</span></div></label>`).join("")||`<div class="empty-state">No eligible guarantor accounts.</div>`}</div><small>Each guarantor's current commitments and savings capacity are checked at submission.</small></div><div class="field full"><label>Purpose</label><textarea name="purpose" required></textarea></div><div class="field full"><label>Supporting document reference</label><input name="supportingDocument"></div></div>${formActions("Submit for guarantor consent")}</form>`]
  };
  const [title,subtitle,form]=forms[type]||forms.deposit;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close>${icons.x}</button></div>${form}</div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;document.querySelector("[data-credits-form]").onsubmit=submitCreditsForm;
  const syncOtherLoan=()=>{const select=document.querySelector("[data-loan-product]"),box=document.querySelector("[data-other-loan-fields]"),input=document.querySelector("[name=customProductName]");if(!select||!box||!input)return;const option=select.selectedOptions?.[0];const isOther=/^other loan$/i.test(option?.dataset.productName||"");box.hidden=!isOther;input.required=isOther;if(!isOther)input.value="";};
  document.querySelector("[data-loan-product]")?.addEventListener("change",syncOtherLoan);syncOtherLoan();
}
async function submitCreditsForm(event) {
  event.preventDefault();const form=event.currentTarget,data=Object.fromEntries(new FormData(form)),type=form.dataset.creditsForm;
  if(type==="loan"){
    data.guarantorIds=new FormData(form).getAll("guarantorIds").map(Number);
    data.borrowerDeclaration=data.borrowerDeclaration||"accepted";
    data.overdueDeclaration=data.overdueDeclaration||"accepted";
    data.securityType=data.securityType||"savings_and_shares";
    const option=form.elements.productId?.selectedOptions?.[0];
    if(/^other loan$/i.test(option?.dataset.productName||"")&&!String(data.customProductName||"").trim())return toast("Type the loan product name for Other Loan.");
  }
  const endpoints={deposit:"/api/credits/deposits",withdrawal:"/api/credits/withdrawals",repayment:"/api/credits/repayments",
    charge:"/api/credits/charges",loan:"/api/loans",recovery:`/api/credits/recovery/${data.loanId}`};
  if(type==="recovery")delete data.loanId;
  const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Saving?";
  try{const result=await api(endpoints[type],{method:"POST",body:JSON.stringify(data)});closeModal();await refreshCredits();render();
    toast(type==="deposit"?`Deposit recorded. Receipt ${result.receiptNumber}.`:type==="repayment"?`Repayment completed. Receipt ${result.receiptNumber}.`:type==="loan"?`Loan ${result.reference} submitted for guarantor consent.`:`${type[0].toUpperCase()+type.slice(1)} record saved.`);}
  catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
}
async function refreshCredits(){state.credits=await api("/api/credits/command-center");const boot=normalize(await api("/api/bootstrap"));state.loans=boot.loans;state.transactions=boot.transactions;state.members=boot.members;}
async function openExecutiveWorkspace(code,landingPage) {
  if(!canOpenDepartmentDesks()) return;
  const endpoints={executive:"/api/executive/command-center",credits:"/api/credits/command-center",finance:"/api/finance/command-center",investment:"/api/investment/command-center",welfare:"/api/welfare/command-center",legal:"/api/legal/command-center",audit:"/api/audit/command-center",supervisory:"/api/supervisory/command-center"};
  const stateKeys={executive:"executive",credits:"credits",finance:"finance",investment:"investment",welfare:"welfare",legal:"legal",audit:"auditCenter",supervisory:"supervisory"};
  const landingPages={executive:"dashboard",credits:"credits-active",finance:"dashboard",investment:"dashboard",welfare:"dashboard",legal:"dashboard",audit:"dashboard",supervisory:"dashboard"};
  if(!endpoints[code]) return toast("That department dashboard is not available.");
  try{
    if(!state[stateKeys[code]])state[stateKeys[code]]=await api(endpoints[code]);
    if(landingPage==="finance-unit-trust"||state.page==="finance-unit-trust")await loadFinanceUnitTrust(defaultUnitTrustMonth());
    state.executiveWorkspace=code;
    state.page=landingPage||landingPages[code]||"dashboard";
    persistUiState();
    render();
    window.scrollTo(0,0);
  }catch(error){toast(error.message||"Could not open that department dashboard.");}
}
async function openExecutiveUap(){
  if(state.role==="Finance Officer"||state.executiveWorkspace==="finance"){
    state.page="finance-unit-trust";
    render();
    try{await loadFinanceUnitTrust(defaultUnitTrustMonth());render();}catch(error){toast(error.message);}
    window.scrollTo(0,0);
    return;
  }
  await openExecutiveWorkspace("finance","finance-unit-trust");
}
async function ensureExecutiveCreditsDesk(){
  if(state.role!=="Executive Officer"||state.page!=="executive-credits") return;
  if(state.credits?.loans) return;
  try{
    state.credits=await api("/api/credits/command-center");
    render();
  }catch(error){toast(error.message||"Could not load Credits active loans.");}
}
function exitExecutiveWorkspace(){state.executiveWorkspace=null;state.page="departments";persistUiState();render();window.scrollTo(0,0);}
async function openMemberDashboard(memberId) {
  if(!memberId) return toast("This member record cannot be opened.");
  try {
    toast("Opening member dashboard...");
    state.memberCenter = await api(`/api/members/${memberId}/command-center`);
    state.memberSelfService = { opportunities: [], applications: [] };
    state.memberOversight = true;
    state.memberContext = true;
    state.page = "member-dashboard";
    if (typeof window.MemberPortal?.syncMemberPending === "function") window.MemberPortal.syncMemberPending();
    render();
    window.scrollTo(0, 0);
    toast(`Viewing ${state.memberCenter.member.fullName}'s member dashboard.`);
  } catch (error) {
    toast(error.message || "Could not open that member dashboard.");
  }
}
function exitMemberDashboard() {
  state.memberOversight = false;
  state.memberContext = false;
  state.memberCenter = state.user?.member_id ? state.memberCenter : null;
  state.page = "members";
  render();
  window.scrollTo(0, 0);
}
async function creditsLoanDecision(id,decision) {
  let comment="";
  if(decision==="approve"){
    if(!await confirmDialog("Record your Credits approval? Other committee members may still need to decide."))return;
  } else {
    comment=await promptDialog(decision==="return"?"Information or correction required:":"Reason for rejection:","");
    if(comment===null||!comment.trim())return;
  }
  try{const result=await api(`/api/loans/${id}/decision`,{method:"POST",body:JSON.stringify({decision,comment})});await refreshCredits();render();toast(decision==="approve"?"Your Credits approval was recorded.":decision==="reject"?(result.advisoryReject?"Rejection reason recorded. The loan continues — only Tabula can finally reject.":"Loan rejected."):"Loan decision recorded.");}catch(error){toast(error.message);}
}
async function approveLoanForDisbursement(id){
  const loan=(state.credits?.loans||[]).find(row=>String(row.id)===String(id));
  if(!await confirmDialog(`Approve ${loan?.reference||"this loan"} for disbursement now? This records the remaining officer, committee, Executive and guarantor approval stages as bypassed by Credits staff.`))return;
  try{
    const result=await api(`/api/loans/${id}/approve-for-disbursement`,{method:"POST",body:"{}"});
    await refreshCredits();render();toast(`${result.reference} is approved and ready for disbursement.`);
  }catch(error){toast(error.message);}
}
async function creditsDisburse(id) {
  const loan=state.credits.loans.find(l=>String(l.id)===String(id));if(!loan)return;
  const fee=Number(loan.processingFee||Math.round(Number(loan.verifiedAmount||loan.amount)*0.02));
  const net=Math.max(0,Number(loan.verifiedAmount||loan.amount)-fee);
  const phone=escapeHtml(loan.phone||"");
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Disburse loan</h2><p>${escapeHtml(loan.member)} · ${escapeHtml(loan.reference)} · Net ${money(net)} after ${money(fee)} processing fee</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <form class="form" data-disburse-form>
      <div class="form-grid">
        <div class="field full"><label>How will the money be given?</label>
          <select name="method" required data-disburse-method>
            <option value="">Select method</option>
            <option value="Cash">Cash</option>
            <option value="Mobile Money">Mobile Money</option>
            <option value="Bank transfer">Bank transfer</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>
        <div class="field full" data-disburse-destination-wrap>
          <label data-disburse-destination-label>Destination</label>
          <input name="destination" data-disburse-destination placeholder="Choose a method first">
          <small data-disburse-destination-help>For cash, destination is not needed.</small>
        </div>
        <div class="field full"><p class="page-subtitle">Full principal ${money(loan.verifiedAmount||loan.amount)} remains repayable. Only the net ${money(net)} is paid out now.</p></div>
      </div>
      <div class="form-actions"><button type="button" class="button secondary" data-close-2>Cancel</button><button type="submit" class="button primary">Confirm disbursement</button></div>
    </form></div></div>`);
  const form=document.querySelector("[data-disburse-form]");
  const methodSelect=form.querySelector("[data-disburse-method]");
  const destInput=form.querySelector("[data-disburse-destination]");
  const destLabel=form.querySelector("[data-disburse-destination-label]");
  const destHelp=form.querySelector("[data-disburse-destination-help]");
  const syncDestination=()=>{
    const method=methodSelect.value;
    if(method==="Cash"){
      destLabel.textContent="Cash note (optional)";
      destInput.required=false;
      destInput.value=destInput.value&&destInput.value!==phone?"Handed to member":"Handed to member";
      destInput.placeholder="Handed to member";
      destHelp.textContent="Cash is recorded as handed directly to the member.";
    }else if(method==="Mobile Money"){
      destLabel.textContent="Mobile money number";
      destInput.required=true;
      if(!destInput.value||destInput.value==="Handed to member") destInput.value=loan.phone||"";
      destInput.placeholder="07XXXXXXXX";
      destHelp.textContent="Enter the number that will receive the disbursement.";
    }else if(method==="Bank transfer"){
      destLabel.textContent="Bank account details";
      destInput.required=true;
      if(destInput.value==="Handed to member"||destInput.value===phone||/^Cheque/i.test(destInput.value)) destInput.value="";
      destInput.placeholder="Bank name · account name · account number";
      destHelp.textContent="Enter the receiving bank account.";
    }else if(method==="Cheque"){
      destLabel.textContent="Cheque details";
      destInput.required=true;
      if(destInput.value==="Handed to member"||destInput.value===phone) destInput.value="";
      destInput.placeholder="Cheque number · payee name · bank";
      destHelp.textContent="Enter the cheque number and payee details.";
    }else{
      destLabel.textContent="Destination";
      destInput.required=false;
      destInput.value="";
      destInput.placeholder="Choose a method first";
      destHelp.textContent="Select Cash, Mobile Money, Bank transfer, or Cheque.";
    }
  };
  methodSelect.addEventListener("change",syncDestination);
  syncDestination();
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelector("[data-close-2]").onclick=closeModal;
  form.onsubmit=async event=>{
    event.preventDefault();
    const method=methodSelect.value;
    const destination=String(destInput.value||"").trim();
    if(!method)return toast("Choose how the money will be given.");
    if(method!=="Cash"&&!destination)return toast(method==="Mobile Money"?"Enter the mobile money number.":method==="Cheque"?"Enter the cheque details.":"Enter the bank account details.");
    const button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Disbursing…";
    try{
      const result=await api(`/api/loans/${id}/disburse`,{method:"POST",body:JSON.stringify({method,destination})});
      closeModal();await refreshCredits();render();
      toast(method==="Cash"
        ?`Cash ${money(result.netCash)} handed to ${loan.member}. Ref ${result.transactionReference}.`
        :`${method} ${money(result.netCash)} sent to ${result.destination||destination}. Ref ${result.transactionReference}.`);
    }catch(error){button.disabled=false;button.textContent="Confirm disbursement";toast(error.message);}
  };
}
async function deleteRitahLoan(id){
  if(!await confirmDialog("Delete Ritah Nakyanz’s undisbursed loan application so you can start afresh? Its approval history will be recorded in the audit log."))return;
  try{
    await api(`/api/loans/${id}`,{method:"DELETE"});
    await refreshCredits();render();toast("Ritah’s undisbursed loan application was deleted. You can start a new application.");
  }catch(error){toast(error.message);}
}
async function completeRoundingLoan(id){
  const loan=state.credits?.loans?.find(item=>String(item.id)===String(id));
  if(!loan)return toast("Loan record not found.");
  if(!await confirmDialog(`Complete ${loan.reference}? Any remaining balance up to UGX 1 will be recorded as a rounding waiver, not as cash paid.`))return;
  try{
    const result=await api(`/api/loans/${id}/complete-rounding`,{method:"POST",body:"{}"});
    await refreshCredits();render();
    toast(`${result.reference} marked complete. UGX ${money(result.waived)} was waived as rounding; no cash was added.`);
  }catch(error){toast(error.message);}
}
function disbursementMethodLine(d) {
  const method=String(d?.method||"").trim();
  const destination=String(d?.destination||"").trim();
  if(!method||/^pending/i.test(method)) return "Method to be selected when Credits Officer disburses";
  if(/^cash$/i.test(method)) return destination&&!/^to be confirmed/i.test(destination)?`Cash · ${destination}`:"Cash · Handed to member";
  if(!destination||/^to be confirmed/i.test(destination)||/^pending/i.test(destination)) return method;
  return `${method} to ${destination}`;
}
function disbursementNetLabel(method) {
  if(/^cash$/i.test(String(method||""))) return "Cash handed to member";
  if(/mobile/i.test(String(method||""))) return "Net amount sent to member";
  if(/bank/i.test(String(method||""))) return "Net amount transferred to member";
  return "Net amount paid to member";
}
async function waiveCreditCharge(id) {
  const reason=await promptDialog("Approved reason for waiving this charge:","");if(reason===null||!reason.trim())return;
  try{await api(`/api/credits/charges/${id}/waive`,{method:"POST",body:JSON.stringify({reason})});await refreshCredits();render();toast("Charge waiver recorded in the audit trail.");}catch(error){toast(error.message);}
}
function creditsMemberDetails(id) {
  const c=state.credits,m=c.members.find(x=>String(x.id)===String(id));if(!m)return;
  const loans=c.loans.filter(l=>l.memberId===m.id),transactions=c.transactions.filter(t=>t.memberId===m.id);
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal loan-detail-modal"><div class="modal-head"><div><h2>${m.name}</h2><p>${m.memberNumber} - ${m.phone}</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form">
    <div class="loan-detail-summary"><div><span>Total savings</span><strong>${money(m.savings)}</strong></div><div><span>Outstanding loans</span><strong>${money(m.outstandingBalance)}</strong></div><div><span>Guarantees given</span><strong>${m.guaranteesGiven}</strong></div><div><span>Guarantees received</span><strong>${m.guaranteesReceived}</strong></div></div>
    <h3 class="loan-section-title">Loan history</h3>${financeDataTable("Facilities",["Loan","Product","Amount","Balance","Status"],loans.map(l=>[l.reference,l.product,money(l.amount),money(l.balance),status(l.status)]))}
    <h3 class="loan-section-title">Savings history</h3>${financeDataTable("Transactions",["Receipt","Date","Type","Amount","Status"],transactions.slice(0,20).map(t=>[t.receiptNumber,new Date(t.createdAt).toLocaleDateString(),t.type,money(t.amount),status(t.status)]))}
    <div class="exec-report-actions" style="margin-top:12px"><button type="button" class="button secondary" data-standing-report-view="savings" data-member-id="${m.id}">${icons.eye}View savings PDF</button><button type="button" class="button secondary" data-standing-report-view="active-loans" data-member-id="${m.id}">${icons.eye}View loans PDF</button><a class="button secondary" href="${standingReportHref("savings",true,m.id)}" download>${icons.download}Savings</a><a class="button secondary" href="${standingReportHref("active-loans",true,m.id)}" download>${icons.download}Loan installments</a></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelectorAll("[data-standing-report-view]").forEach(el=>el.addEventListener("click",()=>openStandingReport(el.dataset.standingReportView,el.dataset.memberId)));
}
function downloadCreditsStatement(memberId) {
  const c=state.credits,m=c.members.find(x=>String(x.id)===String(memberId));if(!m)return;
  const tx=c.transactions.filter(t=>t.memberId===m.id),loans=c.loans.filter(l=>l.memberId===m.id);
  const lines=["KASANGATI G40 KWAGALANA","SACCO MEMBER STATEMENT",`Member: ${m.name}`,`Membership: ${m.memberNumber}`,`Generated: ${new Date().toLocaleString()}`,"",`Savings balance: ${money(m.savings)}`,`Outstanding loans: ${money(m.outstandingBalance)}`,"","TRANSACTIONS","Receipt,Date,Type,Method,Amount,Status",
    ...tx.map(t=>`${t.receiptNumber},${new Date(t.createdAt).toLocaleDateString()},${t.type},${t.method},${t.amount},${t.status}`),"","LOANS","Reference,Product,Amount,Balance,Status",...loans.map(l=>`${l.reference},${l.product},${l.amount},${l.balance},${l.status}`)];
  const link=document.createElement("a");link.href=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/csv"}));link.download=`${m.memberNumber}-SACCO-statement.csv`;link.click();URL.revokeObjectURL(link.href);toast("Member statement downloaded.");
}
function downloadCreditsReport(name,format="excel") { downloadGeneratedReport("credits",name,format); }
function dashboardView() {
  if (state.role === "Member") return memberDashboard();
  const desk=executiveWorkspaceRole();
  if (desk === "Executive Officer") return executiveDashboardView();
  if (desk === "Finance Officer") return financeDashboardView();
  if (desk === "Credits Officer") return creditsDashboardView();
  if (desk === "Investment Officer") return investmentDashboardView();
  if (desk === "Welfare Officer") return welfareOfficerDashboardView();
  if (state.role === "System Admin") return technicianDashboardView();
  const totalSavings = state.members.reduce((n, m) => n + m.savings, 0);
  const outstanding = state.loans.filter(l => ["active", "overdue"].includes(l.status)).reduce((n, l) => n + l.balance, 0);
  const pending = state.loans.filter(l => ["pending", "review"].includes(l.status)).length + state.withdrawals.filter(w => w.status === "pending").length;
  return `<div class="organization-strip"><div><span>Central organization system</span><strong>${state.organization?.name||"Kasangati G40 Kwagalana"}</strong></div><button class="button secondary" data-page="departments">${icons.building}Open departmental dashboards</button></div>
    <div class="metric-grid">
      ${metric("Total members", state.members.length.toLocaleString(), "users", `<span class="up">? 8.4%</span> from last month`, "dark")}
      ${metric("Total savings", money(totalSavings), "wallet", `<span class="up">? 6.2%</span> this month`)}
      ${metric("Outstanding loans", money(outstanding), "loans", `<span class="warn">3.8%</span> portfolio at risk`, "amber")}
      ${metric("Pending approvals", pending, "clock", "Loans and withdrawals", "blue")}
    </div>
    <div class="dashboard-grid">
      <div>
        ${performanceChart()}
        <div class="card stack"><div class="card-head"><div><h2 class="card-title">Recent transactions</h2><p class="card-subtitle">Latest activity across all channels</p></div><button class="text-button" data-page="savings">View all ></button></div>${activityList(state.transactions.slice(0,5))}</div>
      </div>
      <div>
        ${quickActions()}
        <div class="card stack"><div class="card-head"><div><h2 class="card-title">Portfolio health</h2><p class="card-subtitle">Current operational targets</p></div></div>
          <div class="progress-list">
            ${progress("Monthly collection target", "82%", 82, "")}
            ${progress("Loans repaid on time", "91%", 91, "lime")}
            ${progress("Member KYC complete", "76%", 76, "amber")}
          </div>
        </div>
        <div class="notice warning" style="margin-top:18px;margin-bottom:0">${icons.info}<div><strong>4 items need attention</strong><p>Two loan reviews, one overdue loan and one withdrawal.</p></div></div>
      </div>
    </div>`;
}

function technicianDashboardView() {
  const t=state.technician||{};
  const s=t.stats||{};
  const f=state.finance||{};
  const jude=t.judeOctoberSurplus||{};
  const hour=new Date().getHours();
  const greeting=hour<12?"morning":hour<17?"afternoon":"evening";
  const cards=[
    ["Centenary bank",money(s.bankBalance||f.stats?.currentBankBalance||0),"wallet","finance-bank","Live GL-4104"],
    ["UAP / Unit Trust",money(s.uapBalance||f.stats?.uapBalance||0),"building","finance-bank","Live GL-4500"],
    ["Member savings",money(s.totalSavings||0),"savings","technician-members","All active member books"],
    ["Share capital",money(s.totalShares||0),"receipt","technician-members","Annual share books"],
    ["Active members",String(s.activeMembers||0),"members","technician-members","On the live roll"],
    ["Hosting fee",money(f.hostingFee?.collected||0),"receipt","finance-hosting-fee",`${f.hostingFee?.paidCount||0} paid · ${f.hostingFee?.unpaidCount||0} not paid`]
  ];
  const recent=(t.recent||[]).slice(0,8);
  return `<div class="finance-title-strip finance-welcome-strip"><div><h2>Good ${greeting}, ${escapeHtml((actor()||"there").split(" ")[0])}</h2><p class="page-subtitle">Computer technician desk — edit savings, move money between books, record income and edit bank accounts.</p></div></div>
    <div class="module-actions" style="margin-bottom:14px">
      <button class="button primary" data-finance-modal="income">${icons.plus}Record income</button>
      <button class="button secondary" data-page="finance-bank">${icons.building}Edit bank</button>
      <button class="button secondary" data-technician-books="transfer">${icons.wallet}Transfer savings ↔ shares</button>
      <button class="button secondary" data-page="technician-members">${icons.savings}Member books</button>
    </div>
    <div class="exec-stat-grid">${cards.map((c,i)=>financeStatCard(...c,i)).join("")}</div>
    <section class="finance-panel" style="margin-top:16px"><div class="finance-panel-head"><div><h3>Jude October surplus</h3><p>UGX 883,010 from the 30 October 2026 savings report (10,783,010 paid vs 9,900,000 expected) moved to annual share contribution. Centenary is not increased again.</p></div><strong>${jude.posted&&/^[0-9]+$/.test(String(jude.posted))?"Posted":escapeHtml(String(jude.posted||"Pending restart"))}</strong></div></section>
    <section class="finance-panel" style="margin-top:16px"><div class="finance-panel-head"><div><h3>Recent technician transfers</h3><p>Savings and share adjustments that do not re-post Centenary cash</p></div></div>
      ${recent.length?`<div class="table-scroll"><table><thead><tr><th>When</th><th>Member</th><th>Type</th><th>Amount</th><th>Note</th></tr></thead><tbody>${recent.map(x=>`<tr><td>${escapeHtml(new Date(x.createdAt).toLocaleString())}</td><td>${escapeHtml(x.member)}</td><td>${escapeHtml(x.type)}</td><td>${money(x.amount)}</td><td>${escapeHtml(x.notes||"")}</td></tr>`).join("")}</tbody></table></div>`:`<div class="exec-empty">No technician transfers yet.</div>`}
    </section>`;
}
function technicianMembersView() {
  const rows=(state.technician?.members||state.members||[]).filter(m=>m.status!=="exited");
  return `<section class="finance-panel"><div class="finance-panel-head"><div><h3>Member savings and share capital</h3><p>Edit a balance or transfer surplus from savings into annual shares. This updates the member card only — it does not add extra money on Centenary.</p></div><strong>${rows.length}</strong></div>
    <div class="table-scroll"><table><thead><tr><th>Member</th><th>Number</th><th>Savings</th><th>Share capital</th><th></th></tr></thead><tbody>${rows.map(m=>`<tr><td>${escapeHtml(m.name||m.fullName)}</td><td>${escapeHtml(m.memberNumber||"")}</td><td>${money(m.savings)}</td><td>${money(m.shares)}</td><td><button type="button" class="text-button" data-technician-member="${m.id}">Edit</button></td></tr>`).join("")||`<tr><td colspan="5">No members loaded.</td></tr>`}</tbody></table></div></section>`;
}
async function openTechnicianBooks(mode,memberId){
  const members=state.technician?.members||[];
  const selected=members.find(m=>String(m.id)===String(memberId))||members[0];
  const isTransfer=mode!=="set";
  const options=members.map(m=>`<option value="${m.id}" ${selected&&String(m.id)===String(memberId||selected.id)?"selected":""}>${escapeHtml(m.memberNumber)} — ${escapeHtml(m.name)}</option>`).join("");
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${isTransfer?"Transfer member books":"Set member balances"}</h2><p>${isTransfer?"Move money between savings and annual share contribution.":"Type the new savings and/or share capital. Centenary is left unchanged."}</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <form class="form" id="technician-books-form"><div class="form-grid">
      <div class="field full"><label>Member</label><select name="memberId" required>${options}</select></div>
      ${isTransfer?`<div class="field"><label>From</label><select name="from"><option value="savings">Savings</option><option value="shares">Share capital</option></select></div>
      <div class="field"><label>To</label><select name="to"><option value="shares">Share capital</option><option value="savings">Savings</option></select></div>
      <div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="1" required></div>`
      :`<div class="field"><label>Savings (UGX)</label><input name="savings" type="number" min="0" step="1" value="${selected?Math.round(Number(selected.savings||0)):""}"></div>
      <div class="field"><label>Share capital (UGX)</label><input name="shares" type="number" min="0" step="1" value="${selected?Math.round(Number(selected.shares||0)):""}"></div>`}
      <div class="field"><label>Date</label><input name="date" type="date" value="${new Date().toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"})}" required></div>
      <div class="field full"><label>Note</label><textarea name="note" placeholder="Why this change is being made"></textarea></div>
    </div>${formActions(isTransfer?"Transfer":"Save balances")}</form></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  const form=document.getElementById("technician-books-form");
  form.onsubmit=async event=>{
    event.preventDefault();
    const button=form.querySelector("button[type=submit]");button.disabled=true;
    try{
      const data=Object.fromEntries(new FormData(form).entries());
      data.action=isTransfer?"transfer":"set";
      const result=await api("/api/technician/books",{method:"POST",body:JSON.stringify(data)});
      closeModal();
      const [technician,finance]=await Promise.all([api("/api/technician/command-center"),api("/api/finance/command-center").catch(()=>state.finance)]);
      state.technician=technician;if(finance)state.finance=finance;
      render();
      toast(result.message||"Member books updated.");
    }catch(error){button.disabled=false;toast(error.message);}
  };
}
function memberDashboard() {
  const member = state.members[0];
  const memberLoans = state.loans.filter(l => l.member === member.name);
  return `
    <div class="notice">${icons.info}<div><strong>July contribution received</strong><p>Your monthly saving of UGX 350,000 was posted successfully. Receipt TRX-90842 is available.</p></div></div>
    <div class="metric-grid">
      ${metric("Total savings", money(member.savings), "wallet", `<span class="up">? ${money(350000)}</span> this month`, "dark")}
      ${metric("Share capital", money(member.shares), "building", "25 shares owned")}
      ${metric("Loan balance", money(memberLoans.reduce((n,l)=>n+l.balance,0)), "loans", "Next payment: 05 Aug", "amber")}
      ${metric("Dividends earned", money(482500), "reports", "Projected for FY 2026", "blue")}
    </div>
    <div class="dashboard-grid">
      <div><div class="card"><div class="card-head"><div><h2 class="card-title">My recent transactions</h2><p class="card-subtitle">Your latest account activity</p></div><button class="text-button" data-action="statement">Download statement &gt;</button></div>${activityList(state.transactions.filter(t => t.member === member.name))}</div></div>
      <div>
        <div class="card"><div class="card-head"><div><h2 class="card-title">Quick actions</h2><p class="card-subtitle">What would you like to do?</p></div></div><div class="quick-grid">
          <button class="quick-action" data-modal="loan">${icons.loans}<strong>Apply for loan</strong></button>
          <button class="quick-action" data-modal="withdrawal">${icons.withdraw}<strong>Request withdrawal</strong></button>
          <button class="quick-action" data-action="statement">${icons.file}<strong>Get statement</strong></button>
          <button class="quick-action" data-action="notifications">${icons.bell}<strong>Notifications</strong></button>
        </div></div>
        <div class="card stack"><div class="card-head"><div><h2 class="card-title">Savings goal</h2><p class="card-subtitle">UGX 4,850,000 of UGX 6,000,000</p></div></div><div class="progress-list">${progress("Annual savings target","81%",81,"lime")}</div></div>
      </div>
    </div>`;
}

function performanceChart() {
  const savings = [48, 62, 57, 73, 68, 84, 79, 91];
  const loans = [35, 42, 51, 48, 61, 57, 72, 66];
  return `<div class="card"><div class="card-head"><div><h2 class="card-title">Savings & loan performance</h2><p class="card-subtitle">Monthly collections in millions (UGX)</p></div><span class="filter-chip period-label">Last 8 months</span></div>
    <div class="chart-wrap"><div class="chart"><div class="chart-grid"><span></span><span></span><span></span><span></span><span></span></div><div class="y-labels"><span>100m</span><span>75m</span><span>50m</span><span>25m</span><span>0</span></div>
    ${["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul"].map((m,i)=>`<div class="bar-group"><i class="bar" style="height:${savings[i]}%"></i><i class="bar alt" style="height:${loans[i]}%"></i><span class="bar-label">${m}</span></div>`).join("")}</div>
    <div class="legend"><span><i></i>Savings collected</span><span><i class="alt"></i>Loan repayments</span></div></div></div>`;
}

function quickActions() {
  const actionsByRole = {
    default: [["deposit","savings","Record deposit"],["loan","loans","New loan"],["report","reports","View reports"]]
  };
  const items = actionsByRole[state.role] || actionsByRole.default;
  return `<div class="card"><div class="card-head"><div><h2 class="card-title">Quick actions</h2><p class="card-subtitle">Common tasks for your role</p></div></div><div class="quick-grid">${items.map(([action,icon,label]) => `<button class="quick-action" ${action.startsWith("page-") ? `data-page="${action.slice(5)}"` : action === "report" ? `data-page="reports"` : action === "close" ? `data-action="close-session"` : `data-modal="${action}"`}>${icons[icon]}<strong>${label}</strong></button>`).join("")}</div></div>`;
}
function progress(label, value, width, color) { return `<div class="progress-row"><div class="progress-info"><span>${label}</span><strong>${value}</strong></div><div class="track"><div class="fill ${color}" style="width:${width}%"></div></div></div>`; }

function activityList(items) {
  if (!items.length) return `<div class="empty-state">${icons.receipt}<p>No transactions found.</p></div>`;
  return `<div class="activity-list">${items.map(t => {
    const outgoing = t.amount < 0;
    return `<div class="activity"><div class="activity-icon ${outgoing ? "out" : t.type.includes("Loan") ? "info" : ""}">${outgoing ? icons.arrowUp : icons.arrowDown}</div><div><div class="activity-title">${t.type} - ${t.member}</div><div class="activity-meta">${t.id} - ${t.method} - ${t.date}</div></div><div><div class="activity-amount ${outgoing ? "negative" : ""}">${outgoing ? "-" : "+"}${money(t.amount)}</div><div class="activity-status">${status(t.status)}</div></div></div>`;
  }).join("")}</div>`;
}

function dismissedAlertKeys(){
  try{return new Set(JSON.parse(localStorage.getItem("dismissedAlerts")||"[]"));}catch{return new Set();}
}
function alertKey(n){return `${n.title||""}|${n.createdAt||n.time||""}`;}
function visibleAlerts(list){const seen=dismissedAlertKeys();return (list||[]).filter(n=>!seen.has(alertKey(n)));}
function dismissAlert(key){
  const keys=[...dismissedAlertKeys(),key].slice(-300);
  try{localStorage.setItem("dismissedAlerts",JSON.stringify(keys));}catch{}
}
const PLACEHOLDER_PHONES=new Set(["+256700000000","256700000000","0700000000"]);
function memberPhoneLabel(phone){
  const value=String(phone||"").trim();
  return value&&!PLACEHOLDER_PHONES.has(value)?value:"Not recorded";
}
function isExitedMember(m){return /^(exited|left|withdrawn|inactive)$/i.test(String(m.status||m.memberStatus||""));}
function isSelectableActiveMember(m){
  if(!m)return false;
  if(isExitedMember(m))return false;
  const status=String(m.status||m.memberStatus||"active").toLowerCase();
  if(status&&status!=="active")return false;
  const num=String(m.memberNumber||m.id||m.member_number||"");
  if(/^G40-HIST/i.test(num))return false;
  return true;
}
function memberDirectoryRow(m){
  const hasPhoto=Boolean(m.hasProfilePhoto||m.hasPassportPhoto);
  const canEdit=state.permissions.includes("member:manage")||state.permissions.includes("user:manage");
  const avatar=hasPhoto
    ?`<button type="button" class="avatar green member-photo-btn" data-member-photo="${m.databaseId||m.memberId||""}" data-member-name="${escapeHtml(m.name)}" title="View photo"><img src="/api/members/${m.databaseId||m.memberId}/photo" alt="${escapeHtml(m.name)}"></button>`
    :`<div class="avatar green">${m.initials||initials(m.name)}</div>`;
  return `<tr><td><div class="member-cell">${avatar}<div><div class="cell-main">${escapeHtml(m.name)}</div><div class="cell-sub">${escapeHtml(m.id)}</div></div></div></td><td><div class="cell-main">${escapeHtml(memberPhoneLabel(m.phone))}</div></td><td>${m.joined?new Date(m.joined).toLocaleDateString():"—"}</td><td class="cell-main mono">${money(m.savings)}</td><td class="mono">${money(m.welfareSinceJoin||0)}</td><td class="mono">${money(m.shares)}</td><td>${status(m.status)}</td><td><div class="table-actions">${canEdit?`<button class="mini-btn" title="Edit member details, balances or status" aria-label="Edit ${escapeHtml(m.name)}" data-edit-member="${m.databaseId||m.memberId||""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z"/></svg></button>`:""}<button class="mini-btn" title="Open member dashboard" data-open-member-dashboard="${m.databaseId||m.memberId||""}">${icons.eye}</button></div></td></tr>`;
}
function openMemberEditModal(memberId){
  const member=(state.members||[]).find(item=>String(item.databaseId||item.memberId)===String(memberId));
  if(!member)return toast("Member record not found.");
  const currentStatus=String(member.status||"active").toLowerCase();
  const statusOptions=["active","inactive","exited","left","withdrawn"];
  const options=statusOptions.map(value=>`<option value="${value}" ${value===currentStatus?"selected":""}>${value[0].toUpperCase()+value.slice(1)}</option>`).join("");
  closeModal();
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal exec-register-modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>Edit member</h2><p>${escapeHtml(member.id||"")} · ${escapeHtml(member.name||"")}</p></div><button class="modal-close" data-close aria-label="Close dialog">${icons.x}</button></div>
    <form class="form" data-form="member-edit"><input type="hidden" name="memberId" value="${Number(member.databaseId||member.memberId)}">
      <div class="form-grid"><div class="field full"><label>Member name</label><input name="fullName" value="${escapeHtml(member.name||"")}" required maxlength="160"></div>
      <div class="field"><label>Savings balance (UGX)</label><input name="savings" type="number" min="0" step="0.01" value="${Number(member.savings||0)}" required></div>
      <div class="field"><label>Share capital (UGX)</label><input name="shares" type="number" min="0" step="0.01" value="${Number(member.shares||0)}" required></div>
      <div class="field"><label>Member status</label><select name="status">${options}</select></div>
      <div class="field full"><label>Reason for this correction</label><textarea name="reason" required maxlength="500" placeholder="Explain why the member record is being corrected"></textarea></div></div>
      <p class="page-subtitle">Balance corrections update the member record and are logged with the reason. They do not record cash received or move money in the bank account.</p>${formActions("Save member changes")}
    </form></div></div>`);
  const backdrop=document.getElementById("modal-backdrop");
  backdrop.querySelector("[data-close]")?.addEventListener("click",closeModal);
  backdrop.addEventListener("click",event=>{if(event.target===backdrop)closeModal();});
  backdrop.querySelector("[data-form=member-edit]")?.addEventListener("submit",saveMemberEdit);
}
async function saveMemberEdit(event){
  event.preventDefault();
  const form=event.currentTarget,button=form.querySelector("button[type=submit]"),data=Object.fromEntries(new FormData(form));
  button.disabled=true;button.textContent="Saving…";
  try{
    const result=await api(`/api/members/${data.memberId}`,{method:"PATCH",body:JSON.stringify({fullName:data.fullName,savings:data.savings,shares:data.shares,status:data.status,reason:data.reason})});
    closeModal();await refreshData();render();toast(`${result.fullName} member record updated and logged.`);
  }catch(error){button.disabled=false;button.textContent="Try again";toast(error.message||"Member changes could not be saved.");}
}
function membersView() {
  const filter=state.memberFilter||"all";
  const matches=(state.members||[]).filter(m => `${m.name||""} ${m.id||""} ${m.phone||""}`.toLowerCase().includes(searchTerm.toLowerCase()));
  const current=matches.filter(m=>!isExitedMember(m)),exited=matches.filter(isExitedMember);
  const shown=filter==="exited"?exited:filter==="active"?current.filter(m=>String(m.status||"").toLowerCase()==="active"):current;
  const chip=(id,label,count)=>`<button type="button" class="filter-chip${filter===id?" active":""}" data-member-filter="${id}">${label} (${count})</button>`;
  const exitedGroup=filter==="all"&&exited.length
    ?`<tr class="member-group-row"><td colspan="8"><strong>Exited members (${exited.length})</strong> — former members who have left the group</td></tr>${exited.map(memberDirectoryRow).join("")}`:"";
  const subtitle=filter==="exited"?`${exited.length} exited member${exited.length===1?"":"s"} - former members kept for loan and welfare history`:`${current.length} current member${current.length===1?"":"s"}${exited.length?` · ${exited.length} exited listed separately`:""} - open any member dashboard with the eye icon`;
  if(!(state.members||[]).length){
    return `<div class="card table-card"><div class="card-head"><div><h2 class="card-title">Member directory</h2><p class="card-subtitle">Loading member records…</p></div></div><div class="executive-loading">Fetching members…</div></div>`;
  }
  return `<div class="card table-card"><div class="card-head"><div><h2 class="card-title">Member directory</h2><p class="card-subtitle">${subtitle}</p></div></div><div class="table-tools"><div class="filter-set">${chip("all","All members",current.length)}${chip("active","Active",current.filter(m=>String(m.status||"").toLowerCase()==="active").length)}${chip("exited","Exited members",exited.length)}</div></div><div class="table-scroll"><table><thead><tr><th>Member</th><th>Contact</th><th>Joined</th><th>Savings</th><th>Welfare since joining</th><th>Share capital</th><th>Status</th><th></th></tr></thead><tbody>${shown.map(memberDirectoryRow).join("")||`<tr><td colspan="8" class="cell-sub">No members in this list.</td></tr>`}${exitedGroup}</tbody></table></div></div>`;
}

function savingsView() {
  const memberMode = state.role === "Member";
  const currentMember = state.members[0];
  const txFilter=state.txFilter||"all";
  const txMatches=t=>txFilter==="all"||(txFilter==="deposits"?/deposit|saving|share/i.test(t.type||""):/repayment/i.test(t.type||""));
  const tx = state.transactions.filter(t => (!memberMode || t.member === currentMember.name) && txMatches(t) && (!searchTerm || `${t.member} ${t.id} ${t.type}`.toLowerCase().includes(searchTerm.toLowerCase())));
  const txChip=(id,label)=>`<button type="button" class="filter-chip${txFilter===id?" active":""}" data-tx-filter="${id}">${label}</button>`;
  const total = state.members.reduce((n,m)=>n+m.savings,0);
  if (memberMode) return `<div class="metric-grid">
    ${metric("My savings", money(currentMember.savings), "wallet", `<span class="up">? ${money(350000)}</span> this month`, "dark")}
    ${metric("Monthly contribution", money(350000), "savings", "July contribution received")}
    ${metric("Share capital", money(currentMember.shares), "building", "25 shares owned")}
    ${metric("Available to withdraw", money(Math.max(0,currentMember.savings-100000)), "withdraw", "After minimum balance", "blue")}
  </div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">My savings statement</h2><p class="card-subtitle">Transactions on your member account</p></div></div><div class="table-scroll"><table><thead><tr><th>Reference</th><th>Transaction</th><th>Method</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>${tx.map(t=>`<tr><td class="cell-main">${t.id}</td><td>${t.type}</td><td>${t.method}</td><td class="cell-main mono">${money(t.amount)}</td><td>${status(t.status)}</td><td>${t.date}</td></tr>`).join("")}</tbody></table></div></div>`;
  return `<div class="metric-grid">
    ${metric("Members' savings", money(total), "wallet", `<span class="up">? 6.2%</span> this month`, "dark")}
    ${metric("July collections", money(12840000), "savings", "82% of monthly target")}
    ${metric("Share capital", money(state.members.reduce((n,m)=>n+m.shares,0)), "building", "Tracked separately")}
    ${metric("Pending deposits", money(740000), "clock", "4 awaiting verification", "amber")}
  </div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">Savings transactions</h2><p class="card-subtitle">Deposits, repayments and share purchases</p></div></div><div class="table-tools"><div class="filter-set">${txChip("all","All transactions")}${txChip("deposits","Deposits")}${txChip("repayments","Repayments")}</div></div><div class="table-scroll"><table><thead><tr><th>Reference</th><th>Member</th><th>Transaction</th><th>Method</th><th>Amount</th><th>Status</th><th>Date</th><th></th></tr></thead><tbody>${tx.map(t=>`<tr><td class="cell-main">${t.id}</td><td>${t.member}</td><td>${t.type}</td><td>${t.method}</td><td class="cell-main mono ${t.amount<0?"negative":""}">${money(t.amount)}</td><td>${status(t.status)}</td><td>${new Date(t.date).toLocaleString()}</td><td>${state.permissions.includes("transaction:verify")&&t.status==="pending"?`<button class="button small primary" data-verify="${t.databaseId}">Verify</button>`:""}</td></tr>`).join("")}</tbody></table></div></div>`;
}

function loansView() {
  const rows = state.loans.filter(l => (state.role !== "Member" || l.member === state.members[0].name) && (!searchTerm || `${l.member} ${l.id} ${l.product}`.toLowerCase().includes(searchTerm.toLowerCase())));
  const guaranteeRequests=state.guarantorRequests||[];
  return `<div class="loan-hero"><div><span class="eyebrow" style="color:var(--lime)">Responsible credit</span><h2>Loans that help members move forward</h2><p>Applications follow savings checks, guarantor consent, officer appraisal and committee approval before disbursement.</p></div>${(state.permissions.includes("loan:create")||state.permissions.includes("loan:manage"))?`<button class="button lime" data-modal="loan">${icons.plus}Apply for a loan</button>`:""}</div>
  ${state.role==="Member"&&guaranteeRequests.length?`<div class="card table-card" style="margin-bottom:18px"><div class="card-head"><div><h2 class="card-title">Guarantee requests</h2><p class="card-subtitle">Members asking you to guarantee their loan</p></div><span class="nav-badge">${guaranteeRequests.filter(r=>r.guarantorStatus==="pending").length}</span></div><div class="table-scroll"><table><thead><tr><th>Borrower</th><th>Product</th><th>Amount</th><th>Purpose</th><th>Your response</th><th></th></tr></thead><tbody>${guaranteeRequests.map(r=>`<tr><td class="cell-main">${r.member}</td><td>${r.product}</td><td class="cell-main">${money(r.amount)}</td><td>${r.purpose}</td><td>${status(r.guarantorStatus)}</td><td>${r.guarantorStatus==="pending"?`<div class="table-actions"><button class="button small danger" data-guarantee="reject" data-id="${r.databaseId}">Reject</button><button class="button small primary" data-guarantee="accept" data-id="${r.databaseId}">Accept</button></div>`:""}</td></tr>`).join("")}</tbody></table></div></div>`:""}
  <div class="products">
    ${loanProduct("Development Loan","Business, housing and productive assets","18% p.a.","24 months","building")}
    ${loanProduct("School Fees Loan","Education expenses for members' families","15% p.a.","12 months","file")}
    ${loanProduct("Emergency Loan","Fast support for urgent personal needs","12% p.a.","6 months","shield")}
  </div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">${state.role==="Member"?"My loans":"Loan portfolio"}</h2><p class="card-subtitle">Applications, workflow stages, and active facilities</p></div></div><div class="table-scroll"><table><thead><tr><th>Loan ID</th><th>Member</th><th>Product</th><th>Amount</th><th>Balance</th><th>Term</th><th>Next repayment</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(l=>`<tr><td class="cell-main">${l.id}</td><td>${l.member}</td><td>${l.product}</td><td class="mono">${money(l.amount)}</td><td class="cell-main mono">${money(l.balance)}</td><td>${l.term}</td><td>${l.nextRepaymentDate?new Date(l.nextRepaymentDate).toLocaleDateString():"?"}</td><td>${status(l.status)}</td><td><button class="mini-btn" data-action="view-loan" data-id="${l.id}">${icons.eye}</button></td></tr>`).join("")}</tbody></table></div></div>`;
}
function loanProduct(name, description, rate, term, icon) { return `<div class="product"><div class="product-icon">${icons[icon]}</div><h3>${name}</h3><p>${description}</p><div class="product-meta"><span>Interest<strong>${rate}</strong></span><span>Up to<strong>${term}</strong></span></div></div>`; }

function withdrawalsView() {
  const rows = state.withdrawals.filter(w => state.role !== "Member" || w.member === state.members[0].name);
  return `${state.role==="Member"?`<div class="notice">${icons.info}<div><strong>Withdrawal rules apply</strong><p>Requests are checked against minimum savings, loan security and pending obligations before approval.</p></div></div>`:""}
  <div class="metric-grid">
    ${metric("Pending requests", rows.filter(w=>w.status==="pending").length, "clock", money(rows.filter(w=>w.status==="pending").reduce((n,w)=>n+w.amount,0)), "dark")}
    ${metric("Approved this month", "18", "check", money(6280000))}
    ${metric("Average processing", "1.4 days", "clock", "Within the 2-day target", "blue")}
    ${metric("Minimum balance", money(100000), "shield", "Standard savings rule", "amber")}
  </div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">${state.role==="Member"?"My withdrawal requests":"Withdrawal requests"}</h2><p class="card-subtitle">Requests require a separate approver</p></div>${canWrite()?`<button class="button primary small" data-modal="withdrawal">${icons.plus}New request</button>`:""}</div><div class="table-scroll"><table><thead><tr><th>Reference</th><th>Member</th><th>Amount</th><th>Method</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(w=>`<tr><td class="cell-main">${w.id}</td><td>${w.member}</td><td class="cell-main mono">${money(w.amount)}</td><td>${w.method}</td><td>${w.date}</td><td>${status(w.status)}</td><td><button class="mini-btn" data-action="view-withdrawal" data-id="${w.id}">${icons.eye}</button></td></tr>`).join("")}</tbody></table></div></div>`;
}

function approvalsView() {
  const stages=state.role==="Finance Officer"?[]:
    state.role==="Executive Officer"?["executive-authorization"]:
    state.role==="Credits Officer"?["ready-disbursement"]:
    ["pending-guarantors","officer-review","committee-review","executive-authorization","ready-disbursement"];
  const loans = state.loans.filter(l=>stages.includes(l.status));
  const withdrawals = state.withdrawals.filter(w=>w.status==="pending");
  return `<div class="notice warning">${icons.shield}<div><strong>Maker?checker control is active</strong><p>You cannot approve a financial transaction you created. Every decision is recorded in the audit log.</p></div></div>
  <div class="metric-grid">
    ${metric("Awaiting decision", loans.length+withdrawals.length, "clock", "Across all workflows", "dark")}
    ${metric("Loan applications", loans.length, "loans", money(loans.reduce((n,l)=>n+l.amount,0)))}
    ${metric("Withdrawals", withdrawals.length, "withdraw", money(withdrawals.reduce((n,w)=>n+w.amount,0)), "amber")}
    ${metric("Approved this month", "42", "check", "Median time: 7.2 hours", "blue")}
  </div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">Approval queue</h2><p class="card-subtitle">Review supporting details before making a decision</p></div></div><div class="table-scroll"><table><thead><tr><th>Reference</th><th>Request</th><th>Member</th><th>Amount</th><th>Stage</th><th>Actions</th></tr></thead><tbody>
    ${loans.map(l=>approvalRow(l.id,l.product,l.member,l.amount,l.status,"loan")).join("")}
    ${withdrawals.map(w=>approvalRow(w.id,"Savings withdrawal",w.member,w.amount,w.status,"withdrawal")).join("")}
  </tbody></table></div></div>`;
}
function approvalRow(id,type,member,amount,stage,kind) {
  const canDecide=(kind==="withdrawal"&&state.role==="Credits Officer")||(kind==="loan"&&["Credits Officer","Executive Officer"].includes(state.role));
  let actions=`<button class="mini-btn" data-action="view-${kind}" data-id="${id}">${icons.eye}</button>`;
  if(canDecide)actions=`<div class="table-actions"><button class="button small secondary" data-decision="reject" data-kind="${kind}" data-id="${id}">Reject</button><button class="button small primary" data-decision="approve" data-kind="${kind}" data-id="${id}">${state.role==="Executive Officer"&&kind==="loan"?"Authorize":"Approve"}</button></div>`;
  if(kind==="loan"&&state.role==="Finance Officer")actions=`<button class="button small primary" data-loan-action="verify" data-id="${id}">Verify amount</button>`;
  if(kind==="loan"&&state.role==="Credits Officer")actions=`<button class="button small primary" data-loan-action="disburse" data-id="${id}">Disburse</button>`;
  return `<tr><td class="cell-main">${id}</td><td>${type}</td><td>${member}</td><td class="cell-main mono">${money(amount)}</td><td>${status(stage)}</td><td>${actions}</td></tr>`;
}

function reportsView() {
  return `<div class="metric-grid">
    ${metric("Operating income", money(18460000), "reports", `<span class="up">? 11.6%</span> vs last month`, "dark")}
    ${metric("Operating expenses", money(7280000), "receipt", "39.4% expense ratio", "amber")}
    ${metric("Net surplus", money(11180000), "savings", `<span class="up">? 8.3%</span> vs plan`)}
    ${metric("Portfolio at risk", "3.8%", "loans", "Target is below 5%", "blue")}
  </div>
  <div class="dashboard-grid">
    ${performanceChart()}
    <div>
      <div class="card"><div class="card-head"><div><h2 class="card-title">Report library</h2><p class="card-subtitle">Ready to generate</p></div></div><div class="activity-list">
        ${["Member savings report","Loan portfolio report","Loan arrears report","Income & expense report","Daily collections report","Audit report"].map((name,i)=>`<div class="activity"><div class="activity-icon ${i>2?"info":""}">${icons.file}</div><div><div class="activity-title">${name}</div><div class="activity-meta">Updated today</div></div><button class="mini-btn" data-action="download-report" data-name="${name}">${icons.download}</button></div>`).join("")}
      </div></div>
    </div>
  </div>`;
}

function auditView() {
  return `<div class="notice">${icons.shield}<div><strong>Audit records are append-only</strong><p>Financial actions cannot be permanently deleted. Corrections use a documented reversal and approval process.</p></div></div>
  <div class="card table-card"><div class="card-head"><div><h2 class="card-title">System activity</h2><p class="card-subtitle">Who did what, and when</p></div></div><div class="table-scroll"><table><thead><tr><th>Event</th><th>User</th><th>Role</th><th>Action</th><th>Details</th><th>Time</th></tr></thead><tbody>${state.audit.map(a=>`<tr><td class="cell-main">${a.id}</td><td>${a.actor}</td><td>${a.role}</td><td class="cell-main">${a.action}</td><td>${a.detail}</td><td>${a.time}</td></tr>`).join("")}</tbody></table></div></div>`;
}

function messengerIsPhone(){return window.matchMedia("(max-width:760px)").matches;}
function messagesView() {
  const messenger=state.messenger;
  if(!messenger) return `<div class="card messenger-loading"><div class="spinner"></div><p>Loading conversations…</p></div>`;
  const conversations=messenger.conversations||[], active=messenger.active;
  const canChannel=["Executive Officer","System Admin"].includes(state.role);
  return `<div class="messenger ${active?"chat-open":""}">
    <aside class="conversation-panel">
      <div class="wa-list-head"><h2>Chats</h2><div class="wa-list-tools">${canChannel?`<button type="button" class="icon-button" data-action="new-channel" title="New channel">${icons.bell}</button>`:""}<button type="button" class="icon-button" data-action="new-group" title="New group">${icons.users}</button><button type="button" class="icon-button" data-action="new-message" title="New chat">${icons.plus}</button></div></div>
      <div class="conversation-search">${icons.search}<input id="conversation-search" placeholder="Search or start a new chat"></div>
      <div class="chat-filters"><button class="active" data-chat-filter="all">All</button><button data-chat-filter="unread">Unread</button><button data-chat-filter="group">Groups</button><button data-chat-filter="channel">Channels</button></div>
      <div class="conversation-list" id="conversation-list">
        ${conversations.length?conversations.map(c=>conversationItem(c,active?.conversationId)).join(""):`<div class="message-empty compact">${icons.messages}<strong>No chats yet</strong><span>Tap the + button to message a member.</span></div>`}
      </div>
    </aside>
    <section class="chat-panel">
      ${active?chatView(active):`<div class="message-empty wa-empty-desktop">${icons.messages}<strong>Kasangati G40 Kwagalana</strong><span>Select a chat to read and send private messages.</span></div>`}
    </section>
    <button type="button" class="wa-fab" data-action="new-message" title="New chat">${icons.plus}</button>
  </div>`;
}
function conversationItem(c,activeId) {
  const mine=Number(c.lastSenderId)===Number(state.user.id);
  return `<button class="conversation-item ${String(c.id)===String(activeId)?"active":""} ${c.archived?"archived":""}" data-conversation="${c.id}" data-chat-type="${c.type}" data-unread="${c.unreadCount?1:0}" data-archived="${c.archived?1:0}" data-search-name="${c.otherName.toLowerCase()} ${c.otherRole.toLowerCase()}">
    <span class="chat-avatar ${c.type!=="direct"?"group":""} ${c.type==="direct"?"clickable-profile":""}" ${c.type==="direct"?`data-user-profile="${c.otherUserId}"`:""}>${c.type!=="direct"?(c.type==="channel"?icons.bell:icons.users):profileImage(c.otherUserId,c.otherName,c.otherHasProfilePhoto)}${c.online?`<i></i>`:""}</span>
    <div class="conversation-copy"><div class="conversation-name"><strong>${c.otherName}</strong><time>${messageTime(c.lastMessageDate)}</time></div>
    <div class="conversation-preview"><span>${c.mutedUntil?"?? ":""}${mine&&c.lastMessage?"You: ":""}${escapeHtml(c.lastMessage||"Chat cleared")}</span>${c.unreadCount?`<b>${c.unreadCount}</b>`:""}</div></div>
  </button>`;
}
function chatView(active) {
  const cannotPost=active.onlyAdminsCanPost&&active.memberRole!=="admin";
  return `<header class="chat-head"><button class="chat-back" data-action="chat-back" title="Back">${icons.arrowDown}</button><span class="chat-avatar chat-head-avatar ${active.type!=="direct"?"group":""} ${active.type==="direct"?"clickable-profile":""}" ${active.type==="direct"?`data-user-profile="${active.other.id}"`:""}>${active.type!=="direct"?(active.type==="channel"?icons.bell:icons.users):profileImage(active.other.id,active.other.fullName,active.other.hasProfilePhoto)}${active.other.online?`<i></i>`:""}</span><div class="chat-head-copy"><strong>${active.other.fullName}</strong><span>${active.typingUsers?.length?`${active.typingUsers.join(", ")} typing…`:active.other.online?"Online":active.other.role}${active.type==="group"&&active.onlyAdminsCanPost?" · Admins post only":""}</span></div><div class="chat-head-tools"><button type="button" class="icon-button" data-action="message-search" title="Search">${icons.search}</button><button type="button" class="icon-button" data-action="chat-info" title="Chat info">${icons.info}</button></div></header>
    <div class="chat-messages" id="chat-messages">
      ${active.messages.length?active.messages.map(messageBubble).join(""):`<div class="message-empty compact"><strong>Say hello to ${escapeHtml(active.other.fullName.split(" ")[0])}</strong><span>Messages stay inside Kwagalana.</span></div>`}
    </div>
    <div class="reply-preview ${state.messageReply?"show":""}" id="reply-preview">${state.messageReply?`<div><span>Replying to ${state.messageReply.senderName}</span><strong>${escapeHtml(state.messageReply.body)}</strong></div><button data-action="cancel-reply">${icons.x}</button>`:""}</div>
    ${cannotPost?`<div class="admin-only-notice">${icons.lock} Only administrators can send messages in this conversation.</div>`:`<form class="message-composer" id="message-form">
      <button type="button" class="composer-tool" data-action="attach-file" title="Attach">${icons.plus}</button><input type="file" id="message-files" multiple hidden accept="image/*,video/mp4,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.txt,.csv">
      <textarea name="body" rows="1" maxlength="2000" placeholder="Type a message" required></textarea>
      <button class="send-button" type="submit" aria-label="Send">${icons.arrowUp}</button>
    </form>`}`;
}
function messageBubble(message) {
  const mine=Number(message.senderId)===Number(state.user.id);
  return `<div class="message-row ${mine?"mine":""}">${!mine?`<button class="message-avatar clickable-profile" data-user-profile="${message.senderId}" title="View ${escapeHtml(message.senderName)} profile">${profileImage(message.senderId,message.senderName,message.senderHasProfilePhoto)}</button>`:""}<div class="message-wrap">
    <div class="message-actions"><button data-message-reply="${message.id}" title="Reply">Reply</button><button data-message-menu="${message.id}" title="More actions">...</button></div>
    <div class="message-bubble" data-reply-message="${message.id}" title="Double-click to reply">
    ${state.messenger?.active?.type!=="direct"&&!mine?`<div class="message-sender">${escapeHtml(message.senderName)}</div>`:""}
    ${message.forwardedFromId?`<div class="forwarded-label">? Forwarded</div>`:""}
    ${message.starred?`<div class="starred-label">? Starred</div>`:""}
    ${message.pinnedAt?`<div class="pinned-label">?? Pinned</div>`:""}
    ${message.replyBody?`<div class="quoted-message">${escapeHtml(message.replyBody)}</div>`:""}
    <p>${escapeHtml(message.body).replace(/\n/g,"<br>")}</p>
    ${(message.attachments||[]).length?`<div class="message-attachments">${message.attachments.map(attachmentCard).join("")}</div>`:""}
    <div class="message-meta">${message.editedAt?"<em>edited</em>":""}<time>${messageTime(message.createdAt,true)}</time>${mine?`<span class="${message.readAt?"read":""}" title="${message.readAt?"Read":message.deliveredAt?"Delivered":"Sent"}">${message.deliveredAt?"??":"?"}</span>`:""}</div>
    </div>
    <div class="reaction-row">${(message.reactions||[]).map(r=>`<button class="${r.mine?"mine":""}" data-reaction="${message.id}" data-emoji="${r.emoji}">${r.emoji} <span>${r.count}</span></button>`).join("")}<div class="quick-reactions">${["??","??","??","??"].map(emoji=>`<button data-reaction="${message.id}" data-emoji="${emoji}">${emoji}</button>`).join("")}</div></div>
  </div></div>`;
}
function attachmentCard(file) {
  const url=`/api/messages/attachments/${file.id}/download`,image=String(file.mimeType).startsWith("image/");
  return `<a class="attachment-card ${image?"image":""}" href="${url}" target="_blank" download="${escapeHtml(file.name)}">${image?`<img src="${url}" alt="${escapeHtml(file.name)}">`:`<span class="file-icon">${file.mimeType.includes("pdf")?"PDF":"FILE"}</span>`}<div><strong>${escapeHtml(file.name)}</strong><span>${formatBytes(file.size)} - ${file.downloads||0} downloads</span></div>${icons.download}</a>`;
}
function formatBytes(value) {
  const bytes=Number(value);if(bytes<1024)return `${bytes} B`;if(bytes<1048576)return `${(bytes/1024).toFixed(1)} KB`;return `${(bytes/1048576).toFixed(1)} MB`;
}
function messageTime(value,full=false) {
  if(!value) return "";
  const date=new Date(value), now=new Date(), same=date.toDateString()===now.toDateString();
  return same||full?date.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):date.toLocaleDateString([],{month:"short",day:"numeric"});
}
function escapeHtml(value) {
  return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
async function loadMessenger(preferredId=null) {
  const result=await api("/api/messages/conversations");
  if(preferredId)state.messengerClosed=false;
  const keepOpen=state.messenger?.active?.conversationId;
  const currentId=preferredId||keepOpen||(state.messengerClosed||messengerIsPhone()?null:result.conversations.find(c=>!c.archived)?.id);
  let active=null;
  if(currentId) active=await api(`/api/messages/conversations/${currentId}`);
  state.messenger={conversations:result.conversations,active};
  if(active) {
    const conversation=state.messenger.conversations.find(c=>String(c.id)===String(active.conversationId));
    if(conversation) conversation.unreadCount=0;
  }
  state.unreadChats=unreadChatCount(state.messenger.conversations);
  state.unreadMessages=state.unreadChats;
  if(!messagePoll) messagePoll=setInterval(pollMessages,5000);
}
async function pollMessages() {
  if(state.page!=="messages") return;
  if(document.activeElement?.closest?.(".message-composer")) return;
  if(document.getElementById("sidebar")?.classList.contains("open")) return;
  try {
    const previousUnread=Number(state.unreadChats||0);
    const current=state.messenger?.active?.conversationId;
    await loadMessenger(current);
    if(state.unreadChats>previousUnread&&"Notification" in window&&Notification.permission==="granted") {
      new Notification("New Kasangati G40 message",{body:"You have a new secure message.",icon:"/icon.svg"});
    }
    if(document.getElementById("sidebar")?.classList.contains("open")) return;
    render();
  } catch {}
}
async function openConversation(id) {
  try {
    state.messageReply=null;
    await loadMessenger(id); render();
  } catch(error) { toast(error.message); }
}
async function openMessengerUserProfile(userId){
  try{const {user}=await api(`/api/messages/users/${userId}/profile`);closeModal();document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal messenger-profile-modal"><div class="modal-head"><div><h2>User profile</h2><p>Verified organization account</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="messenger-profile-card"><button class="messenger-profile-photo" disabled>${profileImage(user.id,user.fullName,user.hasProfilePhoto)}</button><h3>${escapeHtml(user.fullName)}</h3><p>${escapeHtml(user.role)}</p>${user.departments?.length?`<div class="messenger-profile-departments">${user.departments.map(d=>`<span>${escapeHtml(d.name)} - ${escapeHtml(d.title||user.role)}</span>`).join("")}</div>`:""}<dl><dt>Email</dt><dd>${escapeHtml(user.email)}</dd><dt>Branch</dt><dd>${escapeHtml(user.branch||"Not assigned")}</dd>${user.memberNumber?`<dt>Member number</dt><dd>${escapeHtml(user.memberNumber)}</dd><dt>Membership</dt><dd>${escapeHtml(user.memberStatus||"active")}</dd>`:""}</dl></div><div class="form-actions"><button class="button secondary" data-close-2>Close</button>${Number(user.id)!==Number(state.user.id)?`<button class="button primary" data-profile-message="${user.id}">${icons.messages} Message ${escapeHtml(user.fullName.split(" ")[0])}</button>`:""}</div></div></div>`);document.querySelector("[data-close]").onclick=closeModal;document.querySelector("[data-close-2]").onclick=closeModal;document.querySelector("[data-profile-message]")?.addEventListener("click",()=>startConversation(user.id));}catch(error){toast(error.message);}
}
document.addEventListener("click",event=>{const target=event.target.closest?.("[data-user-profile]");if(!target)return;event.preventDefault();event.stopPropagation();openMessengerUserProfile(target.dataset.userProfile);});
async function sendMessage(event) {
  event.preventDefault();
  const form=event.currentTarget,area=form.querySelector("textarea"),body=area.value.trim();
  if(!body) return;
  const button=form.querySelector("button[type=submit]");button.disabled=true;
  try {
    await api(`/api/messages/conversations/${state.messenger.active.conversationId}/messages`,{method:"POST",body:JSON.stringify({body,replyToId:state.messageReply?.id||null})});
    state.messageReply=null; await loadMessenger(state.messenger.active.conversationId); render();
  } catch(error) { button.disabled=false;toast(error.message); }
}
function setMessageReply(id) {
  const message=state.messenger?.active?.messages.find(m=>String(m.id)===String(id));
  if(!message)return;
  state.messageReply={id:message.id,body:message.body,senderName:message.senderName};render();
  document.querySelector(".message-composer textarea")?.focus();
}
function filterConversations(term) {
  const value=term.trim().toLowerCase();
  document.querySelectorAll("[data-search-name]").forEach(item=>item.style.display=item.dataset.searchName.includes(value)?"":"none");
}
function filterChatType(button) {
  document.querySelectorAll("[data-chat-filter]").forEach(el=>el.classList.toggle("active",el===button));
  const filter=button.dataset.chatFilter;
  document.querySelectorAll("[data-conversation]").forEach(item=>{
    item.style.display=(filter==="all"&&item.dataset.archived!=="1")||item.dataset.chatType===filter||(filter==="unread"&&item.dataset.unread==="1")||(filter==="archived"&&item.dataset.archived==="1")?"":"none";
  });
}
async function openNewMessageModal() {
  try {
    const {contacts}=await api("/api/messages/contacts");
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>New message</h2><p>Message any active member or staff user</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form"><div class="field"><label>Find someone</label><input id="contact-search" placeholder="Search by name, role or email"></div><div class="contact-list" id="contact-list">${contacts.map(contactItem).join("")}</div></div></div></div>`);
    document.querySelector("[data-close]").onclick=closeModal;
    document.getElementById("modal-backdrop").addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
    document.querySelectorAll("[data-contact]").forEach(el=>el.addEventListener("click",()=>startConversation(el.dataset.contact)));
    document.getElementById("contact-search").addEventListener("input",event=>{
      const value=event.target.value.toLowerCase();
      document.querySelectorAll("[data-contact-name]").forEach(el=>el.style.display=el.dataset.contactName.includes(value)?"":"none");
    });
  } catch(error) { toast(error.message); }
}
function contactItem(contact) {
  return `<div class="contact-item" data-contact-name="${`${contact.fullName} ${contact.role} ${contact.email}`.toLowerCase()}"><button class="chat-avatar clickable-profile" data-user-profile="${contact.id}" title="View profile">${profileImage(contact.id,contact.fullName,contact.hasProfilePhoto)}${contact.online?`<i></i>`:""}</button><button class="contact-start" data-contact="${contact.id}"><span class="contact-copy"><strong>${contact.fullName}</strong><span>${contact.role} - ${contact.email}</span></span>${icons.messages}</button></div>`;
}
async function startConversation(userId) {
  try {
    const result=await api("/api/messages/conversations",{method:"POST",body:JSON.stringify({userId})});
    closeModal();state.page="messages";await loadMessenger(result.conversationId);render();
    document.querySelector(".message-composer textarea")?.focus();
  } catch(error) { toast(error.message); }
}
async function openNewGroupModal() {
  try {
    const {contacts}=await api("/api/messages/contacts");
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Create a group</h2><p>Bring members and staff together in one conversation</p></div><button class="modal-close" data-close>${icons.x}</button></div>
      <form class="form" id="group-form"><div class="form-grid"><div class="field full"><label>Group name</label><input name="title" maxlength="80" required placeholder="e.g. Loan Committee 2026"></div><div class="field full"><label>Description</label><textarea name="description" maxlength="500" placeholder="What is this group for?"></textarea></div>
      <div class="field full"><label>Select members</label><input id="group-contact-search" placeholder="Search people"><div class="group-member-picker" id="group-member-picker">${contacts.map(groupContactOption).join("")}</div></div>
      <div class="field full"><div class="group-permission"><div><strong>Administrators only</strong><span>Only admins can send messages</span></div><button type="button" class="toggle" id="admin-post-toggle"></button><input type="hidden" name="onlyAdminsCanPost" value="false"></div></div></div>${formActions("Create group")}</form></div></div>`);
    document.querySelector("[data-close]").onclick=closeModal;
    document.getElementById("group-form").addEventListener("submit",createGroup);
    document.getElementById("admin-post-toggle").onclick=event=>{event.currentTarget.classList.toggle("on");document.querySelector("[name=onlyAdminsCanPost]").value=event.currentTarget.classList.contains("on");};
    document.getElementById("group-contact-search").addEventListener("input",event=>{
      const value=event.target.value.toLowerCase();
      document.querySelectorAll("[data-group-contact-name]").forEach(el=>el.style.display=el.dataset.groupContactName.includes(value)?"":"none");
    });
  } catch(error) { toast(error.message); }
}
function groupContactOption(contact) {
  return `<label class="group-member-option" data-group-contact-name="${`${contact.fullName} ${contact.role}`.toLowerCase()}"><input type="checkbox" name="memberIds" value="${contact.id}"><span class="chat-avatar clickable-profile" data-user-profile="${contact.id}">${profileImage(contact.id,contact.fullName,contact.hasProfilePhoto)}</span><div><strong>${contact.fullName}</strong><span>${contact.role}</span></div></label>`;
}
async function createGroup(event) {
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const payload={title:data.get("title"),description:data.get("description"),onlyAdminsCanPost:data.get("onlyAdminsCanPost")==="true",memberIds:data.getAll("memberIds").map(Number)};
  const button=event.currentTarget.querySelector("[type=submit]");button.disabled=true;button.textContent="Creating?";
  try {
    const result=await api("/api/messages/groups",{method:"POST",body:JSON.stringify(payload)});
    closeModal();state.page="messages";await loadMessenger(result.conversationId);render();toast(`${payload.title} created.`);
  } catch(error) { button.disabled=false;button.textContent="Create group";toast(error.message); }
}
async function reactToMessage(messageId,emoji) {
  try {
    await api(`/api/messages/messages/${messageId}/reactions`,{method:"POST",body:JSON.stringify({emoji})});
    await loadMessenger(state.messenger.active.conversationId);render();
  } catch(error) { toast(error.message); }
}
function openMessageMenu(messageId) {
  const message=state.messenger.active.messages.find(item=>String(item.id)===String(messageId));
  if(!message)return;
  const mine=Number(message.senderId)===Number(state.user.id);
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal" style="max-width:380px"><div class="modal-head"><div><h2>Message actions</h2><p>${mine?"Your message":`From ${escapeHtml(message.senderName)}`}</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form">
    <div class="setting-row"><div class="setting-icon">${icons.receipt}</div><div class="setting-copy"><strong>Reply</strong><span>Quote this message in your response</span></div><button class="button small secondary" data-menu-action="reply">Select</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.file}</div><div class="setting-copy"><strong>Copy text</strong><span>Copy message to clipboard</span></div><button class="button small secondary" data-menu-action="copy">Copy</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.info}</div><div class="setting-copy"><strong>${message.pinnedAt?"Unpin":"Pin"} message</strong><span>Keep important information visible</span></div><button class="button small secondary" data-menu-action="pin">${message.pinnedAt?"Unpin":"Pin"}</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.savings}</div><div class="setting-copy"><strong>${message.starred?"Unstar":"Star"} message</strong><span>Save it in your important messages</span></div><button class="button small secondary" data-menu-action="star">${message.starred?"Unstar":"Star"}</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.arrowUp}</div><div class="setting-copy"><strong>Forward message</strong><span>Share it in another conversation</span></div><button class="button small secondary" data-menu-action="forward">Forward</button></div>
    ${mine?`<div class="setting-row"><div class="setting-icon">${icons.file}</div><div class="setting-copy"><strong>Edit message</strong><span>Update the message text</span></div><button class="button small secondary" data-menu-action="edit">Edit</button></div>`:""}
    ${(mine||state.messenger.active.memberRole==="admin")?`<div class="setting-row"><div class="setting-icon">${icons.x}</div><div class="setting-copy"><strong>Delete message</strong><span>Remove it for everyone</span></div><button class="button small danger" data-menu-action="delete">Delete</button></div>`:""}
  </div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelectorAll("[data-menu-action]").forEach(el=>el.onclick=()=>performMessageAction(el.dataset.menuAction,message));
}
async function performMessageAction(action,message) {
  try {
    if(action==="reply"){closeModal();return setMessageReply(message.id);}
    if(action==="copy"){await navigator.clipboard.writeText(message.body);closeModal();return toast("Message copied.");}
    if(action==="forward"){closeModal();return openForwardMessage(message);}
    if(action==="edit"){
      const body=await promptDialog("Edit your message:",message.body);if(!body)return;
      await api(`/api/messages/messages/${message.id}`,{method:"PATCH",body:JSON.stringify({action:"edit",body})});
    }
    if(action==="pin") await api(`/api/messages/messages/${message.id}`,{method:"PATCH",body:JSON.stringify({action:"pin"})});
    if(action==="star") await api(`/api/messages/messages/${message.id}/star`,{method:"POST",body:"{}"});
    if(action==="delete"){
      if(!await confirmDialog("Delete this message for everyone?"))return;
      await api(`/api/messages/messages/${message.id}`,{method:"DELETE"});
    }
    closeModal();await loadMessenger(state.messenger.active.conversationId);render();toast("Message updated.");
  } catch(error) { toast(error.message); }
}
function openGroupInfo() {
  const group=state.messenger.active,isGroup=group.type==="group",isAdmin=isGroup&&group.memberRole==="admin";
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${isGroup?"Group":"Channel"} information</h2><p>${group.participants.length} participants</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <div class="group-info-header"><div class="chat-avatar group">${isGroup?icons.users:icons.bell}</div><h3>${escapeHtml(group.title)}</h3><p>${escapeHtml(group.description||`No ${isGroup?"group":"channel"} description`)}</p></div>
    <div class="form">${isAdmin?`<div class="form-actions" style="margin:0 0 12px;padding:0 0 12px"><button class="button secondary" data-group-edit>Edit group</button><button class="button primary" data-group-add>${icons.plus}Add member</button></div>`:""}
      <div class="setting-row"><div class="setting-icon">${icons.bell}</div><div class="setting-copy"><strong>${group.mutedUntil?"Unmute":"Mute"} notifications</strong><span>Control alerts for this conversation</span></div><button class="button small secondary" data-chat-preference="mute">${group.mutedUntil?"Unmute":"Mute"}</button></div>
      <div class="setting-row"><div class="setting-icon">${icons.file}</div><div class="setting-copy"><strong>${group.archived?"Unarchive":"Archive"} conversation</strong><span>Manage where it appears in your list</span></div><button class="button small secondary" data-chat-preference="archive">${group.archived?"Unarchive":"Archive"}</button></div>
      <div class="setting-row"><div class="setting-icon">${icons.refresh}</div><div class="setting-copy"><strong>Clear chat</strong><span>Remove messages from your view. The other person keeps theirs.</span></div><button class="button small secondary" data-chat-clear>Clear</button></div>
      <div class="setting-row"><div class="setting-icon">${icons.trash}</div><div class="setting-copy"><strong>Delete chat</strong><span>Hide this chat until someone sends a new message.</span></div><button class="button small danger" data-chat-delete>Delete</button></div>
      <div class="card-title" style="margin-bottom:8px">Participants</div>
      ${group.participants.map(p=>`<div class="group-participant"><button class="chat-avatar clickable-profile" data-user-profile="${p.id}">${profileImage(p.id,p.fullName,p.hasProfilePhoto)}</button><div class="group-participant-copy"><strong>${escapeHtml(p.fullName)} ${Number(p.id)===Number(state.user.id)?"(You)":""}</strong><span>${p.role}</span></div>${p.memberRole==="admin"?`<span class="admin-chip">Group admin</span>`:""}${isAdmin&&Number(p.id)!==Number(state.user.id)?`<button class="mini-btn" data-group-promote="${p.id}" data-role="${p.memberRole==="admin"?"member":"admin"}" title="${p.memberRole==="admin"?"Remove admin":"Make admin"}">${icons.shield}</button><button class="mini-btn" data-group-remove="${p.id}" title="Remove">${icons.x}</button>`:""}</div>`).join("")}
      ${isGroup?`<div class="form-actions"><button class="button danger" data-group-leave>Leave group</button></div>`:""}
    </div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelector("[data-group-edit]")?.addEventListener("click",editGroup);
  document.querySelector("[data-group-add]")?.addEventListener("click",addGroupMember);
  if(isGroup)document.querySelector("[data-group-leave]").onclick=()=>removeGroupMember(state.user.id,true);
  document.querySelectorAll("[data-group-promote]").forEach(el=>el.onclick=()=>changeGroupRole(el.dataset.groupPromote,el.dataset.role));
  document.querySelectorAll("[data-group-remove]").forEach(el=>el.onclick=()=>removeGroupMember(el.dataset.groupRemove,false));
  document.querySelectorAll("[data-chat-preference]").forEach(el=>el.onclick=()=>updateChatPreference(el.dataset.chatPreference));
  document.querySelector("[data-chat-clear]")?.addEventListener("click",clearActiveChat);
  document.querySelector("[data-chat-delete]")?.addEventListener("click",deleteActiveChat);
}
async function editGroup() {
  const group=state.messenger.active,title=await promptDialog("Group name:",group.title);if(!title)return;
  const description=await promptDialog("Group description:",group.description||"");
  const onlyAdminsCanPost=await confirmDialog("Restrict sending messages to group administrators?\n\nOK: admins only - Cancel: everyone can post");
  try {await api(`/api/messages/groups/${group.conversationId}`,{method:"PATCH",body:JSON.stringify({title,description,onlyAdminsCanPost})});closeModal();await loadMessenger(group.conversationId);render();toast("Group information updated.");}catch(error){toast(error.message);}
}
async function addGroupMember() {
  const group=state.messenger.active,existing=new Set(group.participants.map(p=>String(p.id)));
  try {
    const {contacts}=await api("/api/messages/contacts"),available=contacts.filter(c=>!existing.has(String(c.id)));
    if(!available.length)return toast("Every active user is already in this group.");
    const selection=await promptDialog(`Enter the number of the person to add:\n${available.map((c,i)=>`${i+1}. ${c.fullName} (${c.role})`).join("\n")}`,"1");
    const contact=available[Number(selection)-1];if(!contact)return;
    await api(`/api/messages/groups/${group.conversationId}/members`,{method:"POST",body:JSON.stringify({userId:contact.id})});
    closeModal();await loadMessenger(group.conversationId);render();toast(`${contact.fullName} added to the group.`);
  } catch(error){toast(error.message);}
}
async function changeGroupRole(userId,role) {
  try {await api(`/api/messages/groups/${state.messenger.active.conversationId}/members/${userId}`,{method:"PATCH",body:JSON.stringify({role})});closeModal();await loadMessenger(state.messenger.active.conversationId);render();toast("Group administrator updated.");}catch(error){toast(error.message);}
}
async function removeGroupMember(userId,self) {
  if(!await confirmDialog(self?"Leave this group?":"Remove this person from the group?"))return;
  try {const id=state.messenger.active.conversationId;await api(`/api/messages/groups/${id}/members/${userId}`,{method:"DELETE"});closeModal();if(self){await loadMessenger();}else{await loadMessenger(id);}render();toast(self?"You left the group.":"Member removed.");}catch(error){toast(error.message);}
}
function signalTyping() {
  if(!state.messenger?.active)return;
  api(`/api/messages/conversations/${state.messenger.active.conversationId}/typing`,{method:"POST",body:JSON.stringify({typing:true})}).catch(()=>{});
  clearTimeout(typingTimer);
  typingTimer=setTimeout(()=>api(`/api/messages/conversations/${state.messenger.active.conversationId}/typing`,{method:"POST",body:JSON.stringify({typing:false})}).catch(()=>{}),2200);
}
async function uploadChatFiles(fileList) {
  const files=[...fileList];
  if(!files.length)return;
  if(files.length>5)return toast("You can share up to 5 files at once.");
  if(files.some(file=>file.size>100*1024*1024))return toast("Each file must be 100 MB or smaller.");
  const form=new FormData();files.forEach(file=>form.append("files",file));form.append("caption","");
  toast(`Uploading ${files.length} file${files.length>1?"s":""}...`);
  try {
    const response=await fetch(`/api/messages/conversations/${state.messenger.active.conversationId}/files`,{method:"POST",body:form,credentials:"same-origin"});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||"Upload failed");
    await loadMessenger(state.messenger.active.conversationId);render();toast("Files shared securely.");
  } catch(error){toast(error.message);}
}
function openNewChannelModal() {
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Create announcement channel</h2><p>Broadcast verified updates to a selected organization audience</p></div><button class="modal-close" data-close>${icons.x}</button></div>
    <form class="form" id="channel-form"><div class="form-grid"><div class="field full"><label>Channel name</label><input name="title" maxlength="80" required placeholder="e.g. Official Organization Updates"></div><div class="field full"><label>Description</label><textarea name="description" maxlength="500" placeholder="Purpose of this channel"></textarea></div><div class="field full"><label>Audience</label><select name="audience"><option value="all">Everyone in the system</option><option value="members">Members only</option><option value="staff">Staff and leadership only</option></select><small>Only channel administrators can publish announcements.</small></div></div>${formActions("Create channel")}</form></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.getElementById("channel-form").onsubmit=async event=>{
    event.preventDefault();const payload=Object.fromEntries(new FormData(event.currentTarget));
    try {const result=await api("/api/messages/channels",{method:"POST",body:JSON.stringify(payload)});closeModal();await loadMessenger(result.conversationId);render();toast(`${payload.title} channel created.`);}catch(error){toast(error.message);}
  };
}
function openMessageSearch() {
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Search messages</h2><p>Find text, shared files, and starred information</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form"><div class="form-grid"><div class="field"><label>Search terms</label><input id="message-search-term" placeholder="Type at least 2 characters"></div><div class="field"><label>Filter</label><select id="message-search-filter"><option value="all">All messages</option><option value="files">Messages with files</option><option value="starred">Starred messages</option></select></div></div><div id="message-search-results" class="search-result-list"><div class="message-empty compact">${icons.search}<strong>Search your conversations</strong><span>Only messages you are allowed to access will appear.</span></div></div></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  let timer;const input=document.getElementById("message-search-term"),filter=document.getElementById("message-search-filter");
  const run=()=>{clearTimeout(timer);timer=setTimeout(()=>searchMessages(input.value,filter.value),300);};
  input.oninput=run;filter.onchange=run;input.focus();
}
async function searchMessages(term,filter) {
  const root=document.getElementById("message-search-results");if(!root)return;
  if(term.trim().length<2&&filter!=="starred"){root.innerHTML=`<div class="message-empty compact">${icons.search}<strong>Keep typing</strong><span>Enter at least 2 characters, or choose Starred messages.</span></div>`;return;}
  try {
    const {results}=await api(`/api/messages/search?q=${encodeURIComponent(term)}&filter=${encodeURIComponent(filter)}`);
    root.innerHTML=results.length?results.map(result=>`<button class="message-search-result" data-search-conversation="${result.conversationId}"><div class="activity-icon ${result.hasFile?"info":""}">${result.hasFile?icons.file:icons.messages}</div><div><strong>${escapeHtml(result.conversationName)}</strong><p>${escapeHtml(result.body)}</p><span>${escapeHtml(result.senderName)} - ${messageTime(result.createdAt)}</span></div></button>`).join(""):`<div class="message-empty compact">${icons.search}<strong>No results</strong><span>Try a different word or filter.</span></div>`;
    root.querySelectorAll("[data-search-conversation]").forEach(el=>el.onclick=async()=>{const id=el.dataset.searchConversation;closeModal();await openConversation(id);});
  } catch(error){root.innerHTML=`<div class="login-error">${escapeHtml(error.message)}</div>`;}
}
function openConversationInfo() {
  const chat=state.messenger.active;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal" style="max-width:430px"><div class="modal-head"><div><h2>Conversation details</h2><p>Privacy and notification controls</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="group-info-header"><div class="chat-avatar">${profileImage(chat.other.id,chat.other.fullName,chat.other.hasProfilePhoto)}</div><h3>${escapeHtml(chat.other.fullName)}</h3><p>${escapeHtml(chat.other.role)} - ${escapeHtml(chat.other.email)}</p></div><div class="form">
    <div class="setting-row"><div class="setting-icon">${icons.bell}</div><div class="setting-copy"><strong>${chat.mutedUntil?"Unmute":"Mute"} notifications</strong><span>${chat.mutedUntil?"Resume notifications":"Silence this conversation until unmuted"}</span></div><button class="button small secondary" data-chat-preference="mute">${chat.mutedUntil?"Unmute":"Mute"}</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.file}</div><div class="setting-copy"><strong>${chat.archived?"Unarchive":"Archive"} conversation</strong><span>${chat.archived?"Return it to your active list":"Hide it from your active conversation list"}</span></div><button class="button small secondary" data-chat-preference="archive">${chat.archived?"Unarchive":"Archive"}</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.refresh}</div><div class="setting-copy"><strong>Clear chat</strong><span>Wipe this history from your screen. ${escapeHtml(chat.other.fullName)} still has the messages.</span></div><button class="button small secondary" data-chat-clear>Clear</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.trash}</div><div class="setting-copy"><strong>Delete chat</strong><span>Remove it from Chats until someone sends a new message.</span></div><button class="button small danger" data-chat-delete>Delete</button></div>
    <div class="setting-row"><div class="setting-icon">${icons.shield}</div><div class="setting-copy"><strong>Private conversation</strong><span>Only you and ${escapeHtml(chat.other.fullName)} can access these messages</span></div></div>
  </div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelectorAll("[data-chat-preference]").forEach(el=>el.onclick=()=>updateChatPreference(el.dataset.chatPreference));
  document.querySelector("[data-chat-clear]")?.addEventListener("click",clearActiveChat);
  document.querySelector("[data-chat-delete]")?.addEventListener("click",deleteActiveChat);
}
async function clearActiveChat(){
  const id=state.messenger?.active?.conversationId;if(!id)return;
  if(!await confirmDialog("Clear this chat for you? The other person keeps the messages."))return;
  try{await api(`/api/messages/conversations/${id}/clear`,{method:"POST",body:"{}"});closeModal();await loadMessenger(id);render();toast("Chat cleared.");}catch(error){toast(error.message);}
}
async function deleteActiveChat(){
  const id=state.messenger?.active?.conversationId;if(!id)return;
  if(!await confirmDialog("Delete this chat from your list? It comes back only if someone sends a new message."))return;
  try{await api(`/api/messages/conversations/${id}`,{method:"DELETE"});closeModal();state.messenger.active=null;state.messengerClosed=true;await loadMessenger();render();toast("Chat deleted.");}catch(error){toast(error.message);}
}
async function updateChatPreference(type) {
  const chat=state.messenger.active,id=chat.conversationId,payload=type==="mute"?{muted:!chat.mutedUntil}:{archived:!chat.archived};
  try {await api(`/api/messages/conversations/${id}/preferences`,{method:"PATCH",body:JSON.stringify(payload)});closeModal();if(payload.archived)state.messenger.active=null;await loadMessenger(payload.archived?undefined:id);render();toast(type==="mute"?(payload.muted?"Conversation muted.":"Conversation unmuted."):(payload.archived?"Conversation archived.":"Conversation restored."));}catch(error){toast(error.message);}
}
function openForwardMessage(message) {
  const conversations=state.messenger.conversations.filter(c=>String(c.id)!==String(state.messenger.active.conversationId));
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Forward message</h2><p>Select a destination conversation</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form"><div class="quoted-message">${escapeHtml(message.body)}</div><div class="contact-list">${conversations.map(c=>`<button class="contact-item" data-forward-target="${c.id}"><div class="chat-avatar ${c.type!=="direct"?"group":""}">${c.type!=="direct"?icons.users:initials(c.otherName)}</div><div class="contact-copy"><strong>${escapeHtml(c.otherName)}</strong><span>${escapeHtml(c.otherRole)}</span></div>${icons.arrowUp}</button>`).join("")||`<div class="message-empty compact"><strong>No other conversations</strong><span>Start another conversation first.</span></div>`}</div></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.querySelectorAll("[data-forward-target]").forEach(el=>el.onclick=async()=>{
    try {await api(`/api/messages/messages/${message.id}/forward`,{method:"POST",body:JSON.stringify({conversationId:el.dataset.forwardTarget})});closeModal();toast("Message forwarded.");}catch(error){toast(error.message);}
  });
}

function ensureSystemAccountStyles(){
  if(document.querySelector('link[href*="legal-biodata-styles.css"]'))return;
  const link=document.createElement("link");link.rel="stylesheet";link.href="/legal-biodata-styles.css?v=38";document.head.appendChild(link);
}
function formatUserLastLogin(value){
  if(!value)return "Never";
  const parsed=new Date(String(value).includes("T")&&!String(value).endsWith("Z")?value:value.endsWith("Z")?value:`${value}Z`);
  return Number.isNaN(parsed.getTime())?"Never":parsed.toLocaleString();
}
function applyUsersApiResult(result){
  state.users=result.users;
  state.roles=result.roles;
  state.departmentRoster=result.departmentRoster;
  state.otherAccounts=result.otherAccounts;
  state.branches=result.branches;
  state.departments=result.departments;
}
function filteredSystemUsers(){
  const users=state.users||[],filter=state.userAccountsFilter||{q:"",department:"all",stat:"all"};
  const q=String(filter.q||"").trim().toLowerCase();
  const dept=filter.department||filter.role||"all";
  return users.filter(u=>{
    if(dept&&dept!=="all"){
      const codes=(u.governanceDepartments||[]).map(d=>d.code);
      if(dept==="other"&&codes.length)return false;
      if(dept!=="other"&&!codes.includes(dept))return false;
    }
    const profileComplete=Boolean(u.phone)&&Boolean((u.assignments||[]).length||(u.governanceDepartments||[]).length);
    if(filter.stat==="active"&&!u.active)return false;
    if(filter.stat==="inactive"&&u.active)return false;
    if(filter.stat==="staff"&&!(u.governanceDepartments||[]).length)return false;
    if(filter.stat==="recent"&&!u.lastLogin)return false;
    if(filter.stat==="filled_up"&&!profileComplete)return false;
    if(filter.stat==="need_editing"&&profileComplete)return false;
    if(!q)return true;
    const haystack=[u.fullName,u.email,u.phone,u.role,u.memberNumber,u.branch,...(u.assignments||[]).flatMap(a=>[a.department,a.code,a.position]),...(u.governanceDepartments||[]).flatMap(a=>[a.name,a.code,a.title])].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}
function userAccountCompleteness(u){
  const missing=[];
  if(!u.phone)missing.push("phone");
  if(u.role!=="Member"&&!(u.assignments||[]).length&&!(u.governanceDepartments||[]).length)missing.push("department");
  return {complete:!missing.length,missing};
}
function bioPair(label,value){return value==null||value===""?"":`<div><dt>${label}</dt><dd>${value}</dd></div>`;}
function prettyLabel(value){return String(value||"").replaceAll("_"," ").replace(/\b\w/g,c=>c.toUpperCase());}
function userAccountCard(u){
  const desk=(u.assignments||[])[0];
  const access=desk?desk.department:(u.role==="Member"?"Member only":u.role);
  return `<article class="bio-card account-card ${u.active?"active-user":"inactive"}">
    <header><div class="bio-avatar">${u.hasProfilePhoto?profileImage(u.id,u.fullName,true):initials(u.fullName)}</div><div><small>${escapeHtml(u.memberNumber||"Login")}</small><h3>${escapeHtml(u.fullName)}</h3><span>${escapeHtml(u.email)}</span></div>${status(u.active?"active":"suspended")}</header>
    <p class="account-card-access"><strong>${escapeHtml(access)}</strong><span>${escapeHtml(u.phone||"No phone")} · ${u.lastLogin?"Last in "+formatUserLastLogin(u.lastLogin):"Never signed in"}</span></p>
    <footer class="account-card-actions">
      <div class="account-card-main"><button data-user-view="${u.id}">${icons.eye}Details</button>${u.id!==state.user.id?`<button data-user-access="${u.id}">Change access</button>`:""}</div>
      <div class="account-card-more"><button data-user-reset="${u.id}">Reset password</button>${u.id!==state.user.id?`<button data-user-status="${u.id}" data-active="${u.active?0:1}">${u.active?"Deactivate":"Activate"}</button><button class="danger-action" data-user-delete="${u.id}">Delete</button>`:""}</div>
    </footer>
  </article>`;
}
function openUserAccountDetail(id){
  const user=(state.users||[]).find(u=>String(u.id)===String(id));if(!user)return;
  const assignments=user.assignments||[];
  const gender={female:"Female",male:"Male",other:"Other",prefer_not_to_say:"Prefer not to say"}[user.gender]||prettyLabel(user.gender);
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal exec-register-modal"><div class="modal-head"><div><h2>${escapeHtml(user.fullName)}</h2><p>${escapeHtml(user.memberNumber||user.role)} · ${escapeHtml(user.email)}</p></div><button class="modal-close" data-close-modal>${icons.x}</button></div>
    <div class="bio-detail">
      <header><div class="bio-avatar large">${user.hasProfilePhoto?profileImage(user.id,user.fullName,true):initials(user.fullName)}</div><div><small>${escapeHtml(user.role)}${user.branch?` · ${escapeHtml(user.branch)}`:""}</small><h2>${escapeHtml(user.fullName)}</h2><p>${user.active?"Active login":"Inactive"} · ${user.mustChangePassword?"Temporary password pending change":"Password is set"}</p></div>${status(user.active?"active":"suspended")}</header>
      <section><h3>Membership bio</h3>${user.memberId?`<dl>
        ${bioPair("Member number",escapeHtml(user.memberNumber||"—"))}
        ${bioPair("Phone",escapeHtml(user.phone||"—"))}
        ${bioPair("National ID",escapeHtml(user.nationalId||"—"))}
        ${bioPair("Date of birth",user.dateOfBirth?formatLedgerDate(user.dateOfBirth):"—")}
        ${bioPair("Gender",gender||"—")}
        ${bioPair("Marital status",prettyLabel(user.maritalStatus)||"—")}
        ${bioPair("Nationality",escapeHtml(user.nationality||"—"))}
        ${bioPair("Occupation",escapeHtml(user.occupation||"—"))}
        ${bioPair("Employer / business",escapeHtml(user.employer||"—"))}
        ${bioPair("Home district",escapeHtml(user.homeDistrict||"—"))}
        ${bioPair("Residence",escapeHtml(user.address||"—"))}
        ${bioPair("Joined",user.joinedAt?formatLedgerDate(user.joinedAt):"—")}
        ${bioPair("Share capital",user.shares!=null?money(user.shares):"—")}
        ${bioPair("Savings",user.savings!=null?money(user.savings):"—")}
        ${bioPair("Next of kin",escapeHtml(user.nextOfKin||"—"))}
        ${bioPair("Emergency contact",escapeHtml([user.emergencyContactName,user.emergencyContactPhone,user.emergencyContactRelationship].filter(Boolean).join(" · ")||"—"))}
      </dl>`:`<p>This login is not linked to a membership record.</p>`}</section>
      <section><h3>Login</h3><dl>
        ${bioPair("Email",escapeHtml(user.email))}
        ${bioPair("Last login",formatUserLastLogin(user.lastLogin))}
        ${bioPair("Password","Protected")}
      </dl></section>
      <section><h3>Department access</h3>${assignments.length?`<dl>${assignments.map(a=>`<div><dt>${escapeHtml(a.department)}</dt><dd>${escapeHtml(a.position||"Assigned")}</dd></div>`).join("")}</dl>`:`<p>Member only — no department desk.</p>`}</section>
      <div class="form-actions"><button type="button" class="button secondary" data-close-modal>Close</button>${user.id!==state.user.id?`<button type="button" class="button secondary" data-user-access="${user.id}">Change access</button>`:""}<button type="button" class="button secondary" data-user-reset="${user.id}">Reset password</button>${user.id!==state.user.id?`<button type="button" class="button ${user.active?"danger":"primary"}" data-user-status="${user.id}" data-active="${user.active?0:1}">${user.active?"Deactivate":"Activate"}</button>`:""}</div>
    </div></div></div>`);
  document.querySelectorAll("#modal-backdrop [data-close-modal]").forEach(el=>el.addEventListener("click",closeModal));
  document.querySelector("#modal-backdrop [data-user-reset]")?.addEventListener("click",()=>{closeModal();resetUserPassword(user.id);});
  document.querySelector("#modal-backdrop [data-user-status]")?.addEventListener("click",el=>changeUserStatus(el.currentTarget));
  document.querySelector("#modal-backdrop [data-user-access]")?.addEventListener("click",()=>{closeModal();openUserAccessForm(user.id);});
}
function usersView() {
  ensureSystemAccountStyles();
  if(!state.userAccountsFilter)state.userAccountsFilter={q:"",department:"all",stat:"all"};
  const users=state.users||[],filter=state.userAccountsFilter;
  const filtered=filteredSystemUsers();
  const active=users.filter(u=>u.active).length;
  const rosterStaff=users.filter(u=>(u.governanceDepartments||[]).length).length;
  const recent=users.filter(u=>u.lastLogin).length;
  const filledUp=users.filter(u=>userAccountCompleteness(u).complete).length;
  const needEditing=users.length-filledUp;
  const deptFilter=filter.department||filter.role||"all";
  const roster=state.departmentRoster||[];
  const deptChips=[["all","All accounts",users.length],...roster.map(d=>[d.code,d.name,d.accountCount])];
  const deptLabel=deptFilter==="all"?"":deptFilter==="other"?"Other accounts":(roster.find(d=>d.code===deptFilter)||{}).name||deptFilter;
  const statCards=[["all","User accounts",users.length,"users","dark","All secure login accounts"],["filled_up","Filled up",filledUp,"check","green","Phone and department set"],["need_editing","Need editing",needEditing,"bell","orange","Missing phone or department"],["active","Active accounts",active,"shield","blue",`${users.length-active} inactive`],["staff","Department runners",rosterStaff,"users","violet","Official committee accounts"],["recent","Recent logins",recent,"clock","teal","Recorded with IP and device"]];
  return `<div class="bio-page system-accounts-page">
    <div class="bio-protection">${icons.shield}<div><strong>Executive System accounts</strong><span>Create logins, change department access, strip officer rights back to Member, reset passwords, or deactivate accounts. A person can stay a member with no department desk.</span></div><b>EXEC ACCESS</b></div>
    <div class="bio-stats">${statCards.map(([key,label,value,icon,color,note])=>`<button type="button" class="bio-stat-btn ${color} ${filter.stat===key?"active":""}" data-user-stat-filter="${key}"><span>${icons[icon]}</span><div><small>${label}</small><strong>${value}</strong><em>${note}</em></div></button>`).join("")}</div>
    <form class="bio-search" data-user-search>
      <div>${icons.search}<input name="q" value="${escapeHtml(filter.q||"")}" placeholder="Search name, email, phone, role, member number or department..."></div>
      <select name="department"><option value="all">All departments</option>${roster.map(d=>`<option value="${escapeHtml(d.code)}" ${deptFilter===d.code?"selected":""}>${escapeHtml(d.name)} (${d.accountCount})</option>`).join("")}<option value="other" ${deptFilter==="other"?"selected":""}>Other accounts (${state.otherAccounts||0})</option></select>
      <button class="button primary">${icons.search}Search accounts</button>
      <button type="button" class="button secondary" data-user-clear>Clear</button>
    </form>
    <div class="bio-dept-chips">${deptChips.map(([code,label,count])=>`<button type="button" class="bio-dept-chip ${deptFilter===code?"active":""}" data-user-dept-filter="${escapeHtml(code)}">${escapeHtml(label)}${code!=="all"?` <b>${count}</b>`:""}</button>`).join("")}</div>
    <div class="bio-result-head"><div><h2>System accounts register</h2><p>${filtered.length} matching account${filtered.length===1?"":"s"}${filter.stat!=="all"?` · ${statCards.find(x=>x[0]===filter.stat)?.[1]||"Filtered"}`:""}${deptFilter!=="all"?` · ${escapeHtml(deptLabel)}`:""}</p></div><span>${icons.lock}Password resets are logged and role controlled</span></div>
    <div class="bio-grid">${filtered.map(userAccountCard).join("")||`<div class="exec-empty">No system accounts matched this search.</div>`}</div>
  </div>`;
}

function settingsView() {
  return `<div class="settings-grid">
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Security & access</h2><p class="card-subtitle">Authentication and approval controls</p></div></div>
      ${settingRow("twoFactor","Two-factor authentication","Require a code for staff logins","lock")}
      ${settingRow("dualApproval","Dual approval for large loans","Two committee decisions above UGX 5M","shield")}
    </div>
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Member communication</h2><p class="card-subtitle">Automated confirmations and reminders</p></div></div>
      ${settingRow("sms","SMS notifications","Deposits, approvals and repayment reminders","phone")}
      ${settingRow("email","Email statements","Monthly member account statements","file")}
    </div>
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Organization configuration</h2><p class="card-subtitle">Core operating rules</p></div></div>
      <div class="setting-row"><div class="setting-icon">${icons.building}</div><div class="setting-copy"><strong>Share value</strong><span>UGX 50,000 per share - controlled by approved policy</span></div></div>
      <div class="setting-row"><div class="setting-icon">${icons.wallet}</div><div class="setting-copy"><strong>Minimum savings balance</strong><span>UGX 100,000 - controlled by approved policy</span></div></div>
    </div>
    <div class="card setting-card"><div class="card-head" style="padding:0 0 16px"><div><h2 class="card-title">Database protection</h2><p class="card-subtitle">Operational safeguards</p></div></div>
      <div class="setting-row"><div class="setting-icon">${icons.refresh}</div><div class="setting-copy"><strong>Production database backup</strong><span>Not configured yet - encrypted off-device backups and restore testing are required before deployment</span></div>${status("pending")}</div>
    </div>
  </div>`;
}
function settingRow(key,title,description,icon) { return `<div class="setting-row"><div class="setting-icon">${icons[icon]}</div><div class="setting-copy"><strong>${title}</strong><span>${description}</span></div><button class="toggle ${state.settings[key]?"on":""}" data-toggle="${key}" aria-label="${title}"></button></div>`; }

function bind() {
  document.querySelectorAll("[data-edit-member]").forEach(button=>button.addEventListener("click",()=>openMemberEditModal(button.dataset.editMember)));
  document.querySelectorAll("[data-welfare-department-tab]").forEach(button=>button.addEventListener("click",async()=>{
    const tab=button.dataset.welfareDepartmentTab;
    state.welfareDepartmentTab=tab;render();
    if(tab==="monthly"&&!state.welfareMonthly)await loadMonthlyWelfare(state.welfareMonthlyPeriod||welfareCurrentPeriod());
  }));
  document.querySelectorAll("[data-finance-department-tab]").forEach(button=>button.addEventListener("click",async()=>{
    const tab=button.dataset.financeDepartmentTab;
    state.financeDepartmentTab=tab;render();
    if(tab==="monthly"&&!state.welfareMonthly)await loadMonthlyWelfare(state.welfareMonthlyPeriod||welfareCurrentPeriod());
  }));
  document.querySelector("[data-welfare-month-select]")?.addEventListener("change",event=>loadMonthlyWelfare(event.target.value));
  document.querySelectorAll("[data-welfare-manual-deduct]").forEach(button=>button.addEventListener("click",async()=>{
    const member=button.dataset.memberName||"this member",before=Number(button.dataset.savings||0),period=state.welfareMonthlyPeriod||welfareCurrentPeriod();
    if(!await confirmDialog(`Deduct UGX 25,000 from ${member}’s savings for ${period}? Their savings will change from ${money(before)} to ${money(Math.max(0,before-25000))}.`))return;
    button.disabled=true;button.textContent="Posting…";
    try{
      const result=await api(`/api/welfare/monthly/${button.dataset.welfareManualDeduct}/deduct`,{method:"POST",body:JSON.stringify({period})});
      state.welfareMonthly=await api(`/api/welfare/monthly?period=${encodeURIComponent(period)}`);render();
      toast(`${result.member}: UGX 25,000 deducted for ${period}. Savings are now ${money(result.savingsAfter)}.`);
    }catch(error){button.disabled=false;button.textContent="Deduct UGX 25,000";toast(error.message||"The welfare deduction could not be posted.");}
  }));
  document.querySelectorAll("[data-welfare-month-payers]").forEach(el=>el.addEventListener("click",event=>{
    event.preventDefault();
    event.stopPropagation();
    openMonthWelfarePayers();
  }));
  document.querySelectorAll("[data-workspace-id]").forEach(el=>el.addEventListener("click",async event=>{
    event.preventDefault();
    const workspace=findWorkspace(el.dataset.workspaceId);
    if(!workspace)return;
    try{
      el.disabled=true;
      await enterWorkspace(workspace);
    }catch(error){el.disabled=false;toast(error.message||"Could not switch workspace");}
  }));
  document.querySelectorAll('a[href^="/api/documents/"][href$="/view"]').forEach(link=>link.addEventListener("click",event=>{
    event.preventDefault();openDocumentViewer(link);
  }));
  document.querySelectorAll("[data-secure-preview]").forEach(el=>el.addEventListener("click",event=>{
    event.preventDefault();
    openSecureContentViewer(el.dataset.securePreview,el.dataset.previewTitle||"Supporting document",{replaceModal:false});
  }));
  document.querySelectorAll('a[href*="/supporting-document"]').forEach(link=>link.addEventListener("click",event=>{
    event.preventDefault();
    openSecureContentViewer(link.getAttribute("href"),link.textContent.trim()||"Supporting document",{replaceModal:false});
  }));
  document.querySelectorAll("[data-page]").forEach(el => el.addEventListener("click", async () => {
    if(typeof setSidebarOpen==="function")setSidebarOpen(false);
    state.page=el.dataset.page;
    if(state.page==="departments") state.departmentData=null;
    if(state.page!=="messages"&&messagePoll){clearInterval(messagePoll);messagePoll=null;}
    render(); window.scrollTo(0,0);
    if(state.page==="messages") {
      state.messenger=null;
      try { await loadMessenger(); render(); } catch(error) { toast(error.message); }
    }
    if(state.page==="users"&&!state.users) {
      try { const result=await api("/api/users"); applyUsersApiResult(result); render(); } catch(error) { toast(error.message); }
    }
    if(state.page==="members"&&!(state.members||[]).length) {
      try {
        const boot=normalize(await api("/api/bootstrap"));
        state.members=boot.members||[];
        render();
      } catch(error) { toast(error.message); }
    }
    if(state.role==="System Admin"&&["finance-income","finance-bank","finance-hosting-fee","finance-reports","finance-unit-trust"].includes(state.page)&&!state.finance){
      try{state.finance=await api("/api/finance/command-center");render();}catch(error){toast(error.message);}
    }
    if(state.role==="System Admin"&&(state.page==="dashboard"||state.page==="technician-members")&&!state.technician){
      try{state.technician=await api("/api/technician/command-center");render();}catch(error){toast(error.message);}
    }
    if(state.role==="Auditor"&&state.page==="departments"&&!state.executive){
      try{state.executive=await api("/api/executive/command-center");render();}catch(error){toast(error.message||"Could not load department desks.");}
    }
  }));
  document.querySelectorAll("[data-technician-books]").forEach(el=>el.addEventListener("click",()=>openTechnicianBooks(el.dataset.technicianBooks)));
  document.querySelectorAll("[data-technician-member]").forEach(el=>el.addEventListener("click",()=>openTechnicianBooks("set",el.dataset.technicianMember)));
  document.querySelectorAll("[data-department]").forEach(el=>el.addEventListener("click",async()=>{
    try {
      el.disabled=true;
      state.departmentData=await api(`/api/organization/departments/${el.dataset.department}`);
      render();window.scrollTo(0,0);
    } catch(error){el.disabled=false;toast(error.message);}
  }));
  document.querySelectorAll("[data-executive-page]").forEach(el=>el.addEventListener("click",async event=>{
    event.preventDefault();const target=el.dataset.executivePage;
    if(target==="finance-unit-trust")return openExecutiveUap();
    if(state.role==="Auditor"){
      const deskByPage={
        "executive-finance":"finance","executive-credits":"credits","executive-investments":"investment",
        "executive-welfare":"welfare","executive-legal":"legal","executive-audit":"audit",
        "executive-supervisory":"supervisory",dashboard:"executive"
      };
      if(state.executiveWorkspace==="executive"&&(rolePages["Executive Officer"].includes(target)||target==="executive-search")){
        state.page=target;state.execQuickOpen=false;persistUiState();render();window.scrollTo(0,0);return;
      }
      if(deskByPage[target])return openExecutiveWorkspace(deskByPage[target]);
      return toast("Open the department desk from Departments to inspect it.");
    }
    if(!rolePages["Executive Officer"].includes(target)&&target!=="executive-search")return toast("This Executive page is not available.");
    state.executiveWorkspace=null;state.page=target;state.execQuickOpen=false;
    render();window.scrollTo(0,0);
    if(target==="executive-credits") ensureExecutiveCreditsDesk();
    if(target==="executive-welfare"||target==="executive-finance"){
      try{
        state.executive=await api("/api/executive/command-center");
        if(target==="executive-finance")state.finance=await api("/api/finance/command-center");
        if(target==="executive-welfare"){
          if(!state.welfareStandingOpen)state.welfareStandingOpen={};
          state.welfareStandingOpen.executive=true;
        }
        render();
      }catch(error){toast(error.message||"Could not refresh department summary.");}
    }
  }));
  document.querySelectorAll("[data-exec-health-toggle]").forEach(el=>el.addEventListener("click",event=>{
    event.preventDefault();
    event.stopPropagation();
    const key=el.dataset.execHealthToggle;
    if(!key)return;
    state.execHealthVisible=state.execHealthVisible||loadExecHealthVisible();
    state.execHealthVisible[key]=state.execHealthVisible[key]===false;
    saveExecHealthVisible();
    render();
  }));
  document.querySelectorAll("[data-executive-workspace]").forEach(el=>el.addEventListener("click",()=>openExecutiveWorkspace(el.dataset.executiveWorkspace)));
  document.querySelectorAll("[data-executive-workspace-exit]").forEach(el=>el.addEventListener("click",exitExecutiveWorkspace));
  document.querySelectorAll("[data-open-member-dashboard]").forEach(el=>el.addEventListener("click",()=>openMemberDashboard(el.dataset.openMemberDashboard)));
  document.querySelectorAll("[data-member-photo]").forEach(el=>el.addEventListener("click",()=>{
    const name=el.dataset.memberName||"Member";
    const src=`/api/members/${el.dataset.memberPhoto}/photo`;
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal member-photo-modal"><div class="modal-head"><div><h2>${escapeHtml(name)}</h2><p>Profile picture</p></div><button class="modal-close" data-close>${icons.x}</button></div><img class="member-photo-large" src="${src}" alt="${escapeHtml(name)}"></div></div>`);
    document.querySelector("[data-close]")?.addEventListener("click",closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
  }));
  document.querySelectorAll("[data-member-filter]").forEach(el=>el.addEventListener("click",()=>{state.memberFilter=el.dataset.memberFilter;render();}));
  document.querySelectorAll("[data-tx-filter]").forEach(el=>el.addEventListener("click",()=>{state.txFilter=el.dataset.txFilter;render();}));
  document.querySelectorAll("[data-dismiss-alert]").forEach(el=>el.addEventListener("click",()=>{dismissAlert(el.dataset.dismissAlert);render();}));
  document.querySelectorAll("[data-delete-notification]").forEach(el=>el.addEventListener("click",async()=>{
    if(!(await (window.confirmDialog?.("Delete this notification?") ?? confirm("Delete this notification?"))))return;
    try{
      el.disabled=true;
      const key=el.dataset.deleteNotification;
      const credits=/^credits:/.test(key);
      await api(credits?"/api/credits/notifications/delete":"/api/executive/notifications/delete",{method:"POST",body:JSON.stringify({key})});
      if(credits)state.credits.notifications=(state.credits.notifications||[]).filter(n=>n.key!==key);
      else state.executive.notifications=(state.executive.notifications||[]).filter(n=>n.key!==key);
      render();toast("Notification deleted.");
    }catch(error){el.disabled=false;toast(error.message);}
  }));
  document.querySelectorAll("[data-fy-policy]").forEach(form=>form.addEventListener("submit",async event=>{
    event.preventDefault();
    const button=form.querySelector("button[type=submit]");
    try{
      if(button)button.disabled=true;
      const body=Object.fromEntries(new FormData(form).entries());
      await api(`/api/financial-years/${form.dataset.fyPolicy}`,{method:"PATCH",body:JSON.stringify(body)});
      state.financialYears=null;render();toast("Financial-year targets saved.");
    }catch(error){if(button)button.disabled=false;toast(error.message);}
  }));
  document.querySelector("[data-fy-open-next]")?.addEventListener("click",async event=>{
    if(!(await (window.confirmDialog?.("Open the next financial year now? It copies this year's targets so you can adjust them.") ?? confirm("Open the next financial year now?"))))return;
    try{event.target.disabled=true;const created=await api("/api/financial-years/next",{method:"POST",body:"{}"});state.financialYears=null;render();toast(`FY ${created.fiscalYear} opened.`);}
    catch(error){event.target.disabled=false;toast(error.message);}
  });
  document.querySelector("[data-executive-fy]")?.addEventListener("change",async event=>{try{event.target.disabled=true;state.executive=await api(`/api/executive/command-center?fy=${event.target.value}`);render();}catch(error){toast(error.message);}});
  document.querySelectorAll("[data-executive-project]").forEach(el=>el.addEventListener("click",()=>openExecutiveProject(el.dataset.executiveProject)));
  document.querySelectorAll("[data-finance-page]").forEach(el=>el.addEventListener("click",async()=>{
    state.page=el.dataset.financePage;state.financeQuickOpen=false;
    render();window.scrollTo(0,0);
    if(state.page==="finance-unit-trust"){
      try{await loadFinanceUnitTrust(state.unitTrust?.month||defaultUnitTrustMonth());render();}catch(error){toast(error.message);}
    }
    if(state.page==="credits-active"){
      try{state.credits=await api("/api/credits/command-center");render();}catch(error){toast(error.message||"Could not load active loans.");}
    }
  }));
  document.querySelector("[data-unit-trust-month]")?.addEventListener("change",async event=>{
    try{event.target.disabled=true;await loadFinanceUnitTrust(event.target.value||"");render();}catch(error){toast(error.message);}
  });
  document.querySelector("[data-uap-inline-form]")?.addEventListener("submit",async event=>{
    event.preventDefault();
    const form=event.currentTarget,button=form.querySelector("button[type=submit]"),month=form.dataset.month;
    button.disabled=true;button.textContent="Saving…";
    try{
      const result=await api("/api/finance/unit-trust/monthly-interest",{method:"POST",body:JSON.stringify({month,amount:form.elements.amount.value})});
      state.finance=await api("/api/finance/command-center");
      await loadFinanceUnitTrust(month);
      render();
      toast(`UAP profit for ${uapMonthName(month)} saved: ${money(result.amount)}. UAP balance ${money(result.balance)}.`);
    }catch(error){button.disabled=false;button.textContent="Try again";toast(error.message);}
  });
  document.querySelectorAll("[data-unit-trust-view]").forEach(el=>el.addEventListener("click",()=>openUnitTrustReportView(el.dataset.unitTrustView||"")));
  document.querySelectorAll("[data-unit-trust-delete]").forEach(el=>el.addEventListener("click",()=>deleteUnitTrustMovement(el.dataset.unitTrustDelete)));
  document.querySelectorAll("[data-unit-trust-download]").forEach(el=>el.addEventListener("click",()=>downloadUnitTrustReport(el.dataset.unitTrustDownload||"")));
  document.querySelector("[data-finance-fy]")?.addEventListener("change",async event=>{try{event.target.disabled=true;state.finance=await api(`/api/finance/command-center?fy=${encodeURIComponent(event.target.value)}`);render();}catch(error){toast(error.message);}});
  document.querySelector("[data-finance-subscriptions]")?.addEventListener("click",()=>openFinanceSubscriptionMembers());
  document.querySelectorAll("[data-welfare-standing-toggle]").forEach(el=>el.addEventListener("click",async event=>{
    event.preventDefault();
    event.stopPropagation();
    const key=el.dataset.welfareStandingToggle||"finance";
    if(!state.welfareStandingOpen)state.welfareStandingOpen={};
    const opening=!Boolean(state.welfareStandingOpen[key]);
    state.welfareStandingOpen[key]=opening;
    render();
    if(!opening)return;
    try{
      if(key==="finance"||state.executiveWorkspace==="finance"||state.role==="Finance Officer"){
        state.finance=await api("/api/finance/command-center");
      }
      if(key==="executive"||state.role==="Executive Officer"){
        state.executive=await api("/api/executive/command-center");
      }
      if(state.executiveWorkspace==="welfare"||state.role==="Welfare Officer"){
        state.welfare=await api("/api/welfare/command-center");
      }
      render();
    }catch(error){toast(error.message||"Could not refresh welfare standing.");}
  }));
  document.querySelectorAll("[data-finance-modal]").forEach(el=>el.addEventListener("click",()=>openFinanceModal(el.dataset.financeModal)));
  document.querySelectorAll("[data-finance-voucher]").forEach(el=>el.addEventListener("click",()=>financeVoucherDecision(el.dataset.financeVoucher,el.dataset.decision)));
  document.querySelectorAll("[data-finance-entry-review]").forEach(el=>el.addEventListener("click",()=>reviewFinanceEntry(el.dataset.financeEntryReview,el.dataset.decision)));
  document.querySelectorAll("[data-finance-savings-review]").forEach(el=>el.addEventListener("click",event=>{
    event.preventDefault();
    reviewFinanceSavings(el.dataset.financeSavingsReview,el.dataset.decision);
  }));
  document.querySelectorAll("[data-finance-savings-delete]").forEach(el=>el.addEventListener("click",event=>{
    event.preventDefault();
    deleteFinanceSavings(el.dataset.financeSavingsDelete);
  }));
  document.querySelectorAll("[data-finance-investment]").forEach(el=>el.addEventListener("click",()=>financeInvestmentDecision(el.dataset.financeInvestment,el.dataset.decision)));
  document.querySelectorAll("[data-finance-process]").forEach(el=>el.addEventListener("click",()=>processFinanceVoucher(el.dataset.financeProcess)));
  document.querySelectorAll("[data-finance-voucher-detail]").forEach(el=>el.addEventListener("click",()=>financeVoucherDetails(el.dataset.financeVoucherDetail)));
  document.querySelectorAll("[data-finance-receipt]").forEach(el=>el.addEventListener("click",()=>downloadFinanceReceipt(el.dataset.financeReceipt)));
  document.querySelectorAll("[data-finance-income-delete]").forEach(el=>el.addEventListener("click",()=>deleteFinanceIncome(el.dataset.financeIncomeDelete)));
  document.querySelectorAll("[data-finance-reconcile]").forEach(el=>el.addEventListener("click",()=>reconcileFinanceAccount(el.dataset.financeReconcile)));
  document.querySelectorAll("[data-finance-account-edit]").forEach(el=>el.addEventListener("click",()=>editFinanceAccount(el.dataset.financeAccountEdit)));
  document.querySelectorAll("[data-finance-account-delete]").forEach(el=>el.addEventListener("click",()=>deactivateFinanceAccount(el.dataset.financeAccountDelete)));
  document.querySelectorAll("[data-finance-budget-delete]").forEach(el=>el.addEventListener("click",()=>deleteFinanceBudget(el.dataset.financeBudgetDelete)));
  document.querySelectorAll("[data-procurement-advance]").forEach(el=>el.addEventListener("click",()=>advanceProcurement(el.dataset.procurementAdvance)));
  document.querySelectorAll("[data-standing-report-month]").forEach(el=>el.addEventListener("change",()=>{state.standingReportMonth=el.value;render();}));
  document.querySelectorAll("[data-standing-report-member]").forEach(el=>el.addEventListener("change",()=>{state.standingReportMemberId=el.value||"";render();}));
  document.querySelectorAll("[data-standing-report-view]").forEach(el=>el.addEventListener("click",()=>openStandingReport(el.dataset.standingReportView,el.dataset.memberId||standingReportMemberId())));
  if(document.querySelector("[data-standing-report-member]")&&state.standingReportMembers==null){
    state.standingReportMembers=[];
    api("/api/standing-reports/members").then(data=>{
      state.standingReportMembers=data.members||[];
      if(state.standingReportMembers.length)render();
    }).catch(()=>{});
  }
  document.querySelectorAll("[data-finance-report]").forEach(el=>el.addEventListener("click",()=>downloadFinanceReport(el.dataset.financeReport,el.dataset.format||"excel")));
  document.querySelectorAll("[data-finance-report-preview]").forEach(el=>el.addEventListener("click",()=>openOperationalReportPreview("finance",el.dataset.financeReportPreview)));
  document.querySelectorAll("[data-credits-page]").forEach(el=>el.addEventListener("click",()=>{
    state.page=el.dataset.creditsPage;state.creditsQuickOpen=false;render();window.scrollTo(0,0);
  }));
  document.querySelectorAll("[data-credits-modal]").forEach(el=>el.addEventListener("click",()=>openCreditsModal(el.dataset.creditsModal)));
  document.querySelectorAll("[data-credit-decision]").forEach(el=>el.addEventListener("click",()=>creditsLoanDecision(el.dataset.creditsLoan,el.dataset.creditDecision)));
  document.querySelectorAll("[data-loan-fast-track]").forEach(el=>el.addEventListener("click",()=>approveLoanForDisbursement(el.dataset.loanFastTrack)));
  document.querySelectorAll("[data-credits-disburse]").forEach(el=>el.addEventListener("click",()=>creditsDisburse(el.dataset.creditsDisburse)));
  document.querySelectorAll("[data-complete-rounding]").forEach(el=>el.addEventListener("click",()=>completeRoundingLoan(el.dataset.completeRounding)));
  document.querySelectorAll("[data-delete-loan]").forEach(el=>el.addEventListener("click",()=>deleteRitahLoan(el.dataset.deleteLoan)));
  document.querySelectorAll("[data-credits-recover]").forEach(el=>el.addEventListener("click",()=>openCreditsModal("recovery",el.dataset.creditsRecover)));
  document.querySelectorAll("[data-credits-waive]").forEach(el=>el.addEventListener("click",()=>waiveCreditCharge(el.dataset.creditsWaive)));
  document.querySelectorAll("[data-credits-member]").forEach(el=>el.addEventListener("click",()=>creditsMemberDetails(el.dataset.creditsMember)));
  document.querySelectorAll("[data-credits-transaction]").forEach(el=>el.addEventListener("click",()=>creditsTransactionDetails(el.dataset.creditsTransaction)));
  document.querySelectorAll("[data-deposit-decision-row]").forEach(el=>el.addEventListener("click",()=>{
    const id=el.dataset.depositDecisionRow;
    const tx=state.credits?.transactions?.find(item=>String(item.id)===String(id));
    decideCreditsDeposit(id,el.dataset.decision,tx?.type==="Loan repayment");
  }));
  document.querySelectorAll(".finance-notification-item[data-credits-transaction]").forEach(el=>el.addEventListener("click",()=>creditsTransactionDetails(el.dataset.creditsTransaction)));
  document.querySelectorAll(".finance-notification-item[data-credits-page]").forEach(el=>el.addEventListener("click",()=>{if(!el.dataset.creditsTransaction){state.page=el.dataset.creditsPage;render();window.scrollTo(0,0);}}));
  document.querySelectorAll("[data-credits-statement]").forEach(el=>el.addEventListener("click",()=>downloadCreditsStatement(el.dataset.creditsStatement)));
  document.querySelectorAll("[data-credits-report]").forEach(el=>el.addEventListener("click",()=>downloadCreditsReport(el.dataset.creditsReport,el.dataset.format||"excel")));
  document.querySelectorAll("[data-credits-report-preview]").forEach(el=>el.addEventListener("click",()=>openOperationalReportPreview("credits",el.dataset.creditsReportPreview)));
  document.querySelectorAll("[data-credits-loan-detail]").forEach(el=>el.addEventListener("click",()=>openLoanDetails(el.dataset.creditsLoanDetail)));
  document.querySelectorAll("[data-loan-detail-id]").forEach(el=>el.addEventListener("click",()=>openLoanDetails(el.dataset.loanDetailId)));
  document.querySelectorAll("[data-investment-page]").forEach(el=>el.addEventListener("click",()=>{
    state.page=el.dataset.investmentPage;state.investmentQuickOpen=false;render();window.scrollTo(0,0);
  }));
  document.querySelectorAll("[data-investment-modal]").forEach(el=>el.addEventListener("click",()=>openInvestmentModal(el.dataset.investmentModal)));
  document.querySelectorAll("[data-investment-edit]").forEach(el=>el.addEventListener("click",()=>{const type=el.dataset.investmentEdit,id=el.dataset.recordId,collection={project:"projects",asset:"assets",proposal:"proposals",investor:"investors",contract:"contracts"}[type];const record=state.investment?.[collection]?.find(item=>String(item.id)===String(id));if(record)openInvestmentModal(type,record);}));
  document.querySelectorAll("[data-investment-delete]").forEach(el=>el.addEventListener("click",()=>deleteInvestmentRecord(el.dataset.investmentDelete,el.dataset.recordId)));
  document.querySelectorAll("[data-investment-asset]").forEach(el=>el.addEventListener("click",()=>investmentAssetDetails(el.dataset.investmentAsset)));
  document.querySelectorAll("[data-investment-transaction]").forEach(el=>el.addEventListener("click",()=>investmentTransactionDetails(el.dataset.investmentTransaction)));
  document.querySelectorAll("[data-investment-proposal]").forEach(el=>el.addEventListener("click",()=>advanceInvestmentProposal(el.dataset.investmentProposal)));
  document.querySelectorAll("[data-member-investment-decision]").forEach(el=>el.addEventListener("click",()=>decideMemberInvestment(el.dataset.applicationId,el.dataset.memberInvestmentDecision)));
  document.querySelectorAll("[data-investment-project]").forEach(el=>el.addEventListener("click",()=>investmentProjectDetails(el.dataset.investmentProject)));
  document.querySelectorAll("[data-investment-proposal-detail]").forEach(el=>el.addEventListener("click",()=>investmentProposalDetails(el.dataset.investmentProposalDetail)));
  document.querySelectorAll("[data-investment-report]").forEach(el=>el.addEventListener("click",()=>downloadInvestmentReport(el.dataset.investmentReport,el.dataset.format||"excel")));
  document.querySelectorAll("[data-investment-report-preview]").forEach(el=>el.addEventListener("click",()=>openOperationalReportPreview("investment",el.dataset.investmentReportPreview)));
  document.querySelectorAll("[data-exec-decision]").forEach(el=>el.addEventListener("click",()=>executiveDecision(el.dataset.execDecision,el.dataset.decision)));
  document.querySelectorAll('[data-exec-loan-decision]').forEach(el=>el.addEventListener('click',()=>executiveLoanDecision(el.dataset.execLoanDecision,el.dataset.decision)));
  document.querySelectorAll("[data-exec-reviewer]").forEach(el=>el.addEventListener("click",()=>executiveAssignReviewer(el.dataset.execReviewer)));
  document.querySelectorAll("[data-exec-details]").forEach(el=>el.addEventListener("click",()=>executiveApprovalDetails(el.dataset.execDetails)));
  document.querySelectorAll("[data-executive-report]").forEach(el=>el.addEventListener("click",()=>downloadExecutiveReport(el.dataset.executiveReport)));
  document.querySelectorAll("[data-executive-report-preview]").forEach(el=>el.addEventListener("click",()=>openExecutiveReportPreview(el.dataset.executiveReportPreview)));
  document.querySelectorAll("[data-delete-document]").forEach(el=>el.addEventListener("click",()=>deleteOrganizationDocument(el.dataset.deleteDocument,el.dataset.documentTitle)));
  document.querySelectorAll("[data-document-publication]").forEach(el=>el.addEventListener("click",()=>decideDocumentPublication(el.dataset.documentPublication,el.dataset.decision)));
  document.querySelectorAll("[data-department-decision]").forEach(el=>el.addEventListener("click",async()=>{
    try {
      await api(`/api/organization/departments/${state.departmentData.department.code}/activities/${el.dataset.departmentDecision}/decision`,
        {method:"POST",body:JSON.stringify({decision:el.dataset.decision})});
      state.departmentData=await api(`/api/organization/departments/${state.departmentData.department.code}`);
      render();toast(`Department activity ${el.dataset.decision}.`);
    } catch(error){toast(error.message);}
  }));
  document.querySelectorAll("[data-modal]").forEach(el => el.addEventListener("click", async () => {
    if(el.dataset.modal==="loan") {
      try { state.guarantorCandidates=(await api(`/api/loans/guarantor-candidates${state.role==="Member"?"":""}`)).candidates; }
      catch(error) { return toast(error.message); }
    }
    openModal(el.dataset.modal);
  }));
  document.querySelectorAll("[data-action]").forEach(el => el.addEventListener("click", () => handleAction(el.dataset.action, el)));
  document.querySelectorAll("[data-decision][data-kind]").forEach(el => el.addEventListener("click", () => decide(el.dataset.kind, el.dataset.id, el.dataset.decision)));
  document.querySelectorAll("[data-verify]").forEach(el=>el.addEventListener("click",()=>verifyTransaction(el.dataset.verify)));
  document.querySelectorAll("[data-loan-action]").forEach(el=>el.addEventListener("click",()=>handleLoanAction(el.dataset.loanAction,el.dataset.id)));
  document.querySelectorAll("[data-guarantee]").forEach(el=>el.addEventListener("click",()=>respondToGuarantee(el.dataset.id,el.dataset.guarantee)));
  document.querySelectorAll("[data-toggle]").forEach(el => el.addEventListener("click", async () => {
    const key=el.dataset.toggle, value=!state.settings[key];
    try { await api(`/api/settings/${key}`,{method:"PATCH",body:JSON.stringify({value})}); state.settings[key]=value; render(); toast("Setting updated successfully."); } catch(error){toast(error.message);}
  }));
  document.querySelectorAll("[data-user-status]").forEach(el=>el.addEventListener("click",()=>changeUserStatus(el)));
  document.querySelectorAll("[data-user-reset]").forEach(el=>el.addEventListener("click",()=>resetUserPassword(el.dataset.userReset)));
  document.querySelectorAll("[data-user-delete]").forEach(el=>el.addEventListener("click",()=>deleteSystemUser(el.dataset.userDelete)));
  document.querySelectorAll("[data-user-view]").forEach(el=>el.addEventListener("click",()=>openUserAccountDetail(el.dataset.userView)));
  document.querySelectorAll("[data-user-access]").forEach(el=>el.addEventListener("click",()=>openUserAccessForm(el.dataset.userAccess)));
  document.querySelector("[data-user-search]")?.addEventListener("submit",event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(event.currentTarget));
    state.userAccountsFilter={...(state.userAccountsFilter||{}),q:data.q||"",department:data.department||"all"};
    render();
  });
  document.querySelector("[data-user-clear]")?.addEventListener("click",()=>{state.userAccountsFilter={q:"",department:"all",stat:"all"};render();});
  document.querySelectorAll("[data-user-stat-filter]").forEach(el=>el.addEventListener("click",()=>{
    state.userAccountsFilter={...(state.userAccountsFilter||{}),stat:el.dataset.userStatFilter};
    render();window.scrollTo(0,0);
  }));
  document.querySelectorAll("[data-user-dept-filter]").forEach(el=>el.addEventListener("click",()=>{
    const department=el.dataset.userDeptFilter;
    state.userAccountsFilter={...(state.userAccountsFilter||{}),department:state.userAccountsFilter?.department===department?"all":department};
    render();
  }));
  document.querySelectorAll("[data-conversation]").forEach(el=>el.addEventListener("click",()=>openConversation(el.dataset.conversation)));
  document.querySelectorAll("[data-reply-message]").forEach(el=>el.addEventListener("dblclick",()=>setMessageReply(el.dataset.replyMessage)));
  document.querySelectorAll("[data-message-reply]").forEach(el=>el.addEventListener("click",()=>setMessageReply(el.dataset.messageReply)));
  document.querySelectorAll("[data-reaction]").forEach(el=>el.addEventListener("click",event=>{event.stopPropagation();reactToMessage(el.dataset.reaction,el.dataset.emoji);}));
  document.querySelectorAll("[data-message-menu]").forEach(el=>el.addEventListener("click",event=>{event.stopPropagation();openMessageMenu(el.dataset.messageMenu);}));
  document.querySelectorAll("[data-chat-filter]").forEach(el=>el.addEventListener("click",()=>filterChatType(el)));
  const messageForm=document.getElementById("message-form");
  if(messageForm) {
    messageForm.addEventListener("submit",sendMessage);
    const area=messageForm.querySelector("textarea");
    area.addEventListener("input",()=>{const count=document.getElementById("composer-count");if(count)count.textContent=`${area.value.length}/2000`;area.style.height="auto";area.style.height=`${Math.min(area.scrollHeight,120)}px`;signalTyping();});
    area.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();messageForm.requestSubmit();}});
    requestAnimationFrame(()=>{const box=document.getElementById("chat-messages");if(box)box.scrollTop=box.scrollHeight;});
  }
  const conversationSearch=document.getElementById("conversation-search");
  if(conversationSearch) conversationSearch.addEventListener("input",()=>filterConversations(conversationSearch.value));
  const messageFiles=document.getElementById("message-files");
  if(messageFiles) messageFiles.addEventListener("change",()=>uploadChatFiles(messageFiles.files));
  document.getElementById("global-search").addEventListener("input", e => {
    searchTerm=e.target.value;
    if(state.role==="Executive Officer") {
      state.executiveSearchTerm=searchTerm;
      clearTimeout(executiveSearchTimer);
      if(searchTerm.length<2){state.executiveSearchResults=[];if(state.page==="executive-search")render();return;}
      executiveSearchTimer=setTimeout(async()=>{
        try {
          state.executiveSearchResults=(await api(`/api/executive/search?q=${encodeURIComponent(searchTerm)}`)).results;
          state.page="executive-search";render();
          const input=document.getElementById("global-search");input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);
        } catch(error){toast(error.message);}
      },280);
      return;
    }
    if(state.role==="Finance Officer") {
      state.financeSearchTerm=searchTerm;clearTimeout(financeSearchTimer);
      if(searchTerm.length<2){state.financeSearchResults=[];if(state.page==="finance-search")render();return;}
      financeSearchTimer=setTimeout(async()=>{
        try {
          state.financeSearchResults=(await api(`/api/finance/search?q=${encodeURIComponent(searchTerm)}`)).results;
          state.page="finance-search";render();
          const input=document.getElementById("global-search");input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);
        } catch(error){toast(error.message);}
      },280);
      return;
    }
    if(state.role==="Credits Officer") {
      state.creditsSearchTerm=searchTerm;clearTimeout(creditsSearchTimer);
      if(searchTerm.length<2){state.creditsSearchResults=[];if(state.page==="credits-search")render();return;}
      creditsSearchTimer=setTimeout(async()=>{
        try {
          state.creditsSearchResults=(await api(`/api/credits/search?q=${encodeURIComponent(searchTerm)}`)).results;
          state.page="credits-search";render();
          const input=document.getElementById("global-search");input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);
        } catch(error){toast(error.message);}
      },280);
      return;
    }
    if(state.role==="Investment Officer") {
      state.investmentSearchTerm=searchTerm;clearTimeout(investmentSearchTimer);
      if(searchTerm.length<2){state.investmentSearchResults=[];if(state.page==="investment-search")render();return;}
      investmentSearchTimer=setTimeout(async()=>{
        try {
          state.investmentSearchResults=(await api(`/api/investment/search?q=${encodeURIComponent(searchTerm)}`)).results;
          state.page="investment-search";render();
          const input=document.getElementById("global-search");input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);
        } catch(error){toast(error.message);}
      },280);
      return;
    }
    if (searchTerm && !["members","savings","loans"].includes(state.page)) state.page="members";
    render();
    const input=document.getElementById("global-search"); input.focus(); input.setSelectionRange(searchTerm.length,searchTerm.length);
  });
}

function setSidebarOpen(open){
  const side=document.getElementById("sidebar");
  if(!side)return;
  const shouldOpen=open===undefined?!side.classList.contains("open"):Boolean(open);
  side.classList.toggle("open",shouldOpen);
  let backdrop=document.getElementById("sidebar-backdrop");
  if(shouldOpen){
    if(!backdrop){
      backdrop=document.createElement("button");
      backdrop.type="button";
      backdrop.id="sidebar-backdrop";
      backdrop.className="sidebar-backdrop";
      backdrop.setAttribute("aria-label","Close menu");
      backdrop.addEventListener("click",()=>setSidebarOpen(false));
      document.body.appendChild(backdrop);
    }
    document.body.classList.add("sidebar-drawer-open");
  }else{
    backdrop?.remove();
    document.body.classList.remove("sidebar-drawer-open");
  }
}
window.setSidebarOpen=setSidebarOpen;

async function handleAction(action, element) {
  if (action==="menu") return setSidebarOpen();
  if (action==="nav-back") return handleInAppBack();
  if (action==="logout") {
    try{await api("/api/auth/logout",{method:"POST"});}catch{}
    clearIdleLock();
    try{sessionStorage.removeItem("kg40k_ui");sessionStorage.removeItem("kg40k_workspace");}catch{}
    pageHistory=[];previousNavKey=null;state.user=null;state.activeWorkspace=null;state.executiveWorkspace=null;
    return loginView();
  }
  if (action==="executive-quick") { state.execQuickOpen=!state.execQuickOpen;render();return; }
  if (action==="toggle-exec-health") {
    state.execHealthHidden=!state.execHealthHidden;
    try{localStorage.setItem("kg40k_exec_health_hidden",state.execHealthHidden?"1":"0");}catch(_){/* ignore */}
    render();return;
  }
  if (action==="toggle-exec-health-picker") { state.execHealthPickerOpen=!state.execHealthPickerOpen;render();return; }
  if (action==="finance-quick") { state.financeQuickOpen=!state.financeQuickOpen;render();return; }
  if (action==="credits-quick") { state.creditsQuickOpen=!state.creditsQuickOpen;render();return; }
  if (action==="investment-quick") { state.investmentQuickOpen=!state.investmentQuickOpen;render();return; }
  if (action==="executive-refresh") {
    try{state.executive=await api("/api/executive/command-center");render();toast("Executive command center refreshed.");}catch(error){toast(error.message);}return;
  }
  if (action==="schedule-meeting") return openExecutiveMeetingModal();
  if (action==="meeting-details") {
    const meeting=(state.executive?.meetings||[]).find(m=>String(m.id)===String(element?.dataset?.id));
    if(!meeting)return toast("Meeting not found.");
    const d=new Date(meeting.scheduledAt);
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${escapeHtml(meeting.title)}</h2><p>${escapeHtml(meeting.meetingType||"Meeting")} · ${d.toLocaleDateString("en-GB",{timeZone:"Africa/Kampala"})} · ${escapeHtml(meetingHours(meeting))}</p></div><button class="modal-close" data-close>${icons.x}</button></div>
      <div class="form" style="padding:8px 4px 16px"><p><strong>Venue:</strong> ${escapeHtml(meeting.venue||"Not recorded")}</p><p><strong>Host:</strong> ${escapeHtml(meeting.hostName||"Not recorded")}</p><p><strong>Status:</strong> ${escapeHtml(meeting.status||"")}</p><h3>Agenda</h3><p style="white-space:pre-line">${escapeHtml(meeting.agenda||"Agenda pending")}</p></div>
      <div class="form-actions"><button type="button" class="button primary" data-close>Close</button></div></div></div>`);
    document.querySelectorAll("[data-close]").forEach(btn=>btn.onclick=closeModal);
    return;
  }
  if (action==="assign-task") return openExecutiveTaskModal();
  if (action==="back-departments") { state.departmentData=null; render(); return window.scrollTo(0,0); }
  if (action==="new-message") return openNewMessageModal();
  if (action==="new-group") return openNewGroupModal();
  if (action==="new-channel") return openNewChannelModal();
  if (action==="message-search") return openMessageSearch();
  if (action==="attach-file") return document.getElementById("message-files")?.click();
  if (action==="chat-back") { state.messenger.active=null; state.messengerClosed=true; return render(); }
  if (action==="cancel-reply") { state.messageReply=null; return render(); }
  if (action==="emoji") {
    const area=document.querySelector(".message-composer textarea");
    if(area){area.value+=" ??";area.focus();area.dispatchEvent(new Event("input"));}
    return;
  }
  if (action==="chat-info") return state.messenger.active.type!=="direct"?openGroupInfo():openConversationInfo();
  if (action==="help") return toast("Your navigation and actions are limited automatically by your assigned role.");
  if (action==="notifications") {
    if("Notification" in window&&Notification.permission==="default") {
      const result=await Notification.requestPermission();
      toast(result==="granted"?"Desktop message notifications enabled.":"You can still view notifications inside the system.");
    } else toast(`You have ${state.notifications.length} system notifications and ${state.unreadMessages||0} unread messages.`);
    return;
  }
  if (["export","statement","download-report"].includes(action)) return downloadReport(state.page==="loans"?"loans":state.page==="members"?"members":"transactions");
  if (action==="close-session") return toast("Cash session submitted for accountant reconciliation.");
  if (action==="view-member") {
    const m=state.members.find(x=>x.id===element.dataset.id);
    if(!m)return;
    if(m.databaseId||m.memberId) return openMemberDashboard(m.databaseId||m.memberId);
    return detailModal("Member profile", `${m.name} - ${m.id}`, [["Phone",m.phone||"Not recorded"],["Savings",money(m.savings)],["Share capital",money(m.shares)],["Status",m.status]]);
  }
  if (action==="view-loan") return openLoanDetails(element.dataset.id);
  if (action==="view-withdrawal") { const w=state.withdrawals.find(x=>x.id===element.dataset.id); return detailModal("Withdrawal request", w.id, [["Member",w.member],["Amount",money(w.amount)],["Payment method",w.method],["Status",w.status]]); }
  console.warn("Unhandled interface action",action);
}

async function deleteOrganizationDocument(id,title="this document") {
  if(!canManageOrganizationDocuments()){
    toast("Only Legal or Executive can delete organization documents.");
    return;
  }
  const confirmed=await confirmDialog(`Delete "${title}" from active documents? Everyone will stop seeing it immediately. The record remains in audit history for recovery.`);
  if(!confirmed)return;
  try {
    await api(`/api/documents/${id}`,{method:"DELETE"});
    closeDocumentViewer();
    if(state.role==="Executive Officer"){
      state.executive=await api("/api/executive/command-center");
      if(state.executiveWorkspace==="legal")state.legal=await api("/api/legal/command-center");
    }else if(state.role==="Legal Officer"||state.executiveWorkspace==="legal"){
      state.legal=await api("/api/legal/command-center");
    }else await refreshData();
    render();toast("Document deleted. It is no longer visible to anyone.");
  } catch(error) { toast(error.message||"Document could not be deleted."); }
}

async function decideDocumentPublication(id,decision) {
  let comment="";
  if(decision!=="approve"){
    comment=await promptDialog("Explain what Legal should correct before publication:","");
    if(comment===null)return;
  }else if(!await confirmDialog("Publish this document to its approved audience?"))return;
  try {
    await api(`/api/documents/${id}/publication-decision`,{method:"POST",body:JSON.stringify({decision,comment})});
    state.executive=await api("/api/executive/command-center");render();
    toast(decision==="approve"?"Document published to its approved audience.":"Document returned to Legal as a draft.");
  } catch(error) { toast(error.message); }
}

function promptDialog(message,defaultValue="") {
  return new Promise(resolve=>{
    const id=`prompt-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="${id}"><div class="modal compact-dialog" role="dialog" aria-modal="true" aria-labelledby="${id}-title"><div class="modal-head"><div><h2 id="${id}-title">Information required</h2><p>${escapeHtml(message).replaceAll("\n","<br>")}</p></div><button class="modal-close" data-dialog-cancel aria-label="Cancel">${icons.x}</button></div><form class="form"><div class="field"><label for="${id}-value">Response</label><input id="${id}-value" name="value" value="${escapeHtml(defaultValue??"")}" autocomplete="off"></div><div class="form-actions"><button type="button" class="button secondary" data-dialog-cancel>Cancel</button><button type="submit" class="button primary">Continue</button></div></form></div></div>`);
    const root=document.getElementById(id),input=root.querySelector("input");
    const finish=value=>{root.remove();resolve(value);};
    root.querySelectorAll("[data-dialog-cancel]").forEach(button=>button.onclick=()=>finish(null));
    root.querySelector("form").onsubmit=event=>{event.preventDefault();finish(input.value);};
    root.onkeydown=event=>{if(event.key==="Escape")finish(null);};input.focus();input.select();
  });
}
function confirmDialog(message) {
  return new Promise(resolve=>{
    const id=`confirm-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="${id}"><div class="modal compact-dialog" role="alertdialog" aria-modal="true" aria-labelledby="${id}-title"><div class="modal-head"><div><h2 id="${id}-title">Confirm action</h2><p>${escapeHtml(message).replaceAll("\n","<br>")}</p></div></div><div class="form-actions"><button type="button" class="button secondary" data-no>Cancel</button><button type="button" class="button primary" data-yes>Confirm</button></div></div></div>`);
    const root=document.getElementById(id),finish=value=>{root.remove();resolve(value);};
    root.querySelector("[data-no]").onclick=()=>finish(false);root.querySelector("[data-yes]").onclick=()=>finish(true);
    root.onkeydown=event=>{if(event.key==="Escape")finish(false);};root.querySelector("[data-yes]").focus();
  });
}
function openModal(type) {
  const map = {
    user: ["Create user account","Give the person a login and the access the system actually has", userForm],
    member: ["Register new member","Record everything required to be a Kwagalana member", memberForm],
    deposit: ["Record savings deposit","The transaction will be recorded in the audit log", ()=>depositForm("Savings deposit")],
    repayment: ["Record loan repayment","Post a payment against a member loan", ()=>depositForm("Loan repayment")],
    loan: ["New loan application","Savings and existing obligations will be checked", loanForm],
    withdrawal: ["Request withdrawal","A separate authorised person must approve this request", withdrawalForm],
    "department-activity": ["Create department activity",`Record work in ${state.departmentData?.department?.name||"this department"}`, departmentActivityForm]
  };
  const [title, sub, buildForm] = map[type] || map.deposit;
  const form = buildForm();
  const wide=type==="member"||type==="user"?" exec-register-modal":"";
  document.body.insertAdjacentHTML("beforeend", `<div class="modal-backdrop" id="modal-backdrop"><div class="modal${wide}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><div class="modal-head"><div><h2 id="modal-title">${title}</h2><p>${sub}</p></div><button class="modal-close" data-close aria-label="Close dialog">${icons.x}</button></div>${form}</div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.getElementById("modal-backdrop").addEventListener("click", e=>{ if(e.target.id==="modal-backdrop") closeModal(); });
  document.querySelector(".modal form")?.addEventListener("submit", submitForm);
  const dialog=document.querySelector(".modal"); dialog?.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});
  bindAccessForm(dialog?.querySelector("form"));
  bindMemberLoginToggle(dialog?.querySelector("form"));
  bindUserMemberLink(dialog?.querySelector("form"));
  dialog?.querySelector("input,select,textarea,button")?.focus();
}
function closeModal() { document.getElementById("modal-backdrop")?.remove(); }
function closeDocumentViewer(){
  const onClose=window._onDocumentViewerClose;
  window._onDocumentViewerClose=null;
  document.querySelector(".document-viewer-backdrop")?.remove();
  if(typeof onClose==="function")onClose();
}
function toggleDocumentViewerMaximize(){
  const backdrop=document.querySelector(".document-viewer-backdrop");
  const modal=backdrop?.querySelector(".document-viewer-modal");
  if(!backdrop||!modal)return;
  const maximized=modal.classList.toggle("is-maximized");
  backdrop.classList.toggle("is-maximized",maximized);
  backdrop.querySelectorAll("[data-document-viewer-maximize]").forEach(button=>{
    button.setAttribute("aria-label",maximized?"Restore preview size":"Maximize preview");
    button.title=maximized?"Restore":"Maximize";
    const label=button.querySelector("[data-maximize-label]");
    if(label)label.textContent=maximized?"Restore":"Maximize";
    const iconHtml=maximized?icons.minimize:icons.maximize;
    if(label){
      button.querySelector("svg")?.remove();
      button.insertAdjacentHTML("afterbegin",iconHtml);
    }else button.innerHTML=iconHtml;
  });
  const frame=modal.querySelector(".document-viewer-frame");
  if(frame?.dataset.previewHref)renderSecurePreview(frame.dataset.previewHref,frame.dataset.previewTitle||"Document");
}
function canManageOrganizationDocuments(){
  return ["Legal Officer","Executive Officer","System Admin"].includes(state.role)
    ||Boolean(state.legal?.access?.canEdit||state.legal?.access?.canCreate);
}
function openDocumentViewer(link) {
  const href=link.getAttribute("href")||"";
  if(!/^\/api\/documents\/\d+\/view$/.test(href))return;
  const row=link.closest("tr,article,.exec-document-row,.legal-document-card");
  const title=(row?.querySelector("td:nth-child(2)")?.childNodes?.[0]?.textContent
    ||row?.querySelector("h3,strong")?.textContent
    ||"Organization document").trim();
  const downloadHref=href.replace(/\/view$/,"/download");
  const documentId=href.match(/\/api\/documents\/(\d+)\/view/)?.[1]||"";
  openSecureContentViewer(href.replace(/\/view$/,"/content"),title,{downloadHref,replaceModal:true,documentId,documentTitle:title});
}
function openSecureContentViewer(contentHref,title,{downloadHref=null,replaceModal=false,documentId="",documentTitle="",onClose=null}={}) {
  if(!contentHref)return;
  if(replaceModal)closeModal();
  closeDocumentViewer();
  window._onDocumentViewerClose=typeof onClose==="function"?onClose:null;
  const safeTitle=escapeHtml(title||"Document");
  const dl=downloadHref?`<a class="button secondary" href="${downloadHref}" download>${icons.download}Download</a>`:`<a class="button secondary" href="${contentHref}" target="_blank" rel="noopener">${icons.download}Open / Download</a>`;
  const del=documentId&&canManageOrganizationDocuments()
    ?`<button class="button secondary document-viewer-delete" data-viewer-delete-document="${escapeHtml(documentId)}" data-document-title="${escapeHtml(documentTitle||title||"this document")}">${icons.trash}Delete</button>`
    :"";
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop document-viewer-backdrop" id="document-viewer-backdrop"><div class="modal document-viewer-modal" role="dialog" aria-modal="true" aria-labelledby="document-viewer-title"><div class="modal-head"><div><h2 id="document-viewer-title">${safeTitle}</h2><p>In-app document preview</p></div><div class="document-viewer-head-actions"><button class="modal-close document-viewer-maximize" data-document-viewer-maximize type="button" title="Maximize" aria-label="Maximize preview">${icons.maximize}</button><button class="modal-close" data-document-viewer-close aria-label="Close preview">${icons.x}</button></div></div><div class="document-viewer-frame" aria-live="polite"><div class="document-viewer-loading"><span></span><strong>Loading document…</strong></div></div><div class="document-viewer-actions"><span>${icons.shield} Viewing stays inside the system</span>${dl}${del}<button class="button secondary" data-document-viewer-maximize type="button">${icons.maximize}<span data-maximize-label>Maximize</span></button><button class="button primary" data-document-viewer-close>Close</button></div></div></div>`);
  document.querySelectorAll("[data-document-viewer-close]").forEach(button=>button.addEventListener("click",closeDocumentViewer));
  document.querySelectorAll("[data-document-viewer-maximize]").forEach(button=>button.addEventListener("click",toggleDocumentViewerMaximize));
  document.querySelectorAll("[data-viewer-delete-document]").forEach(button=>button.addEventListener("click",()=>deleteOrganizationDocument(button.dataset.viewerDeleteDocument,button.dataset.documentTitle)));
  document.getElementById("document-viewer-backdrop")?.addEventListener("click",event=>{if(event.target.id==="document-viewer-backdrop")closeDocumentViewer();});
  renderSecurePreview(contentHref,title||"Document");
}
function renderDocumentPreview(href,title) { return renderSecurePreview(href.replace(/\/view$/,"/content"),title); }
async function renderSecurePreview(contentHref,title) {
  const host=document.querySelector(".document-viewer-frame");if(!host)return;
  host.dataset.previewHref=contentHref;
  host.dataset.previewTitle=title||"Document";
  try {
    const response=await fetch(contentHref,{credentials:"same-origin"});
    if(!response.ok){
      let detail="";
      try{detail=(await response.json()).error||"";}catch(_){/* ignore */}
      if(response.status===410)throw new Error(detail||"This file is missing from storage. Re-upload it from Legal documents.");
      throw new Error(detail||`Preview failed (${response.status})`);
    }
    const type=String(response.headers.get("x-document-mime-type")||response.headers.get("content-type")||"").split(";")[0].toLowerCase();
    if(type==="application/pdf") {
      const pdfjs=await import("/vendor/pdfjs/pdf.min.mjs?v=28");
      pdfjs.GlobalWorkerOptions.workerSrc="/vendor/pdfjs/pdf.worker.min.mjs?v=28";
      const pdf=await pdfjs.getDocument({data:new Uint8Array(await response.arrayBuffer()),isEvalSupported:false}).promise;
      if(!host.isConnected)return;host.innerHTML=`<div class="pdf-preview-toolbar"><strong>${escapeHtml(title)}</strong><span>${pdf.numPages} page${pdf.numPages===1?"":"s"}</span></div><div class="pdf-preview-pages"></div>`;
      const pages=host.querySelector(".pdf-preview-pages");
      const displayWidth=Math.max(280,(host.clientWidth||360)-24);
      const dpr=Math.min(Math.max(window.devicePixelRatio||1,2),3);
      const zoomHeadroom=displayWidth<720?6:3.4;
      for(let number=1;number<=pdf.numPages;number++) {
        if(!host.isConnected)return;
        const page=await pdf.getPage(number),base=page.getViewport({scale:1});
        const scale=(displayWidth/base.width)*zoomHeadroom,viewport=page.getViewport({scale});
        const sheet=document.createElement("article"),label=document.createElement("span"),canvas=document.createElement("canvas");
        const context=canvas.getContext("2d",{alpha:false});
        label.textContent=`Page ${number} of ${pdf.numPages}`;
        sheet.className="pdf-preview-page";
        canvas.width=Math.floor(viewport.width*dpr);
        canvas.height=Math.floor(viewport.height*dpr);
        canvas.style.width=`${Math.floor(displayWidth)}px`;
        canvas.style.height=`${Math.round(displayWidth*(base.height/base.width))}px`;
        context.imageSmoothingEnabled=true;
        context.imageSmoothingQuality="high";
        sheet.append(label,canvas);pages.appendChild(sheet);
        await page.render({canvasContext:context,viewport,transform:[dpr,0,0,dpr,0,0]}).promise;
      }
      return;
    }
    if(type.startsWith("image/")){const url=URL.createObjectURL(await response.blob());host.innerHTML=`<div class="image-document-preview"><img src="${url}" alt="${escapeHtml(title)}"></div>`;return;}
    if(type.startsWith("text/")||type.includes("csv")){const pre=document.createElement("pre");pre.className="text-document-preview";pre.textContent=await response.text();host.replaceChildren(pre);return;}
    host.innerHTML=`<div class="document-preview-unavailable">${icons.file}<h3>Preview is unavailable for this file type</h3><p>Use the Download button below to open it in its supported application.</p></div>`;
  } catch(error) {if(host.isConnected)host.innerHTML=`<div class="document-preview-unavailable danger">${icons.bell}<h3>Document could not be displayed</h3><p>${escapeHtml(error.message)}</p></div>`;}
}
function memberOptions(selected="") { return (state.members||[]).filter(isSelectableActiveMember).map(m=>`<option value="${m.databaseId}" ${String(m.databaseId)===String(selected)?"selected":""}>${m.id} - ${m.name}</option>`).join(""); }
const DESK_ROLES={executive:"Executive Officer",finance:"Finance Officer",credits:"Credits Officer",investment:"Investment Officer",welfare:"Welfare Officer",legal:"Legal Officer",audit:"Auditor",supervisory:"Supervisory Officer"};
function departmentDeskOptions(selected=""){
  const desks=(state.departments||[]).filter(d=>DESK_ROLES[d.code]);
  const list=desks.length?desks:Object.entries(DESK_ROLES).map(([code,role])=>({code,name:role.replace(" Officer","")}));
  return list.map(d=>`<option value="${d.code}" ${d.code===selected?"selected":""}>${escapeHtml(d.name)} — ${escapeHtml(DESK_ROLES[d.code]||d.name)}</option>`).join("");
}
function todayInputDate(){return new Date().toISOString().slice(0,10);}
function accessTypeFields({accessType="member",departmentCode="",positionTitle=""}={}){
  return `<div class="legal-form-section"><h3>What this login can open</h3>
    <div class="form-grid">
      <div class="field full"><label>Access</label>
        <select name="accessType">
          <option value="member" ${accessType==="member"?"selected":""}>Member only — no department dashboard</option>
          <option value="department" ${accessType==="department"?"selected":""}>Department officer — transfer or assign a desk</option>
        </select>
        <small>Member-only people sign in to their own savings, loans and statements. Officers also get that department’s dashboard. You can later remove a Credits Officer (or any officer) back to Member, or move them to another desk.</small>
      </div>
      <div class="field" data-user-department ${accessType==="department"?"":"hidden"}><label>Department desk</label><select name="departmentCode">${departmentDeskOptions(departmentCode)}</select></div>
      <div class="field" data-user-department ${accessType==="department"?"":"hidden"}><label>Position title</label><input name="positionTitle" value="${escapeHtml(positionTitle)}" placeholder="e.g. Credits Officer"></div>
    </div>
  </div>`;
}
function bindAccessForm(form){
  if(!form?.elements?.accessType)return;
  const sync=()=>{
    const officer=form.elements.accessType.value==="department";
    form.querySelectorAll("[data-user-department]").forEach(el=>{el.hidden=!officer;});
  };
  form.elements.accessType.addEventListener("change",sync);
  sync();
}
function bindUserMemberLink(form){
  if(!form||form.dataset.form!=="user")return;
  form.elements.memberId?.addEventListener("change",()=>{
    const m=(state.members||[]).find(x=>String(x.databaseId)===String(form.elements.memberId.value));
    if(!m)return;
    if(m.name)form.elements.fullName.value=m.name;
    if(m.phone)form.elements.phone.value=m.phone;
    if(m.email)form.elements.email.value=m.email;
  });
}
function bindMemberLoginToggle(form){
  if(!form||form.dataset.form!=="member")return;
  const sync=()=>{
    const on=form.querySelector("[name=createAccount]")?.checked;
    form.querySelectorAll("[data-member-login]").forEach(el=>{el.hidden=!on;});
    const email=form.elements.email; if(email)email.required=Boolean(on);
  };
  form.querySelector("[name=createAccount]")?.addEventListener("change",sync);
  sync();
}
function currentDeskCode(user){
  return (user.assignments||[]).find(a=>DESK_ROLES[a.code])?.code || Object.entries(DESK_ROLES).find(([,role])=>role===user.role)?.[0] || "";
}
function openUserAccessForm(id){
  const user=(state.users||[]).find(u=>String(u.id)===String(id)); if(!user)return;
  closeModal();
  const desk=currentDeskCode(user);
  const accessType=user.role==="Member"&&!desk?"member":"department";
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal exec-register-modal" role="dialog" aria-modal="true"><div class="modal-head"><div><h2>Change account access</h2><p>${escapeHtml(user.fullName)} is currently ${escapeHtml(user.role)}${desk?` · ${desk}`:""}</p></div><button class="modal-close" data-close aria-label="Close dialog">${icons.x}</button></div>
    <form class="form" data-form="user-access"><input type="hidden" name="userId" value="${user.id}">
      ${accessTypeFields({accessType,departmentCode:desk||"credits",positionTitle:(user.assignments||[])[0]?.position||user.role})}
      ${formActions("Save access")}
    </form></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal;
  document.getElementById("modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal();});
  const form=document.querySelector("[data-form=user-access]");
  form.addEventListener("submit",submitForm);
  bindAccessForm(form);
}
function userForm() {
  return `<form class="form" data-form="user">
    <div class="legal-form-section"><h3>Who is signing in</h3><div class="form-grid">
      <div class="field full"><label>Link registered member</label><select name="memberId"><option value="">Not linked yet — type details below</option>${memberOptions()}</select><small>Prefer linking a registered member so savings and login stay one person.</small></div>
      <div class="field full"><label>Full name</label><input name="fullName" required></div>
      <div class="field"><label>Email</label><input name="email" type="email" required></div>
      <div class="field"><label>Phone</label><input name="phone" required></div>
      <div class="field"><label>Branch</label><select name="branchId">${(state.branches||[{id:state.user.branch_id,name:state.user.branch_name}]).map(b=>`<option value="${b.id}">${escapeHtml(b.name)}</option>`).join("")}</select></div>
      <div class="field full"><label>Temporary password</label><input name="password" type="password" autocomplete="new-password" placeholder="Leave blank to generate securely"><small>They must change it at first sign-in.</small></div>
    </div></div>
    ${accessTypeFields({accessType:"member"})}
    ${formActions("Create secure account")}
  </form>`;
}
function memberForm() {
  return `<form class="form" data-form="member">
    <div class="legal-form-section"><h3>Identity</h3><div class="form-grid">
      <div class="field full"><label>Full legal name</label><input name="fullName" required></div>
      <div class="field"><label>Phone</label><input name="phone" required></div>
      <div class="field"><label>Email</label><input name="email" type="email" placeholder="Needed if you also create a login"></div>
      <div class="field"><label>National ID</label><input name="nationalId" required></div>
      <div class="field"><label>Date of birth</label><input name="dateOfBirth" type="date" required></div>
      <div class="field"><label>Gender</label><select name="gender" required><option value="">Select</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option><option value="prefer_not_to_say">Prefer not to say</option></select></div>
      <div class="field"><label>Marital status</label><select name="maritalStatus"><option value="">Not recorded</option><option value="single">Single</option><option value="married">Married</option><option value="divorced">Divorced</option><option value="widowed">Widowed</option><option value="separated">Separated</option></select></div>
      <div class="field"><label>Nationality</label><input name="nationality" value="Ugandan"></div>
    </div></div>
    <div class="legal-form-section"><h3>Residence and work</h3><div class="form-grid">
      <div class="field full"><label>Residence / address</label><input name="address" required placeholder="Village, parish, town or district"></div>
      <div class="field"><label>Home district</label><input name="homeDistrict"></div>
      <div class="field"><label>Occupation</label><input name="occupation" required></div>
      <div class="field"><label>Employer / business</label><input name="employer"></div>
      <div class="field"><label>Joined date</label><input name="joinedAt" type="date" value="${todayInputDate()}" required></div>
    </div></div>
    <div class="legal-form-section"><h3>Next of kin</h3><div class="form-grid">
      <div class="field"><label>Next of kin name</label><input name="nextOfKin" required></div>
      <div class="field"><label>Next of kin phone</label><input name="nextOfKinPhone" required></div>
      <div class="field"><label>Relationship</label><input name="emergencyContactRelationship" placeholder="Spouse, parent, sibling"></div>
    </div></div>
    <div class="legal-form-section"><h3>Opening money</h3><div class="form-grid">
      <div class="field"><label>Opening savings (UGX)</label><input name="savings" type="number" min="0" value="0" required></div>
      <div class="field"><label>Share capital (UGX)</label><input name="shares" type="number" min="0" value="2000000" required></div>
    </div></div>
    <div class="legal-form-section"><h3>Member login (optional)</h3><div class="form-grid">
      <div class="field full"><label><input type="checkbox" name="createAccount"> Also create a Member login now</label><small>Leaves them as a member with no department desk. Give officer access later from System accounts → Change access.</small></div>
      <div class="field full" data-member-login hidden><label>Temporary password</label><input name="password" type="password" autocomplete="new-password" placeholder="Leave blank to generate securely"></div>
    </div></div>
    ${formActions("Register member")}
  </form>`;
}
function depositForm(type) { return `<form class="form" data-form="deposit"><input type="hidden" name="type" value="${type}"><div class="form-grid"><div class="field full"><label>Member</label><select name="memberId" required><option value="">Select member</option>${memberOptions()}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" required></div><div class="field"><label>Payment method</label><select name="method"><option>Cash</option><option>Mobile Money</option><option>Bank transfer</option><option>Cheque</option></select></div><div class="field full"><label>External reference</label><input name="externalReference"></div></div>${formActions(type==="Loan repayment"?"Record repayment":"Record pending deposit")}</form>`; }
function loanForm() { return `<form class="form" data-form="loan"><div class="form-grid"><div class="field full"><label>Member</label><select name="memberId" required>${state.role==="Member"?memberOptions(state.members[0].databaseId):`<option value="">Select member</option>${memberOptions()}`}</select></div><div class="field"><label>Loan product</label><select name="productId" data-loan-product>${state.products.map(p=>`<option value="${p.id}" data-product-name="${p.name}">${p.name} - ${p.annualRate}% p.a.</option>`).join("")}</select></div><div class="field full" data-other-loan-fields hidden><label>Specify loan product</label><input name="customProductName" maxlength="120" placeholder="Type the loan product name"></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="100000" step="50000" required></div><div class="field"><label>Repayment term</label><select name="termMonths"><option value="6">6 months</option><option value="12">12 months</option><option value="18">18 months</option><option value="24">24 months</option></select></div><div class="field full"><label>Choose guarantors (1-3)</label><div class="group-member-picker">${(state.guarantorCandidates||[]).map(g=>`<label class="group-member-option"><input type="checkbox" name="guarantorIds" value="${g.id}"><div class="chat-avatar">${initials(g.fullName)}</div><div><strong>${g.fullName}</strong><span>${g.memberNumber} - Savings ${money(g.savings)}</span></div></label>`).join("")||`<div class="empty-state">No eligible guarantors with login accounts.</div>`}</div><small>Guarantors must accept from their own dashboards before officer review begins.</small></div><div class="field full"><label>Loan purpose</label><textarea name="purpose" required placeholder="Explain how this loan will be used"></textarea></div></div>${formActions("Submit for guarantor consent")}</form>`; }
function withdrawalForm() { return `<form class="form" data-form="withdrawal"><div class="form-grid"><div class="field full"><label>Member</label><select name="memberId" required>${state.role==="Member"?memberOptions(state.members[0].databaseId):`<option value="">Select member</option>${memberOptions()}`}</select></div><div class="field"><label>Amount (UGX)</label><input name="amount" type="number" min="10000" step="10000" required></div><div class="field"><label>Payment method</label><select name="method"><option>Mobile Money</option><option>Bank transfer</option><option>Cash</option></select></div><div class="field full"><label>Reason</label><textarea name="reason" required></textarea><small>A minimum balance of UGX 100,000 must remain.</small></div></div>${formActions("Submit request")}</form>`; }
function departmentActivityForm() { return `<form class="form" data-form="department-activity"><div class="form-grid"><div class="field"><label>Activity type</label><select name="activityType"><option>General</option><option>Project</option><option>Request</option><option>Review</option><option>Meeting</option><option>Report</option></select></div><div class="field"><label>Visibility level</label><select name="visibilityLevel">${Array.from({length:state.departmentData.access.authorityLevel},(_,i)=>`<option value="${i+1}">Level ${i+1}</option>`).join("")}</select></div><div class="field full"><label>Title</label><input name="title" maxlength="150" required></div><div class="field full"><label>Description</label><textarea name="description" maxlength="1000"></textarea></div><div class="field full"><label>Amount (UGX, optional)</label><input name="amount" type="number" min="0" step="any"></div></div>${formActions("Create activity")}</form>`; }
function formActions(label) { return `<div class="form-actions"><button type="button" class="button secondary" data-close-modal>Cancel</button><button type="submit" class="button primary">${label}</button></div>`; }

async function submitForm(event) {
  event.preventDefault();
  const form=event.currentTarget, formData=new FormData(form), data=Object.fromEntries(formData);
  if(form.dataset.form==="loan")data.guarantorIds=formData.getAll("guarantorIds").map(Number);
  const button=form.querySelector("button[type=submit]"); button.disabled=true; button.textContent="Saving?";
  try {
    let result, message, credential;
    if(form.dataset.form==="user") { result=await api("/api/users",{method:"POST",body:JSON.stringify(data)}); credential=result.temporaryPassword; message=`Login created as ${result.role}.`; state.users=null; }
    if(form.dataset.form==="user-access") {
      result=await api(`/api/users/${data.userId}/access`,{method:"PATCH",body:JSON.stringify(data)});
      message=result.role==="Member"?"Officer access removed. This person is now a member with no department desk.":`Access moved to ${result.role}.`;
      state.users=null;
    }
    if(form.dataset.form==="member") {
      data.createAccount=Boolean(form.querySelector("[name=createAccount]")?.checked);
      result=await api("/api/members",{method:"POST",body:JSON.stringify(data)});
      message=`Member registered as ${result.memberNumber}.`;
      credential=result.temporaryPassword;
    }
    if(form.dataset.form==="deposit") { result=await api("/api/transactions",{method:"POST",body:JSON.stringify(data)}); message=`Transaction ${result.reference} recorded for verification.`; }
    if(form.dataset.form==="loan") { result=await api("/api/loans",{method:"POST",body:JSON.stringify(data)}); message=`Loan application ${result.reference} submitted.`; }
    if(form.dataset.form==="withdrawal") { result=await api("/api/withdrawals",{method:"POST",body:JSON.stringify(data)}); message=`Withdrawal ${result.reference} submitted for approval.`; }
    if(form.dataset.form==="department-activity") {
      const code=state.departmentData.department.code;
      result=await api(`/api/organization/departments/${code}/activities`,{method:"POST",body:JSON.stringify(data)});
      message=`Department activity ${result.reference} created.`;
      state.departmentData=await api(`/api/organization/departments/${code}`);
    }
    closeModal(); await refreshData();
    if(state.page==="users") applyUsersApiResult(await api("/api/users"));
    render(); toast(message); if(credential) detailModal("Account created","Copy this one-time password now",[["Temporary password",credential],["Next step","The user must change it after signing in."]]);
  } catch(error) { button.disabled=false; button.textContent="Try again"; toast(error.message); }
}

async function decide(kind,id,decision) {
  const item=(kind==="loan"?state.loans:state.withdrawals).find(x=>x.id===id);
  try {
    if(kind==="withdrawal") await api(`/api/withdrawals/${item.databaseId}/decision`,{method:"POST",body:JSON.stringify({decision})});
    else {
      const mapped=state.role==="Executive Officer"?(decision==="approve"?"authorize":decision):state.role==="Credits Officer"?(decision==="approve"?"recommend":decision):decision;
      await api(`/api/loans/${item.databaseId}/decision`,{method:"POST",body:JSON.stringify({decision:mapped,comment:"Reviewed from approval dashboard"})});
    }
    await refreshData(); render(); toast(`${id} decision recorded.`);
  } catch(error) { toast(error.message); }
}
async function respondToGuarantee(loanId,decision) {
  let note="";
  if(decision==="accept"){
    if(!await confirmDialog("Accept this guarantee request?"))return;
  }else{
    note=await promptDialog("Reason for rejecting this guarantee:","");
    if(note===null)return;
    if(!String(note).trim())return toast("A rejection reason is required.");
  }
  try {
    await api(`/api/loans/${loanId}/guarantor-response`,{method:"POST",body:JSON.stringify({decision,note})});
    await refreshData();render();toast(`Guarantee request ${decision==="accept"?"accepted":"rejected"}.`);
  } catch(error){toast(error.message);}
}
async function handleLoanAction(action,loanReference) {
  const loan=state.loans.find(item=>item.id===loanReference);
  if(!loan)return toast("Loan record not found.");
  try {
    if(action==="verify") {
      const amount=await promptDialog("Enter the verified loan amount:",String(loan.amount));if(!amount)return;
      const comment=await promptDialog("Finance verification comment:","Approved amount and documentation verified.");if(comment===null)return;
      await api(`/api/loans/${loan.databaseId}/finance-verification`,{method:"POST",body:JSON.stringify({amount:Number(amount),comment})});
      toast("Amount verified and sent to the Executive Department for authorization.");
    }
    if(action==="disburse") {
      closeModal();
      return creditsDisburse(loan.databaseId);
    }
    await refreshData();render();
  } catch(error){toast(error.message);}
}
function loanSecurityLabel(type) {
  if(type==="collateral")return "Collateral";
  if(type==="savings_and_shares")return "Savings and shares";
  return type?String(type).replaceAll("_"," "):"Not recorded";
}
function loanApplicationDetailsHtml(loan,supportingDocuments=[]) {
  const security=String(loan.security_type||"").toLowerCase();
  const isCollateral=security==="collateral";
  const policyAccepted=loan.borrower_declaration_accepted===true||loan.borrower_declaration_accepted==="t";
  const overdueAccepted=loan.overdue_declaration_accepted===true||loan.overdue_declaration_accepted==="t"||policyAccepted;
  const collateralConsent=loan.collateral_owner_consent===true||loan.collateral_owner_consent==="t";
  const docs=(supportingDocuments||[]).length?supportingDocuments:(loan.supporting_document_stored_name?[{originalName:loan.supporting_document_original_name||"Supporting document",url:`/api/loans/${loan.id}/supporting-document`}]:[]);
  const rows=[
    ["Loan date",loan.loan_date?new Date(`${String(loan.loan_date).slice(0,10)}T12:00:00+03:00`).toLocaleDateString("en-GB",{timeZone:"Africa/Kampala"}):"Not recorded"],
    ["Loan product",escapeHtml(loan.product||"—")],
    ["Repayment term",`${loan.term_months||"—"} months`],
    ["Loan purpose",loan.purpose?escapeHtml(loan.purpose):"Not provided"],
    ["Security offered",escapeHtml(loanSecurityLabel(security))],
    ["Loan policy accepted",policyAccepted?`<span class="status active">Accepted</span>`:`<span class="status pending">Not recorded</span>`],
    ["Policy reference",escapeHtml(loan.policy_reference||"—")],
    ["Overdue penalty declaration",overdueAccepted?`<span class="status active">Accepted</span>`:`<span class="status pending">Not recorded</span>`],
    ["Savings at application",money(loan.savings_at_application||0)]
  ];
  const collateral=isCollateral?`
    <h3 class="loan-section-title">Collateral details</h3>
    <div class="loan-application-grid">
      <div><span>Description</span><strong>${escapeHtml(loan.collateral_description||"Not provided")}</strong></div>
      <div><span>Estimated value</span><strong>${money(loan.collateral_value||0)}</strong></div>
      <div><span>Owner</span><strong>${escapeHtml(loan.collateral_owner||"—")}</strong></div>
      <div><span>Owner phone</span><strong>${escapeHtml(loan.collateral_owner_phone||"—")}</strong></div>
      <div><span>Owner consent</span><strong>${collateralConsent?`<span class="status active">Consent given</span>`:`<span class="status pending">Not recorded</span>`}</strong></div>
    </div>`:"";
  const document=docs.length?`<div class="notice"><div>${icons.file}</div><div><strong>Supporting documents (${docs.length})</strong>
    <div class="loan-doc-list">${docs.map((doc,i)=>{
      const url=doc.url||`/api/loans/${loan.id}/supporting-document?index=${i+1}`;
      const name=doc.originalName||`Document ${i+1}`;
      return `<p><button type="button" class="button secondary" data-secure-preview="${escapeHtml(url)}" data-preview-title="${escapeHtml(name)}">${icons.eye} ${escapeHtml(name)}</button></p>`;
    }).join("")}</div>
  </div></div>`:"";
  return `<h3 class="loan-section-title">Member application</h3>
    <div class="loan-application-grid">${rows.map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join("")}</div>
    ${collateral}${document}`;
}
function loanScheduleTimelineRows(details) {
  const schedules=details.schedule||[],payments=details.repayments||[],penalties=details.penaltyEvents||[];
  const dateKey=value=>{
    if(!value)return "";
    if(typeof value==="string"&&/^\d{4}-\d{2}-\d{2}/.test(value))return value.slice(0,10);
    const date=new Date(value);
    return Number.isNaN(date.getTime())?"":date.toLocaleDateString("en-CA",{timeZone:"Africa/Kampala"});
  };
  const dateLabel=value=>{
    const key=dateKey(value);return key?new Date(`${key}T12:00:00`).toLocaleDateString("en-GB"):"—";
  };
  const paymentsBySchedule=new Map();
  if(schedules.length===1){paymentsBySchedule.set(Number(schedules[0].scheduleId),payments);}
  else{
    let cursor=0;
    schedules.forEach(row=>{
      const target=Number(row.paidAmount||0);
      if(target<=0||cursor>=payments.length)return;
      const assigned=[];let total=0;
      while(cursor<payments.length&&(assigned.length===0||total+0.005<target)){
        const payment=payments[cursor++];assigned.push(payment);total+=Number(payment.amount||0);
      }
      paymentsBySchedule.set(Number(row.scheduleId),assigned);
    });
  }
  return schedules.flatMap(row=>{
    const principal=Number(row.principal||0),interest=Number(row.interest||0);
    const emi=Math.round((principal+interest)*100)/100;
    const scheduleId=Number(row.scheduleId);
    const events=[
      ...penalties.filter(event=>Number(event.scheduleId)===scheduleId).map(event=>({kind:"penalty",date:dateKey(event.assessedDate),amount:Number(event.amount||0),wholePrincipalBasis:String(event.reason||"").startsWith("Post-maturity")})),
      ...(paymentsBySchedule.get(scheduleId)||[]).map(payment=>({kind:"payment",date:dateKey(payment.createdAt),amount:Number(payment.amount||0)})),
    ].filter(event=>event.date).sort((a,b)=>a.date.localeCompare(b.date)||(a.kind===b.kind?0:a.kind==="penalty"?-1:1));
    const rows=[`<tr class="${row.status==="overdue"?"is-overdue":row.status==="due"?"is-due":""}"><td>${row.installment}</td><td>${dateLabel(row.dueDate)}</td><td>—</td><td>${money(row.openingBalance)}</td><td>${money(principal)}</td><td>${money(interest)}</td><td>—</td><td class="cell-main">${money(emi)}</td><td>${money(emi)}</td><td>—</td><td>—</td><td>${status(row.status)}</td></tr>`];
    let outstanding=emi;
    for(const event of events){
      if(event.kind==="penalty"){
        const due=Math.round((outstanding+event.amount)*100)/100;outstanding=due;
        rows.push(`<tr><td></td><td>${dateLabel(event.date)}${event.wholePrincipalBasis?`<br><small>5% of whole remaining principal</small>`:""}</td><td>—</td><td></td><td></td><td></td><td class="penalty-cell">${money(event.amount)}</td><td class="cell-main">${money(due)}</td><td>${money(outstanding)}</td><td>—</td><td>—</td><td>${status("overdue")}</td></tr>`);
      }else{
        const due=outstanding,paid=event.amount;
        outstanding=Math.round(Math.max(0,due-paid)*100)/100;
        const surplus=Math.round(Math.max(0,paid-due)*100)/100;
        rows.push(`<tr><td></td><td>—</td><td>${dateLabel(event.date)}</td><td></td><td></td><td></td><td>—</td><td class="cell-main">${money(due)}</td><td>${money(outstanding)}</td><td>${money(paid)}</td><td>${surplus?money(surplus):"—"}</td><td>${status("paid")}</td></tr>`);
      }
    }
    return rows;
  }).join("");
}

async function openLoanDetails(referenceOrId) {
  const key=String(referenceOrId||"");
  let loanId=null;
  if(/^\d+$/.test(key))loanId=key;
  else {
    const fromBootstrap=(state.loans||[]).find(item=>item.id===key||item.reference===key);
    const fromCredits=(state.credits?.loans||[]).find(item=>item.reference===key||String(item.id)===key);
    const fromExec=[...(state.executive?.approvals||[]),...(state.executive?.approvalHistory||[])]
      .find(item=>item.recordType==="loan"&&(item.reference===key||String(item.loanId)===key||String(item.id)===key));
    loanId=fromBootstrap?.databaseId||fromCredits?.id||fromExec?.loanId||fromExec?.id||null;
  }
  if(!loanId)return toast("Loan details are unavailable.");
  try {
    const details=await api(`/api/loans/${loanId}/details`);
    const loan=details.loan;
    const creditsQueue=details.approvalQueues?.credits;
    const executiveQueue=details.approvalQueues?.executive;
    const directShortcut=details.events.some(event=>event.action==="shortcut-authorized");
    closeModal();
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal loan-detail-modal"><div class="modal-head"><div><h2>${escapeHtml(loan.reference)} - ${escapeHtml(loan.product)}</h2><p>${escapeHtml(loan.member)} · ${loan.term_months} months · ${status(loan.status)}</p></div><button class="modal-close" data-close>${icons.x}</button></div>
      <div class="form">
      <div class="loan-detail-summary">
        <div><span>Applied amount</span><strong>${money(loan.amount)}</strong></div>
        <div><span>Outstanding</span><strong>${money(loan.balance)}</strong></div>
        <div><span>Processing fee</span><strong>${money(loan.processing_fee||0)}</strong></div>
      </div>
      ${loan.eligibility_result?`<div class="notice">${icons.shield}<div><strong>Eligibility</strong><p>${escapeHtml(loan.eligibility_result)}</p></div></div>`:""}
      ${loanApplicationDetailsHtml(loan,details.supportingDocuments||[])}
      <h3 class="loan-section-title">Guarantors</h3>
      <div class="loan-guarantors">${details.guarantors.length?details.guarantors.map(g=>`<div class="setting-row"><div class="chat-avatar">${initials(g.name)}</div><div class="setting-copy"><strong>${escapeHtml(g.name)}</strong><span>${escapeHtml(g.memberNumber||"")}${g.note?` · ${escapeHtml(g.note)}`:""}</span></div>${status(g.status)}</div>`).join(""):`<p class="page-subtitle">${String(loan.security_type||"").toLowerCase()==="collateral"?"No guarantors — collateral security was offered.":"No guarantors recorded."}</p>`}</div>
      <h3 class="loan-section-title">Full approval process</h3>
      <div class="workflow-timeline">${details.events.length?details.events.map(event=>`<div class="workflow-event"><i></i><div><strong>${workflowLabel(event.stage,event.action)}</strong><span>${escapeHtml(event.actor)} · ${new Date(event.createdAt).toLocaleString()}</span>${event.comment?`<p>${escapeHtml(event.comment)}</p>`:""}</div></div>`).join(""):`<p class="page-subtitle">No workflow events recorded yet.</p>`}</div>
      <h3 class="loan-section-title">Credit Committee</h3>
      ${directShortcut?`<p class="page-subtitle"><strong>Approved via direct shortcut.</strong> The event above identifies the submitting staff member; individual committee votes were not recorded.</p>`:loanApprovalQueue({approvalProgress:creditsQueue})||`<p class="page-subtitle">Credit Committee queue not started.</p>`}
      <h3 class="loan-section-title">Executive Committee</h3>
      ${directShortcut?`<p class="page-subtitle"><strong>Approved via direct shortcut.</strong> The event above identifies the submitting staff member; individual committee votes were not recorded.</p>`:loanApprovalQueue({approvalProgress:executiveQueue})||`<p class="page-subtitle">Executive Committee queue not started.</p>`}
      ${details.canCurrentUserDecide?.executive?`<div class="form-actions loan-decision-actions"><button type="button" class="button primary" data-exec-loan-decision="${loan.id}" data-decision="authorize">Approve loan</button><button type="button" class="button secondary" data-exec-loan-decision="${loan.id}" data-decision="return">Request information</button><button type="button" class="button secondary" data-exec-loan-decision="${loan.id}" data-decision="reject">Reject</button></div>`:""}
      ${details.canCurrentUserDecide?.credits&&["officer-review","pending","review","correction","committee-review"].includes(loan.status)?`<div class="form-actions loan-decision-actions"><button type="button" class="button primary" data-credits-loan="${loan.id}" data-credit-decision="approve">Approve (Credits)</button><button type="button" class="button secondary" data-credits-loan="${loan.id}" data-credit-decision="return">Request information</button><button type="button" class="button secondary" data-credits-loan="${loan.id}" data-credit-decision="reject">Reject</button></div>`:""}
      ${details.disbursement?`<h3 class="loan-section-title">Disbursement</h3><div class="notice ${details.disbursement.status==="disbursed"?"":"warning"}">${icons.wallet}<div><strong>${money(details.disbursement.amount)} · ${escapeHtml(details.disbursement.status)}</strong><p>${escapeHtml(disbursementMethodLine(details.disbursement))}${details.disbursement.transactionReference?` · ${escapeHtml(details.disbursement.transactionReference)}`:""}</p>${details.disbursement.status==="disbursed"?`<p>Processing fee ${money(loan.processing_fee||0)} · ${escapeHtml(disbursementNetLabel(details.disbursement.method))} ${money(Math.max(0,Number(details.disbursement.amount||loan.amount||0)-Number(loan.processing_fee||0)))}</p>`:`<p>Credits Officer must choose Cash, Mobile Money, or Bank transfer before paying the member.</p>`}</div></div>`:""}
      ${details.schedule.length?`<h3 class="loan-section-title">Repayment schedule</h3><p class="page-subtitle" style="margin:-4px 0 10px">Installment dues, payment dates and each monthly penalty are shown in date order. Extra payment surplus reduces later principal and interest.</p><div class="table-scroll repayment-scroll"><table class="loan-schedule-table"><thead><tr><th>#</th><th>Due / penalty date</th><th>Paid date</th><th>Opening</th><th>Principal</th><th>Interest</th><th>Penalty</th><th>Due</th><th>Outstanding</th><th>Paid amount</th><th>Surplus</th><th>Status</th></tr></thead><tbody>${loanScheduleTimelineRows(details)}</tbody></table></div>`:""}
      <div class="form-actions"><button class="button primary" data-close-2>Done</button></div></div></div></div>`);
    document.querySelector("[data-close]").onclick=closeModal;document.querySelector("[data-close-2]").onclick=closeModal;
    document.querySelectorAll("#modal-backdrop [data-exec-loan-decision]").forEach(el=>el.addEventListener("click",async()=>{closeModal();await executiveLoanDecision(el.dataset.execLoanDecision,el.dataset.decision);}));
    document.querySelectorAll("#modal-backdrop [data-credits-loan]").forEach(el=>el.addEventListener("click",async()=>{closeModal();await creditsLoanDecision(el.dataset.creditsLoan,el.dataset.creditDecision);}));
    document.querySelectorAll("#modal-backdrop [data-secure-preview]").forEach(el=>el.addEventListener("click",event=>{
      event.preventDefault();
      openSecureContentViewer(el.dataset.securePreview,el.dataset.previewTitle||"Supporting document",{replaceModal:false});
    }));
  } catch(error){toast(error.message);}
}
function workflowLabel(stage,action) {
  const labels={"application":"Application submitted","guarantor-consent":"Guarantor response","officer-review":"Loans officer review","committee-review":"Credit committee decision","executive-authorization":"Executive authorization","disbursement":"Funds disbursed","completion":"Loan completion"};
  const actions={"advisory-reject":"advisory rejection (loan continues)","reject":"rejection","approve":"approval","return":"returned for information","submitted":"submitted","accepted":"accepted","rejected":"rejected","shortcut-authorized":"approved via direct disbursement shortcut (individual committee votes not recorded)","rounding-complete":"completed with a rounding waiver"};
  return `${labels[stage]||stage.replaceAll("-"," ")} - ${actions[action]||action}`;
}

function detailModal(title,subtitle,rows) {
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close>${icons.x}</button></div><div class="form">${rows.map(([a,b])=>`<div class="setting-row"><div class="setting-copy"><span>${a}</span><strong style="margin-top:3px">${b}</strong></div></div>`).join("")}<div class="form-actions"><button class="button primary" data-close-2>Done</button></div></div></div></div>`);
  document.querySelector("[data-close]").onclick=closeModal; document.querySelector("[data-close-2]").onclick=closeModal;
}
function downloadCsv(name) {
  const csv=["Kasangati G40 Kwagalana Export","Generated,27 July 2026",`Module,${state.page}`,"","Reference,Member,Type,Amount,Status",...state.transactions.map(t=>`${t.id},${t.member},${t.type},${t.amount},${t.status}`)].join("\n");
  const link=document.createElement("a"); link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); link.download=`${String(name).toLowerCase().replace(/\s+/g,"-")}.csv`; link.click(); URL.revokeObjectURL(link.href); toast("Your CSV export has been downloaded.");
}
function downloadReport(type) {
  const link=document.createElement("a");
  link.href=`/api/reports/${type}.csv`;
  link.download=`${type}-report.csv`;
  document.body.appendChild(link); link.click(); link.remove();
  toast("Secure report export started.");
}
async function changeUserStatus(element) {
  try {
    await api(`/api/users/${element.dataset.userStatus}/status`,{method:"PATCH",body:JSON.stringify({active:element.dataset.active==="1"})});
    const result=await api("/api/users"); applyUsersApiResult(result); render(); toast("User account status updated.");
  } catch(error) { toast(error.message); }
}
async function resetUserPassword(id) {
  const user=(state.users||[]).find(u=>String(u.id)===String(id));
  if(!user)return toast("User account not found.");
  const temporary=await promptDialog("Enter a strong temporary password, or leave blank to generate one automatically:","");
  if(temporary===null)return;
  try {
    const result=await api(`/api/users/${id}/reset-password`,{method:"POST",body:JSON.stringify(temporary?{password:temporary}:{})});
    closeModal();
    document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="modal-backdrop"><div class="modal"><div class="modal-head"><div><h2>Temporary password issued</h2><p>${escapeHtml(user.fullName)} - ${escapeHtml(user.email)}</p></div><button class="modal-close" data-close-modal>${icons.x}</button></div><div class="bio-password-result"><p>Give this password securely to the user. It is shown only now and must be changed at the next sign-in.</p><code>${escapeHtml(result.temporaryPassword)}</code><button class="button primary" data-close-modal>Done</button></div></div></div>`);
    document.querySelectorAll("#modal-backdrop [data-close-modal]").forEach(x=>x.addEventListener("click",closeModal));
  } catch(error) { toast(error.message); }
}
async function deleteSystemUser(id){
  const user=(state.users||[]).find(u=>String(u.id)===String(id));
  if(!user)return toast("User account not found.");
  const reason=await promptDialog(`Why is ${user.fullName}'s login account being deleted?`,"");
  if(reason===null)return;
  if(reason.trim().length<5)return toast("Enter a clear deletion reason.");
  if(!await confirmDialog(`Delete login account for ${user.fullName} (${user.email})?\n\nThey will no longer be able to sign in. Member financial records are kept.`))return;
  try{
    await api(`/api/users/${id}`,{method:"DELETE",body:JSON.stringify({reason:reason.trim()})});
    const result=await api("/api/users"); applyUsersApiResult(result); render();
    toast(`${user.fullName}'s login account was deleted.`);
  }catch(error){toast(error.message);}
}
async function verifyTransaction(id) {
  try {
    await api(`/api/transactions/${id}/verify`,{method:"POST",body:"{}"});
    await refreshData(); render(); toast("Transaction verified and member balance updated.");
  } catch(error) { toast(error.message); }
}
function toast(message) {
  const root=document.getElementById("toast-root"); const el=document.createElement("div"); el.className="toast"; el.innerHTML=`${icons.check}<span>${message}</span>`; root.appendChild(el); setTimeout(()=>el.remove(),3500);
}

init();
window.addEventListener("popstate",onBrowserBack);

document.addEventListener("click",event=>{
  const close=event.target.closest("[data-close-modal]");
  if(close){event.preventDefault();closeModal();return;}
  const supervisory=event.target.closest("[data-supervisory-quick]");
  if(supervisory){event.preventDefault();const action=supervisory.dataset.supervisoryQuick;closeModal();window.DepartmentUi?.quick?.supervisory?.(action);}
});





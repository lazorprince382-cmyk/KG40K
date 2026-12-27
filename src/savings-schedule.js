"use strict";
/**
 * Monthly savings schedule shared by the member dashboard and the monthly welfare charge.
 * Every member is expected to hold the benchmark (UGX 9,900,000 in savings) at the end of
 * October 2026 (UGX 9,100,000 at the end of August: UGX 400,000 savings a month). Every month
 * after that adds UGX 400,000 savings. Welfare is recorded separately and is not part of this
 * savings expected line. Surplus covers one month per UGX 400,000. Members who join after the
 * benchmark month owe UGX 400,000 savings from their join month.
 */
const { query } = require("./db");

const DEFAULT_BENCHMARK_AMOUNT = 9900000;
const DEFAULT_BENCHMARK_DATE = "2026-10-31";

const monthIndex = (value) => {
  const [year, month] = String(value).split("-").map(Number);
  return year * 12 + (month - 1);
};
const monthKey = (index) => `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
const monthLabel = (index) => new Date(Date.UTC(Math.floor(index / 12), index % 12, 1))
  .toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

async function loadScheduleSettings(runner = { query }) {
  const rows = (await runner.query(`SELECT key, value FROM settings WHERE key = ANY($1::text[])`, [[
    "savingsBenchmarkAmount", "savingsBenchmarkDate", "monthlyCombinedContribution", "monthlyWelfareContribution",
  ]])).rows;
  const setting = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  const benchmarkDate = /^\d{4}-\d{2}-\d{2}$/.test(String(setting.savingsBenchmarkDate || ""))
    ? setting.savingsBenchmarkDate : DEFAULT_BENCHMARK_DATE;
  const months = (await runner.query(`SELECT
      to_char((CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date,'YYYY-MM') AS current,
      (SELECT to_char(starts_on,'YYYY-MM') FROM member_financial_year_policies
        WHERE status='active' AND (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date BETWEEN starts_on AND ends_on
        ORDER BY starts_on DESC LIMIT 1) AS "yearStart",
      (SELECT to_char(ends_on,'YYYY-MM') FROM member_financial_year_policies
        WHERE status='active' AND (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date BETWEEN starts_on AND ends_on
        ORDER BY starts_on DESC LIMIT 1) AS "yearEnd"`)).rows[0];
  const welfareAmount = Number(setting.monthlyWelfareContribution || 25000);
  const combined = Number(setting.monthlyCombinedContribution || 425000);
  const welfare = Number.isFinite(welfareAmount) && welfareAmount > 0 ? welfareAmount : 25000;
  const savingsPerMonth = combined > welfare ? combined - welfare : 400000;
  return {
    benchmarkAmount: Number(setting.savingsBenchmarkAmount || DEFAULT_BENCHMARK_AMOUNT),
    benchmarkDate,
    benchmarkMonth: monthIndex(benchmarkDate),
    monthlyTarget: savingsPerMonth,
    savingsPerMonth,
    combinedMonthly: combined,
    welfareAmount: welfare,
    currentMonth: monthIndex(months.current),
    yearStartMonth: monthIndex(months.yearStart || "2026-07"),
    yearEndMonth: monthIndex(months.yearEnd || "2027-06"),
  };
}

/** Savings a member should hold by the end of `month`. After October 2026 this grows by 400,000 a month, not 425,000. */
function expectedAtEndOf(settings, joinMonth, month) {
  const joinedThisYear = joinMonth !== null && joinMonth > settings.benchmarkMonth;
  const savingsPerMonth = Number(settings.savingsPerMonth || Math.max(0, settings.monthlyTarget - (settings.welfareAmount || 0)) || 400000);
  const expected = joinedThisYear
    ? savingsPerMonth * Math.max(0, month - joinMonth + 1)
    : month <= settings.benchmarkMonth
      ? settings.benchmarkAmount - savingsPerMonth * (settings.benchmarkMonth - month)
      : settings.benchmarkAmount + savingsPerMonth * (month - settings.benchmarkMonth);
  return Math.max(0, expected);
}

/** Welfare charged since the benchmark still counts toward the member's monthly contribution. */
const WELFARE_SINCE_BENCHMARK_SQL = `COALESCE((SELECT SUM(c.amount) FROM welfare_contributions c
  WHERE c.member_id=m.id AND c.status IN ('verified','completed','recorded') AND c.amount>0
    AND c.contribution_type NOT ILIKE '%standing%' AND COALESCE(c.reference,'') NOT LIKE 'WEL-STANDING-%'
    AND c.contribution_date > $1::date),0)::float`;

function buildSchedule(settings, { savings, welfareSinceBenchmark, joinMonth }) {
  const { currentMonth, yearStartMonth, yearEndMonth, benchmarkMonth, monthlyTarget, benchmarkAmount } = settings;
  const joinedThisYear = joinMonth !== null && (joinMonth > benchmarkMonth || joinMonth >= yearStartMonth);
  const contributed = Number(savings || 0);
  void welfareSinceBenchmark;
  const requiredByMonthEnd = expectedAtEndOf(settings, joinMonth, currentMonth);
  const variance = contributed - requiredByMonthEnd;
  const joinedDuringYear = joinMonth !== null && joinMonth >= yearStartMonth;
  const yearStartBenchmark = joinedDuringYear ? 0 : expectedAtEndOf(settings, joinMonth, yearStartMonth - 1);
  const fyAnchor = joinedDuringYear ? joinMonth : yearStartMonth;
  const yearEndTarget = joinedDuringYear
    ? monthlyTarget * Math.max(0, yearEndMonth - fyAnchor + 1)
    : expectedAtEndOf(settings, joinMonth, yearEndMonth);
  const monthsCoveredAhead = variance > 0 && monthlyTarget > 0 ? Math.floor((variance + 0.5) / monthlyTarget) : 0;
  const nextPaymentMonth = variance < -0.5 ? currentMonth : currentMonth + monthsCoveredAhead + 1;
  const nextPaymentAmount = variance < -0.5
    ? -variance
    : Math.max(0, monthlyTarget - (variance - monthsCoveredAhead * monthlyTarget));
  const fyMonthsDue = Math.max(0, currentMonth - fyAnchor + 1);
  const fyExpectedToDate = joinedDuringYear
    ? monthlyTarget * fyMonthsDue
    : Math.max(0, requiredByMonthEnd - yearStartBenchmark);
  const fyPaid = Math.max(0, contributed - yearStartBenchmark);
  const fyShortBy = Math.max(0, fyExpectedToDate - fyPaid);
  return {
    benchmarkAmount,
    benchmarkLabel: `end of ${monthLabel(benchmarkMonth)}`,
    joinedThisYear,
    joinLabel: joinMonth !== null ? monthLabel(joinMonth) : null,
    monthLabel: monthLabel(currentMonth),
    monthlyTarget,
    savingsBalance: contributed,
    requiredByMonthEnd,
    shortBy: Math.max(0, -variance),
    surplus: Math.max(0, variance),
    yearEndLabel: monthLabel(yearEndMonth),
    yearEndTarget,
    remainingToYearEnd: Math.max(0, yearEndTarget - contributed),
    monthsLeftInYear: Math.max(0, yearEndMonth - currentMonth + 1),
    savingsPaidTowardYear: fyPaid,
    fyExpectedToDate,
    fyShortBy,
    fyMonthsDue,
    monthsCoveredAhead,
    coveredThroughLabel: monthsCoveredAhead > 0 ? monthLabel(currentMonth + monthsCoveredAhead) : null,
    nextPaymentLabel: monthLabel(nextPaymentMonth),
    nextPaymentAmount: Math.round(nextPaymentAmount),
  };
}

async function loadMemberSchedule(memberId, runner = { query }) {
  const settings = await loadScheduleSettings(runner);
  const row = (await runner.query(`SELECT m.savings_balance::float AS savings, to_char(m.joined_at,'YYYY-MM') AS "joinMonth",
      ${WELFARE_SINCE_BENCHMARK_SQL} AS "welfareSinceBenchmark"
    FROM members m WHERE m.id=$2`, [settings.benchmarkDate, memberId])).rows[0];
  if (!row) return null;
  return buildSchedule(settings, {
    savings: row.savings,
    welfareSinceBenchmark: row.welfareSinceBenchmark,
    joinMonth: row.joinMonth ? monthIndex(row.joinMonth) : null,
  });
}

/**
 * When a member's savings already cover the whole current month, take that month's
 * welfare from their savings so they are not skipped for making no new deposit.
 */
function isVicentName(name) {
  return /vicent|vincent/i.test(name || "") && /gumisiriza/i.test(name || "");
}

async function chargeWelfareFromCoveredSavings(client) {
  const today = (await client.query(`SELECT
    (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date AS day,
    EXTRACT(DAY FROM (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date)::int AS dayOfMonth`)).rows[0];
  if (Number(today?.dayOfMonth) !== 1) return [];
  const settings = await loadScheduleSettings(client);
  const period = monthKey(settings.currentMonth);
  const monthlyWelfare = 25000;
  const recorder = (await client.query(`SELECT id FROM users WHERE active=true
    ORDER BY CASE role WHEN 'Finance Officer' THEN 1 WHEN 'System Admin' THEN 2 WHEN 'Welfare Officer' THEN 3 ELSE 4 END, id LIMIT 1`)).rows[0];
  if (!recorder) return [];
  const candidates = (await client.query(`SELECT m.id, m.full_name AS name, m.savings_balance::float AS savings,
      to_char(m.joined_at,'YYYY-MM') AS "joinMonth", ${WELFARE_SINCE_BENCHMARK_SQL} AS "welfareSinceBenchmark"
    FROM members m
    WHERE m.deleted_at IS NULL AND m.status='active'
      AND NOT EXISTS (SELECT 1 FROM welfare_contributions c
        WHERE c.member_id=m.id AND c.status IN ('verified','completed','recorded') AND c.amount>0
          AND c.contribution_type NOT ILIKE '%standing%' AND COALESCE(c.reference,'') NOT LIKE 'WEL-STANDING-%'
          AND (c.period=$2 OR to_char(c.contribution_date,'YYYY-MM')=$2))
    FOR UPDATE OF m`, [settings.benchmarkDate, period])).rows;
  const charged = [];
  for (const member of candidates) {
    if (Number(member.savings) < monthlyWelfare) continue;
    const reference = `WCON-AUTO-${period}-${member.id}`;
    await client.query("SAVEPOINT auto_welfare");
    try {
      await client.query(`INSERT INTO welfare_contributions
        (reference,member_id,contribution_type,period,expected_amount,amount,payment_method,receipt_number,status,
         contribution_date,recorded_by,verified_by,verified_at,verification_comment)
        VALUES ($1,$2,'Monthly Welfare Contribution',$3,$4,$4,'Savings surplus',$5,'verified',
          (CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date,$6,$6,NOW(),$7)`,
        [reference, member.id, period, monthlyWelfare, `WRCPT-AUTO-${period}-${member.id}`, recorder.id,
          `Taken automatically from savings at the start of ${monthLabel(settings.currentMonth)} so a later 425,000 deposit stays in savings`]);
      await client.query("UPDATE members SET savings_balance=savings_balance-$1 WHERE id=$2", [monthlyWelfare, member.id]);
      await client.query(`INSERT INTO settings (key,value) VALUES ('welfareFundBalance',$1)
        ON CONFLICT (key) DO UPDATE SET value=(COALESCE(NULLIF(settings.value,''),'0')::numeric+$2)::text, updated_at=NOW()`,
        [String(monthlyWelfare), monthlyWelfare]);
      await client.query("RELEASE SAVEPOINT auto_welfare");
      charged.push({ memberId: member.id, name: member.name, period, amount: monthlyWelfare });
    } catch (error) {
      await client.query("ROLLBACK TO SAVEPOINT auto_welfare");
      if (error.code !== "23505") throw error;
    }
  }
  return charged;
}

function previousMonthKey(currentYYYYMM) {
  const i = monthIndex(currentYYYYMM) - 1;
  return monthKey(i);
}

async function catchUpWelfareFromSavings(client) {
  const settings = await loadScheduleSettings(client);
  const kampala = (await client.query(`SELECT to_char((CURRENT_TIMESTAMP AT TIME ZONE 'Africa/Kampala')::date,'YYYY-MM') AS current`)).rows[0];
  const through = previousMonthKey(kampala.current);
  const throughIndex = monthIndex(through);
  const recorder = (await client.query(`SELECT id FROM users WHERE active=true
    ORDER BY CASE role WHEN 'Finance Officer' THEN 1 WHEN 'System Admin' THEN 2 WHEN 'Welfare Officer' THEN 3 ELSE 4 END, id LIMIT 1`)).rows[0];
  if (!recorder) return [];
  const members = (await client.query(`SELECT m.id, m.full_name AS name, m.savings_balance::float AS savings,
      to_char(GREATEST(m.joined_at,'2024-06-01'::date),'YYYY-MM') AS "startMonth"
    FROM members m
    WHERE m.deleted_at IS NULL AND m.status='active'
    FOR UPDATE OF m`)).rows;
  const posted = [];
  for (const member of members) {
    const start = monthIndex(isVicentName(member.name) ? "2026-07" : (member.startMonth || "2024-06"));
    const standingCover = Number((await client.query(`SELECT COALESCE(SUM(amount),0)::float AS paid FROM welfare_contributions
      WHERE member_id=$1 AND status IN ('verified','completed','recorded') AND amount>0
        AND (contribution_type ILIKE '%standing%' OR COALESCE(reference,'') LIKE 'WEL-STANDING-%')`,
      [member.id])).rows[0]?.paid || 0);
    const standingMonths = Math.floor((standingCover + 0.5) / settings.welfareAmount);
    for (let i = start; i <= throughIndex; i++) {
      const period = monthKey(i);
      if ((i - start) < standingMonths) continue;
      const monthPaid = Number((await client.query(`SELECT COALESCE(SUM(amount),0)::float AS paid FROM welfare_contributions
        WHERE member_id=$1 AND status IN ('verified','completed','recorded') AND amount>0
          AND contribution_type NOT ILIKE '%standing%' AND COALESCE(reference,'') NOT LIKE 'WEL-STANDING-%'
          AND (period=$2 OR to_char(contribution_date,'YYYY-MM')=$2)`, [member.id, period])).rows[0]?.paid || 0);
      if (monthPaid + 0.5 >= settings.welfareAmount) continue;
      const due = settings.welfareAmount - monthPaid;
      const take = Math.min(due, Number(member.savings || 0));
      if (take < 1) continue;
      const reference = `WCON-CATCHUP-${period}-${member.id}`;
      await client.query("SAVEPOINT welfare_catchup");
      try {
        await client.query(`INSERT INTO welfare_contributions
          (reference,member_id,contribution_type,period,expected_amount,amount,payment_method,receipt_number,status,
           contribution_date,recorded_by,verified_by,verified_at,verification_comment)
          VALUES ($1,$2,'Monthly Welfare Contribution',$3,$4,$5,'Savings catch-up',$6,'verified',
            (date_trunc('month',$7::date)+INTERVAL '1 month - 1 day')::date,$8,$8,NOW(),$9)`,
          [reference, member.id, period, settings.welfareAmount, take, `WRCPT-CATCHUP-${period}-${member.id}`,
            `${period}-01`, recorder.id,
            `Catch-up from savings so welfare standing is current through ${monthLabel(throughIndex)}`]);
        await client.query("UPDATE members SET savings_balance=savings_balance-$1 WHERE id=$2", [take, member.id]);
        member.savings = Number(member.savings) - take;
        await client.query(`INSERT INTO settings (key,value) VALUES ('welfareFundBalance',$1)
          ON CONFLICT (key) DO UPDATE SET value=(COALESCE(NULLIF(settings.value,''),'0')::numeric+$2)::text, updated_at=NOW()`,
          [String(take), take]);
        await client.query("RELEASE SAVEPOINT welfare_catchup");
        posted.push({ memberId: member.id, name: member.name, period, amount: take });
      } catch (error) {
        await client.query("ROLLBACK TO SAVEPOINT welfare_catchup");
        if (error.code !== "23505") throw error;
      }
    }
  }
  return posted;
}

module.exports = {
  monthIndex,
  monthLabel,
  monthKey,
  loadScheduleSettings,
  expectedAtEndOf,
  buildSchedule,
  loadMemberSchedule,
  chargeWelfareFromCoveredSavings,
};

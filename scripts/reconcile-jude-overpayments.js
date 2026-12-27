"use strict";

const fs=require("fs");
const path=require("path");
const {Pool}=require("pg");
const {requireDatabaseUrl}=require("./lib/load-database-url");

const projectRoot=path.resolve(__dirname,"..");
const databaseUrl=requireDatabaseUrl(projectRoot);
const sqlPaths=[
  path.join(projectRoot,"database","maintenance","reconcile-jude-overpayments.sql"),
  path.join(projectRoot,"database","maintenance","reconcile-jude-penalty-total.sql"),
];
const sqlFiles=sqlPaths.map(sqlPath=>fs.readFileSync(sqlPath,"utf8").replace(/\r\n/g,"\n").replace(/\r/g,"\n"));
const pool=new Pool({
  connectionString:databaseUrl,
  max:1,
  connectionTimeoutMillis:12000,
  ssl:/railway|proxy|rlwy|neon|render/i.test(databaseUrl)&&!/127\.0\.0\.1|localhost/i.test(databaseUrl)
    ?{rejectUnauthorized:false}:undefined,
});

async function main(){
  const client=await pool.connect();
  try{
    await client.query("BEGIN");
    for(const sql of sqlFiles)await client.query(sql);
    await client.query("COMMIT");
    console.log("Jude overpayment and UGX 1,759,958 penalty reconciliation completed (or was already applied).");
  }catch(error){
    await client.query("ROLLBACK");
    throw error;
  }finally{
    client.release();
    await pool.end();
  }
}

main().catch(error=>{
  console.error("Jude reconciliation failed; transaction rolled back.");
  console.error(error.message);
  process.exitCode=1;
});

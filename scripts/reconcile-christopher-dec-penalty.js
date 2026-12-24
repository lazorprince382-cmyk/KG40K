"use strict";

const fs=require("fs");
const path=require("path");
const {Pool}=require("pg");
const {requireDatabaseUrl}=require("./lib/load-database-url");

const projectRoot=path.resolve(__dirname,"..");
const databaseUrl=requireDatabaseUrl(projectRoot);
const sql=fs.readFileSync(path.join(projectRoot,"database","maintenance","reconcile-christopher-dec-penalty.sql"),"utf8");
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
    await client.query(sql);
    await client.query("COMMIT");
    console.log("Christopher December reducing-principal penalty reconciled (or already applied).");
  }catch(error){
    await client.query("ROLLBACK");
    throw error;
  }finally{
    client.release();
    await pool.end();
  }
}

main().catch(error=>{
  console.error("Christopher penalty reconciliation failed; transaction rolled back.");
  console.error(error.message);
  process.exitCode=1;
});

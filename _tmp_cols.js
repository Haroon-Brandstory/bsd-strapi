const fs = require("fs");
const { Client } = require("pg");
function parseEnv(p){const o={};for(const line of fs.readFileSync(p,"utf8").split(/\r?\n/)){const m=line.match(/^([A-Za-z0-9_]+)=(.*)$/);if(!m)continue;let v=m[2].trim();if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);o[m[1]]=v;}return o;}
(async()=>{
  const env=parseEnv("C:/Projects/bsd-strapi/.env");
  const c=new Client({host:env.DATABASE_HOST||"127.0.0.1",port:Number(env.DATABASE_PORT||5432),user:env.DATABASE_USERNAME,password:env.DATABASE_PASSWORD,database:env.DATABASE_NAME});
  await c.connect();
  const cols=await c.query("SELECT column_name,data_type FROM information_schema.columns WHERE table_name='components_hash_hash_processes' ORDER BY ordinal_position");
  console.log(cols.rows.map(r=>r.column_name+":"+r.data_type).join("\n"));
  await c.end();
})().catch(e=>{console.error(e);process.exit(1);});

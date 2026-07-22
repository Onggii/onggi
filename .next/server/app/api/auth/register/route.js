"use strict";(()=>{var e={};e.id=2,e.ids=[2],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},2206:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>h,patchFetch:()=>m,requestAsyncStorage:()=>p,routeModule:()=>T,serverHooks:()=>g,staticGenerationAsyncStorage:()=>c});var s={};t.r(s),t.d(s,{POST:()=>d});var n=t(9303),i=t(8716),a=t(670),u=t(7070),o=t(4191),l=t.n(o),E=t(7999);async function d(e){try{l().initDb();let r=await e.json(),t=(r.user_id||"").trim(),s=r.password||"",n=(r.nickname||"").trim()||null;if(!t||!s)return u.NextResponse.json({error:"아이디와 비밀번호를 입력해주세요."},{status:400});if(t.length<4)return u.NextResponse.json({error:"아이디는 4자 이상이어야 해요."},{status:400});if(s.length<4)return u.NextResponse.json({error:"비밀번호는 4자 이상이어야 해요."},{status:400});if(l().prepare("SELECT id FROM users WHERE user_id = ?").get(t))return u.NextResponse.json({error:"이미 사용 중인 아이디예요."},{status:409});let i=(0,E.hashPassword)(s),a=l().prepare("INSERT INTO users (user_id, password_hash, nickname) VALUES (?,?,?)").run(t,i,n),o=(0,E.signUserToken)({id:a.lastInsertRowid,user_id:t,is_admin:0});return u.NextResponse.json({token:o,is_admin:!1,user:{id:a.lastInsertRowid,user_id:t,nickname:n}})}catch(e){return u.NextResponse.json({error:"회원가입에 실패했어요."},{status:500})}}let T=new n.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/auth/register/route",pathname:"/api/auth/register",filename:"route",bundlePath:"app/api/auth/register/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/auth/register/route.js",nextConfigOutput:"",userland:s}),{requestAsyncStorage:p,staticGenerationAsyncStorage:c,serverHooks:g}=T,h="/api/auth/register/route";function m(){return(0,a.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:c})}},7999:(e,r,t)=>{let s=t(1482),n=t(2023),i=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function a(e){return s.sign(e,i,{expiresIn:"30d"})}function u(e){try{return s.verify(e,i)}catch(e){return null}}function o(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return n.hashSync(e,10)},verifyPassword:function(e,r){return n.compareSync(e,r)},signToken:a,signUserToken:function(e){return a({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:u,getTokenFromReq:o,getCurrentUser:function(e){let r=o(e);return r?u(r):null}}},4191:(e,r,t)=>{let s=t(5315),n=t(2048),{DatabaseSync:i}=t(5861),a=s.join(process.cwd(),"data","onggi.db");n.existsSync(s.dirname(a))||n.mkdirSync(s.dirname(a),{recursive:!0});let u=new i(a),o=u.prepare.bind(u);function l(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,s={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return s[e]=r[t-1],e}),named:s}}u.exec("PRAGMA journal_mode = WAL;"),u.exec("PRAGMA foreign_keys = ON;"),e.exports=u,e.exports.prepare=function(e){let r=o(e);return{get(...t){if(0===t.length)return r.get();let{sql:s,named:n}=l(e,t);return o(s).get(n)},all(...t){if(0===t.length)return r.all();let{sql:s,named:n}=l(e,t);return o(s).all(n)},run(...t){if(0===t.length)return r.run();let{sql:s,named:n}=l(e,t);return o(s).run(n)}}},e.exports.initDb=function(){u.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      nickname TEXT,
      is_admin INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS self_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      age INTEGER,
      gender TEXT,
      height REAL,
      weight REAL,
      breakfast_count INTEGER,
      avg_meals REAL,
      under_one_meal_days INTEGER,
      skip_reason TEXT,
      fatigue TEXT,
      dizziness TEXT,
      concentration TEXT,
      weight_loss TEXT,
      menstrual_irregular TEXT,
      eating_guilt TEXT,
      body_image_restrict TEXT,
      purge TEXT,
      exercise_anxiety TEXT,
      level TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `),u.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||u.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),s=r.X(0,[276,644],()=>t(2206));module.exports=s})();
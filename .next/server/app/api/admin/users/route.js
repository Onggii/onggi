"use strict";(()=>{var e={};e.id=628,e.ids=[628],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},5723:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>m,patchFetch:()=>R,requestAsyncStorage:()=>p,routeModule:()=>d,serverHooks:()=>g,staticGenerationAsyncStorage:()=>c});var n={};t.r(n),t.d(n,{DELETE:()=>T});var s=t(9303),i=t(8716),u=t(670),a=t(7070),o=t(4191),E=t.n(o),l=t(7999);async function T(e){let r=(0,l.getCurrentUser)(e);if(!r)return a.NextResponse.json({error:"로그인이 필요해요."},{status:401});if(!r.admin)return a.NextResponse.json({error:"관리자만 접근할 수 있어요."},{status:403});try{E().initDb();let{userId:r}=await e.json();if(!r)return a.NextResponse.json({error:"userId가 필요해요."},{status:400});let t=E().prepare("SELECT * FROM users WHERE id = ?").get(r);if(!t)return a.NextResponse.json({error:"사용자가 없어요."},{status:404});if(t.is_admin)return a.NextResponse.json({error:"관리자 계정은 삭제할 수 없어요."},{status:403});return E().prepare("DELETE FROM users WHERE id = ?").run(r),a.NextResponse.json({ok:!0})}catch(e){return a.NextResponse.json({error:"삭제에 실패했어요."},{status:500})}}let d=new s.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/admin/users/route",pathname:"/api/admin/users",filename:"route",bundlePath:"app/api/admin/users/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/admin/users/route.js",nextConfigOutput:"",userland:n}),{requestAsyncStorage:p,staticGenerationAsyncStorage:c,serverHooks:g}=d,m="/api/admin/users/route";function R(){return(0,u.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:c})}},7999:(e,r,t)=>{let n=t(1482),s=t(2023),i=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function u(e){return n.sign(e,i,{expiresIn:"30d"})}function a(e){try{return n.verify(e,i)}catch(e){return null}}function o(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return s.hashSync(e,10)},verifyPassword:function(e,r){return s.compareSync(e,r)},signToken:u,signUserToken:function(e){return u({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:a,getTokenFromReq:o,getCurrentUser:function(e){let r=o(e);return r?a(r):null}}},4191:(e,r,t)=>{let n=t(5315),s=t(2048),{DatabaseSync:i}=t(5861),u=n.join(process.cwd(),"data","onggi.db");s.existsSync(n.dirname(u))||s.mkdirSync(n.dirname(u),{recursive:!0});let a=new i(u),o=a.prepare.bind(a);function E(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,n={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return n[e]=r[t-1],e}),named:n}}a.exec("PRAGMA journal_mode = WAL;"),a.exec("PRAGMA foreign_keys = ON;"),e.exports=a,e.exports.prepare=function(e){let r=o(e);return{get(...t){if(0===t.length)return r.get();let{sql:n,named:s}=E(e,t);return o(n).get(s)},all(...t){if(0===t.length)return r.all();let{sql:n,named:s}=E(e,t);return o(n).all(s)},run(...t){if(0===t.length)return r.run();let{sql:n,named:s}=E(e,t);return o(n).run(s)}}},e.exports.initDb=function(){a.exec(`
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
  `),a.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||a.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),n=r.X(0,[276,644],()=>t(5723));module.exports=n})();
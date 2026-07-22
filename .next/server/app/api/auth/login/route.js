"use strict";(()=>{var e={};e.id=873,e.ids=[873],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},1517:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>m,patchFetch:()=>h,requestAsyncStorage:()=>p,routeModule:()=>d,serverHooks:()=>g,staticGenerationAsyncStorage:()=>c});var n={};t.r(n),t.d(n,{POST:()=>T});var i=t(9303),s=t(8716),a=t(670),u=t(7070),o=t(4191),l=t.n(o),E=t(7999);async function T(e){try{l().initDb();let r=await e.json(),t=(r.user_id||"").trim(),n=r.password||"";if(!t||!n)return u.NextResponse.json({error:"아이디와 비밀번호를 입력해주세요."},{status:400});let i=l().prepare("SELECT * FROM users WHERE user_id = ?").get(t);if(!i||!(0,E.verifyPassword)(n,i.password_hash))return u.NextResponse.json({error:"아이디 또는 비밀번호가 달라요."},{status:401});let s=(0,E.signUserToken)(i);return u.NextResponse.json({token:s,is_admin:!!i.is_admin,user:{id:i.id,user_id:i.user_id,nickname:i.nickname}})}catch(e){return u.NextResponse.json({error:"로그인에 실패했어요."},{status:500})}}let d=new i.AppRouteRouteModule({definition:{kind:s.x.APP_ROUTE,page:"/api/auth/login/route",pathname:"/api/auth/login",filename:"route",bundlePath:"app/api/auth/login/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/auth/login/route.js",nextConfigOutput:"",userland:n}),{requestAsyncStorage:p,staticGenerationAsyncStorage:c,serverHooks:g}=d,m="/api/auth/login/route";function h(){return(0,a.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:c})}},7999:(e,r,t)=>{let n=t(1482),i=t(2023),s=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function a(e){return n.sign(e,s,{expiresIn:"30d"})}function u(e){try{return n.verify(e,s)}catch(e){return null}}function o(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return i.hashSync(e,10)},verifyPassword:function(e,r){return i.compareSync(e,r)},signToken:a,signUserToken:function(e){return a({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:u,getTokenFromReq:o,getCurrentUser:function(e){let r=o(e);return r?u(r):null}}},4191:(e,r,t)=>{let n=t(5315),i=t(2048),{DatabaseSync:s}=t(5861),a=n.join(process.cwd(),"data","onggi.db");i.existsSync(n.dirname(a))||i.mkdirSync(n.dirname(a),{recursive:!0});let u=new s(a),o=u.prepare.bind(u);function l(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,n={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return n[e]=r[t-1],e}),named:n}}u.exec("PRAGMA journal_mode = WAL;"),u.exec("PRAGMA foreign_keys = ON;"),e.exports=u,e.exports.prepare=function(e){let r=o(e);return{get(...t){if(0===t.length)return r.get();let{sql:n,named:i}=l(e,t);return o(n).get(i)},all(...t){if(0===t.length)return r.all();let{sql:n,named:i}=l(e,t);return o(n).all(i)},run(...t){if(0===t.length)return r.run();let{sql:n,named:i}=l(e,t);return o(n).run(i)}}},e.exports.initDb=function(){u.exec(`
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
  `),u.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||u.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),n=r.X(0,[276,644],()=>t(1517));module.exports=n})();
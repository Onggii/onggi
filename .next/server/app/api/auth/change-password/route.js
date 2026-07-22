"use strict";(()=>{var e={};e.id=814,e.ids=[814],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},1096:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>h,patchFetch:()=>R,requestAsyncStorage:()=>T,routeModule:()=>l,serverHooks:()=>g,staticGenerationAsyncStorage:()=>c});var s={};t.r(s),t.d(s,{POST:()=>d});var n=t(9303),i=t(8716),a=t(670),o=t(7070),u=t(4191),E=t.n(u),p=t(7999);async function d(e){let r=(0,p.getCurrentUser)(e);if(!r)return o.NextResponse.json({error:"로그인이 필요해요."},{status:401});try{E().initDb();let t=await e.json(),s=(t.current_password||"").trim(),n=(t.new_password||"").trim();if(!s||!n)return o.NextResponse.json({error:"현재 비밀번호와 새 비밀번호를 입력해주세요."},{status:400});if(n.length<4)return o.NextResponse.json({error:"새 비밀번호는 4자 이상이어야 해요."},{status:400});let i=E().prepare("SELECT * FROM users WHERE id = ?").get(r.uid);if(!i||!(0,p.verifyPassword)(s,i.password_hash))return o.NextResponse.json({error:"현재 비밀번호가 달라요."},{status:401});let a=(0,p.hashPassword)(n);E().prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(a,r.uid);let u=(0,p.signUserToken)(i);return o.NextResponse.json({ok:!0,token:u})}catch(e){return o.NextResponse.json({error:"비밀번호 변경에 실패했어요."},{status:500})}}let l=new n.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/auth/change-password/route",pathname:"/api/auth/change-password",filename:"route",bundlePath:"app/api/auth/change-password/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/auth/change-password/route.js",nextConfigOutput:"",userland:s}),{requestAsyncStorage:T,staticGenerationAsyncStorage:c,serverHooks:g}=l,h="/api/auth/change-password/route";function R(){return(0,a.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:c})}},7999:(e,r,t)=>{let s=t(1482),n=t(2023),i=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function a(e){return s.sign(e,i,{expiresIn:"30d"})}function o(e){try{return s.verify(e,i)}catch(e){return null}}function u(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return n.hashSync(e,10)},verifyPassword:function(e,r){return n.compareSync(e,r)},signToken:a,signUserToken:function(e){return a({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:o,getTokenFromReq:u,getCurrentUser:function(e){let r=u(e);return r?o(r):null}}},4191:(e,r,t)=>{let s=t(5315),n=t(2048),{DatabaseSync:i}=t(5861),a=s.join(process.cwd(),"data","onggi.db");n.existsSync(s.dirname(a))||n.mkdirSync(s.dirname(a),{recursive:!0});let o=new i(a),u=o.prepare.bind(o);function E(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,s={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return s[e]=r[t-1],e}),named:s}}o.exec("PRAGMA journal_mode = WAL;"),o.exec("PRAGMA foreign_keys = ON;"),e.exports=o,e.exports.prepare=function(e){let r=u(e);return{get(...t){if(0===t.length)return r.get();let{sql:s,named:n}=E(e,t);return u(s).get(n)},all(...t){if(0===t.length)return r.all();let{sql:s,named:n}=E(e,t);return u(s).all(n)},run(...t){if(0===t.length)return r.run();let{sql:s,named:n}=E(e,t);return u(s).run(n)}}},e.exports.initDb=function(){o.exec(`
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
  `),o.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||o.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),s=r.X(0,[276,644],()=>t(1096));module.exports=s})();
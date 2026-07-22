"use strict";(()=>{var e={};e.id=521,e.ids=[521],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},9693:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>h,patchFetch:()=>m,requestAsyncStorage:()=>p,routeModule:()=>d,serverHooks:()=>g,staticGenerationAsyncStorage:()=>c});var n={};t.r(n),t.d(n,{DELETE:()=>l});var i=t(9303),s=t(8716),a=t(670),u=t(7070),o=t(4191),E=t.n(o),T=t(7999);async function l(e){let r=(0,T.getCurrentUser)(e);if(!r)return u.NextResponse.json({error:"로그인이 필요해요."},{status:401});try{return E().initDb(),E().prepare("DELETE FROM users WHERE id = ?").run(r.uid),u.NextResponse.json({ok:!0})}catch(e){return u.NextResponse.json({error:"회원 탈퇴에 실패했어요."},{status:500})}}let d=new i.AppRouteRouteModule({definition:{kind:s.x.APP_ROUTE,page:"/api/auth/withdraw/route",pathname:"/api/auth/withdraw",filename:"route",bundlePath:"app/api/auth/withdraw/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/auth/withdraw/route.js",nextConfigOutput:"",userland:n}),{requestAsyncStorage:p,staticGenerationAsyncStorage:c,serverHooks:g}=d,h="/api/auth/withdraw/route";function m(){return(0,a.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:c})}},7999:(e,r,t)=>{let n=t(1482),i=t(2023),s=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function a(e){return n.sign(e,s,{expiresIn:"30d"})}function u(e){try{return n.verify(e,s)}catch(e){return null}}function o(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return i.hashSync(e,10)},verifyPassword:function(e,r){return i.compareSync(e,r)},signToken:a,signUserToken:function(e){return a({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:u,getTokenFromReq:o,getCurrentUser:function(e){let r=o(e);return r?u(r):null}}},4191:(e,r,t)=>{let n=t(5315),i=t(2048),{DatabaseSync:s}=t(5861),a=n.join(process.cwd(),"data","onggi.db");i.existsSync(n.dirname(a))||i.mkdirSync(n.dirname(a),{recursive:!0});let u=new s(a),o=u.prepare.bind(u);function E(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,n={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return n[e]=r[t-1],e}),named:n}}u.exec("PRAGMA journal_mode = WAL;"),u.exec("PRAGMA foreign_keys = ON;"),e.exports=u,e.exports.prepare=function(e){let r=o(e);return{get(...t){if(0===t.length)return r.get();let{sql:n,named:i}=E(e,t);return o(n).get(i)},all(...t){if(0===t.length)return r.all();let{sql:n,named:i}=E(e,t);return o(n).all(i)},run(...t){if(0===t.length)return r.run();let{sql:n,named:i}=E(e,t);return o(n).run(i)}}},e.exports.initDb=function(){u.exec(`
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
  `),u.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||u.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),n=r.X(0,[276,644],()=>t(9693));module.exports=n})();
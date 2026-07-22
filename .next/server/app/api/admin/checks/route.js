"use strict";(()=>{var e={};e.id=35,e.ids=[35],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},8893:e=>{e.exports=require("buffer")},4770:e=>{e.exports=require("crypto")},2048:e=>{e.exports=require("fs")},5861:e=>{e.exports=require("node:sqlite")},5315:e=>{e.exports=require("path")},6162:e=>{e.exports=require("stream")},1764:e=>{e.exports=require("util")},4395:(e,r,t)=>{t.r(r),t.d(r,{originalPathname:()=>m,patchFetch:()=>h,requestAsyncStorage:()=>d,routeModule:()=>T,serverHooks:()=>g,staticGenerationAsyncStorage:()=>p});var n={};t.r(n),t.d(n,{DELETE:()=>l});var s=t(9303),i=t(8716),a=t(670),o=t(7070),u=t(4191),E=t.n(u),c=t(7999);async function l(e){let r=(0,c.getCurrentUser)(e);if(!r)return o.NextResponse.json({error:"로그인이 필요해요."},{status:401});if(!r.admin)return o.NextResponse.json({error:"관리자만 접근할 수 있어요."},{status:403});try{E().initDb();let{checkId:r}=await e.json();if(!r)return o.NextResponse.json({error:"checkId가 필요해요."},{status:400});return E().prepare("DELETE FROM self_checks WHERE id = ?").run(r),o.NextResponse.json({ok:!0})}catch(e){return o.NextResponse.json({error:"삭제에 실패했어요."},{status:500})}}let T=new s.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/admin/checks/route",pathname:"/api/admin/checks",filename:"route",bundlePath:"app/api/admin/checks/route"},resolvedPagePath:"/Users/kwonminse/projects/onggi/app/api/admin/checks/route.js",nextConfigOutput:"",userland:n}),{requestAsyncStorage:d,staticGenerationAsyncStorage:p,serverHooks:g}=T,m="/api/admin/checks/route";function h(){return(0,a.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:p})}},7999:(e,r,t)=>{let n=t(1482),s=t(2023),i=process.env.ONGI_JWT_SECRET||"onggi-local-secret-change-me";function a(e){return n.sign(e,i,{expiresIn:"30d"})}function o(e){try{return n.verify(e,i)}catch(e){return null}}function u(e){let r=e.headers.get("authorization");if(r&&r.startsWith("Bearer "))return r.slice(7);let t=e.headers.get("cookie");if(t){let e=t.match(/ongi_token=([^;]+)/);if(e)return e[1]}return null}e.exports={hashPassword:function(e){return s.hashSync(e,10)},verifyPassword:function(e,r){return s.compareSync(e,r)},signToken:a,signUserToken:function(e){return a({uid:e.id,userId:e.user_id,admin:!!e.is_admin})},verifyToken:o,getTokenFromReq:u,getCurrentUser:function(e){let r=u(e);return r?o(r):null}}},4191:(e,r,t)=>{let n=t(5315),s=t(2048),{DatabaseSync:i}=t(5861),a=n.join(process.cwd(),"data","onggi.db");s.existsSync(n.dirname(a))||s.mkdirSync(n.dirname(a),{recursive:!0});let o=new i(a),u=o.prepare.bind(o);function E(e,r){if(!r||0===r.length)return{sql:e,named:{}};let t=0,n={};return{sql:e.replace(/\?/g,()=>{let e="$p"+(t+=1);return n[e]=r[t-1],e}),named:n}}o.exec("PRAGMA journal_mode = WAL;"),o.exec("PRAGMA foreign_keys = ON;"),e.exports=o,e.exports.prepare=function(e){let r=u(e);return{get(...t){if(0===t.length)return r.get();let{sql:n,named:s}=E(e,t);return u(n).get(s)},all(...t){if(0===t.length)return r.all();let{sql:n,named:s}=E(e,t);return u(n).all(s)},run(...t){if(0===t.length)return r.run();let{sql:n,named:s}=E(e,t);return u(n).run(s)}}},e.exports.initDb=function(){o.exec(`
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
  `),o.prepare("PRAGMA table_info(users)").all().some(e=>"is_admin"===e.name)||o.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0")}}};var r=require("../../../../webpack-runtime.js");r.C(e);var t=e=>r(r.s=e),n=r.X(0,[276,644],()=>t(4395));module.exports=n})();
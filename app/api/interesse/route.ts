import {env} from "cloudflare:workers";
import {interests,ageGroups} from "../../../lib/club";
const fail=(error:string,status=400)=>Response.json({error},{status});
export async function POST(req:Request){
 if(req.headers.get("origin")!==new URL(req.url).origin)return fail("Origem inválida.",403);
 try{const payload=await req.json();if(!payload || typeof payload!=="object" || Array.isArray(payload))return fail("Confira os campos.");const data=payload as Record<string,unknown>;const interest=String(data.interest||""),age=String(data.age||"");if(data.website)return fail("Confira o formulário.");
 const name=String(data.name||"").trim(), phone=String(data.phone||"").replace(/\D/g,""),key=String(data.key||"");
 if(name.length<2||name.length>100||! /^(55)?[1-9][0-9]{9,10}$/.test(phone)||!interests.includes(interest)||!ageGroups.includes(age)||! /^[a-f0-9-]{36}$/i.test(key))return fail("Confira o nome, o WhatsApp com DDD e as opções selecionadas.");
 const db=env.DB!;const now=Date.now();const day=new Date().toISOString().slice(0,10);
 const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(day+"|"+(req.headers.get("cf-connecting-ip")||req.headers.get("oai-authenticated-user-id")||"visitante")));
 const rateKey=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,"0")).join("");
 const duplicate=await db.prepare("SELECT id FROM inquiries WHERE id=?").bind(key).first();if(duplicate)return Response.json({ok:true});
 const result=await db.prepare("INSERT INTO inquiries (id,created,name,phone,age,interest,campaign,rate_key) SELECT ?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM inquiries WHERE rate_key=? AND created>?)<6 ON CONFLICT(id) DO NOTHING").bind(key,now,name,phone,age,interest,String(data.campaign||"").slice(0,240),rateKey,rateKey,now-3600000).run();
 if(!result.meta.changes){if(await db.prepare("SELECT id FROM inquiries WHERE id=?").bind(key).first())return Response.json({ok:true});return fail("Limite de solicitações atingido. Tente mais tarde.",429)}return Response.json({ok:true}, {status:201});
 }catch{return fail("Não foi possível registrar o contato agora. Tente novamente.",503)}
}

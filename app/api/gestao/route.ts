import {env} from "cloudflare:workers";
import {editor} from "../../../lib/manager";
import {defaults} from "../../../lib/club";
import {fields} from "../../../lib/editorfields";
export async function POST(req:Request){
 const author=await editor();if(!author||req.headers.get("origin")!==new URL(req.url).origin)return new Response("Acesso restrito.",{status:403});
 const f=await req.formData();const fail=(msg:string)=>new Response(msg,{status:400});
 const data={...defaults};for(const [k] of fields){data[k]=String(f.get(k)||"").trim();if(data[k].length>5000)return fail("Texto muito longo.")}
 for(const url of [data.familyUrl,data.updateImage])if(url){try{const u=new URL(url);if(u.protocol!=="https:"||!u.hostname||u.password||u.username)return fail("Informe um endereço HTTPS válido.")}catch{return fail("Endereço inválido.")}}
 if(data.whatsapp&&!/^55\d{10,11}$/.test(data.whatsapp))return fail("Confira o WhatsApp.");
 if(data.offer && !/^\d{4}-\d{2}-\d{2}$/.test(data.campaignEnd))return fail("Informe a vigência da campanha.");
 if(Boolean(data.updateTitle)!==Boolean(data.updateText))return fail("Preencha título e texto da notícia.");
 for(const k of ["locales","schedule","physio","nutrition","psychology","review","registration"] as const)if(!data[k])return fail("Preencha os campos obrigatórios.");
 const rev=Number(f.get("revision"));const result=await env.DB!.prepare("INSERT INTO revisions (created,author,contents) SELECT ?,?,? WHERE COALESCE((SELECT MAX(id) FROM revisions),0)=?").bind(Date.now(),author,JSON.stringify(data),rev).run();
 if(!result.meta.changes)return new Response("O conteúdo mudou em outra sessão. Reabra o painel antes de salvar.",{status:409});
 return Response.redirect(new URL("/gestao?salvo=1",req.url),303);
}

import {env} from "cloudflare:workers";
import {headers} from "next/headers";
export async function editor(){
 const h=await headers();const email=h.get("oai-authenticated-user-email");const allowed=(env as unknown as {ZENITH_EDITOR_EMAIL?:string}).ZENITH_EDITOR_EMAIL;
 return h.get("oai-authenticated-user-id") && email && allowed && email.toLowerCase()===allowed.toLowerCase()?email:null;
}

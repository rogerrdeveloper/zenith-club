import {pageInfo} from "../lib/club";
export default function sitemap(){return ["",...Object.keys(pageInfo)].map(path=>({url:"https://zenith-formacao-recife.carvedclover5.chatgpt.site/"+path}))}

export function measure(event:"contato_clique"|"formulario_inicio"|"formulario_enviado"){
 const w=window as Window & {dataLayer?:Array<{event:string}>};
 (w.dataLayer ||= []).push({event});
}

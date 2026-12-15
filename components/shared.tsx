import {CareCarousel} from "./care-carousel";
import {ArrowRight,ArrowUpRight,ChevronDown,MapPin,CalendarDays,FileCheck2} from "lucide-react";
import {cycle,faq,methods,contentCards,type Settings} from "../lib/club";
export function Kicker({children}:{children:React.ReactNode}){return <div className="kicker"><i aria-hidden="true"/>{children}</div>}
export function Action({href,children,secondary=false}:{href:string;children:React.ReactNode;secondary?:boolean}){return <a className={secondary?"btn secondary":"btn"} href={href}>{children}{secondary?<ArrowRight size={17}/>:<ArrowUpRight size={18}/>}</a>}
export function Trails(){return <section className="section trails" id="trilhas"><div className="wrap"><Kicker>Trilhas de formação</Kicker><div className="sectionintro"><h2>Duas trilhas.<br/>Um propósito.</h2><p>Um caminho adequado a cada fase. Da construção dos fundamentos aos desafios de performance, cada atleta evolui no seu tempo.</p></div><div className="trailgrid">{[["base-zenith","Base Zenith","Fundamentos e hábitos","Desenvolver o domínio da bola, a leitura do jogo e os hábitos de treino.","base"],["aguia-zenith","Águia Zenith","Performance e competição","Ampliar desafios e responsabilidades conforme a prontidão esportiva.","aguia"]].map(([img,title,sub,body,hash])=><a key={title} className="trailcard" href={'/formacao#'+hash}><img src={'/assets/'+img+'.webp'} alt="" loading="lazy"/><div><small>{sub}</small><h3>{title}</h3><p>{body}</p></div><span className="roundlink"><ArrowUpRight size={21}/></span></a>)}</div></div></section>}
export function Method(){return <section className="section method" id="metodo"><div className="wrap split"><div><Kicker>Método na prática</Kicker><h2>Os valores também entram em campo.</h2><p>O jogo ensina a decidir. A convivência ensina a ouvir, respeitar e recomeçar. No Zenith, os dois aprendizados fazem parte do treino.</p><a className="textlink" href="/formacao">Conheça nossa formação <ArrowRight size={17}/></a></div><div className="accordion">{methods.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}</div></div></section>}
export function Evolution({overview=false}:{overview?:boolean}){
  return <section className="section evolution"><div className="wrap">
    <Kicker>{overview ? "Evolução acompanhada" : "Em quadra"}</Kicker>
    <div className="sectionintro"><h2>{overview ? "Cada atleta tem um percurso." : "O que a comissão observa."}</h2>
      <p>Observações em quadra, avaliações por ciclo e conversas com a família orientam o próximo passo.</p></div>
    <div className="evolution-grid"><figure><img src="/assets/comissao-tatica.webp" alt="Comissão técnica orientando atletas com prancheta tática em quadra" loading="lazy"/></figure>
      <div className="dimensions">{cycle.map(([t,b])=><div key={t}><b>{t}</b><p>{b}</p></div>)}</div></div>
    {overview && <div className="evolution-action"><a className="textlink evolution-link" href="/evolucao">Entenda o acompanhamento <ArrowRight size={17}/></a></div>}
  </div></section>;
}
export function VisualStory({title,tag,body,image,alt,reverse=false}:{title:string;tag:string;body:string;image:string;alt:string;reverse?:boolean}){return <section className={'visualstory section '+(reverse?'visualstory-reverse':'')}><div className="wrap split"><div className="visualstory-copy"><Kicker>{tag}</Kicker><h2>{title}</h2><p>{body}</p></div><div className="visualstory-image"><img src={'/assets/'+image+'.webp'} alt={alt} loading="lazy"/></div></div></section>}
export function LabImage(){return <figure className="labimage"><img src="/assets/lab.webp" width="1400" height="700" alt="Sala de fisioterapia e sala reservada previstas para o Zenith Lab" loading="lazy"/></figure>}
export function LabTeaser(){return <section className="section labteaser"><div className="wrap split"><LabImage/><div><Kicker>Zenith Performance Lab</Kicker><h2>Cuidado que acompanha a evolução.</h2><p>Fisioterapia, nutrição e psicologia integram a formação. As ações coletivas fazem parte da mensalidade. Acompanhamentos individuais opcionais têm condições próprias.</p><Action href="/zenith-lab">Conhecer o Zenith Lab</Action></div></div></section>}
export function Team({s,detailed=false}:{s:Settings;detailed?:boolean}){
  return <section className="section team"><div className="wrap">
    <Kicker>{detailed ? "Equipe multiprofissional" : "Zenith Performance Lab"}</Kicker>
    <div className="sectionintro"><h2>{detailed ? "Três áreas de cuidado." : "Quem cuida dos atletas."}</h2>
      <p>Conheça os profissionais de fisioterapia, nutrição e psicologia que acompanham a formação no Zenith.</p></div>
    <CareCarousel detailed={detailed} settings={{physio:s.physio,nutrition:s.nutrition,psychology:s.psychology,registration:s.registration}}/>
  </div></section>;
}
export function FAQ(){return <section className="section faq" id="duvidas"><div className="wrap faq-wrap"><div className="faq-head"><Kicker>Para as famílias</Kicker><h2>Dúvidas frequentes.</h2></div><div className="accordion">{faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}</div></div></section>}
export function Closing(){return <section className="closing"><div className="wrap"><div><Kicker>Faça parte do Zenith</Kicker><h2>Vamos conversar sobre <br/>a formação do seu atleta?</h2></div><Action href="/contato">Falar com a equipe</Action></div></section>}
const pagePhotos: Record<string, string> = {
  "O Zenith":"aguia-zenith", "Formação":"hero-equipe", "Evolução":"comissao-tatica",
  "Zenith Lab":"cuidado-quadra", "Locais e contato":"hero-equipe", "Área da família":"atletas-zenith",
  "Conteúdos":"momento-zenith"
};
export function PageHero({label,title,text}:{label:string;title:string;text:string}){
  const image=pagePhotos[label];
  return <section className={"pagehero inner-banner"+(image?" has-photo":"")}>
    {image && <div className="inner-photo"><img src={'/assets/'+image+'.webp'} alt=""/></div>}
    <div className="wrap"><div className="match-label inner-label"><span aria-hidden="true"/>{label}</div>
    {label==="Zenith Lab" && <img className="labmark" src="/assets/zenith-lab.png" width="517" height="88" alt="Zenith Lab — Fisio &amp; Performance"/>}
    <h1>{title}</h1><p>{text}</p></div></section>;
}
export function ContentGrid({full=false}:{full?:boolean}){
  const ids=["hidratacao","momento-zenith","papel-da-familia"];
  return <section className="section editorial"><div className="wrap">
    <Kicker>Conteúdos do clube</Kicker><div className="sectionintro"><h2>{full?"No dia a dia do atleta.":"Por dentro da formação."}</h2>
    <p>Hábitos, orientações e histórias que fazem parte do dia a dia do Zenith.</p></div>
    <div className="contentgrid">{contentCards.map(([title,body,img],i)=>{
      const Tag=full?"article":"a";
      return <Tag key={title} id={full?ids[i]:undefined} href={full?undefined:"/conteudos#"+ids[i]} className="contentcard">
        <img src={'/assets/'+img+'.webp'} alt="" loading="lazy"/>
        <div><h3>{title}{!full&&<ArrowUpRight size={19}/>}</h3><p>{body}</p></div>
      </Tag>;
    })}</div></div></section>;
}

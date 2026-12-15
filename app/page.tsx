import {Hero,ValuesBand} from "../components/hero";
import {Trails,Method,Evolution,LabTeaser,Team,FAQ,Closing,VisualStory,ContentGrid} from "../components/shared";
import {readSettings} from "../lib/settings";
export const dynamic="force-dynamic";
export default async function Home(){const settings=await readSettings();return <main id="principal"><Hero/><ValuesBand/><Trails/><VisualStory tag="O treino como escola" title="Fundamento, decisão e convivência." body="Cada atividade tem uma intenção. O atleta aprende a dominar a bola, perceber o espaço, escutar a orientação e colaborar com quem está ao lado. A exigência cresce junto com a prontidão, sempre com respeito pela fase de desenvolvimento." image="cuidado-quadra" alt="Treinador agachado na quadra conversando com um jovem atleta do Zenith"/><Method/><Evolution overview/><LabTeaser/><Team s={settings}/><ContentGrid/><FAQ/><Closing/></main>}

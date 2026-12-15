import type {Metadata} from "next";
import "./globals.css";
import "./club-design.css";
import {SectionMotion} from "../components/section-motion";
import {Origin} from "../components/origin";
import {Header,Footer} from "../components/chrome";
export const metadata:Metadata={title:{default:"Zenith Sport Club | Formação esportiva em Recife",template:"%s | Zenith Sport Club"},description:"Conheça o Zenith Sport Club, as trilhas Base e Águia e o cuidado integrado do Zenith Lab em Recife.",icons:{icon:"/assets/escudo.webp"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><Origin/><SectionMotion/><a className="skip" href="#principal">Pular para o conteúdo</a><Header/>{children}<Footer/></body></html>}

"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    photo: "hero-equipe", mobile: "hero-equipe",
    alt: "Treinador do Zenith orientando os atletas na quadra.",
    category: "Formação humana e esportiva", tab: "O clube",
    title: ["Formar atletas.", "Desenvolver", "pessoas."],
    copy: "Em Recife, o Zenith une futsal, formação humana e cuidado com o atleta em cada fase do seu desenvolvimento.",
    action: "Conheça o Zenith", to: "/o-zenith", second: "Como ingressar", link: "/contato"
  },
  {
    photo: "aguia-zenith", mobile: "aguia-zenith",
    alt: "Equipe Zenith reunida na quadra com comissão técnica.",
    category: "Trilhas de formação", tab: "Formação",
    title: ["Duas trilhas.", "Um propósito."],
    copy: "Da Base à Águia, cada atleta encontra desafios adequados à sua fase, com orientação da comissão e participação da família.",
    action: "Conheça as trilhas", to: "/formacao", second: "Sobre o ingresso", link: "/contato"
  }
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex(current => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="match-hero" aria-roledescription="carrossel" aria-label="Destaques do Zenith">
      <div className="match-stage">
        <div className="match-media">
          {slides.map((item, i) => (
            <picture key={item.photo} className={i === index ? "selected" : ""} aria-hidden={i !== index}>
              <source media="(max-width: 680px)" srcSet={'/assets/' + item.mobile + '.webp'} />
              <img src={'/assets/' + item.photo + '.webp'} alt={item.alt} width="1672" height="941"
                loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} />
            </picture>
          ))}
        </div>
        <div className="wrap match-stage-inner">
          <div className="match-copy" key={slide.tab} aria-live="polite" aria-atomic="true">
            <div className="match-label"><span aria-hidden="true" />{slide.category}</div>
            <h1>{slide.title.map((line, i) => <span key={line} className={i ? "gold-type" : undefined}>{line}</span>)}</h1>
            <p>{slide.copy}</p>
            <div className="match-actions">
              <a className="btn" href={slide.to}>{slide.action}<ArrowUpRight size={17} /></a>
              <a className="heroalt" href={slide.link}>{slide.second}<ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValuesBand() {
  return <div className="valuesband"><div className="wrap">
    {["Fé nos guia", "Excelência nos move", "Propósito nos direciona", "Formação transforma"].map(t =>
      <span key={t}><img src="/assets/aguia.webp" alt="" />{t}</span>)}
  </div></div>;
}

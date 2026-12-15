"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Eye,
  EyeOff,
  HeartPulse,
  Info,
  Lock,
  TrendingUp,
  User
} from "lucide-react";

export default function FamilyLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<"none" | "login" | "forgot">("none");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("login");
  }

  return (
    <section className="family-auth">
      <div className="family-auth-shell">
        <aside className="family-auth-media" aria-label="Destaques da Área da Família">
          <img
            src="/assets/aguia-zenith.webp"
            alt="Equipe Zenith reunida na quadra com comissão técnica"
            className="family-auth-photo"
          />
          <div className="family-auth-scrim" />

          <div className="family-auth-media-inner">
            <div className="family-auth-top">
              <a className="family-auth-brand" href="/">
                <img src="/assets/escudo.webp" alt="Escudo Zenith Sport Club" width="44" height="51" />
                <div>
                  <strong>ZENITH</strong>
                  <span>SPORT CLUB</span>
                </div>
              </a>
              <span className="family-auth-pill">Portal Oficial</span>
            </div>

            <div className="family-auth-pitch">
              <div className="kicker">
                <i aria-hidden="true" />
                Área da Família
              </div>
              <h2>Cada treino, cada evolução, no mesmo lugar.</h2>
              <p>
                Acompanhe o desenvolvimento esportivo e humano do seu atleta com transparência junto à comissão técnica e ao Zenith Lab.
              </p>

              <div className="family-auth-features">
                <div>
                  <Calendar size={16} aria-hidden="true" />
                  <span>Agenda e convocações</span>
                </div>
                <div>
                  <TrendingUp size={16} aria-hidden="true" />
                  <span>Devolutivas por ciclo</span>
                </div>
                <div>
                  <HeartPulse size={16} aria-hidden="true" />
                  <span>Acompanhamento Lab</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="family-auth-panel">
          <div className="family-auth-box">
            <div className="family-auth-nav">
              <a className="family-back-link" href="/">
                <ArrowLeft size={15} />
                Voltar ao site
              </a>
            </div>

            <div className="family-auth-header">
              <div className="family-auth-crest-mobile">
                <img src="/assets/escudo.webp" alt="" width="38" height="44" />
              </div>
              <span className="family-auth-eyebrow">Acesso dos responsáveis</span>
              <h1>Entrar no portal</h1>
              <p>Use o e-mail ou CPF cadastrado na secretaria do clube.</p>
            </div>

            <form className="family-auth-form" onSubmit={handleSubmit}>
              <div className="family-field">
                <label htmlFor="family-login-id">E-mail ou CPF</label>
                <div className="family-input-wrap">
                  <User size={17} className="family-input-icon" aria-hidden="true" />
                  <input
                    id="family-login-id"
                    name="login"
                    type="text"
                    autoComplete="username"
                    placeholder="responsavel@exemplo.com"
                    required
                    minLength={3}
                  />
                </div>
              </div>

              <div className="family-field">
                <div className="family-field-row">
                  <label htmlFor="family-login-pass">Senha</label>
                  <button
                    type="button"
                    className="family-forgot-btn"
                    onClick={() => setNotice("forgot")}
                  >
                    Esqueceu a senha?
                  </button>
                </div>
                <div className="family-input-wrap">
                  <Lock size={17} className="family-input-icon" aria-hidden="true" />
                  <input
                    id="family-login-pass"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Digite sua senha"
                    required
                    minLength={4}
                  />
                  <button
                    type="button"
                    className="family-eye-btn"
                    onClick={() => setShowPassword(v => !v)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <label className="family-remember">
                <input type="checkbox" name="remember" defaultChecked />
                <span>Manter conectado neste dispositivo</span>
              </label>

              {notice !== "none" && (
                <div className="family-dev-notice" role="status" aria-live="polite">
                  <Info size={19} aria-hidden="true" />
                  <div>
                    <strong>Sistema em desenvolvimento.</strong>
                    <p>
                      {notice === "forgot"
                        ? "A recuperação de senha e o portal da Área da Família ainda estão em desenvolvimento. Fale com a equipe para suporte."
                        : "O acesso da Área da Família está em fase de desenvolvimento e será liberado em breve após a validação do clube."}
                    </p>
                    <a className="textlink" href="/contato">
                      Falar com a equipe <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              )}

              <button className="btn family-submit" type="submit">
                Entrar na Área da Família
                <ArrowUpRight size={17} />
              </button>
            </form>

            <div className="family-auth-footer">
              <span>Ainda não faz parte do clube?</span>
              <a href="/contato">Solicite uma avaliação</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

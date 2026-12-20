"use client";

import { useState } from "react";
import Link from "next/link";

const projectTypes = [
"Arquitetura residencial",
"Design de interiores",
"Arquitetura comercial",
"Reforma e renovação",
];

const investments = [
"Até R$ 50 mil",
"R$ 50 mil – R$ 100 mil",
"R$ 100 mil – R$ 250 mil",
"R$ 250 mil – R$ 500 mil",
"Acima de R$ 500 mil",
"Ainda não definido",
];

const deadlines = [
"O mais breve possível",
"Nos próximos 3 meses",
"De 3 a 6 meses",
"De 6 a 12 meses",
"Sem prazo definido",
];

export default function Orcamento() {
const [step, setStep] = useState(1);
const [finished, setFinished] = useState(false);

const [form, setForm] = useState({
type: "",
name: "",
email: "",
location: "",
area: "",
description: "",
investment: "",
deadline: "",
});

function update(field: string, value: string) {
setForm((previous) => ({ ...previous, [field]: value }));
}

function next() {
setStep((previous) => Math.min(previous + 1, 4));
}

function back() {
setStep((previous) => Math.max(previous - 1, 1));
}

function submit(event: React.FormEvent<HTMLFormElement>) {
event.preventDefault();
setFinished(true);
}

function restart() {
setForm({
type: "",
name: "",
email: "",
location: "",
area: "",
description: "",
investment: "",
deadline: "",
});
setStep(1);
setFinished(false);
}

const progress = (step / 4) * 100;

return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292B27]">
<header className="flex flex-col gap-4 border-b border-[#292B27]/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-16">
<Link href="/" className="w-fit text-xl tracking-[0.2em]">
ATELIER <span className="text-[#606B4C]">27</span>
</Link>

    <Link
      href="/"
      className="w-fit text-[10px] tracking-[0.2em] transition hover:text-[#606B4C]"
    >
      VOLTAR AO INÍCIO
    </Link>
  </header>

  <section className="px-5 py-14 sm:px-8 sm:py-16 md:px-16 md:py-24">
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 sm:mb-14">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#606B4C] sm:mb-6">
          ATELIER 27 — NOVO PROJETO
        </p>

        <h1 className="max-w-3xl font-serif text-4xl leading-[1.15] sm:text-5xl md:text-7xl">
          Vamos dar forma à sua{" "}
          <span className="italic text-[#606B4C]">ideia.</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-[#77766B] sm:mt-6">
          Cada projeto começa com uma intenção. Conte um pouco sobre o
          que você imagina e vamos descobrir juntos as possibilidades.
        </p>
      </div>

      {!finished ? (
        <div className="border border-[#292B27]/15 bg-white/50 p-5 sm:p-8 md:p-12">
          <div className="mb-9 sm:mb-12">
            <div className="mb-4 flex flex-wrap justify-between gap-2 text-[9px] tracking-[0.15em] sm:text-[10px] sm:tracking-[0.2em]">
              <span className="text-[#606B4C]">
                ETAPA 0{step} — 04
              </span>
              <span className="text-[#827B6B]">
                {Math.round(progress)}% CONCLUÍDO
              </span>
            </div>

            <div className="h-[2px] bg-[#D9CFB9]">
              <div
                className="h-full bg-[#606B4C] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <form onSubmit={submit}>
            {step === 1 && (
              <div>
                <p className="mb-3 text-[10px] tracking-[0.2em] text-[#606B4C]">
                  PRIMEIRO, VAMOS COMEÇAR
                </p>

                <h2 className="mb-3 font-serif text-2xl leading-tight sm:text-3xl md:text-4xl">
                  Que tipo de projeto você imagina?
                </h2>

                <p className="mb-7 text-sm leading-6 text-[#827B6B] sm:mb-9">
                  Selecione a opção que mais se aproxima da sua ideia.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {projectTypes.map((type, index) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => update("type", type)}
                      className={`flex min-h-20 items-center justify-between gap-3 border p-4 text-left text-sm transition sm:min-h-24 sm:p-5 ${
                        form.type === type
                          ? "border-[#606B4C] bg-[#606B4C]/10 text-[#606B4C]"
                          : "border-[#292B27]/15 hover:border-[#606B4C]"
                      }`}
                    >
                      <span>{type}</span>
                      <span className="shrink-0 font-serif text-lg">
                        0{index + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="mb-3 text-[10px] tracking-[0.2em] text-[#606B4C]">
                  SOBRE VOCÊ E O ESPAÇO
                </p>

                <h2 className="mb-3 font-serif text-2xl leading-tight sm:text-3xl md:text-4xl">
                  Conte um pouco mais.
                </h2>

                <p className="mb-7 text-sm leading-6 text-[#827B6B] sm:mb-9">
                  Essas informações nos ajudam a entender o contexto do
                  projeto.
                </p>

                <div className="space-y-6 sm:space-y-7">
                  <div>
                    <label className="mb-2 block text-[10px] tracking-[0.15em]">
                      SEU NOME *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Nome completo"
                      className="w-full min-w-0 border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none focus:border-[#606B4C]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] tracking-[0.15em]">
                      SEU E-MAIL *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full min-w-0 border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none focus:border-[#606B4C]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] tracking-[0.15em]">
                      LOCALIZAÇÃO DO PROJETO *
                    </label>
                    <input
                      required
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                      placeholder="Cidade e estado"
                      className="w-full min-w-0 border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none focus:border-[#606B4C]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] tracking-[0.15em]">
                      ÁREA APROXIMADA
                    </label>
                    <input
                      value={form.area}
                      onChange={(e) => update("area", e.target.value)}
                      placeholder="Ex.: 150 m²"
                      className="w-full min-w-0 border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none focus:border-[#606B4C]"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="mb-3 text-[10px] tracking-[0.2em] text-[#606B4C]">
                  PLANEJAMENTO
                </p>

                <h2 className="mb-3 font-serif text-2xl leading-tight sm:text-3xl md:text-4xl">
                  Vamos falar sobre possibilidades.
                </h2>

                <p className="mb-7 text-sm leading-6 text-[#827B6B] sm:mb-9">
                  Não precisa ter tudo definido. Queremos entender suas
                  expectativas.
                </p>

                <div className="space-y-8 sm:space-y-9">
                  <div>
                    <label className="mb-4 block text-[10px] tracking-[0.15em]">
                      FAIXA DE INVESTIMENTO
                    </label>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {investments.map((investment) => (
                        <button
                          key={investment}
                          type="button"
                          onClick={() => update("investment", investment)}
                          className={`min-h-12 border p-4 text-left text-xs transition ${
                            form.investment === investment
                              ? "border-[#606B4C] bg-[#606B4C]/10 text-[#606B4C]"
                              : "border-[#292B27]/15 hover:border-[#606B4C]"
                          }`}
                        >
                          {investment}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-4 block text-[10px] tracking-[0.15em]">
                      QUANDO PRETENDE INICIAR?
                    </label>

                    <div className="space-y-2">
                      {deadlines.map((deadline) => (
                        <button
                          key={deadline}
                          type="button"
                          onClick={() => update("deadline", deadline)}
                          className={`min-h-12 w-full border p-4 text-left text-xs transition ${
                            form.deadline === deadline
                              ? "border-[#606B4C] bg-[#606B4C]/10 text-[#606B4C]"
                              : "border-[#292B27]/15 hover:border-[#606B4C]"
                          }`}
                        >
                          {deadline}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="mb-3 text-[10px] tracking-[0.2em] text-[#606B4C]">
                  SUA VISÃO
                </p>

                <h2 className="mb-3 font-serif text-2xl leading-tight sm:text-3xl md:text-4xl">
                  Como você imagina esse espaço?
                </h2>

                <p className="mb-7 text-sm leading-6 text-[#827B6B] sm:mb-9">
                  Este é o momento de compartilhar suas ideias, desejos e
                  referências.
                </p>

                <label className="mb-3 block text-[10px] tracking-[0.15em]">
                  DESCREVA SEU PROJETO *
                </label>

                <textarea
                  required
                  rows={7}
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Conte sobre o espaço, o que gostaria de transformar, suas inspirações e necessidades..."
                  className="w-full min-w-0 resize-y border border-[#B9B5A9] bg-transparent p-4 text-sm leading-7 outline-none focus:border-[#606B4C] sm:p-5"
                />

                <div className="mt-8 border-t border-[#292B27]/15 pt-6">
                  <p className="mb-4 text-[10px] tracking-[0.2em] text-[#606B4C]">
                    RESUMO DO BRIEFING
                  </p>

                  <div className="space-y-3 break-words text-xs leading-6 text-[#77766B]">
                    <p><strong>Projeto:</strong> {form.type}</p>
                    <p><strong>Nome:</strong> {form.name}</p>
                    <p><strong>Local:</strong> {form.location}</p>
                    <p><strong>Investimento:</strong> {form.investment || "Não informado"}</p>
                    <p><strong>Prazo:</strong> {form.deadline || "Não informado"}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-[#292B27]/15 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-7">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={back}
                  className="min-h-12 w-full px-5 py-4 text-[10px] tracking-[0.2em] text-[#77766B] transition hover:text-[#606B4C] sm:w-auto"
                >
                  VOLTAR
                </button>
              ) : (
                <span />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={next}
                  disabled={
                    (step === 1 && !form.type) ||
                    (step === 2 &&
                      (!form.name.trim() ||
                        !form.email.trim() ||
                        !form.location.trim()))
                  }
                  className="min-h-12 w-full bg-[#606B4C] px-9 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#4C573B] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  CONTINUAR
                </button>
              ) : (
                <button
                  type="submit"
                  className="min-h-12 w-full bg-[#606B4C] px-9 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#4C573B] sm:w-auto"
                >
                  FINALIZAR BRIEFING
                </button>
              )}
            </div>
          </form>
        </div>
      ) : (
        <div className="border border-[#292B27]/15 bg-white/50 px-5 py-16 text-center sm:px-10 sm:py-20 md:px-16">
          <p className="text-[10px] tracking-[0.3em] text-[#606B4C]">
            ATELIER 27 — BRIEFING CONCLUÍDO
          </p>

          <h2 className="mt-8 break-words font-serif text-4xl italic sm:text-5xl md:text-6xl">
            Obrigado, {form.name.split(" ")[0]}.
          </h2>

          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#77766B]">
            Suas ideias foram registradas nesta demonstração. O próximo
            capítulo começa com uma boa conversa.
          </p>

          <button
            type="button"
            onClick={restart}
            className="mt-10 min-h-12 border border-[#606B4C] px-7 py-4 text-[10px] tracking-[0.2em] text-[#606B4C] transition hover:bg-[#606B4C] hover:text-white sm:px-8"
          >
            INICIAR NOVO BRIEFING
          </button>
        </div>
      )}
    </div>
  </section>

  <footer className="flex flex-col gap-3 border-t border-[#292B27]/15 px-5 py-6 text-[9px] tracking-[0.2em] text-[#827B6B] sm:px-8 md:flex-row md:justify-between md:px-16">
    <span>© 2026 ATELIER 27</span>
    <span>ARCHITECTURE WITH IDENTITY.</span>
  </footer>
</main>

);
}
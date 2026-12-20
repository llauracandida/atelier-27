import Link from "next/link";

const entries = [
  {
    day: "08",
    month: "DEZ",
    year: "2026",
    title: "Sobre encontrar beleza no essencial.",
    note: "Algumas ideias não precisam de muito. Apenas espaço para respirar.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1100",
    caption: "REFERÊNCIA Nº 01 — LUZ NATURAL",
    rotation: "-rotate-2",
  },
  {
    day: "02",
    month: "DEZ",
    year: "2026",
    title: "Texturas que contam histórias.",
    note: "Pedra, madeira, imperfeições. Materiais que carregam identidade.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=85&w=1100",
    caption: "ESTUDO DE MATERIAIS",
    rotation: "rotate-2",
  },
  {
    day: "24",
    month: "NOV",
    year: "2026",
    title: "Um lugar para desacelerar.",
    note: "A arquitetura também pode ser um convite ao silêncio.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=85&w=1100",
    caption: "INSPIRAÇÃO — INTERIORES",
    rotation: "-rotate-1",
  },
  {
    day: "17",
    month: "NOV",
    year: "2026",
    title: "Tudo começa com uma ideia.",
    note: "Antes do desenho, existe uma conversa. Antes do projeto, existe uma intenção.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=85&w=1100",
    caption: "ANOTAÇÕES DE PROCESSO",
    rotation: "rotate-1",
  },
];

export default function Diario() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#D9CFB9] text-[#34352D]">
      {/* CABEÇALHO */}
      <header className="border-b border-[#77715F]/30 px-5 py-6 sm:px-8 md:px-16">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-3xl font-semibold tracking-tight">27</span>
            <span className="mt-1 text-[9px] tracking-[0.35em]">ATELIER</span>
          </Link>

          <Link
            href="/contato"
            className="border border-[#606B4C] px-4 py-3 text-[9px] tracking-widest uppercase transition hover:bg-[#606B4C] hover:text-white sm:px-5 sm:text-[10px]"
          >
            Contato
          </Link>
        </div>

        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[9px] tracking-widest uppercase sm:gap-x-7 sm:text-[10px] md:mt-0 md:justify-center md:gap-8">
          <Link href="/" className="transition hover:text-[#606B4C]">Início</Link>
          <Link href="/escritorio" className="transition hover:text-[#606B4C]">O escritório</Link>
          <Link href="/servicos" className="transition hover:text-[#606B4C]">Serviços</Link>
          <Link href="/projetos" className="transition hover:text-[#606B4C]">Projetos</Link>
          <Link href="/diario" className="text-[#606B4C]">Diário</Link>
        </nav>
      </header>

      {/* ABERTURA */}
      <section className="px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 md:px-20 md:pt-24">
        <div className="mx-auto max-w-5xl border-b border-[#77715F]/40 pb-9 sm:pb-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[9px] tracking-[0.3em] text-[#606B4C] sm:text-[10px]">
              CADERNO DE PROCESSO
            </span>
            <span className="font-serif text-sm italic text-[#827B6B]">
              Belo Horizonte, MG.
            </span>
          </div>

          <h1 className="mt-8 font-serif text-6xl font-normal italic tracking-tight sm:mt-10 sm:text-7xl md:text-9xl">
            Diário<span className="text-[#606B4C]">.</span>
          </h1>

          <div className="mt-7 flex flex-col justify-between gap-5 sm:mt-8 md:flex-row md:items-end">
            <p className="max-w-md font-serif text-lg italic leading-relaxed text-[#686556] sm:text-xl">
              "Um espaço para guardar ideias, referências e tudo aquilo que
              inspira nossos projetos."
            </p>
            <span className="text-[9px] tracking-[0.2em] text-[#827B6B] sm:text-[10px]">
              VOLUME 01 — 2026
            </span>
          </div>
        </div>
      </section>

      {/* LINHA DO TEMPO E ANOTAÇÕES */}
      <section className="relative mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28 md:px-20">
        <div className="absolute bottom-0 left-[2.9rem] top-0 w-px bg-[#9A907B]/50 sm:left-[3.4rem] md:left-[5.4rem]" />

        <div className="space-y-16 sm:space-y-20 md:space-y-24">
          {entries.map((entry, index) => (
            <article
              key={entry.day}
              className={`relative grid gap-5 pl-12 sm:gap-8 sm:pl-14 md:grid-cols-[100px_1fr] md:gap-12 md:pl-0 ${
                index % 2 === 1 ? "md:translate-x-8" : ""
              }`}
            >
              {/* DATA */}
              <div className="absolute left-0 top-2 flex h-11 w-11 flex-col items-center justify-center rounded-full border border-[#827B6B]/50 bg-[#D9CFB9] sm:h-12 sm:w-12 md:static md:h-auto md:w-auto md:rounded-none md:border-0">
                <span className="font-serif text-xl sm:text-2xl">{entry.day}</span>
                <span className="text-[8px] tracking-widest sm:text-[9px]">
                  {entry.month}
                </span>
              </div>

              {/* FOLHA */}
              <div className="relative w-full max-w-2xl border border-[#B5AA95] bg-[#F3F0E8] p-4 shadow-[4px_7px_18px_rgba(60,50,35,0.10)] sm:p-6 md:p-8">
                <span className="absolute -top-3 left-6 h-6 w-14 rotate-[-4deg] bg-[#C6B88F]/70 sm:left-8 sm:w-16" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[8px] tracking-[0.2em] text-[#606B4C] sm:text-[9px]">
                    NOTA {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-[10px] italic text-[#827B6B] sm:text-xs">
                    {entry.day} / {entry.month} / {entry.year}
                  </span>
                </div>

                <h2 className="mt-6 font-serif text-2xl italic leading-tight sm:mt-7 sm:text-3xl md:text-4xl">
                  {entry.title}
                </h2>

                <p className="mt-4 max-w-lg font-serif text-sm leading-relaxed text-[#77715F] sm:text-base">
                  {entry.note}
                </p>

                {/* FOTOGRAFIA */}
                <div className="mt-7 flex justify-center sm:mt-8">
                  <div
                    className={`w-[94%] max-w-md bg-white p-2 pb-5 shadow-md sm:p-3 sm:pb-7 ${entry.rotation}`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.caption}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <p className="mt-3 text-center font-serif text-[8px] tracking-[0.12em] text-[#77715F] sm:mt-4 sm:text-[10px] sm:tracking-[0.15em]">
                      {entry.caption}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-dashed border-[#B5AA95] pt-4 sm:mt-7">
                  <span className="font-serif text-xs italic text-[#827B6B] sm:text-sm">
                    registrado no caderno.
                  </span>
                  <span className="font-serif text-2xl italic text-[#606B4C]">
                    27
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ENCERRAMENTO */}
        <div className="ml-12 mt-20 border-t border-[#827B6B]/40 pt-8 text-center sm:ml-14 sm:mt-24 md:ml-28">
          <p className="font-serif text-2xl italic text-[#606B4C] sm:text-3xl">
            Continua...
          </p>
          <p className="mt-3 text-[8px] tracking-[0.25em] text-[#827B6B] sm:text-[9px] sm:tracking-[0.3em]">
            IDEIAS EM CONSTANTE CONSTRUÇÃO
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-[#77715F]/30 px-5 py-7 sm:px-8">
        <div className="flex flex-col justify-between gap-3 text-[8px] tracking-[0.15em] text-[#77715F] sm:flex-row sm:text-[9px] sm:tracking-[0.2em]">
          <span>© 2026 ATELIER 27</span>
          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>
    </main>
  );
}
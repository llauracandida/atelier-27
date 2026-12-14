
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
    <main className="min-h-screen overflow-hidden bg-[#D9CFB9] text-[#34352D]">
     
<header className="flex items-center justify-between border-b border-[#77715F]/30 px-7 py-6 md:px-16">
  <Link href="/" className="flex flex-col leading-none">
    <span className="text-3xl font-semibold tracking-tight">27</span>
    <span className="mt-1 text-[9px] tracking-[0.35em]">ATELIER</span>
  </Link>

  <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
    <Link href="/" className="hover:text-[#606B4C] transition">Início</Link>
    <Link href="/escritorio" className="hover:text-[#606B4C] transition">O escritório</Link>
    <Link href="/servicos" className="hover:text-[#606B4C] transition">Serviços</Link>
    <Link href="/projetos" className="hover:text-[#606B4C] transition">Projetos</Link>
    <Link href="/diario" className="text-[#606B4C]">Diário</Link>
  </nav>

  <Link
    href="/contato"
    className="border border-[#606B4C] px-5 py-3 text-[10px] tracking-widest uppercase hover:bg-[#606B4C] hover:text-white transition"
  >
    Contato ↗
  </Link>
</header>


      <section className="px-6 pb-16 pt-16 md:px-20 md:pt-24">
        <div className="mx-auto max-w-5xl border-b border-[#77715F]/40 pb-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.3em] text-[#606B4C]">
              CADERNO DE PROCESSO
            </span>
            <span className="font-serif text-sm italic text-[#827B6B]">
              Belo Horizonte, MG.
            </span>
          </div>

          <h1 className="mt-10 font-serif text-7xl font-normal italic tracking-tight md:text-9xl">
            Diário<span className="text-[#606B4C]">.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-[#686556]">
              "Um espaço para guardar ideias, referências e tudo aquilo que
              inspira nossos projetos."
            </p>
            <span className="text-[10px] tracking-[0.2em] text-[#827B6B]">
              VOLUME 01 — 2026
            </span>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 pb-28 md:px-20">
        <div className="absolute bottom-0 left-[3.15rem] top-0 w-px bg-[#9A907B]/50 md:left-[5.4rem]" />

        <div className="space-y-24">
          {entries.map((entry, index) => (
            <article
              key={entry.day}
              className={`relative grid gap-8 pl-12 md:grid-cols-[100px_1fr] md:gap-12 md:pl-0 ${
                index % 2 === 1 ? "md:translate-x-8" : ""
              }`}
            >
              <div className="absolute left-0 top-2 flex h-12 w-12 flex-col items-center justify-center rounded-full border border-[#827B6B]/50 bg-[#D9CFB9] md:static md:h-auto md:w-auto md:rounded-none md:border-0">
                <span className="font-serif text-2xl">{entry.day}</span>
                <span className="text-[9px] tracking-widest">
                  {entry.month}
                </span>
              </div>

              <div className="relative max-w-2xl border border-[#B5AA95] bg-[#F3F0E8] p-5 shadow-[4px_7px_18px_rgba(60,50,35,0.10)] md:p-8">
                <span className="absolute -top-3 left-8 h-6 w-16 rotate-[-4deg] bg-[#C6B88F]/70" />

                <div className="flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.2em] text-[#606B4C]">
                    NOTA {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-xs italic text-[#827B6B]">
                    {entry.day} / {entry.month} / {entry.year}
                  </span>
                </div>

                <h2 className="mt-7 font-serif text-3xl italic leading-tight md:text-4xl">
                  {entry.title}
                </h2>

                <p className="mt-4 max-w-lg font-serif text-base leading-relaxed text-[#77715F]">
                  {entry.note}
                </p>

                <div className="mt-8 flex justify-center">
                  <div
                    className={`w-full max-w-md bg-white p-3 pb-7 shadow-md ${entry.rotation}`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.caption}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <p className="mt-4 text-center font-serif text-[10px] tracking-[0.15em] text-[#77715F]">
                      {entry.caption}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-end justify-between border-t border-dashed border-[#B5AA95] pt-4">
                  <span className="font-serif text-sm italic text-[#827B6B]">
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

        <div className="ml-12 mt-24 border-t border-[#827B6B]/40 pt-8 text-center md:ml-28">
          <p className="font-serif text-2xl italic text-[#606B4C]">
            Continua...
          </p>
          <p className="mt-3 text-[9px] tracking-[0.3em] text-[#827B6B]">
            IDEIAS EM CONSTANTE CONSTRUÇÃO
          </p>
        </div>
      </section>

      <footer className="border-t border-[#77715F]/30 px-8 py-7">
        <div className="flex flex-col justify-between gap-3 text-[9px] tracking-[0.2em] text-[#77715F] md:flex-row">
          <span>© 2026 ATELIER 27</span>
          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>
    </main>
  );
}

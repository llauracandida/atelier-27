import Link from "next/link";

const projects = [
{
number: "01",
name: "Casa Horizonte",
category: "Arquitetura residencial",
location: "Belo Horizonte, MG",
year: "2026",
description:
"Uma residência contemporânea que explora a relação entre arquitetura, iluminação natural e paisagem.",
image:
"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
size: "large",
href: "/projetos/casa-horizonte",
},
{
number: "02",
name: "Refúgio Natural",
category: "Design de interiores",
location: "Minas Gerais, MG",
year: "2026",
description:
"Um ambiente que valoriza texturas naturais, materiais orgânicos e uma atmosfera acolhedora.",
image:
"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
size: "small",
href: "/projetos/refugio-natural",
},
{
number: "03",
name: "Casa Essencial",
category: "Arquitetura residencial",
location: "São Paulo, SP",
year: "2026",
description:
"Geometrias simples e materiais cuidadosamente escolhidos dão forma a uma arquitetura atemporal.",
image:
"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
size: "small",
href: "/projetos/casa-essencial",
},
{
number: "04",
name: "Espaço Origem",
category: "Arquitetura comercial",
location: "Belo Horizonte, MG",
year: "2026",
description:
"Um espaço comercial que transforma a identidade de uma marca em experiência arquitetônica.",
image:
"https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85",
size: "large",
href: "/projetos/espaco-origem",
},
];

export default function Projetos() {
const featured = projects[0];

return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292D25]">

  {/* CABEÇALHO */}
  <header className="border-b border-[#827B6B]/30 px-5 py-5 sm:px-8 sm:py-7 md:px-16">
    <div className="flex items-center justify-between gap-4">
      <Link href="/" className="flex flex-col leading-none shrink-0">
        <span className="text-3xl font-semibold tracking-tight">27</span>
        <span className="mt-1 text-[9px] tracking-[0.35em]">
          ATELIER
        </span>
      </Link>

      <Link
        href="/contato"
        className="border border-[#606B4C] px-4 py-3 text-[9px] tracking-widest uppercase transition hover:bg-[#606B4C] hover:text-white sm:px-5 sm:text-[10px]"
      >
        Contato
      </Link>
    </div>

    <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[9px] tracking-widest uppercase sm:gap-x-7 sm:text-[10px] md:mt-0 md:justify-center md:gap-8">
      <Link href="/" className="transition hover:text-[#827B6B]">Início</Link>
      <Link href="/escritorio" className="transition hover:text-[#827B6B]">O escritório</Link>
      <Link href="/servicos" className="transition hover:text-[#827B6B]">Serviços</Link>
      <Link href="/projetos" className="text-[#606B4C]">Projetos</Link>
      <Link href="/diario" className="transition hover:text-[#827B6B]">Diário</Link>
    </nav>
  </header>

  {/* ABERTURA */}
  <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 md:px-16 md:pt-24">
    <p className="mb-8 text-[10px] tracking-[0.3em] uppercase text-[#827B6B] sm:mb-10 sm:text-xs">
      ATELIER 27 / PORTFÓLIO
    </p>

    <div className="grid items-end gap-10 md:grid-cols-2 md:gap-12">
      <h1 className="text-5xl font-light leading-[1.05] sm:text-6xl md:text-8xl">
        Espaços
        <br />
        com
        <br />
        <span className="text-[#606B4C]">identidade.</span>
      </h1>

      <div className="max-w-lg md:pb-3">
        <p className="text-base leading-8 sm:text-lg sm:leading-9">
          Cada projeto representa uma investigação sobre
          formas, materiais e possibilidades. Uma coleção
          de espaços que traduzem diferentes histórias,
          necessidades e maneiras de viver.
        </p>

        <p className="mt-7 text-[10px] tracking-widest uppercase text-[#827B6B] sm:mt-8 sm:text-xs">
          Arquitetura · Interiores · Comercial
        </p>
      </div>
    </div>
  </section>

  {/* DESTAQUE */}
  <section className="px-3 pb-16 sm:px-5 sm:pb-20 md:px-16">
    <Link
      href={featured.href}
      aria-label="Conheça o projeto Casa Horizonte"
      className="group block"
    >
      <div
        className="relative h-[350px] overflow-hidden bg-cover bg-center sm:h-[480px] md:h-[580px] lg:h-[680px]"
        style={{
          backgroundImage: `url('${featured.image}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/35" />

        <div className="absolute bottom-7 left-5 right-5 text-white sm:bottom-10 sm:left-8 md:bottom-14 md:left-14">
          <p className="mb-3 text-[9px] tracking-[0.3em] uppercase sm:mb-4 sm:text-xs">
            Projeto em destaque / 01
          </p>

          <h2 className="text-3xl font-light sm:text-4xl md:text-6xl">
            Casa Horizonte
          </h2>

          <p className="mt-3 text-xs text-white/80 sm:mt-4 sm:text-sm">
            Arquitetura residencial — 2026
          </p>

          <p className="mt-5 text-[10px] tracking-widest uppercase sm:mt-6 sm:text-xs">
            Conhecer projeto
          </p>
        </div>

        <span className="absolute right-5 top-6 text-4xl font-light text-white sm:right-8 sm:top-8 sm:text-6xl md:right-10 md:top-10">
          27
        </span>
      </div>
    </Link>
  </section>

  {/* GALERIA */}
  <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-16">
    <div className="mb-10 flex items-end justify-between gap-4 sm:mb-16">
      <div>
        <p className="mb-5 text-[10px] tracking-[0.3em] uppercase text-[#827B6B] sm:text-xs">
          01 / Nossa seleção
        </p>

        <h2 className="text-3xl font-light sm:text-4xl md:text-6xl">
          Projetos
          <br />
          selecionados
        </h2>
      </div>

      <span className="hidden text-xs text-[#827B6B] md:block">
        04 projetos / 2026
      </span>
    </div>

    <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
      {projects.slice(1).map((project) => (
        <article
          key={project.number}
          className={project.size === "large" ? "md:col-span-2" : ""}
        >
          <Link href={project.href} className="group block">
            <div
              className={`relative overflow-hidden bg-[#D9CFB9] ${
                project.size === "large"
                  ? "h-[300px] sm:h-[420px] md:h-[550px] lg:h-[650px]"
                  : "h-[280px] sm:h-[380px] md:h-[420px] lg:h-[480px]"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${project.image}')`,
                }}
              />

              <span className="absolute left-5 top-5 text-xs tracking-widest text-white sm:left-6 sm:top-6">
                {project.number} / 04
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:mt-6 md:flex-row md:gap-5">
              <div>
                <h3 className="text-2xl font-light transition group-hover:text-[#606B4C] sm:text-3xl">
                  {project.name}
                </h3>

                <p className="mt-3 text-xs text-[#827B6B]">
                  {project.category}
                </p>
              </div>

              <div className="md:text-right">
                <p className="text-xs text-[#827B6B]">
                  {project.location}
                </p>

                <p className="mt-2 text-xs text-[#827B6B]">
                  {project.year}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#827B6B]">
              {project.description}
            </p>

            <p className="mt-5 text-[10px] tracking-widest uppercase text-[#606B4C] sm:text-xs">
              Conhecer projeto
            </p>
          </Link>
        </article>
      ))}
    </div>
  </section>

  {/* MANIFESTO */}
  <section className="bg-[#D9CFB9] px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-28">
    <p className="mb-7 text-[10px] tracking-[0.3em] uppercase text-[#606B4C] sm:mb-8 sm:text-xs">
      ATELIER 27 / NOSSO OLHAR
    </p>

    <h2 className="max-w-5xl text-4xl font-light leading-tight sm:text-5xl md:text-7xl">
      A arquitetura não ocupa apenas espaços.
      <span className="text-[#606B4C]">
        {" "}Ela cria possibilidades.
      </span>
    </h2>
  </section>

  {/* CONTATO */}
  <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-28">
    <p className="mb-7 text-[10px] tracking-[0.3em] uppercase text-[#827B6B] sm:text-xs">
      ATELIER 27 / NOVOS PROJETOS
    </p>

    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:gap-10">
      <h2 className="max-w-3xl text-4xl font-light sm:text-5xl md:text-7xl">
        Vamos construir algo extraordinário?
      </h2>

      <Link
        href="/contato"
        className="bg-[#606B4C] px-7 py-5 text-[10px] tracking-widest uppercase text-white transition hover:bg-[#414B35] sm:px-8 sm:text-xs"
      >
        Inicie uma conversa
      </Link>
    </div>
  </section>

  {/* RODAPÉ */}
  <footer className="bg-[#292D25] px-5 pb-8 pt-14 text-[#F3F0E8] sm:px-8 sm:pt-16 md:px-16">
    <div className="flex flex-col justify-between gap-10 sm:flex-row sm:gap-12">
      <div>
        <span className="text-6xl font-light sm:text-7xl">27</span>

        <p className="mt-2 text-xs tracking-[0.35em]">
          ATELIER
        </p>

        <p className="mt-5 text-xs text-white/50">
          Arquitetura com identidade.
        </p>
      </div>

      <div className="flex flex-col gap-4 text-[10px] tracking-widest uppercase sm:text-xs">
        <Link href="/">Início</Link>
        <Link href="/escritorio">O escritório</Link>
        <Link href="/servicos">Serviços</Link>
        <Link href="/projetos">Projetos</Link>
        <Link href="/diario">Diário</Link>
        <Link href="/contato">Contato</Link>
      </div>
    </div>

    <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/20 pt-6 text-[9px] text-white/50 sm:mt-16 sm:flex-row sm:text-[10px]">
      <span>© 2026 ATELIER 27 — ÉLORA DIGITAL STUDIO</span>
      <span>ARCHITECTURE WITH IDENTITY.</span>
    </div>
  </footer>
</main>

);
}
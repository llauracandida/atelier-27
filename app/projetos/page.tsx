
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
    <main className="min-h-screen bg-[#F3F0E8] text-[#292D25]">

      
{/* CABEÇALHO */}
<header className="flex items-center justify-between px-8 md:px-16 py-7 border-b border-[#827B6B]/30">
  <Link href="/" className="flex flex-col leading-none">
    <span className="text-3xl font-semibold tracking-tight">27</span>
    <span className="text-[9px] tracking-[0.35em] mt-1">
      ATELIER
    </span>
  </Link>

  <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
    <Link href="/" className="hover:text-[#827B6B] transition">Início</Link>
    <Link href="/escritorio" className="hover:text-[#827B6B] transition">O escritório</Link>
    <Link href="/servicos" className="hover:text-[#827B6B] transition">Serviços</Link>
    <Link href="/projetos" className="text-[#606B4C]">Projetos</Link>
    <Link href="/diario" className="hover:text-[#827B6B] transition">Diário</Link>
  </nav>

  <Link
    href="/contato"
    className="border border-[#606B4C] px-5 py-3 text-[10px] tracking-widest uppercase hover:bg-[#606B4C] hover:text-white transition"
  >
    Contato ↗
  </Link>
</header>


      {/* ABERTURA */}
      <section className="px-8 md:px-16 pt-24 pb-20">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-10">
          ATELIER 27 / PORTFÓLIO
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-end">
          <h1 className="text-6xl md:text-8xl font-light leading-[1.05]">
            Espaços
            <br />
            com
            <br />
            <span className="text-[#606B4C]">identidade.</span>
          </h1>

          <div className="max-w-lg md:pb-3">
            <p className="text-lg leading-9">
              Cada projeto representa uma investigação sobre
              formas, materiais e possibilidades. Uma coleção
              de espaços que traduzem diferentes histórias,
              necessidades e maneiras de viver.
            </p>

            <p className="text-xs tracking-widest uppercase text-[#827B6B] mt-8">
              Arquitetura · Interiores · Comercial
            </p>
          </div>
        </div>
      </section>

      {/* DESTAQUE */}
      <section className="px-8 md:px-16 pb-20">
        <Link
          href={featured.href}
          aria-label="Conheça o projeto Casa Horizonte"
          className="group block"
        >
          <div
            className="relative h-[450px] md:h-[680px] bg-cover bg-center overflow-hidden"
            style={{
              backgroundImage: `url('${featured.image}')`,
            }}
          >
            <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/35" />

            <div className="absolute bottom-10 left-8 md:left-14 text-white">
              <p className="text-xs tracking-[0.3em] uppercase mb-4">
                Projeto em destaque / 01
              </p>

              <h2 className="text-4xl md:text-6xl font-light">
                Casa Horizonte
              </h2>

              <p className="text-sm mt-4 text-white/80">
                Arquitetura residencial — 2026
              </p>

              <p className="text-xs tracking-widest uppercase mt-6">
                Conhecer projeto ↗
              </p>
            </div>

            <span className="absolute top-10 right-10 text-white text-6xl font-light">
              27
            </span>
          </div>
        </Link>
      </section>

      {/* GALERIA */}
      <section className="px-8 md:px-16 py-20">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-5">
              01 / Nossa seleção
            </p>

            <h2 className="text-4xl md:text-6xl font-light">
              Projetos
              <br />
              selecionados
            </h2>
          </div>

          <span className="hidden md:block text-xs text-[#827B6B]">
            04 projetos / 2026
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-20">
          {projects.slice(1).map((project) => (
            <article
              key={project.number}
              className={
                project.size === "large"
                  ? "md:col-span-2"
                  : ""
              }
            >
              <Link href={project.href} className="group block">
                <div
                  className={`relative overflow-hidden bg-[#D9CFB9] ${
                    project.size === "large"
                      ? "h-[400px] md:h-[650px]"
                      : "h-[350px] md:h-[480px]"
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${project.image}')`,
                    }}
                  />

                  <span className="absolute top-6 left-6 text-white text-xs tracking-widest">
                    {project.number} / 04
                  </span>
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-5 mt-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light group-hover:text-[#606B4C] transition">
                      {project.name}
                    </h3>

                    <p className="text-xs text-[#827B6B] mt-3">
                      {project.category}
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p className="text-xs text-[#827B6B]">
                      {project.location}
                    </p>

                    <p className="text-xs text-[#827B6B] mt-2">
                      {project.year}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#827B6B] leading-7 mt-5 max-w-xl">
                  {project.description}
                </p>

                <p className="text-xs uppercase tracking-widest text-[#606B4C] mt-5">
                  Conhecer projeto ↗
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="bg-[#D9CFB9] px-8 md:px-16 py-28">
        <p className="text-xs tracking-[0.3em] uppercase text-[#606B4C] mb-8">
          ATELIER 27 / NOSSO OLHAR
        </p>

        <h2 className="text-5xl md:text-7xl font-light leading-tight max-w-5xl">
          A arquitetura não ocupa apenas espaços.
          <span className="text-[#606B4C]">
            {" "}Ela cria possibilidades.
          </span>
        </h2>
      </section>

      {/* CONTATO */}
      <section className="px-8 md:px-16 py-28">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-7">
          ATELIER 27 / NOVOS PROJETOS
        </p>

        <div className="flex flex-col md:flex-row justify-between gap-10 items-start">
          <h2 className="text-5xl md:text-7xl font-light max-w-3xl">
            Vamos construir algo extraordinário?
          </h2>

          <Link
           href="/contato"
            className="bg-[#606B4C] text-white px-8 py-5 text-xs tracking-widest uppercase hover:bg-[#414B35] transition"
          >
            Inicie uma conversa ↗
          </Link>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#292D25] text-[#F3F0E8] px-8 md:px-16 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div>
            <span className="text-7xl font-light">27</span>

            <p className="text-xs tracking-[0.35em] mt-2">
              ATELIER
            </p>

            <p className="text-xs text-white/50 mt-5">
              Arquitetura com identidade.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-xs tracking-widest uppercase">
            <Link href="/">Início</Link>
            <Link href="/escritorio">O escritório</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/projetos">Projetos</Link>
            <Link href="/diario">Diário</Link>
            <Link href="/contato">Contato</Link>
          </div>
        </div>

        <div className="border-t border-white/20 mt-16 pt-6 flex flex-col md:flex-row justify-between gap-4 text-[10px] text-white/50">
          <span>© 2026 ATELIER 27 — ÉLORA DIGITAL STUDIO</span>
          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>
    </main>
  );
}

import Link from "next/link";

const project = {
  name: "Casa Horizonte",
  category: "Arquitetura residencial",
  location: "Minas Gerais, Brasil",
  year: "2026",
  area: "280 m²",
};

export default function ProjectPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292B26]">

      {/* CABEÇALHO */}
      <header className="flex items-center justify-between gap-4 border-b border-[#C9C2B4]/60 px-5 py-5 sm:px-8 sm:py-7 md:px-16">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-3xl font-semibold tracking-tight">27</span>
          <span className="text-[10px] tracking-[0.25em] sm:text-xs">ATELIER</span>
        </Link>

        <Link
          href="/projetos"
          className="text-[9px] tracking-[0.12em] transition hover:opacity-60 sm:text-xs sm:tracking-[0.18em]"
        >
          VOLTAR AOS PROJETOS
        </Link>
      </header>

      {/* ABERTURA */}
      <section className="px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 md:px-16 md:pt-28">
        <p className="mb-6 text-[10px] uppercase tracking-[0.2em] text-[#827B6B] sm:text-xs sm:tracking-[0.25em]">
          {project.category} — {project.year}
        </p>

        <h1 className="max-w-5xl text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
          Casa
          <br />
          <span className="italic">Horizonte.</span>
        </h1>

        <p className="mt-7 max-w-xl text-sm leading-7 text-[#716E64] sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
          Uma arquitetura que aproxima o morar da natureza, explorando a luz,
          os materiais naturais e a relação entre os espaços e a paisagem.
        </p>
      </section>

      {/* IMAGEM PRINCIPAL */}
      <section className="px-3 sm:px-5 md:px-10">
        <div
          className="h-[280px] w-full bg-cover bg-center sm:h-[420px] md:h-[580px] lg:h-[680px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=2000')",
          }}
        />
      </section>

      {/* CONCEITO */}
      <section className="grid gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:gap-12 md:px-16 md:py-32">
        <div>
          <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#827B6B] sm:text-xs sm:tracking-[0.25em]">
            O conceito
          </p>

          <h2 className="max-w-lg text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            Espaços que respiram junto com a paisagem.
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-7 text-[#716E64] sm:space-y-6 sm:leading-8 md:pt-10 md:text-base">
          <p>
            A Casa Horizonte nasce da ideia de criar uma conexão sensível entre
            arquitetura e natureza. O projeto valoriza a integração dos
            ambientes, a entrada de luz natural e a continuidade visual entre
            interior e exterior.
          </p>

          <p>
            Materiais como madeira, pedra e concreto estabelecem uma linguagem
            equilibrada, onde a simplicidade das formas permite que a
            experiência de habitar seja protagonista.
          </p>
        </div>
      </section>

      {/* GALERIA */}
      <section className="grid gap-3 px-3 sm:gap-4 sm:px-5 md:grid-cols-2 md:px-10">
        <div
          className="h-[280px] bg-cover bg-center sm:h-[400px] md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200')",
          }}
        />

        <div
          className="h-[280px] bg-cover bg-center sm:h-[400px] md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=85&w=1200')",
          }}
        />
      </section>

      {/* INFORMAÇÕES */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-32">
        <p className="mb-10 text-[10px] uppercase tracking-[0.2em] text-[#827B6B] sm:mb-12 sm:text-xs sm:tracking-[0.25em]">
          Informações do projeto
        </p>

        <div className="grid grid-cols-2 gap-x-5 gap-y-9 border-t border-[#C9C2B4] pt-7 sm:gap-y-12 md:grid-cols-4">
          {[
            ["Localização", project.location],
            ["Ano", project.year],
            ["Área", project.area],
            ["Categoria", project.category],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="mb-3 text-[10px] text-[#827B6B] sm:text-xs">
                {label}
              </p>
              <p className="text-sm leading-6 sm:text-base">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="flex flex-col gap-5 border-t border-[#C9C2B4] px-5 py-8 sm:px-8 sm:py-10 md:flex-row md:items-center md:justify-between md:px-16">
        <Link
          href="/projetos"
          className="text-xs transition hover:opacity-60 sm:text-sm"
        >
          Voltar para todos os projetos
        </Link>

        <p className="text-[9px] tracking-[0.12em] text-[#827B6B] sm:text-xs sm:tracking-[0.18em]">
          ATELIER 27 — ARCHITECTURE WITH IDENTITY.
        </p>
      </footer>
    </main>
  );
}
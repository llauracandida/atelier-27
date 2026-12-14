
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
    <main className="min-h-screen bg-[#F3F0E8] text-[#292B26]">
      <header className="flex items-center justify-between px-6 py-7 md:px-16">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-3xl font-semibold tracking-tight">27</span>
          <span className="text-xs tracking-[0.25em]">ATELIER</span>
        </Link>

        <Link
          href="/projetos"
          className="text-xs tracking-[0.18em] hover:opacity-60"
        >
          VOLTAR AOS PROJETOS
        </Link>
      </header>

      <section className="px-6 pb-16 pt-20 md:px-16 md:pt-28">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
          {project.category} — {project.year}
        </p>

        <h1 className="max-w-5xl text-6xl font-light leading-[1.05] tracking-tight md:text-8xl">
          Casa
          <br />
          <span className="italic">Horizonte.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-[#716E64] md:text-lg">
          Uma arquitetura que aproxima o morar da natureza, explorando a luz,
          os materiais naturais e a relação entre os espaços e a paisagem.
        </p>
      </section>

      <section className="px-4 md:px-10">
        <div
          className="h-[420px] w-full bg-cover bg-center md:h-[680px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=2000')",
          }}
        />
      </section>

      <section className="grid gap-12 px-6 py-24 md:grid-cols-2 md:px-16 md:py-32">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
            O conceito
          </p>
          <h2 className="max-w-lg text-4xl font-light leading-tight md:text-5xl">
            Espaços que respiram junto com a paisagem.
          </h2>
        </div>

        <div className="space-y-6 text-sm leading-8 text-[#716E64] md:pt-10 md:text-base">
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

      <section className="grid gap-4 px-4 md:grid-cols-2 md:px-10">
        <div
          className="h-[380px] bg-cover bg-center md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200')",
          }}
        />
        <div
          className="h-[380px] bg-cover bg-center md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=85&w=1200')",
          }}
        />
      </section>

      <section className="px-6 py-24 md:px-16 md:py-32">
        <p className="mb-12 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
          Informações do projeto
        </p>

        <div className="grid grid-cols-2 gap-y-12 border-t border-[#C9C2B4] pt-8 md:grid-cols-4">
          {[
            ["Localização", project.location],
            ["Ano", project.year],
            ["Área", project.area],
            ["Categoria", project.category],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="mb-3 text-xs text-[#827B6B]">{label}</p>
              <p className="text-sm md:text-base">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-col gap-6 border-t border-[#C9C2B4] px-6 py-10 md:flex-row md:items-center md:justify-between md:px-16">
        <Link href="/projetos" className="text-sm hover:opacity-60">
          ← Voltar para todos os projetos
        </Link>

        <p className="text-xs tracking-[0.18em] text-[#827B6B]">
          ATELIER 27 — ARCHITECTURE WITH IDENTITY.
        </p>
      </footer>
    </main>
  );
}

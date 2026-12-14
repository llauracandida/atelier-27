
import Link from "next/link";

export default function CasaEssencialPage() {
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
          Arquitetura residencial — 2026
        </p>

        <h1 className="max-w-5xl text-6xl font-light leading-[1.05] tracking-tight md:text-8xl">
          Casa
          <br />
          <span className="italic">Essencial.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-[#716E64] md:text-lg">
          Menos excessos, mais significado. Uma residência que encontra
          beleza na simplicidade das formas, na materialidade e na luz.
        </p>
      </section>

      <section className="px-4 md:px-10">
        <div
          className="h-[420px] w-full bg-cover bg-center md:h-[680px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=2000')",
          }}
        />
      </section>

      <section className="grid gap-12 px-6 py-24 md:grid-cols-2 md:px-16 md:py-32">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
            O conceito
          </p>

          <h2 className="max-w-lg text-4xl font-light leading-tight md:text-5xl">
            A beleza de tudo aquilo que é essencial.
          </h2>
        </div>

        <div className="space-y-6 text-sm leading-8 text-[#716E64] md:pt-10 md:text-base">
          <p>
            A Casa Essencial parte de uma investigação sobre proporção,
            funcionalidade e simplicidade. Cada ambiente foi pensado para
            valorizar o uso cotidiano e proporcionar uma experiência de morar
            mais fluida e confortável.
          </p>

          <p>
            Volumes bem definidos, superfícies naturais e uma paleta de tons
            neutros criam uma arquitetura atemporal. A luz percorre os espaços
            e evidencia a textura dos materiais, transformando detalhes em
            elementos de expressão.
          </p>
        </div>
      </section>

      <section className="grid gap-4 px-4 md:grid-cols-2 md:px-10">
        <div
          className="h-[380px] bg-cover bg-center md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=85&w=1200')",
          }}
        />

        <div
          className="h-[380px] bg-cover bg-center md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600210492493-0946911123ea?q=85&w=1200')",
          }}
        />
      </section>

      <section className="px-6 py-24 md:px-16 md:py-32">
        <p className="mb-12 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
          Informações do projeto
        </p>

        <div className="grid grid-cols-2 gap-y-12 border-t border-[#C9C2B4] pt-8 md:grid-cols-4">
          {[
            ["Localização", "Belo Horizonte, Brasil"],
            ["Ano", "2026"],
            ["Área", "220 m²"],
            ["Categoria", "Arquitetura residencial"],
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

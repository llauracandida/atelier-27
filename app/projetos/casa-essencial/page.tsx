import Link from "next/link";

export default function CasaEssencialPage() {
return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292B26]">
{/* CABEÇALHO */}
<header className="flex flex-col gap-5 border-b border-[#C9C2B4] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-16">
<Link href="/" className="flex items-center gap-3">
<span className="text-3xl font-semibold tracking-tight">27</span>
<span className="text-xs tracking-[0.25em]">ATELIER</span>
</Link>

    <Link
      href="/projetos"
      className="w-fit text-[10px] tracking-[0.18em] transition hover:opacity-60 sm:text-xs"
    >
      VOLTAR AOS PROJETOS
    </Link>
  </header>

  {/* ABERTURA */}
  <section className="px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-20 md:px-16 md:pt-28">
    <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-xs">
      Arquitetura residencial — 2026
    </p>

    <h1 className="max-w-5xl text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
      Casa
      <br />
      <span className="italic">Essencial.</span>
    </h1>

    <p className="mt-7 max-w-xl text-base leading-8 text-[#716E64] sm:mt-8 sm:text-lg">
      Menos excessos, mais significado. Uma residência que encontra
      beleza na simplicidade das formas, na materialidade e na luz.
    </p>
  </section>

  {/* IMAGEM PRINCIPAL */}
  <section className="px-3 sm:px-5 md:px-10">
    <div
      className="h-[300px] w-full bg-cover bg-center sm:h-[430px] md:h-[580px] lg:h-[680px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=2000')",
      }}
    />
  </section>

  {/* CONCEITO */}
  <section className="grid gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:gap-12 md:px-16 md:py-32">
    <div>
      <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-xs">
        O conceito
      </p>

      <h2 className="max-w-lg text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
        A beleza de tudo aquilo que é essencial.
      </h2>
    </div>

    <div className="space-y-5 text-sm leading-8 text-[#716E64] sm:space-y-6 sm:text-base md:pt-10">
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

  {/* GALERIA */}
  <section className="grid gap-3 px-3 sm:gap-4 sm:px-5 md:grid-cols-2 md:px-10">
    <div
      className="h-[280px] bg-cover bg-center sm:h-[380px] md:h-[480px] lg:h-[560px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=85&w=1200')",
      }}
    />

    <div
      className="h-[280px] bg-cover bg-center sm:h-[380px] md:h-[480px] lg:h-[560px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600210492493-0946911123ea?q=85&w=1200')",
      }}
    />
  </section>

  {/* INFORMAÇÕES */}
  <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-32">
    <p className="mb-9 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:mb-12 sm:text-xs">
      Informações do projeto
    </p>

    <div className="grid grid-cols-2 gap-x-5 gap-y-9 border-t border-[#C9C2B4] pt-7 sm:gap-y-12 sm:pt-8 md:grid-cols-4">
      {[
        ["Localização", "Belo Horizonte, Brasil"],
        ["Ano", "2026"],
        ["Área", "220 m²"],
        ["Categoria", "Arquitetura residencial"],
      ].map(([label, value]) => (
        <div key={label}>
          <p className="mb-3 text-xs text-[#827B6B]">{label}</p>
          <p className="text-sm leading-6 sm:text-base">{value}</p>
        </div>
      ))}
    </div>
  </section>

  {/* RODAPÉ */}
  <footer className="flex flex-col gap-5 border-t border-[#C9C2B4] px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between md:px-16 md:py-10">
    <Link
      href="/projetos"
      className="w-fit text-xs transition hover:opacity-60 sm:text-sm"
    >
      Voltar para todos os projetos
    </Link>

    <p className="text-[9px] leading-5 tracking-[0.15em] text-[#827B6B] sm:text-xs sm:tracking-[0.18em]">
      ATELIER 27 — ARCHITECTURE WITH IDENTITY.
    </p>
  </footer>
</main>

);
}
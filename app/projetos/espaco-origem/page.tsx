import Link from "next/link";

export default function EspacoOrigemPage() {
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
      Arquitetura comercial — 2026
    </p>

    <h1 className="max-w-5xl text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
      Espaço
      <br />
      <span className="italic">Origem.</span>
    </h1>

    <p className="mt-7 max-w-xl text-base leading-8 text-[#716E64] sm:mt-8 sm:text-lg">
      Um ambiente onde arquitetura, identidade e experiência se encontram.
      Um espaço criado para despertar sentidos e construir conexões.
    </p>
  </section>

  {/* IMAGEM PRINCIPAL */}
  <section className="px-3 sm:px-5 md:px-10">
    <div
      className="h-[300px] w-full bg-cover bg-center sm:h-[430px] md:h-[580px] lg:h-[680px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=2000')",
      }}
    />
  </section>

  {/* CONCEITO */}
  <section className="grid gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:gap-12 md:px-16 md:py-32">
    <div>
      <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-xs">
        A experiência
      </p>

      <h2 className="max-w-lg text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
        Arquitetura que cria encontros e experiências.
      </h2>
    </div>

    <div className="space-y-5 text-sm leading-8 text-[#716E64] sm:space-y-6 sm:text-base md:pt-10">
      <p>
        O Espaço Origem propõe uma nova maneira de experimentar ambientes
        comerciais. Mais do que atender a uma função, o projeto busca
        construir uma identidade espacial capaz de aproximar pessoas,
        estimular percepções e transmitir valores.
      </p>

      <p>
        A composição combina materiais de presença marcante, iluminação
        cuidadosamente planejada e uma organização espacial fluida.
        Cada elemento participa da construção de uma atmosfera própria,
        equilibrando expressão estética e funcionalidade.
      </p>
    </div>
  </section>

  {/* GALERIA */}
  <section className="grid gap-3 px-3 sm:gap-4 sm:px-5 md:grid-cols-2 md:px-10">
    <div
      className="h-[280px] bg-cover bg-center sm:h-[380px] md:h-[480px] lg:h-[560px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200')",
      }}
    />

    <div
      className="h-[280px] bg-cover bg-center sm:h-[380px] md:h-[480px] lg:h-[560px]"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=85&w=1200')",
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
        ["Área", "160 m²"],
        ["Categoria", "Arquitetura comercial"],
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
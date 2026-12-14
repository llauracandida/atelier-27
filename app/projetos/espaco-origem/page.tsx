
import Link from "next/link";

export default function EspacoOrigemPage() {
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
          Arquitetura comercial — 2026
        </p>

        <h1 className="max-w-5xl text-6xl font-light leading-[1.05] tracking-tight md:text-8xl">
          Espaço
          <br />
          <span className="italic">Origem.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-[#716E64] md:text-lg">
          Um ambiente onde arquitetura, identidade e experiência se encontram.
          Um espaço criado para despertar sentidos e construir conexões.
        </p>
      </section>

      <section className="px-4 md:px-10">
        <div
          className="h-[420px] w-full bg-cover bg-center md:h-[680px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=2000')",
          }}
        />
      </section>

      <section className="grid gap-12 px-6 py-24 md:grid-cols-2 md:px-16 md:py-32">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#827B6B]">
            A experiência
          </p>

          <h2 className="max-w-lg text-4xl font-light leading-tight md:text-5xl">
            Arquitetura que cria encontros e experiências.
          </h2>
        </div>

        <div className="space-y-6 text-sm leading-8 text-[#716E64] md:pt-10 md:text-base">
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

      <section className="grid gap-4 px-4 md:grid-cols-2 md:px-10">
        <div
          className="h-[380px] bg-cover bg-center md:h-[560px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200')",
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
            ["Localização", "Belo Horizonte, Brasil"],
            ["Ano", "2026"],
            ["Área", "160 m²"],
            ["Categoria", "Arquitetura comercial"],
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

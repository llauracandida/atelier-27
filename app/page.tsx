export default function Home() {
return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292D25]">

  {/* MENU */}
  <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[#827B6B]/30 px-5 py-6 sm:px-8 md:px-16 md:py-7">
    <a href="/" className="flex flex-col leading-none">
      <span className="text-3xl font-semibold tracking-tight">27</span>
      <span className="mt-1 text-[9px] tracking-[0.35em]">ATELIER</span>
    </a>

    <nav className="hidden items-center gap-8 text-xs uppercase tracking-widest md:flex">
      <a href="/" className="transition hover:text-[#827B6B]">Início</a>
      <a href="/escritorio" className="transition hover:text-[#827B6B]">O escritório</a>
      <a href="/servicos" className="transition hover:text-[#827B6B]">Serviços</a>
      <a href="/projetos" className="transition hover:text-[#827B6B]">Projetos</a>
      <a href="/diario" className="transition hover:text-[#827B6B]">Diário</a>
    </nav>

    <a
      href="/contato"
      className="border border-[#606B4C] px-4 py-3 text-[9px] uppercase tracking-widest transition hover:bg-[#606B4C] hover:text-white sm:px-5 sm:text-[10px]"
    >
      Contato
    </a>
  </header>

  {/* CAPA */}
  <section className="px-5 pb-12 pt-10 sm:px-8 md:px-16 md:pb-16 md:pt-14">
    <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
      <p className="text-[9px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-[10px] sm:tracking-[0.3em]">
        Arquitetura · Interiores · Espaços
      </p>
      <p className="hidden text-xs text-[#827B6B] md:block">
        Belo Horizonte — Brasil
      </p>
    </div>

    <div className="relative min-h-[580px] overflow-hidden bg-[#606B4C] sm:min-h-[620px] md:min-h-[680px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(24,30,22,0.55), rgba(24,30,22,0.05)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')"
        }}
      />

      <div className="relative z-10 flex min-h-[580px] flex-col justify-between p-6 text-white sm:min-h-[620px] sm:p-10 md:min-h-[680px] md:p-16">
        <div className="flex items-start justify-between gap-4">
          <span className="text-[9px] uppercase tracking-[0.25em] sm:text-xs sm:tracking-[0.3em]">
            Arquitetura contemporânea
          </span>
          <span className="text-6xl font-light tracking-tighter sm:text-7xl md:text-8xl">
            27
          </span>
        </div>

        <div className="max-w-3xl">
          <p className="mb-5 text-[10px] uppercase tracking-[0.25em] sm:mb-6 sm:text-xs sm:tracking-[0.35em]">
            Espaços que contam histórias
          </p>

          <h1 className="text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
            Arquitetura
            <br />
            com identidade<span className="text-[#D9CFB9]">.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-7 md:mt-10 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-7 text-white/80">
              Criamos espaços que conectam estética, funcionalidade
              e natureza. Projetos pensados para transformar
              a maneira de viver e experimentar os ambientes.
            </p>

            <a
              href="/projetos"
              className="w-fit border-b border-white pb-2 text-[10px] uppercase tracking-widest transition hover:text-[#D9CFB9] sm:text-xs"
            >
              Explore nossos projetos
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-5 flex justify-between gap-3 text-[9px] uppercase tracking-widest text-[#827B6B] sm:text-[10px]">
      <span>01 — 03 / Nossa essência</span>
      <span>Design com propósito</span>
    </div>
  </section>

  {/* ESCRITÓRIO */}
  <section id="escritorio" className="grid gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:px-16 md:py-28">
    <div>
      <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#827B6B]">
        01 / O escritório
      </p>
      <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
        A arquitetura
        <br />
        começa com
        <br />
        uma ideia.
      </h2>
    </div>

    <div className="flex max-w-lg flex-col justify-center">
      <p className="text-base leading-8 sm:text-lg sm:leading-9">
        Acreditamos que a arquitetura vai além da construção.
        Ela é uma forma de expressão, capaz de traduzir
        identidades e criar conexões entre pessoas e espaços.
      </p>
      <p className="mt-6 text-sm leading-7 text-[#827B6B]">
        Nosso olhar combina experimentação, sensibilidade
        e funcionalidade para desenvolver projetos
        contemporâneos, autênticos e atemporais.
      </p>
      <a
        href="/escritorio"
        className="mt-8 w-fit border-b border-[#606B4C] pb-2 text-xs uppercase tracking-widest transition hover:text-[#606B4C]"
      >
        Conheça nosso conceito
      </a>
    </div>
  </section>

  {/* SERVIÇOS */}
  <section id="servicos" className="bg-[#D9CFB9] px-5 py-20 sm:px-8 md:px-16 md:py-24">
    <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#606B4C]">
      02 / O que fazemos
    </p>

    <h2 className="mb-12 text-4xl font-light sm:mb-16 sm:text-5xl md:text-6xl">
      Nossas especialidades
    </h2>

    <div className="grid gap-10 md:grid-cols-3 md:gap-12">
      {[
        ["01", "Arquitetura residencial", "Projetos que transformam casas em espaços de pertencimento e expressão."],
        ["02", "Design de interiores", "Ambientes que equilibram conforto, funcionalidade e personalidade."],
        ["03", "Arquitetura comercial", "Espaços que traduzem a essência de marcas e negócios."]
      ].map(([number, title, description]) => (
        <article key={number} className="border-t border-[#827B6B] pt-6">
          <span className="text-sm text-[#606B4C]">{number}</span>
          <h3 className="mb-5 mt-8 text-2xl font-light">{title}</h3>
          <p className="text-sm leading-7 text-[#625F53]">{description}</p>
        </article>
      ))}
    </div>

    <a
      href="/servicos"
      className="mt-12 inline-block w-fit border-b border-[#606B4C] pb-2 text-xs uppercase tracking-widest transition hover:text-[#606B4C] md:mt-14"
    >
      Conheça nossos serviços
    </a>
  </section>

  {/* PROJETOS */}
  <section id="projetos" className="px-5 py-20 sm:px-8 md:px-16 md:py-28">
    <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#827B6B]">
          03 / Portfólio
        </p>
        <h2 className="text-4xl font-light sm:text-5xl md:text-6xl">
          Projetos selecionados
        </h2>
      </div>
      <a
        href="/projetos"
        className="w-fit border-b border-[#606B4C] pb-2 text-xs uppercase tracking-widest transition hover:text-[#606B4C]"
      >
        Conheça nosso trabalho
      </a>
    </div>

    <div className="grid gap-10 md:grid-cols-2 md:gap-8">
      <a href="/projetos/casa-horizonte" className="group block">
        <div
          className="h-[300px] bg-cover bg-center transition duration-500 group-hover:scale-[1.01] sm:h-[380px] md:h-[500px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')"
          }}
        />
        <div className="mt-5 flex justify-between gap-4">
          <div>
            <h3 className="text-xl">Casa Horizonte</h3>
            <p className="mt-2 text-xs text-[#827B6B]">Arquitetura residencial</p>
          </div>
          <span className="text-xs text-[#827B6B]">01 / 03</span>
        </div>
      </a>

      <a href="/projetos/refugio-natural" className="group block md:mt-24">
        <div
          className="h-[300px] bg-cover bg-center transition duration-500 group-hover:scale-[1.01] sm:h-[380px] md:h-[500px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85')"
          }}
        />
        <div className="mt-5 flex justify-between gap-4">
          <div>
            <h3 className="text-xl">Refúgio Natural</h3>
            <p className="mt-2 text-xs text-[#827B6B]">Design de interiores</p>
          </div>
          <span className="text-xs text-[#827B6B]">02 / 03</span>
        </div>
      </a>
    </div>
  </section>

  {/* DIÁRIO */}
  <section id="diario" className="bg-[#606B4C] px-5 py-20 text-[#F3F0E8] sm:px-8 md:px-16 md:py-24">
    <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#D9CFB9]">
      04 / Diário de projetos
    </p>
    <div className="grid items-end gap-10 md:grid-cols-2 md:gap-12">
      <h2 className="text-5xl font-light leading-tight sm:text-6xl md:text-7xl">
        Ideias em
        <br />
        construção.
      </h2>
      <div>
        <p className="max-w-md text-sm leading-8 text-white/75">
          Um espaço dedicado aos processos criativos, referências,
          materiais e inspirações que fazem parte do nosso universo.
          Porque toda grande arquitetura começa muito antes
          de sua construção.
        </p>

        <a
          href="/diario"
          className="mt-8 inline-block w-fit border-b border-white pb-2 text-xs uppercase tracking-widest transition hover:text-[#D9CFB9]"
        >
          Explorar o diário
        </a>
      </div>
    </div>
  </section>

  {/* CONTATO */}
  <section id="contato" className="px-5 py-20 sm:px-8 md:px-16 md:py-28">
    <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#827B6B]">
      05 / Vamos conversar?
    </p>

    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:gap-10">
      <h2 className="max-w-2xl text-5xl font-light leading-tight sm:text-6xl md:text-7xl">
        Seu próximo projeto começa aqui.
      </h2>

      <a
        href="/contato"
        className="bg-[#606B4C] px-7 py-5 text-xs uppercase tracking-widest text-white transition hover:bg-[#414B35] sm:px-8"
      >
        Inicie uma conversa
      </a>
    </div>
  </section>

  {/* RODAPÉ */}
  <footer className="bg-[#292D25] px-5 pb-8 pt-16 text-[#F3F0E8] sm:px-8 md:px-16">
    <div className="flex flex-col justify-between gap-12 md:flex-row">
      <div>
        <span className="text-7xl font-light">27</span>
        <p className="mt-2 text-xs tracking-[0.35em]">ATELIER</p>
        <p className="mt-5 text-xs text-white/50">
          Arquitetura com identidade.
        </p>
      </div>

      <div className="flex flex-col gap-4 text-xs uppercase tracking-widest">
        <a href="/">Início</a>
        <a href="/escritorio">O escritório</a>
        <a href="/servicos">Serviços</a>
        <a href="/projetos">Projetos</a>
        <a href="/diario">Diário</a>
        <a href="/contato">Contato</a>
      </div>
    </div>

    <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/20 pt-6 text-[9px] text-white/50 sm:text-[10px] md:flex-row">
      <span>© 2026 ATELIER 27 — UM PROJETO ÉLORA DIGITAL STUDIO</span>
      <span>ARCHITECTURE WITH IDENTITY.</span>
    </div>
  </footer>
</main>

);
}
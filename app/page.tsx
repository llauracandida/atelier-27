
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#292D25]">

      {/* MENU */}
      <header className="flex items-center justify-between px-8 md:px-16 py-7 border-b border-[#827B6B]/30">
        <a href="/" className="flex flex-col leading-none">
          <span className="text-3xl font-semibold tracking-tight">27</span>
          <span className="text-[9px] tracking-[0.35em] mt-1">ATELIER</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase">
          <a href="/" className="hover:text-[#827B6B] transition">Início</a>
          <a href="/escritorio" className="hover:text-[#827B6B] transition">O escritório</a>
          <a href="/servicos" className="hover:text-[#827B6B] transition">Serviços</a>
          <a href="/projetos" className="hover:text-[#827B6B] transition">Projetos</a>
          <a href="/diario" className="hover:text-[#827B6B] transition">Diário</a>
        </nav>

        <a
          href="/contato"
          className="border border-[#606B4C] px-5 py-3 text-[10px] tracking-widest uppercase hover:bg-[#606B4C] hover:text-white transition"
        >
          Contato ↗
        </a>
      </header>

      {/* CAPA */}
      <section className="px-6 md:px-16 pt-14 pb-16">
        <div className="flex justify-between items-end mb-8">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#827B6B]">
            Arquitetura · Interiores · Espaços
          </p>
          <p className="hidden md:block text-xs text-[#827B6B]">
            Belo Horizonte — Brasil
          </p>
        </div>

        <div className="relative min-h-[570px] md:min-h-[680px] overflow-hidden bg-[#606B4C]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(24,30,22,0.55), rgba(24,30,22,0.05)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')"
            }}
          />

          <div className="relative z-10 flex flex-col justify-between min-h-[570px] md:min-h-[680px] p-8 md:p-16 text-white">
            <div className="flex justify-between items-start">
              <span className="text-xs tracking-[0.3em] uppercase">
                Arquitetura contemporânea
              </span>
              <span className="text-6xl md:text-8xl font-light tracking-tighter">
                27
              </span>
            </div>

            <div className="max-w-3xl">
              <p className="text-xs tracking-[0.35em] uppercase mb-6">
                Espaços que contam histórias
              </p>

              <h1 className="text-5xl md:text-8xl font-light leading-[1.05] tracking-tight">
                Arquitetura
                <br />
                com identidade<span className="text-[#D9CFB9]">.</span>
              </h1>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-10">
                <p className="max-w-md text-sm leading-7 text-white/80">
                  Criamos espaços que conectam estética, funcionalidade
                  e natureza. Projetos pensados para transformar
                  a maneira de viver e experimentar os ambientes.
                </p>

                <a
                  href="/projetos"
                  className="border-b border-white pb-2 text-xs tracking-widest uppercase w-fit hover:text-[#D9CFB9] transition"
                >
                  Explore nossos projetos ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-5 text-[10px] tracking-widest uppercase text-[#827B6B]">
          <span>01 — 03 / Nossa essência</span>
          <span>Design com propósito</span>
        </div>
      </section>

      {/* ESCRITÓRIO */}
      <section id="escritorio" className="px-8 md:px-16 py-28 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-6">
            01 / O escritório
          </p>
          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            A arquitetura
            <br />
            começa com
            <br />
            uma ideia.
          </h2>
        </div>

        <div className="flex flex-col justify-center max-w-lg">
          <p className="text-lg leading-9">
            Acreditamos que a arquitetura vai além da construção.
            Ela é uma forma de expressão, capaz de traduzir
            identidades e criar conexões entre pessoas e espaços.
          </p>
          <p className="text-sm leading-7 text-[#827B6B] mt-6">
            Nosso olhar combina experimentação, sensibilidade
            e funcionalidade para desenvolver projetos
            contemporâneos, autênticos e atemporais.
          </p>
          <a
            href="/escritorio"
            className="mt-8 text-xs tracking-widest uppercase border-b border-[#606B4C] pb-2 w-fit hover:text-[#606B4C] transition"
          >
            Conheça nosso conceito ↗
          </a>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="bg-[#D9CFB9] px-8 md:px-16 py-24">
        <p className="text-xs tracking-[0.3em] uppercase text-[#606B4C] mb-5">
          02 / O que fazemos
        </p>

        <h2 className="text-4xl md:text-6xl font-light mb-16">
          Nossas especialidades
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            ["01", "Arquitetura residencial", "Projetos que transformam casas em espaços de pertencimento e expressão."],
            ["02", "Design de interiores", "Ambientes que equilibram conforto, funcionalidade e personalidade."],
            ["03", "Arquitetura comercial", "Espaços que traduzem a essência de marcas e negócios."]
          ].map(([number, title, description]) => (
            <article key={number} className="border-t border-[#827B6B] pt-6">
              <span className="text-sm text-[#606B4C]">{number}</span>
              <h3 className="text-2xl font-light mt-8 mb-5">{title}</h3>
              <p className="text-sm leading-7 text-[#625F53]">{description}</p>
            </article>
          ))}
        </div>

        <a
          href="/servicos"
          className="inline-block mt-14 border-b border-[#606B4C] pb-2 text-xs tracking-widest uppercase hover:text-[#606B4C] transition"
        >
          Conheça nossos serviços ↗
        </a>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="px-8 md:px-16 py-28">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-5">
              03 / Portfólio
            </p>
            <h2 className="text-4xl md:text-6xl font-light">
              Projetos selecionados
            </h2>
          </div>
          <a
            href="/projetos"
            className="text-xs tracking-widest uppercase border-b border-[#606B4C] pb-2 w-fit hover:text-[#606B4C] transition"
          >
            Conheça nosso trabalho ↗
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <a href="/projetos/casa-horizonte" className="block group">
            <div
              className="h-[380px] md:h-[500px] bg-cover bg-center transition duration-500 group-hover:scale-[1.01]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')"
              }}
            />
            <div className="flex justify-between mt-5">
              <div>
                <h3 className="text-xl">Casa Horizonte</h3>
                <p className="text-xs text-[#827B6B] mt-2">Arquitetura residencial</p>
              </div>
              <span className="text-xs text-[#827B6B]">01 / 03 ↗</span>
            </div>
          </a>

          <a href="/projetos/refugio-natural" className="block md:mt-24 group">
            <div
              className="h-[380px] md:h-[500px] bg-cover bg-center transition duration-500 group-hover:scale-[1.01]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85')"
              }}
            />
            <div className="flex justify-between mt-5">
              <div>
                <h3 className="text-xl">Refúgio Natural</h3>
                <p className="text-xs text-[#827B6B] mt-2">Design de interiores</p>
              </div>
              <span className="text-xs text-[#827B6B]">02 / 03 ↗</span>
            </div>
          </a>
        </div>
      </section>

      {/* DIÁRIO */}
      <section id="diario" className="bg-[#606B4C] text-[#F3F0E8] px-8 md:px-16 py-24">
        <p className="text-xs tracking-[0.3em] uppercase text-[#D9CFB9] mb-6">
          04 / Diário de projetos
        </p>
        <div className="grid md:grid-cols-2 gap-12 items-end">
          <h2 className="text-5xl md:text-7xl font-light leading-tight">
            Ideias em
            <br />
            construção.
          </h2>
          <div>
            <p className="text-sm leading-8 text-white/75 max-w-md">
              Um espaço dedicado aos processos criativos, referências,
              materiais e inspirações que fazem parte do nosso universo.
              Porque toda grande arquitetura começa muito antes
              de sua construção.
            </p>

            <a
              href="/diario"
              className="inline-block mt-8 border-b border-white pb-2 text-xs tracking-widest uppercase hover:text-[#D9CFB9] transition"
            >
              Explorar o diário ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="px-8 md:px-16 py-28">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-6">
          05 / Vamos conversar?
        </p>

        <div className="flex flex-col md:flex-row justify-between gap-10 items-start">
          <h2 className="text-5xl md:text-7xl font-light leading-tight max-w-2xl">
            Seu próximo projeto começa aqui.
          </h2>

          <a
            href="/contato"
            className="bg-[#606B4C] text-white px-8 py-5 text-xs tracking-widest uppercase hover:bg-[#414B35] transition"
          >
            Inicie uma conversa ↗
          </a>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#292D25] text-[#F3F0E8] px-8 md:px-16 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div>
            <span className="text-7xl font-light">27</span>
            <p className="text-xs tracking-[0.35em] mt-2">ATELIER</p>
            <p className="text-xs text-white/50 mt-5">
              Arquitetura com identidade.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-xs tracking-widest uppercase">
            <a href="/">Início</a>
            <a href="/escritorio">O escritório</a>
            <a href="/servicos">Serviços</a>
            <a href="/projetos">Projetos</a>
            <a href="/diario">Diário</a>
            <a href="/contato">Contato</a>
          </div>
        </div>

        <div className="border-t border-white/20 mt-16 pt-6 flex flex-col md:flex-row justify-between gap-4 text-[10px] text-white/50">
          <span>© 2026 ATELIER 27 — UM PROJETO ÉLORA DIGITAL STUDIO</span>
          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>

    </main>
  );
}

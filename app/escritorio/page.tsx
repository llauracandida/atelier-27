export default function Escritorio() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292D25]">

      {/* CABEÇALHO */}
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[#827B6B]/30 px-5 py-6 sm:px-8 md:px-16 md:py-7">
        <a href="/" className="flex flex-col leading-none">
          <span className="text-3xl font-semibold tracking-tight">27</span>
          <span className="mt-1 text-[9px] tracking-[0.35em]">ATELIER</span>
        </a>

        <nav className="hidden items-center gap-8 text-xs uppercase tracking-widest md:flex">
          <a href="/" className="transition hover:text-[#827B6B]">Início</a>
          <a href="/escritorio" className="text-[#606B4C]">O escritório</a>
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

      {/* ABERTURA */}
      <section className="px-5 pb-12 pt-16 sm:px-8 sm:pt-20 md:px-16 md:pb-16">
        <p className="mb-8 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-xs sm:tracking-[0.3em]">
          ATELIER 27 / O ESCRITÓRIO
        </p>

        <h1 className="max-w-5xl text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
          Espaços que
          <br />
          traduzem
          <br />
          <span className="text-[#606B4C]">identidades.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-7 sm:mt-16 md:flex-row md:gap-8">
          <span className="text-[10px] uppercase tracking-widest text-[#827B6B] sm:text-xs">
            01 — Nossa essência
          </span>

          <p className="max-w-xl text-base leading-8">
            Acreditamos que cada espaço possui uma história para contar.
            Nossa arquitetura nasce do encontro entre criatividade,
            funcionalidade e sensibilidade, transformando ideias em
            experiências e ambientes em expressões de identidade.
          </p>
        </div>
      </section>

      {/* IMAGEM PRINCIPAL */}
      <section className="px-5 sm:px-8 md:px-16">
        <div
          className="h-[280px] bg-cover bg-center sm:h-[420px] md:h-[650px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')"
          }}
        />

        <div className="flex justify-between gap-4 py-5 text-[9px] uppercase tracking-widest text-[#827B6B] sm:text-[10px]">
          <span>Arquitetura e natureza</span>
          <span>ATELIER 27 — 001</span>
        </div>
      </section>

      {/* FILOSOFIA */}
      <section className="grid gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:px-16 md:py-28">
        <div>
          <p className="mb-7 text-xs uppercase tracking-[0.3em] text-[#827B6B]">
            02 / Nossa filosofia
          </p>

          <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            Mais do que
            <br />
            construir espaços,
            <br />
            criar sensações.
          </h2>
        </div>

        <div className="flex max-w-xl flex-col justify-center">
          <p className="text-base leading-8 sm:text-lg sm:leading-9">
            Entendemos a arquitetura como uma linguagem.
            Uma maneira de conectar pessoas, natureza e cotidiano
            por meio de escolhas conscientes e soluções criativas.
          </p>

          <p className="mt-7 text-sm leading-8 text-[#827B6B]">
            Valorizamos a relação entre luz, matéria, proporção
            e espaço. Cada detalhe participa da construção de
            uma experiência única, equilibrando estética e
            funcionalidade.
          </p>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-[#D9CFB9] px-5 py-20 sm:px-8 md:px-16 md:py-24">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#606B4C]">
          03 / O que nos orienta
        </p>

        <h2 className="mb-12 text-4xl font-light sm:mb-16 sm:text-5xl md:text-6xl">
          Nossos princípios
        </h2>

        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 md:gap-x-20 md:gap-y-14">
          {[
            {
              number: "01",
              title: "Autenticidade",
              description:
                "Cada projeto é uma oportunidade de desenvolver uma identidade própria, respeitando histórias, necessidades e individualidades."
            },
            {
              number: "02",
              title: "Funcionalidade",
              description:
                "Acreditamos que a beleza também está na maneira como os espaços funcionam e acolhem as pessoas."
            },
            {
              number: "03",
              title: "Conexão natural",
              description:
                "Buscamos integrar materiais, iluminação, vegetação e elementos naturais à experiência arquitetônica."
            },
            {
              number: "04",
              title: "Experimentação",
              description:
                "Exploramos novas possibilidades, composições e soluções para criar projetos contemporâneos e autorais."
            }
          ].map((item) => (
            <article key={item.number} className="border-t border-[#827B6B] pt-6">
              <span className="text-xs text-[#606B4C]">{item.number}</span>

              <h3 className="mb-5 mt-7 text-2xl font-light sm:text-3xl">
                {item.title}
              </h3>

              <p className="max-w-lg text-sm leading-8 text-[#625F53]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* VISÃO CRIATIVA */}
      <section className="px-5 py-20 sm:px-8 md:px-16 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          <div
            className="h-[300px] bg-cover bg-center sm:h-[450px] md:h-[600px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')"
            }}
          />

          <div className="md:pl-10">
            <p className="mb-7 text-xs uppercase tracking-[0.3em] text-[#827B6B]">
              04 / Nossa visão
            </p>

            <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
              O equilíbrio
              <br />
              entre forma,
              <br />
              matéria e vida.
            </h2>

            <p className="mt-9 max-w-lg text-sm leading-8 text-[#827B6B]">
              Nossa visão criativa parte da observação do mundo
              ao nosso redor. A arquitetura contemporânea nos
              permite explorar contrastes, texturas e geometrias,
              criando espaços que dialogam com seu entorno e
              com as pessoas que os habitam.
            </p>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#827B6B]">
              Não buscamos seguir fórmulas. Buscamos desenvolver
              soluções que façam sentido para cada projeto.
            </p>
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section className="bg-[#606B4C] px-5 py-20 text-[#F3F0E8] sm:px-8 md:px-16 md:py-24">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#D9CFB9]">
          05 / Nossa atuação
        </p>

        <h2 className="mb-12 text-4xl font-light sm:mb-16 sm:text-5xl md:text-6xl">
          Diferentes espaços.
          <br />
          Uma mesma essência.
        </h2>

        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {[
            ["01", "Arquitetura residencial"],
            ["02", "Design de interiores"],
            ["03", "Arquitetura comercial"]
          ].map(([number, title]) => (
            <article key={number} className="border-t border-white/40 pt-6">
              <span className="text-xs text-[#D9CFB9]">{number}</span>
              <h3 className="mt-8 text-2xl font-light">{title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ENCERRAMENTO */}
      <section className="px-5 py-20 sm:px-8 md:px-16 md:py-28">
        <p className="mb-7 text-[10px] uppercase tracking-[0.25em] text-[#827B6B] sm:text-xs sm:tracking-[0.3em]">
          ATELIER 27 — Arquitetura contemporânea
        </p>

        <h2 className="max-w-4xl text-5xl font-light leading-tight sm:text-6xl md:text-7xl">
          Acreditamos em espaços que fazem sentido.
        </h2>

        <a
          href="/contato"
          className="mt-10 inline-block bg-[#606B4C] px-7 py-5 text-xs uppercase tracking-widest text-white transition hover:bg-[#414B35] sm:mt-12 sm:px-8"
        >
          Vamos conversar
        </a>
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
          <span>© 2026 ATELIER 27 — ÉLORA DIGITAL STUDIO</span>
          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>

    </main>
  );
}
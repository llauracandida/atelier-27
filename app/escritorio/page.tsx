
export default function Escritorio() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#292D25]">

     
{/* CABEÇALHO */}
<header className="flex items-center justify-between px-8 md:px-16 py-7 border-b border-[#827B6B]/30">
  <a href="/" className="flex flex-col leading-none">
    <span className="text-3xl font-semibold tracking-tight">27</span>
    <span className="text-[9px] tracking-[0.35em] mt-1">ATELIER</span>
  </a>

  <nav className="hidden md:flex gap-10 text-xs tracking-widest uppercase">
    <a href="/" className="hover:text-[#827B6B]">Início</a>
    <a href="/escritorio" className="text-[#606B4C]">O escritório</a>
    <a href="/servicos" className="hover:text-[#827B6B]">Serviços</a>
    <a href="/projetos" className="hover:text-[#827B6B]">Projetos</a>
    <a href="/diario" className="hover:text-[#827B6B]">Diário</a>
  </nav>

  <a
    href="/contato"
    className="border border-[#606B4C] px-5 py-3 text-[10px] tracking-widest uppercase hover:bg-[#606B4C] hover:text-white transition"
  >
    Contato ↗
  </a>
</header>


      {/* ABERTURA */}
      <section className="px-8 md:px-16 pt-20 pb-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-8">
          ATELIER 27 / O ESCRITÓRIO
        </p>

        <h1 className="text-5xl md:text-8xl font-light leading-[1.05] tracking-tight max-w-5xl">
          Espaços que
          <br />
          traduzem
          <br />
          <span className="text-[#606B4C]">identidades.</span>
        </h1>

        <div className="flex flex-col md:flex-row justify-between gap-8 mt-16">
          <span className="text-xs tracking-widest uppercase text-[#827B6B]">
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
      <section className="px-8 md:px-16">
        <div
          className="h-[400px] md:h-[650px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')"
          }}
        />
        <div className="flex justify-between py-5 text-[10px] tracking-widest uppercase text-[#827B6B]">
          <span>Arquitetura e natureza</span>
          <span>ATELIER 27 — 001</span>
        </div>
      </section>

      {/* FILOSOFIA */}
      <section className="px-8 md:px-16 py-28 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-7">
            02 / Nossa filosofia
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Mais do que
            <br />
            construir espaços,
            <br />
            criar sensações.
          </h2>
        </div>

        <div className="flex flex-col justify-center max-w-xl">
          <p className="text-lg leading-9">
            Entendemos a arquitetura como uma linguagem.
            Uma maneira de conectar pessoas, natureza e cotidiano
            por meio de escolhas conscientes e soluções criativas.
          </p>

          <p className="text-sm text-[#827B6B] leading-8 mt-7">
            Valorizamos a relação entre luz, matéria, proporção
            e espaço. Cada detalhe participa da construção de
            uma experiência única, equilibrando estética e
            funcionalidade.
          </p>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-[#D9CFB9] px-8 md:px-16 py-24">
        <p className="text-xs tracking-[0.3em] uppercase text-[#606B4C] mb-6">
          03 / O que nos orienta
        </p>

        <h2 className="text-4xl md:text-6xl font-light mb-16">
          Nossos princípios
        </h2>

        <div className="grid md:grid-cols-2 gap-x-20 gap-y-14">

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
              <span className="text-xs text-[#606B4C]">
                {item.number}
              </span>

              <h3 className="text-3xl font-light mt-7 mb-5">
                {item.title}
              </h3>

              <p className="text-sm leading-8 text-[#625F53] max-w-lg">
                {item.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* VISÃO CRIATIVA */}
      <section className="px-8 md:px-16 py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div
            className="h-[450px] md:h-[600px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')"
            }}
          />

          <div className="md:pl-10">
            <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-7">
              04 / Nossa visão
            </p>

            <h2 className="text-4xl md:text-6xl font-light leading-tight">
              O equilíbrio
              <br />
              entre forma,
              <br />
              matéria e vida.
            </h2>

            <p className="text-sm leading-8 text-[#827B6B] mt-9 max-w-lg">
              Nossa visão criativa parte da observação do mundo
              ao nosso redor. A arquitetura contemporânea nos
              permite explorar contrastes, texturas e geometrias,
              criando espaços que dialogam com seu entorno e
              com as pessoas que os habitam.
            </p>

            <p className="text-sm leading-8 text-[#827B6B] mt-5 max-w-lg">
              Não buscamos seguir fórmulas. Buscamos desenvolver
              soluções que façam sentido para cada projeto.
            </p>
          </div>

        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section className="bg-[#606B4C] text-[#F3F0E8] px-8 md:px-16 py-24">
        <p className="text-xs tracking-[0.3em] uppercase text-[#D9CFB9] mb-6">
          05 / Nossa atuação
        </p>

        <h2 className="text-4xl md:text-6xl font-light mb-16">
          Diferentes espaços.
          <br />
          Uma mesma essência.
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            ["01", "Arquitetura residencial"],
            ["02", "Design de interiores"],
            ["03", "Arquitetura comercial"]
          ].map(([number, title]) => (
            <article key={number} className="border-t border-white/40 pt-6">
              <span className="text-xs text-[#D9CFB9]">{number}</span>
              <h3 className="text-2xl font-light mt-8">{title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ENCERRAMENTO */}
      <section className="px-8 md:px-16 py-28">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-7">
          ATELIER 27 — Arquitetura contemporânea
        </p>

        <h2 className="text-5xl md:text-7xl font-light leading-tight max-w-4xl">
          Acreditamos em espaços que fazem sentido.
        </h2>

        <a
          href="/contato"
          className="inline-block mt-12 bg-[#606B4C] text-white px-8 py-5 text-xs tracking-widest uppercase hover:bg-[#414B35] transition"
        >
          Vamos conversar ↗
        </a>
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
            <a href="/servicos">Serviços</a>
            <a href="/projetos">Projetos</a>
            <a href="/diario">Diário</a>
            <a href="/contato">Contato</a>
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

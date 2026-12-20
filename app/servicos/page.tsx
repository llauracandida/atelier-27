const services = [
{
number: "01",
title: "Arquitetura residencial",
subtitle: "Espaços para viver e pertencer.",
description:
"Desenvolvemos projetos residenciais que traduzem a personalidade de seus moradores. Cada espaço é pensado para equilibrar estética, conforto, funcionalidade e conexão com o entorno.",
details: [
"Projetos arquitetônicos de casas",
"Reformas e ampliações",
"Estudos de implantação",
"Desenvolvimento de conceitos arquitetônicos",
],
image:
"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
},
{
number: "02",
title: "Design de interiores",
subtitle: "A essência em cada detalhe.",
description:
"Criamos ambientes que despertam sensações e valorizam a experiência cotidiana. Trabalhamos com materiais, iluminação, texturas e mobiliário para construir espaços acolhedores e autênticos.",
details: [
"Projetos de interiores",
"Estudos de iluminação",
"Especificação de materiais",
"Composição de ambientes",
],
image:
"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
},
{
number: "03",
title: "Arquitetura comercial",
subtitle: "Identidade que ocupa espaços.",
description:
"Projetamos ambientes comerciais que expressam a identidade de cada marca. Unimos estratégia, criatividade e funcionalidade para desenvolver experiências espaciais memoráveis.",
details: [
"Projetos para estabelecimentos comerciais",
"Espaços corporativos",
"Ambientes para marcas",
"Estudos de identidade espacial",
],
image:
"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
},
];

export default function Servicos() {
return (
<main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292D25]">

  {/* CABEÇALHO */}
  <header className="border-b border-[#827B6B]/30 px-5 py-5 sm:px-8 md:px-16 md:py-7">
    <div className="flex items-center justify-between gap-4">
      <a href="/" className="flex flex-col leading-none shrink-0">
        <span className="text-3xl font-semibold">27</span>
        <span className="mt-1 text-[9px] tracking-[0.35em]">
          ATELIER
        </span>
      </a>

      <a
        href="/orcamento"
        className="border border-[#606B4C] px-3 py-3 text-[9px] tracking-widest uppercase transition hover:bg-[#606B4C] hover:text-white sm:px-5 sm:text-[10px]"
      >
        Entre em contato
      </a>
    </div>

    <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[9px] tracking-widest uppercase sm:gap-x-7 sm:text-[10px] md:mt-0 md:justify-center md:gap-10">
      <a href="/" className="transition hover:text-[#827B6B]">Início</a>
      <a href="/escritorio" className="transition hover:text-[#827B6B]">O escritório</a>
      <a href="/servicos" className="text-[#606B4C]">Serviços</a>
      <a href="/projetos" className="transition hover:text-[#827B6B]">Projetos</a>
      <a href="/diario" className="transition hover:text-[#827B6B]">Diário</a>
    </nav>
  </header>

  {/* ABERTURA */}
  <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 md:px-16 md:pb-24">
    <p className="mb-8 text-[10px] tracking-[0.3em] uppercase text-[#827B6B] sm:text-xs">
      ATELIER 27 / SERVIÇOS
    </p>

    <div className="grid items-end gap-10 md:grid-cols-2 md:gap-12">
      <h1 className="text-5xl font-light leading-[1.05] sm:text-6xl md:text-8xl">
        Espaços
        <br />
        pensados
        <br />
        para <span className="text-[#606B4C]">viver.</span>
      </h1>

      <div className="max-w-lg md:pb-3">
        <p className="text-base leading-8 sm:text-lg sm:leading-9">
          Cada projeto começa com uma intenção. Nosso trabalho
          é transformar necessidades, ideias e referências em
          espaços que combinam identidade, sensibilidade e função.
        </p>

        <p className="mt-7 text-[10px] tracking-widest uppercase text-[#827B6B] sm:mt-8 sm:text-xs">
          Arquitetura · Interiores · Espaços
        </p>
      </div>
    </div>
  </section>

  {/* ESPECIALIDADES */}
  {services.map((service, index) => (
    <section
      key={service.number}
      className={`border-t border-[#827B6B]/40 px-5 py-14 sm:px-8 sm:py-16 md:px-16 md:py-20 ${
        index % 2 !== 0 ? "bg-[#E9E4D8]" : ""
      }`}
    >
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-20">

        <div className={index % 2 !== 0 ? "md:order-2" : ""}>
          <div className="mb-8 flex items-center justify-between gap-3 sm:mb-10">
            <span className="text-[10px] tracking-widest text-[#606B4C] sm:text-xs">
              ESPECIALIDADE / {service.number}
            </span>

            <span className="text-[10px] text-[#827B6B] sm:text-xs">
              0{index + 1} — 03
            </span>
          </div>

          <h2 className="text-3xl font-light leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            {service.title}
          </h2>

          <h3 className="mt-5 text-base text-[#606B4C] sm:mt-6 sm:text-lg">
            {service.subtitle}
          </h3>

          <p className="mt-6 text-sm leading-7 text-[#827B6B] sm:mt-8 sm:leading-8">
            {service.description}
          </p>

          <div className="mt-8 border-t border-[#827B6B]/40 pt-6 sm:mt-10">
            <p className="mb-6 text-[10px] tracking-widest uppercase sm:text-xs">
              Áreas de atuação
            </p>

            <ul className="space-y-4">
              {service.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 text-sm leading-6"
                >
                  <span className="text-[#606B4C]">—</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="/#contato"
            className="mt-8 inline-block border-b border-[#606B4C] pb-2 text-[10px] tracking-widest uppercase transition hover:text-[#606B4C] sm:mt-10 sm:text-xs"
          >
            Converse sobre seu projeto
          </a>
        </div>

        <div
          className={`h-[280px] bg-cover bg-center sm:h-[400px] md:h-[500px] lg:h-[620px] ${
            index % 2 !== 0 ? "md:order-1" : ""
          }`}
          style={{
            backgroundImage: `url('${service.image}')`,
          }}
        />
      </div>
    </section>
  ))}

  {/* SOLICITAÇÃO DE ORÇAMENTO */}
  <section className="bg-[#606B4C] px-5 py-16 text-[#F3F0E8] sm:px-8 sm:py-20 md:px-16 md:py-28">
    <p className="mb-8 text-[10px] tracking-[0.3em] uppercase text-[#D9CFB9] sm:text-xs">
      ATELIER 27 / SEU PROJETO
    </p>

    <div className="grid items-end gap-8 md:grid-cols-2 md:gap-12">
      <h2 className="max-w-4xl text-4xl font-light leading-tight sm:text-5xl md:text-7xl">
        Vamos dar forma à sua próxima ideia?
      </h2>

      <div>
        <p className="max-w-lg text-sm leading-7 text-white/70 sm:leading-8">
          Conte o que você imagina. Preparamos um espaço para conhecer
          suas necessidades, entender suas referências e descobrir
          os primeiros caminhos para o seu projeto.
        </p>

        <a
          href="/orcamento"
          className="mt-8 inline-flex border border-white/70 px-6 py-4 text-[10px] tracking-widest uppercase transition hover:bg-white hover:text-[#606B4C] sm:mt-10 sm:px-8 sm:py-5 sm:text-xs"
        >
          Solicitar orçamento
        </a>
      </div>
    </div>
  </section>

  {/* RODAPÉ */}
  <footer className="bg-[#292D25] px-5 pb-8 pt-14 text-[#F3F0E8] sm:px-8 sm:pt-16 md:px-16">
    <div className="flex flex-col justify-between gap-10 sm:flex-row sm:gap-12">
      <div>
        <span className="text-6xl font-light sm:text-7xl">27</span>
        <p className="mt-2 text-xs tracking-[0.35em]">ATELIER</p>
        <p className="mt-5 text-xs text-white/50">
          Arquitetura com identidade.
        </p>
      </div>

      <div className="flex flex-col gap-4 text-[10px] tracking-widest uppercase sm:text-xs">
        <a href="/">Início</a>
        <a href="/escritorio">O escritório</a>
        <a href="/servicos">Serviços</a>
        <a href="/projetos">Projetos</a>
        <a href="/diario">Diário</a>
        <a href="/contato">Contato</a>
      </div>
    </div>

    <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/20 pt-6 text-[9px] text-white/50 sm:mt-16 sm:flex-row sm:text-[10px]">
      <span>© 2026 ATELIER 27 — ÉLORA DIGITAL STUDIO</span>
      <span>ARCHITECTURE WITH IDENTITY.</span>
    </div>
  </footer>

</main>

);
}
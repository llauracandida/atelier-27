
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
    <main className="min-h-screen bg-[#F3F0E8] text-[#292D25]">

      {/* CABEÇALHO */}
      <header className="flex items-center justify-between px-8 md:px-16 py-7 border-b border-[#827B6B]/30">
        <a href="/" className="flex flex-col leading-none">
          <span className="text-3xl font-semibold">27</span>
          <span className="text-[9px] tracking-[0.35em] mt-1">
            ATELIER
          </span>
        </a>

       
<nav className="hidden md:flex gap-10 text-xs tracking-widest uppercase">
  <a href="/" className="hover:text-[#827B6B]">Início</a>
  <a href="/escritorio" className="hover:text-[#827B6B]">O escritório</a>
  <a href="/servicos" className="text-[#606B4C]">Serviços</a>
  <a href="/projetos" className="hover:text-[#827B6B]">Projetos</a>
  <a href="/diario" className="hover:text-[#827B6B]">Diário</a>
</nav>


        <a
          href="/orcamento"
          className="border border-[#606B4C] px-5 py-3 text-[10px] tracking-widest uppercase hover:bg-[#606B4C] hover:text-white transition"
        >
          Entre em contato ↗
        </a>
      </header>

      {/* ABERTURA */}
      <section className="px-8 md:px-16 pt-20 pb-24">
        <p className="text-xs tracking-[0.3em] uppercase text-[#827B6B] mb-8">
          ATELIER 27 / SERVIÇOS
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-end">
          <h1 className="text-5xl md:text-8xl font-light leading-[1.05]">
            Espaços
            <br />
            pensados
            <br />
            para <span className="text-[#606B4C]">viver.</span>
          </h1>

          <div className="max-w-lg md:pb-3">
            <p className="text-lg leading-9">
              Cada projeto começa com uma intenção. Nosso trabalho
              é transformar necessidades, ideias e referências em
              espaços que combinam identidade, sensibilidade e função.
            </p>
            <p className="text-xs tracking-widest uppercase text-[#827B6B] mt-8">
              Arquitetura · Interiores · Espaços
            </p>
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES */}
      {services.map((service, index) => (
        <section
          key={service.number}
          className={`px-8 md:px-16 py-20 border-t border-[#827B6B]/40 ${
            index % 2 !== 0 ? "bg-[#E9E4D8]" : ""
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

            <div className={index % 2 !== 0 ? "md:order-2" : ""}>
              <div className="flex justify-between items-center mb-10">
                <span className="text-xs tracking-widest text-[#606B4C]">
                  ESPECIALIDADE / {service.number}
                </span>
                <span className="text-xs text-[#827B6B]">
                  0{index + 1} — 03
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-light leading-tight">
                {service.title}
              </h2>

              <h3 className="text-lg text-[#606B4C] mt-6">
                {service.subtitle}
              </h3>

              <p className="text-sm leading-8 text-[#827B6B] mt-8">
                {service.description}
              </p>

              <div className="border-t border-[#827B6B]/40 mt-10 pt-6">
                <p className="text-xs tracking-widest uppercase mb-6">
                  Áreas de atuação
                </p>

                <ul className="space-y-4">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-sm flex items-center gap-3"
                    >
                      <span className="text-[#606B4C]">—</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/#contato"
                className="inline-block mt-10 text-xs tracking-widest uppercase border-b border-[#606B4C] pb-2 hover:text-[#606B4C]"
              >
                Converse sobre seu projeto ↗
              </a>
            </div>

            <div
              className={`h-[380px] md:h-[620px] bg-cover bg-center ${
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
<section className="bg-[#606B4C] text-[#F3F0E8] px-8 md:px-16 py-28">
  <p className="text-xs tracking-[0.3em] uppercase text-[#D9CFB9] mb-8">
    ATELIER 27 / SEU PROJETO
  </p>

  <div className="grid md:grid-cols-2 gap-12 items-end">
    <h2 className="text-5xl md:text-7xl font-light leading-tight max-w-4xl">
      Vamos dar forma à sua próxima ideia?
    </h2>

    <div>
      <p className="text-sm leading-8 text-white/70 max-w-lg">
        Conte o que você imagina. Preparamos um espaço para conhecer
        suas necessidades, entender suas referências e descobrir
        os primeiros caminhos para o seu projeto.
      </p>

      <a
        href="/orcamento"
        className="inline-flex items-center gap-8 mt-10 border border-white/70 px-8 py-5 text-xs tracking-widest uppercase hover:bg-white hover:text-[#606B4C] transition"
      >
        Solicitar orçamento
        <span>↗</span>
      </a>
    </div>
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
            <a href="/orcamento">Contato</a>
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

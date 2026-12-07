const pages = {
  "a-clinica-gabrielli": {
    title: "A Clínica Gabrielli",
    kicker: "Sobre a clínica",
    lead: "Um espaço de cuidado que conecta saúde, movimento e bem-estar em Porto Alegre.",
    sections: [{
      title: "Cuidado pensado para cada pessoa",
      paragraphs: [
        "A Clínica Gabrielli reúne diferentes áreas para acompanhar objetivos de saúde e atividade física com atenção à história, à rotina e às necessidades individuais.",
        "O primeiro passo é uma conversa e uma avaliação profissional. A partir dela, a equipe orienta os próximos passos e esclarece quais atendimentos fazem sentido para cada caso."
      ]
    }],
    related: ["equipe", "metodologia", "contato"]
  },
  equipe: {
    title: "Equipe Gabrielli",
    kicker: "Profissionais",
    lead: "Uma equipe multidisciplinar pode integrar medicina, nutrição esportiva e preparação física conforme as necessidades de cada pessoa.",
    sections: [{
      title: "Atuação integrada",
      paragraphs: [
        "Os profissionais trabalham em áreas complementares para construir orientações coerentes com a avaliação individual, os objetivos e a rotina de cada paciente.",
        "Disponibilidade, profissionais responsáveis e formato do atendimento devem ser confirmados diretamente com a equipe da clínica."
      ]
    }],
    related: ["metodologia", "a-clinica-gabrielli", "agende-sua-consulta"]
  },
  metodologia: {
    title: "Metodologia Gabrielli",
    kicker: "Um plano conectado",
    lead: "O acompanhamento pode integrar medicina, nutrição esportiva e preparação física, com estratégias definidas após avaliação profissional.",
    sections: [
      {
        title: "Medicina",
        paragraphs: ["A avaliação médica considera o histórico e as necessidades de saúde da pessoa. Exames e condutas são indicados apenas quando apropriados ao caso."]
      },
      {
        title: "Nutrição esportiva",
        paragraphs: ["As estratégias alimentares podem considerar treino, preferências, rotina e objetivos, sempre com orientação de profissional habilitado."]
      },
      {
        title: "Preparação física",
        paragraphs: ["O planejamento de atividade física leva em conta experiência, disponibilidade, condicionamento e objetivos individuais."]
      }
    ],
    related: ["emagrecimento-saudavel", "hipertrofia-muscular", "aumento-de-qualidade-de-vida"]
  },
  "emagrecimento-saudavel": {
    title: "Emagrecimento saudável",
    kicker: "Programa",
    lead: "Mudanças sustentáveis podem começar com avaliação individual e orientações compatíveis com a saúde e a rotina.",
    sections: [{
      title: "Um caminho individual",
      paragraphs: [
        "O cuidado pode combinar acompanhamento profissional, alimentação equilibrada e movimento, sem promessas de resultados iguais para todas as pessoas.",
        "Metas, exames, alimentação e atividade física devem ser definidos em conjunto com profissionais habilitados. Evite dietas restritivas ou mudanças clínicas sem orientação."
      ],
      bullets: ["Avaliação e definição de objetivos", "Estratégias adequadas à rotina", "Revisões conforme a evolução e as necessidades"]
    }],
    related: ["metodologia", "equilibrio-mineral", "agende-sua-consulta"]
  },
  "hipertrofia-muscular": {
    title: "Hipertrofia muscular",
    kicker: "Programa",
    lead: "Treino, alimentação, descanso e acompanhamento profissional podem ser considerados de forma integrada para apoiar seus objetivos.",
    sections: [{
      title: "Consistência com segurança",
      paragraphs: [
        "O planejamento deve respeitar o nível de experiência, a saúde, a disponibilidade e a resposta individual ao treinamento.",
        "Suplementos, exames e outras intervenções não são necessários para todas as pessoas. Converse com profissionais habilitados antes de iniciar qualquer estratégia."
      ],
      bullets: ["Orientação de treino compatível com a experiência", "Nutrição ajustada às necessidades individuais", "Reavaliação do plano ao longo do acompanhamento"]
    }],
    related: ["metodologia", "equilibrio-mineral", "agende-sua-consulta"]
  },
  "equilibrio-mineral": {
    title: "Equilíbrio mineral",
    kicker: "Saúde e nutrição",
    lead: "Minerais participam de funções do organismo; necessidades e suplementação variam de pessoa para pessoa.",
    sections: [{
      title: "Avaliar antes de suplementar",
      paragraphs: [
        "A alimentação é a principal fonte de muitos nutrientes. A indicação de exames ou suplementação depende de avaliação individual e de orientação profissional.",
        "O uso por conta própria pode trazer riscos e interações. Converse com a equipe para entender o que é apropriado para o seu caso."
      ]
    }],
    related: ["metodologia", "fitoterapicos", "agende-sua-consulta"]
  },
  "aumento-de-qualidade-de-vida": {
    title: "Qualidade de vida",
    kicker: "Programa",
    lead: "Sono, alimentação, movimento e saúde emocional fazem parte do bem-estar e podem ser conversados com profissionais.",
    sections: [{
      title: "Atenção ao que importa para você",
      paragraphs: [
        "O acompanhamento começa pela compreensão das prioridades e da rotina de cada pessoa. As orientações são individualizadas e podem envolver diferentes profissionais.",
        "Este conteúdo é informativo e não substitui atendimento médico ou psicológico. Em caso de sofrimento emocional, procure um profissional de saúde."
      ]
    }],
    related: ["metodologia", "equipe", "agende-sua-consulta"]
  },
  fitoterapicos: {
    title: "Fitoterápicos e suplementação",
    kicker: "Informação e cuidado",
    lead: "Produtos de origem vegetal e suplementos também podem ter contraindicações, efeitos adversos e interações.",
    sections: [{
      title: "Use com orientação",
      paragraphs: [
        "A segurança depende do produto, da dose, do histórico de saúde e de outros medicamentos ou suplementos em uso.",
        "Não inicie, interrompa ou substitua um tratamento por conta própria. Converse com um profissional habilitado antes de usar fitoterápicos ou suplementos."
      ]
    }],
    related: ["metodologia", "equilibrio-mineral", "agende-sua-consulta"]
  },
  "agende-sua-consulta": {
    title: "Agende sua consulta",
    kicker: "Fale com a equipe",
    lead: "Entre em contato para consultar disponibilidade, formato do atendimento e informações sobre a primeira consulta.",
    sections: [{
      title: "Como entrar em contato",
      paragraphs: ["A equipe pode orientar sobre os atendimentos disponíveis e ajudar a encontrar o canal mais adequado para sua solicitação."],
      actions: [
        { label: "Chamar no WhatsApp", href: "https://wa.me/5551992933508?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta" },
        { label: "Ver endereço e contatos", href: "../contato/" }
      ]
    }],
    related: ["equipe", "metodologia", "contato"]
  },
  contato: {
    title: "Contato",
    kicker: "Estamos à disposição",
    lead: "Fale com a Clínica Gabrielli para tirar dúvidas sobre atendimentos, disponibilidade e localização.",
    sections: [{
      title: "Clínica Gabrielli",
      paragraphs: [
        "Rua Doutor Timóteo, 727, sala 801 — Moinhos de Vento, Porto Alegre/RS.",
        "WhatsApp: (51) 99293-3508 · Telefone: (51) 3392-3820."
      ],
      actions: [
        { label: "Chamar no WhatsApp", href: "https://wa.me/5551992933508" },
        { label: "Abrir no Google Maps", href: "https://maps.google.com/?q=Rua+Doutor+Timoteo+727+Porto+Alegre" }
      ]
    }],
    related: ["agende-sua-consulta", "a-clinica-gabrielli", "equipe"]
  },
  blog: {
    title: "Blog",
    kicker: "Conteúdo e informação",
    lead: "Artigos sobre saúde, nutrição, treinamento e bem-estar publicados pela Clínica Gabrielli.",
    sections: [{
      title: "Leia os artigos",
      paragraphs: [
        "A página original do blog reúne os artigos e suas respectivas categorias. Os textos são informativos e não substituem avaliação ou orientação profissional.",
      ],
      actions: [{ label: "Acessar o blog completo", href: "https://clinicagabrielli.com.br/blog/", external: true }]
    }],
    related: ["metodologia", "emagrecimento-saudavel", "hipertrofia-muscular"]
  }
};

const pageLinks = Object.entries(pages);
const page = pages[document.body.dataset.page];
const route = (slug) => `../${slug}/`;
const link = (slug, label) => `<a href="${route(slug)}">${label}</a>`;
const sectionMarkup = (section) => `
  <section class="page-section">
    <h2>${section.title}</h2>
    ${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    ${section.bullets ? `<ul>${section.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
    ${section.actions ? `<div class="page-actions">${section.actions.map((action, index) => `<a class="page-button${index ? " page-button-secondary" : ""}" href="${action.href}"${action.external ? ' target="_blank" rel="noreferrer"' : ""}>${action.label}</a>`).join("")}</div>` : ""}
  </section>`;

if (page) {
  const nav = [
    ["index.html", "Início"],
    ["a-clinica-gabrielli/", "A Clínica"],
    ["equipe/", "Equipe"],
    ["metodologia/", "Metodologia"],
    ["blog/", "Blog"],
    ["contato/", "Contato"]
  ];
  document.title = `${page.title} | Clínica Gabrielli`;
  document.querySelector("#page-app").innerHTML = `
    <div class="page-announcement">Atendimento em Porto Alegre e online <a href="https://wa.me/5551992933508">Fale com a equipe ↗</a></div>
    <header class="page-header">
      <a class="page-brand" href="../index.html" aria-label="Clínica Gabrielli, página inicial"><img src="../gabrielli-logo-preparatoria.png" alt="Gabrielli — Clínica de Preparação Esportiva"></a>
      <nav class="page-nav" aria-label="Navegação principal">${nav.map(([href, label]) => `<a href="../${href}">${label}</a>`).join("")}</nav>
      <a class="page-button" href="../agende-sua-consulta/">Agendar consulta</a>
    </header>
    <main class="page-main">
      <p class="page-breadcrumbs"><a href="../index.html">Início</a> / ${page.title}</p>
      <section class="page-hero">
        <p class="page-kicker">${page.kicker}</p>
        <h1>${page.title}</h1>
        <p class="page-lead">${page.lead}</p>
      </section>
      <div class="page-content">
        <div>${page.sections.map(sectionMarkup).join("")}</div>
        <aside class="page-sidebar">
          <h2>Converse com a equipe</h2>
          <p>Consulte disponibilidade e receba informações sobre os atendimentos.</p>
          <a class="page-button" href="https://wa.me/5551992933508?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Cl%C3%ADnica%20Gabrielli">Falar no WhatsApp</a>
        </aside>
      </div>
      <section aria-labelledby="related-title">
        <p class="page-kicker">Explore também</p>
        <h2 id="related-title">Outras páginas</h2>
        <div class="page-cards">
          ${page.related.map((slug) => `<a class="page-card" href="${route(slug)}"><strong>${pages[slug].title}</strong><span>${pages[slug].lead}</span></a>`).join("")}
        </div>
      </section>
    </main>
    <footer class="page-footer">
      <div class="page-footer-inner">
        <strong>Clínica Gabrielli</strong>
        <nav class="page-links" aria-label="Todas as páginas">${pageLinks.map(([slug, item]) => link(slug, item.title)).join("")}</nav>
        <small>© Clínica Gabrielli · Conteúdo informativo; condutas dependem de avaliação profissional.</small>
      </div>
    </footer>`;
}

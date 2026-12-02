export interface NavItem {
  id: string;
  label: string;
  number: string;
}

export interface ProjectMedia {
  id: string;
  src: string;
  alt: string;
  caption: string;
  learning: string;
  variant: 'diagram' | 'chat' | 'wide' | 'showcase';
}

export interface PdiGoal {
  label: string;
  title: string;
  description: string;
  skills: string;
  action: string;
}

export interface PdiHorizon {
  id: string;
  number: string;
  term: string;
  timeframe: string;
  goals: PdiGoal[];
}

export interface SoftSkillItem {
  title: string;
  description: string;
}

export interface ResumeProjectExperience {
  title: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'apresentacao', label: 'Apresentação', number: '01' },
  { id: 'projetos', label: 'Projetos', number: '02' },
  { id: 'curriculo', label: 'Currículo', number: '03' },
  { id: 'pdi', label: 'Desenvolvimento', number: '04' },
  { id: 'presenca-digital', label: 'Presença digital', number: '05' },
];

export const PROFILE = {
  fullName: 'Luiz Arthur Silva Lima',
  contextLine: '1º ano do Ensino Médio integrado ao Técnico em Informática · IFTO, Campus Palmas',
  city: 'Palmas, Tocantins',
  interests: 'Inteligência Artificial, Arquitetura de Software e Empreendedorismo',
  headline: 'Curiosidade para entender. Iniciativa para construir.',
  aboutParagraphs: [
    'Tenho interesse por tecnologia desde criança e gosto especialmente de compreender como as coisas funcionam por dentro: suas estruturas, mecanismos e possibilidades.',
    'Com perfil curioso, analítico e criativo, procuro ir além da teoria. Quando percebo um problema relevante no cotidiano ou uma oportunidade de criação, dedico parte do meu tempo a transformar a ideia em projetos próprios envolvendo inteligência artificial, sistemas e empreendedorismo.',
  ],
  footerQuote:
    'Compreender sistemas por dentro para construir ferramentas úteis com clareza, autonomia e propósito.',
};

export const LULIE_PROJECT = {
  number: '01',
  name: 'Lulie AI',
  subtitle: 'Um agente pessoal de inteligência artificial em operação contínua.',
  meta: 'Sistemas & Inteligência Artificial · Em funcionamento e evolução contínua',
  introParagraphs: [
    'Desenvolvi a Lulie AI como um agente pessoal de inteligência artificial concebido como sistema integrado — e não apenas um chatbot. O projeto funciona continuamente em um smartphone Android antigo reaproveitado como servidor pessoal, operando no cotidiano para preservar contexto e executar rotinas práticas de forma autônoma.',
    'Na infraestrutura, o aparelho executa Android com LineageOS, sobre o qual configurei um ambiente Linux com Termux e Proot-Debian. O Hermes Agent atua como núcleo de execução e orquestração, conectado ao 9Router para rotear requisições entre diferentes modelos e provedores de IA, utilizando múltiplas chaves de API com fallback automático.',
  ],
  architectureImage: {
    id: 'lulie-arquitetura',
    src: './evidencias/evidencia-02-lulie-arquitetura.jpg',
    alt: 'Diagrama técnico da arquitetura da Lulie AI mostrando infraestrutura local, Hermes Agent, roteamento de IA, memória persistente e integrações.',
    caption:
      'Diagrama da arquitetura da Lulie AI, destacando infraestrutura local em Android/Linux, orquestração pelo Hermes Agent, roteamento via 9Router e memória persistente.',
    learning:
      'Aprendizado sobre infraestrutura, orquestração, integração de serviços e organização de sistemas.',
    variant: 'diagram',
  } satisfies ProjectMedia,
  capabilitiesParagraphs: [
    'Sobre essa infraestrutura, o agente possui personalidade própria — fofa, acolhedora e descontraída —, memória permanente para manter continuidade entre conversas e skills modulares que ampliam suas habilidades para tarefas especializadas, além de mecanismos de autoaperfeiçoamento contínuo do Hermes Agent.',
    'Um dos pilares do sistema é a organização inteligente de informações: ideias, tarefas e anotações enviadas espontaneamente em linguagem natural são interpretadas pelo agente e estruturadas automaticamente em pastas e arquivos locais. Esses registros podem ser consultados posteriormente em linguagem natural, além de servirem de base para lembretes gerados a partir das informações armazenadas.',
  ],
  practicalParagraphs: [
    'No uso diário, a Lulie transforma essa estrutura em automações concretas: envia diariamente às 5h40 pelo Telegram uma mensagem matinal reunindo frases filosóficas, previsão do tempo, notícias e lembretes, acompanha a rotina com lembretes de almoço e realiza a geração automatizada do ticket de alimentação estudantil.',
    'Ao lado, o registro de uma interação real pelo Telegram ilustra o momento em que o agente processa o pedido em linguagem natural e confirma a emissão automática do ticket.',
  ],
  interactionImage: {
    id: 'lulie-interacao',
    src: './evidencias/evidencia-01-lulie-interacao.jpg',
    alt: 'Captura de tela de conversa no Telegram em que a Lulie AI confirma a geração automatizada do ticket de alimentação estudantil.',
    caption:
      'Interação real no Telegram durante a geração automatizada do ticket de alimentação estudantil.',
    learning:
      'Aprendizado sobre integração de componentes de software e transformação de automações técnicas em aplicações práticas.',
    variant: 'chat',
  } satisfies ProjectMedia,
};

export const SCALIUS_PROJECT = {
  number: '02',
  name: 'Scalius',
  subtitle: 'Tecnologia para impulsionar a presença digital de negócios.',
  meta: 'Produto SaaS B2B & Empreendedorismo · Plataforma funcional em desenvolvimento comercial',
  paragraphs: [
    'O Scalius é uma plataforma SaaS B2B funcional desenvolvida para ajudar lojas e comércios a estruturar sua presença digital. A proposta entrega uma vitrine online própria com catálogo organizado de produtos, experiência de compra fluida para o cliente final e recursos operacionais integrados a serviços de pagamento e logística.',
    'Além do desenvolvimento técnico do produto, da arquitetura da interface e da identidade visual, o Scalius tem sido uma vivência prática de empreendedorismo. Atuo diretamente no posicionamento, na comunicação e nos primeiros movimentos de marketing e distribuição comercial — aprendendo sobre mercado, percepção de valor e aquisição de clientes enquanto o negócio amadurece.',
  ],
  images: [
    {
      id: 'scalius-apresentacao',
      src: './evidencias/evidencia-03-scalius-apresentacao.jpg',
      alt: 'Captura da landing page do Scalius apresentando a proposta de vitrine online completa, catálogo, gestão de pedidos e integrações.',
      caption:
        'Primeira captura da landing page do Scalius, exibindo a proposta de vitrine digital e gestão para lojistas.',
      learning:
        'Experiência com apresentação de produtos digitais, comunicação de valor e construção de interfaces.',
      variant: 'wide',
    },
    {
      id: 'scalius-interface',
      src: './evidencias/evidencia-04-scalius-interface.jpg',
      alt: 'Segunda captura da landing page do Scalius exibindo modelos móveis de vitrines personalizadas para diferentes lojas.',
      caption:
        'Segunda captura da landing page do Scalius, mostrando modelos móveis de vitrines personalizadas.',
      learning:
        'Aprendizado sobre identidade visual, experiência do usuário e adaptação de interfaces às necessidades de diferentes comércios.',
      variant: 'showcase',
    },
  ] satisfies ProjectMedia[],
};

export const RUMONAUTA_PROJECT = {
  number: '03',
  name: 'Rumonauta',
  subtitle: 'Novas possibilidades para a experiência estudantil.',
  meta: 'Iniciativa Educacional · Em fase de prototipação e desenvolvimento',
  paragraphs: [
    'O Rumonauta é uma iniciativa voltada ao ambiente estudantil, idealizada a partir de observações e vivências reais no cotidiano escolar. O projeto investiga como a tecnologia pode contribuir de forma prática para a organização e a experiência dos estudantes.',
    'Atualmente em fase de prototipação e desenvolvimento, o projeto segue em amadurecimento conceitual e técnico, preservando seus mecanismos internos e definições estratégicas enquanto a proposta é validada.',
  ],
};

export const RESUME = {
  personal: {
    name: 'Luiz Arthur Silva Lima',
    city: 'Palmas, Tocantins',
    phone: '(63) 98484-5356',
    phoneHref: 'tel:+5563984845356',
    email: 'luixlima2010p@gmail.com',
    emailHref: 'mailto:luixlima2010p@gmail.com',
  },
  pdfDownloadPath: './curriculo-luiz-arthur-silva-lima.pdf',
  pdfDownloadFilename: 'Curriculo-Luiz-Arthur-Silva-Lima.pdf',
  objective:
    'Desenvolver conhecimentos e experiências nas áreas de tecnologia, desenvolvimento de software e inovação, participando de projetos que envolvam resolução de problemas, aprendizagem prática e criação de soluções.',
  education: {
    institution: 'Instituto Federal do Tocantins (IFTO) — Campus Palmas',
    course: 'Ensino Médio integrado ao Técnico em Informática',
    status: '1º ano, em andamento',
  },
  complementaryCourses: [
    {
      title: 'Operador de Computador',
      status: 'Concluído',
    },
  ],
  hardSkills: [
    'Python, HTML e CSS',
    'Arquitetura e organização de sistemas',
    'Integração com APIs',
    'Bancos de dados',
    'Infraestrutura e ambientes Linux',
    'Utilização de ferramentas de inteligência artificial no desenvolvimento de software',
  ],
  softSkills: [
    {
      title: 'Pensamento analítico',
      description:
        'Capacidade de compreender problemas, estruturas e relações antes de propor soluções.',
    },
    {
      title: 'Criatividade e iniciativa',
      description:
        'Iniciativa para idealizar possibilidades e começar a transformá-las em projetos concretos.',
    },
    {
      title: 'Autonomia e aprendizagem autodirigida',
      description:
        'Iniciativa para buscar conhecimentos, explorar ferramentas e aprender de maneira independente.',
    },
    {
      title: 'Resolução de problemas',
      description:
        'Disposição para investigar dificuldades e desenvolver soluções práticas.',
    },
    {
      title: 'Comunicação de ideias',
      description:
        'Capacidade de organizar e transmitir conceitos e ideias de maneira compreensível.',
    },
    {
      title: 'Colaboração',
      description:
        'Capacidade de contribuir em atividades coletivas e trabalhar em equipe com responsabilidade.',
    },
  ] satisfies SoftSkillItem[],
  practicalExperiences: [
    {
      title: 'Lulie AI — Agente pessoal de inteligência artificial',
      description:
        'Desenvolvimento de agente de IA com infraestrutura local, memória persistente, roteamento entre modelos, organização inteligente de informações e automações.',
    },
    {
      title: 'Scalius — Plataforma SaaS B2B',
      description:
        'Desenvolvimento de produto digital para lojas e comércios, com atuação em funcionalidades, interface, identidade visual, posicionamento e desenvolvimento comercial.',
    },
    {
      title: 'Rumonauta — Iniciativa educacional',
      description:
        'Idealização e prototipação de iniciativa tecnológica voltada ao ambiente estudantil.',
    },
  ] satisfies ResumeProjectExperience[],
};

export const PDI_HORIZONS: PdiHorizon[] = [
  {
    id: 'curto-prazo',
    number: '01',
    term: 'Curto prazo',
    timeframe: 'Até o encerramento do ano letivo vigente, respeitando o calendário escolar',
    goals: [
      {
        label: 'Meta 1',
        title: 'Base técnica e evolução dos projetos',
        description:
          'Aprofundar os conhecimentos em programação, arquitetura de software e inteligência artificial, mantendo a evolução contínua dos projetos autorais.',
        skills: 'Programação e fundamentos da computação; inglês técnico e leitura de documentação.',
        action:
          'Estudar fundamentos e documentações oficiais em inglês com regularidade e aplicar o aprendizado em melhorias práticas na Lulie AI, no Scalius e no Rumonauta.',
      },
      {
        label: 'Meta 2',
        title: 'Participação no IFTO, pesquisa e comunicação',
        description:
          'Participar de editais, competições e iniciativas de inovação do IFTO, buscar orientação de professores para pesquisa e aprimorar a apresentação de ideias.',
        skills: 'Comunicação e apresentação de projetos; trabalho em equipe e colaboração.',
        action:
          'Acompanhar chamadas internas do campus, conversar com docentes da área de informática sobre oportunidades de pesquisa e exercitar síntese escrita e apresentações.',
      },
    ],
  },
  {
    id: 'medio-prazo',
    number: '02',
    term: 'Médio prazo',
    timeframe: 'Até a conclusão do Ensino Médio',
    goals: [
      {
        label: 'Meta 1',
        title: 'Formação técnica e desenvolvimento aplicado',
        description:
          'Concluir o Ensino Médio integrado ao Técnico em Informática consolidando programação, construção de sistemas e atuação em projetos de pesquisa e inovação.',
        skills:
          'Programação e fundamentos da computação; pesquisa científica; trabalho em equipe e colaboração.',
        action:
          'Manter constância nas disciplinas da base técnica, integrar grupos escolares de desenvolvimento aplicado e conduzir sistemas do planejamento à entrega.',
      },
      {
        label: 'Meta 2',
        title: 'Portfólio consistente e transição pós-Ensino Médio',
        description:
          'Estruturar um portfólio consistente de projetos reais e preparar-me com solidez para ingressar em Ciência da Computação, já reunindo base técnica para atuar em empresas ou empreender após a conclusão do Ensino Médio.',
        skills:
          'Matemática aplicada à computação; inglês técnico e comunicação; comunicação e apresentação de projetos.',
        action:
          'Documentar decisões técnicas e aprendizados dos projetos ao longo dos três anos, conciliando a prática técnica com a preparação para processos seletivos e oportunidades iniciais de trabalho ou empreendedorismo.',
      },
    ],
  },
  {
    id: 'longo-prazo',
    number: '03',
    term: 'Longo prazo',
    timeframe: 'Próximos cinco anos',
    goals: [
      {
        label: 'Meta 1',
        title: 'Aprofundamento na graduação e pesquisa em IA',
        description:
          'Buscar ingresso em Ciência da Computação, tendo a UFT como possibilidade de interesse, aprofundar a formação ao longo da graduação em grupos de pesquisa e consolidar estudos em inteligência artificial e Machine Learning.',
        skills:
          'Matemática aplicada à computação; pesquisa científica; inglês técnico e comunicação.',
        action:
          'Fortalecer a base matemática e estatística desde o início da graduação, cursar disciplinas e leituras avançadas e engajar-me em projetos universitários de iniciação científica e desenvolvimento aplicado.',
      },
      {
        label: 'Meta 2',
        title: 'Atuação em empresas, empreendedorismo e pós-graduação',
        description:
          'Após o Ensino Médio, atuar profissionalmente em empresas ou empreender no desenvolvimento de produtos enquanto sigo construindo meus projetos, além de me preparar para possivelmente avançar para mestrado ou doutorado em universidades de maior prestígio.',
        skills: 'Programação e fundamentos da computação; comunicação e apresentação de projetos.',
        action:
          'Aplicar rigor técnico em experiências reais de mercado ou iniciativas próprias e construir, durante a graduação, um histórico consistente de projetos e pesquisa voltado à pós-graduação.',
      },
    ],
  },
];

export const DIGITAL_PRESENCE_PARAGRAPHS = [
  'Atualmente, utilizo principalmente plataformas como Instagram e X para acompanhar notícias, assuntos relacionados à tecnologia, ciência, empreendedorismo e acontecimentos gerais, além de usar redes sociais para entretenimento e comunicação pessoal.',
  'Não tenho o hábito de publicar frequentemente sobre minha rotina ou meus projetos. Prefiro desenvolver minhas ideias de maneira mais discreta e compartilhar resultados apenas quando considero que já estão suficientemente estruturados.',
  'Acredito que a presença digital influencia diretamente oportunidades acadêmicas e profissionais. Não apenas aquilo que publicamos, mas também nossas curtidas e compartilhamentos contribuem para a imagem pública e sinalizam os posicionamentos e interesses aos quais nos associamos. Por isso, procuro pensar antes de interagir ou publicar, sabendo que registros na internet podem permanecer acessíveis por muito tempo.',
  'Também considero essencial respeitar outras pessoas, manter uma comunicação adequada e ter cuidado com informações pessoais. A segurança digital envolve proteger contas e senhas, além de avaliar com critério o que compartilhamos e com quem compartilhamos.',
  'No futuro, pretendo construir uma presença digital direcionada aos meus projetos e interesses profissionais, utilizando o LinkedIn, este portfólio e perfis dedicados a projetos para apresentar trabalhos, aprendizados e resultados concretos — de forma estratégica, sem precisar expor toda a minha rotina.',
];

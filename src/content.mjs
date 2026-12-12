// Os dados do escritório ficam centralizados aqui para facilitar a atualização.
// Valores null representam materiais que ainda serão fornecidos pelo cliente.
export const site = {
  name: 'Albuquerque Macedo',
  description: 'Advocacia boutique. Atuação jurídica estratégica em Tribunais Superiores e TCU, Direito Regulatório e Relações Governamentais e Direito Internacional.',
  email: null,
  phone: null,
  phoneHref: null,
  whatsapp: { number: '5561992764532', display: '(61) 99276-4532' },
  socials: [], // Exemplo: { label: 'LinkedIn', url: 'https://www.linkedin.com/company/...' }
  address: null,
  futureAddress: 'Endereço físico previsto para 2027.',
  formEndpoint: null, // Endpoint HTTPS que recebe JSON e retorna uma resposta HTTP 2xx.
  preview: true,
  url: process.env.SITE_URL || '',
};

export const areas = [
  {
    slug: 'tribunais-superiores-e-tcu',
    title: 'Tribunais Superiores e TCU',
    short: 'Tribunais Superiores e TCU',
    category: 'Atuação contenciosa',
    description: 'Atuação estratégica em questões jurídicas relevantes perante as Cortes Superiores e o Tribunal de Contas da União.',
    introduction: 'O acompanhamento de questões complexas exige rigor técnico, leitura do contexto institucional e atenção a cada etapa do trabalho. Essa perspectiva orienta a atuação do escritório perante os Tribunais Superiores e o TCU.',
    services: [
      { title: 'Tribunais Superiores', text: 'Condução e acompanhamento de questões jurídicas de relevância nas instâncias superiores, com atenção às particularidades de cada demanda.' },
      { title: 'Tribunal de Contas da União', text: 'Atuação em demandas jurídicas perante o TCU, a partir da análise do contexto e dos elementos envolvidos em cada questão.' },
    ],
    topics: ['Cortes Superiores', 'Tribunal de Contas da União', 'Questões jurídicas complexas'],
  },
  {
    slug: 'direito-regulatorio-e-relacoes-governamentais',
    title: 'Direito Regulatório e Relações Governamentais',
    short: 'Regulação e Relações Governamentais',
    category: 'Atuação institucional',
    description: 'Assessoria jurídica e legislativa para acompanhar decisões públicas que afetam os negócios.',
    introduction: 'A experiência jurídica e a formação em Ciência Política se encontram na análise de processos legislativos e regulatórios. O escritório assessora empresas em temas que envolvem o Congresso Nacional, o Poder Executivo e órgãos reguladores.',
    services: [
      { title: 'Processo legislativo', text: 'Acompanhamento e análise de temas em discussão no Congresso Nacional e no Poder Executivo, considerando seus possíveis impactos sobre a atividade dos clientes.' },
      { title: 'Regulação e atos normativos', text: 'Análise de normas e assessoria na elaboração de atos normativos, com experiência em temas de tecnologia, direito digital e infraestrutura.' },
    ],
    topics: ['Tecnologia e direito digital', 'Infraestrutura', 'Processos legislativos e regulatórios'],
  },
  {
    slug: 'direito-internacional-imigracao-e-nacionalidade',
    title: 'Direito Internacional, Imigração e Nacionalidade',
    short: 'Direito Internacional e Nacionalidade',
    category: 'Atuação internacional',
    description: 'Apoio jurídico em demandas entre Brasil, Portugal e Itália, incluindo imigração e nacionalidade.',
    introduction: 'Demandas que atravessam fronteiras pedem um olhar atento ao contexto de cada pessoa e aos países envolvidos. O escritório presta assessoria jurídica em questões relacionadas a Brasil, Portugal e Itália.',
    services: [
      { title: 'Nacionalidade', text: 'Assessoria jurídica em processos de nacionalidade, com análise das informações e particularidades apresentadas em cada demanda.' },
      { title: 'Imigração', text: 'Orientação jurídica em demandas de imigração relacionadas aos países de atuação do escritório.' },
    ],
    topics: ['Brasil', 'Portugal', 'Itália'],
  },
];

export const team = [
  {
    name: 'Rebeca Albuquerque',
    initials: 'RA',
    photo: null,
    bio: 'Cerca de 20 anos de atuação na advocacia e em relações governamentais. Sua formação também em Ciência Política complementa a experiência com processos legislativos, regulatórios e institucionais.',
    detail: 'Participa diretamente da condução e da supervisão dos trabalhos do Albuquerque Macedo.',
    recognitions: [], // { entity: 'Nome do ranking', category: 'Categoria', year: '2026' }
  },
  { name: 'Andressa Costa', initials: 'AC', photo: null, bio: null, detail: null },
  { name: 'Pedro Perdigão Lana', initials: 'PL', photo: null, bio: null, detail: null },
];

// Prévia editorial para demonstrar a navegação. Substituir pelos textos aprovados.
export const articles = [
  {
    slug: 'mudancas-regulatorias-e-empresas',
    title: 'Como acompanhar mudanças regulatórias que afetam empresas',
    category: 'Regulação e tecnologia',
    area: areas[1].slug,
    excerpt: 'Uma perspectiva sobre o contexto institucional e a relação entre decisões públicas e atividade empresarial.',
    image: 'assets/images/congresso.jpg',
    imagePosition: '50% 54%',
    readingTime: '2 min de leitura',
    sections: [
      { title: 'Uma leitura do ambiente institucional', paragraphs: ['Decisões públicas, debates legislativos e processos regulatórios fazem parte do contexto em que as empresas atuam. Entender esse ambiente contribui para uma leitura mais ampla dos temas que chegam à agenda dos negócios.', 'A relação entre Direito e Ciência Política oferece perspectivas complementares para compreender os processos decisórios e as instituições envolvidas.'] },
      { title: 'O olhar do escritório', paragraphs: ['O Albuquerque Macedo reúne experiência em advocacia e relações governamentais para assessorar seus clientes em questões jurídicas e legislativas complexas. A atuação envolve temas no Congresso Nacional, no Poder Executivo e em órgãos reguladores.', 'Este espaço demonstra a organização dos futuros artigos do escritório. Os textos definitivos serão fornecidos e validados pela equipe jurídica.'] },
    ],
  },
  {
    slug: 'tcu-e-decisoes-empresariais',
    title: 'O papel do TCU nas decisões que afetam empresas',
    category: 'Tribunais Superiores e TCU',
    area: areas[0].slug,
    excerpt: 'Um espaço para análises sobre controle externo, ambiente institucional e questões jurídicas relevantes.',
    image: 'assets/images/itamaraty-small.jpg',
    imagePosition: '22% 65%',
    readingTime: '2 min de leitura',
    sections: [
      { title: 'Questões jurídicas e contexto institucional', paragraphs: ['A atuação perante o Tribunal de Contas da União integra uma das frentes do Albuquerque Macedo. Questões dessa natureza pedem atenção aos elementos jurídicos e ao contexto de cada demanda.', 'A futura produção editorial do escritório abordará temas relacionados à sua prática, com textos próprios elaborados por sua equipe.'] },
      { title: 'Análises para aprofundar o debate', paragraphs: ['O blog foi pensado para reunir conteúdos que ampliem as conversas iniciadas nos canais institucionais do escritório. Cada publicação terá espaço para identificar o tema, a autoria e a data de publicação.', 'Este artigo é uma prévia editorial de apresentação. O conteúdo jurídico definitivo será inserido após validação do escritório.'] },
    ],
  },
  {
    slug: 'nacionalidade-brasil-portugal-italia',
    title: 'Nacionalidade entre Brasil, Portugal e Itália',
    category: 'Imigração e nacionalidade',
    area: areas[2].slug,
    excerpt: 'Conexões internacionais e um olhar individualizado para demandas que atravessam fronteiras.',
    image: 'assets/images/lisboa.jpg',
    imagePosition: '50% 50%',
    readingTime: '2 min de leitura',
    sections: [
      { title: 'Histórias que atravessam fronteiras', paragraphs: ['A frente de Direito Internacional, Imigração e Nacionalidade do Albuquerque Macedo contempla demandas relacionadas a Brasil, Portugal e Itália.', 'O atendimento considera as informações e o contexto individual de cada demanda, com a atenção próxima que caracteriza a atuação boutique do escritório.'] },
      { title: 'Conteúdo próprio do escritório', paragraphs: ['Esta seção receberá publicações da equipe sobre temas de sua atuação internacional. A proposta é oferecer um espaço organizado para a produção de artigos e análises institucionais.', 'O texto exibido nesta versão demonstra o formato da página. Os artigos finais serão fornecidos e validados pelo escritório.'] },
    ],
  },
];

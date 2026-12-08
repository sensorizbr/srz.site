// Título e descrição que aparecem na busca do Google. Não mudam o texto visível das páginas.
export const SEO_PAGINAS: Record<string, { titulo: string; descricao: string }> = {
  'farmacias-e-clinicas': {
    titulo: 'Monitoramento de temperatura e umidade para farmácias e clínicas',
    descricao: 'Temperatura e umidade de geladeiras e salas medidas dia e noite, com aviso quando sai da faixa e registro para a vigilância sanitária.',
  },
  'logistica-e-cadeia-fria': {
    titulo: 'Monitoramento de temperatura e umidade na cadeia fria',
    descricao: 'Temperatura e umidade de alimentos e medicamentos no caminhão, na câmara fria e no estoque, com aviso de excursão de temperatura.',
  },
  saude: {
    titulo: 'Monitoramento de vacinas e ativos hospitalares',
    descricao: 'Saiba onde estão equipamentos e kits no hospital e acompanhe a temperatura de vacinas, com histórico das medições.',
  },
  'estoque-parado': {
    titulo: 'Monitoramento de temperatura e umidade em câmaras frias',
    descricao: 'Temperatura e umidade em geladeiras, câmaras frias, salas e armazéns, com aviso quando sai da faixa ou a energia cai.',
  },
  'estoque-em-movimento': {
    titulo: 'Monitoramento de cargas em trânsito em tempo real',
    descricao: 'Acompanhe cargas e ativos no caminhão, no baú da moto, no contêiner e no transbordo, do embarque à entrega.',
  },
  'ativos-de-alto-valor': {
    titulo: 'Monitoramento de data centers e ativos de alto valor',
    descricao: 'Equipamentos de data center e ativos de alto valor acompanhados do embarque ao destino, com registro de cada etapa.',
  },
  'sensoriz-core': {
    titulo: 'Sensoriz CORE: plataforma de monitoramento em tempo real',
    descricao: 'A Sensoriz CORE mostra cada leitura, avisa quando algo sai do padrão e gera o relatório. Tudo em um só painel.',
  },
};

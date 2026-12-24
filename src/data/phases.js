const ARCHETYPES = [
  { location: 'Santa Madalena do Cerrado', setting: 'Praça da Matriz', pursuer: 'Camila', trope: 'Camarim da artista', palette: ['#3b0764', '#be123c', '#f59e0b'] },
  { location: 'Bairro da Lapa', setting: 'Cobertura do Cobertura Bar', pursuer: ' Helena', trope: 'Chave trocada', palette: ['#0f172a', '#e11d48', '#38bdf8'] },
  { location: 'Vila das Flores', setting: 'Floricultura Noturna', pursuer: 'Beatriz', trope: 'Buquê repetido', palette: ['#14532d', '#f43f5e', '#fde047'] },
  { location: 'Porto Velho Novo', setting: 'Cais do Farol', pursuer: 'Débora', trope: 'Jantar duplo', palette: ['#1e3a8a', '#fb7185', '#fef08a'] },
  { location: 'Mirante do Sol', setting: 'Hotel Boutique', pursuer: 'Larissa', trope: 'Quarto errado', palette: ['#4c0519', '#fb923c', '#f8fafc'] },
  { location: 'Estação Central', setting: 'Plataforma 9', pursuer: 'Fernanda', trope: 'Mala trocada', palette: ['#1e1b4b', '#ec4899', '#34d399'] },
];

export const PHASE_01_SCENES = [
  { id: '01-commercial-street', name: 'Rua comercial', file: './src/assets/scenery/phase-01/01-commercial-street.webp', segment: 'INÍCIO' },
  { id: '02-commercial-street-alt', name: 'Variação da rua comercial', file: './src/assets/scenery/phase-01/02-commercial-street-alt.webp', segment: 'INÍCIO' },
  { id: '03-residential-street', name: 'Bairro residencial', file: './src/assets/scenery/phase-01/03-residential-street.webp', segment: 'INÍCIO' },
  { id: '04-residential-gates', name: 'Condomínios e portões', file: './src/assets/scenery/phase-01/04-residential-gates.webp', segment: 'MEIO' },
  { id: '05-open-market', name: 'Feira popular', file: './src/assets/scenery/phase-01/05-open-market.webp', segment: 'MEIO' },
  { id: '06-bus-terminal', name: 'Terminal rodoviário', file: './src/assets/scenery/phase-01/06-bus-terminal.webp', segment: 'MEIO' },
  { id: '07-urban-station', name: 'Estação urbana', file: './src/assets/scenery/phase-01/07-urban-station.webp', segment: 'FIM' },
  { id: '08-commercial-building', name: 'Edifício comercial', file: './src/assets/scenery/phase-01/08-commercial-building.webp', segment: 'FIM' },
  { id: '09-town-square', name: 'Praça da Matriz', file: './src/assets/scenery/phase-01/09-town-square.webp', segment: 'FIM' },
];

export const PHASES = Array.from({ length: 30 }, (_, idx) => {
  const number = idx + 1;
  const arch = ARCHETYPES[idx % ARCHETYPES.length];
  if (number === 1) {
    return {
      number: 1,
      name: 'O Flagra da Praça da Matriz',
      location: 'Santa Madalena do Cerrado',
      protagonist: 'Rafael',
      pursuer: 'Camila (Camarim)',
      story: 'Engano no camarim de uma artista adulta vira perseguição pela cidade.',
      intro: 'Você entrou no camarim errado e agora precisa atravessar Santa Madalena do Cerrado.',
      hook: 'Você escapou pelo portão, mas o celular toca com uma foto da cobertura...',
      palette: ['#2a1038', '#e11d48', '#f59e0b'],
      baseSpeed: 310,
      bonus: 500,
      isPhaseOne: true,
      scenes: PHASE_01_SCENES,
    };
  }

  return {
    number,
    name: `Flagra #${number} — ${arch.setting}`,
    location: arch.location,
    protagonist: 'Rafael',
    pursuer: `${arch.pursuer.trim()} (${arch.trope})`,
    story: `Novo mal-entendido envolvendo ${arch.trope.toLowerCase()} em ${arch.location}.`,
    intro: `Fuga urgente de ${arch.pursuer.trim()} em ${arch.setting}.`,
    hook: number < 30 ? `A confusão aumenta rumo à Fase ${number + 1}!` : 'Fim da linha das 30 confusões!',
    palette: arch.palette,
    baseSpeed: 320 + idx * 7,
    bonus: 500 + idx * 45,
    isPhaseOne: false,
    scenes: [],
  };
});

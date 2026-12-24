const ARCHETYPES = [
  { location: 'Santa Madalena do Cerrado', setting: 'Praça da Matriz', pursuer: 'Camila', trope: 'Camarim da artista', palette: ['#3b0764', '#be123c', '#f59e0b'] },
  { location: 'Bairro da Lapa', setting: 'Cobertura do Cobertura Bar', pursuer: ' Helena', trope: 'Chave trocada', palette: ['#0f172a', '#e11d48', '#38bdf8'] },
  { location: 'Vila das Flores', setting: 'Floricultura Noturna', pursuer: 'Beatriz', trope: 'Buquê repetido', palette: ['#14532d', '#f43f5e', '#fde047'] },
  { location: 'Porto Velho Novo', setting: 'Cais do Farol', pursuer: 'Débora', trope: 'Jantar duplo', palette: ['#1e3a8a', '#fb7185', '#fef08a'] },
  { location: 'Mirante do Sol', setting: 'Hotel Boutique', pursuer: 'Larissa', trope: 'Quarto errado', palette: ['#4c0519', '#fb923c', '#f8fafc'] },
  { location: 'Estação Central', setting: 'Plataforma 9', pursuer: 'Fernanda', trope: 'Mala trocada', palette: ['#1e1b4b', '#ec4899', '#34d399'] },
];

export const PHASE_01_BG_FILE = './src/assets/scenery/phase-01/1000246286.png';

export const PHASE_01_SCENES = [
  { id: '01-condominio-inicio', name: 'Condomínio (Início)', file: './src/assets/scenery/phase-01/1000246812.png', segment: 'INÍCIO' },
  { id: '02-corredor-comercial-1', name: 'Corredor comercial (1/3)', file: './src/assets/scenery/phase-01/1000246768.png', segment: 'MEIO' },
  { id: '03-corredor-comercial-2', name: 'Corredor comercial (2/3)', file: './src/assets/scenery/phase-01/1000246768.png', segment: 'MEIO' },
  { id: '04-corredor-comercial-3', name: 'Corredor comercial (3/3)', file: './src/assets/scenery/phase-01/1000246768.png', segment: 'MEIO' },
  { id: '05-coffee-and-kisses-fim', name: 'Bar Coffee and Kisses (Fim)', file: './src/assets/scenery/phase-01/1000246779.png', segment: 'FIM' },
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
      pursuer: 'Irmã da menina',
      story: 'Fuga do condomínio até o bar Coffee and Kisses, com a irmã da menina no encalço.',
      intro: 'Você saiu do condomínio e precisa atravessar o corredor comercial até o Coffee and Kisses.',
      hook: 'Você chegou ao bar Coffee and Kisses — a próxima fase começa aqui!',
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

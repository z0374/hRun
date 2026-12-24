export const GROUND_OBSTACLES = [
  { id: 'crate', label: 'Caixote', w: 46, h: 42, damage: 14, slow: 0.78, score: 15, weight: 1.0, segments: ['INÍCIO', 'MEIO', 'FIM'], color: '#b45309' },
  { id: 'market_box', label: 'Caixa de feira', w: 54, h: 38, damage: 12, slow: 0.80, score: 15, weight: 1.0, segments: ['INÍCIO', 'MEIO'], color: '#ca8a04' },
  { id: 'trash_bin', label: 'Lixeira', w: 40, h: 50, damage: 16, slow: 0.74, score: 20, weight: 0.9, segments: ['INÍCIO', 'MEIO', 'FIM'], color: '#475569' },
  { id: 'bench', label: 'Banco', w: 68, h: 36, damage: 15, slow: 0.76, score: 20, weight: 0.8, segments: ['MEIO', 'FIM'], color: '#78350f' },
  { id: 'planter', label: 'Vaso', w: 38, h: 48, damage: 14, slow: 0.78, score: 15, weight: 0.8, segments: ['MEIO', 'FIM'], color: '#9a3412' },
  { id: 'barrier', label: 'Barreira', w: 56, h: 44, damage: 18, slow: 0.72, score: 25, weight: 0.85, segments: ['MEIO', 'FIM'], color: '#ea580c' },
  { id: 'cart', label: 'Carrinho', w: 64, h: 44, damage: 18, slow: 0.72, score: 25, weight: 0.7, segments: ['MEIO', 'FIM'], color: '#0284c7' },
  { id: 'sidewalk_ clutter', label: 'Objetos na calçada', w: 50, h: 34, damage: 12, slow: 0.82, score: 15, weight: 0.9, segments: ['INÍCIO', 'MEIO'], color: '#a16207' },
];

export const AIR_OBSTACLES = [
  { id: 'awning', label: 'Toldo baixo', w: 86, h: 34, clearance: 56, damage: 16, slow: 0.76, score: 25, weight: 0.9, segments: ['MEIO', 'FIM'], color: '#dc2626' },
  { id: 'wires', label: 'Fios baixos', w: 92, h: 18, clearance: 58, damage: 15, slow: 0.78, score: 20, weight: 0.85, segments: ['MEIO', 'FIM'], color: '#1e293b' },
  { id: 'sign', label: 'Placa suspensa', w: 74, h: 30, clearance: 54, damage: 17, slow: 0.75, score: 25, weight: 0.8, segments: ['FIM'], color: '#f59e0b' },
  { id: 'branch', label: 'Galho baixo', w: 80, h: 28, clearance: 56, damage: 14, slow: 0.80, score: 20, weight: 0.8, segments: ['MEIO', 'FIM'], color: '#15803d' },
  { id: 'metal_frame', label: 'Estrutura metálica', w: 88, h: 26, clearance: 52, damage: 20, slow: 0.70, score: 30, weight: 0.75, segments: ['FIM'], color: '#334155' },
  { id: 'hanging_prop', label: 'Objeto pendurado', w: 62, h: 32, clearance: 55, damage: 16, slow: 0.76, score: 25, weight: 0.7, segments: ['FIM'], color: '#be123c' },
];

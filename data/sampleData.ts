import { Musician, MusicianRelation, GraphData } from '@/types/musician';

// サンプルミュージシャンデータ
export const musicians: Musician[] = [
  {
    id: '1',
    name: 'The Beatles',
    genre: ['Rock', 'Pop'],
    activeYears: { start: 1960, end: 1970 },
    description: '世界的に影響を与えたロックバンド',
  },
  {
    id: '2',
    name: 'Led Zeppelin',
    genre: ['Hard Rock', 'Blues Rock'],
    activeYears: { start: 1968, end: 1980 },
    description: 'ハードロックの先駆者',
  },
  {
    id: '3',
    name: 'Nirvana',
    genre: ['Grunge', 'Alternative Rock'],
    activeYears: { start: 1987, end: 1994 },
    description: 'グランジムーブメントを牽引',
  },
  {
    id: '4',
    name: 'Radiohead',
    genre: ['Alternative Rock', 'Electronic'],
    activeYears: { start: 1985 },
    description: '実験的なロックサウンド',
  },
  {
    id: '5',
    name: 'Pink Floyd',
    genre: ['Progressive Rock', 'Psychedelic Rock'],
    activeYears: { start: 1965, end: 1995 },
    description: 'プログレッシブロックの巨匠',
  },
  {
    id: '6',
    name: 'Daft Punk',
    genre: ['Electronic', 'House'],
    activeYears: { start: 1993, end: 2021 },
    description: 'エレクトロニックミュージックの革新者',
  },
  {
    id: '7',
    name: 'J Dilla',
    genre: ['Hip Hop', 'Electronic'],
    activeYears: { start: 1992, end: 2006 },
    description: 'ヒップホッププロデューサーの伝説',
  },
  {
    id: '8',
    name: 'Kendrick Lamar',
    genre: ['Hip Hop', 'Rap'],
    activeYears: { start: 2003 },
    description: '現代ヒップホップの重要人物',
  },
];

// ミュージシャン間の関係性
export const relations: MusicianRelation[] = [
  {
    id: 'r1',
    source: '1',
    target: '2',
    type: 'influence',
    description: 'The BeatlesがLed Zeppelinに影響',
  },
  {
    id: 'r2',
    source: '1',
    target: '3',
    type: 'influence',
    description: 'The BeatlesがNirvanaに影響',
  },
  {
    id: 'r3',
    source: '5',
    target: '4',
    type: 'influence',
    description: 'Pink FloydがRadioheadに影響',
  },
  {
    id: 'r4',
    source: '3',
    target: '4',
    type: 'influence',
    description: 'NirvanaがRadioheadに影響',
  },
  {
    id: 'r5',
    source: '1',
    target: '6',
    type: 'sampling',
    description: 'Daft PunkがThe Beatlesをサンプリング',
  },
  {
    id: 'r6',
    source: '7',
    target: '8',
    type: 'influence',
    description: 'J DillaがKendrick Lamarに影響',
  },
  {
    id: 'r7',
    source: '2',
    target: '3',
    type: 'influence',
    description: 'Led ZeppelinがNirvanaに影響',
  },
];

// グラフデータへの変換関数
export const convertToGraphData = (): GraphData => {
  // ジャンルごとの色設定
  const genreColors: { [key: string]: string } = {
    Rock: '#e74c3c',
    'Hard Rock': '#c0392b',
    Grunge: '#95a5a6',
    'Alternative Rock': '#3498db',
    'Progressive Rock': '#9b59b6',
    Electronic: '#f39c12',
    'Hip Hop': '#2ecc71',
    Pop: '#e91e63',
  };

  const nodes = musicians.map((musician) => ({
    id: musician.id,
    name: musician.name,
    genre: musician.genre,
    activeYears: musician.activeYears,
    color: genreColors[musician.genre[0]] || '#34495e',
    size: 8,
  }));

  const links = relations.map((relation) => {
    const linkColors: { [key: string]: string } = {
      influence: '#3498db',
      sampling: '#f39c12',
      collaboration: '#2ecc71',
      rivalry: '#e74c3c',
    };

    return {
      source: relation.source,
      target: relation.target,
      type: relation.type,
      color: linkColors[relation.type] || '#7f8c8d',
      width: 2,
    };
  });

  return { nodes, links };
};

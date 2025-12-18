// ミュージシャンの基本情報
export interface Musician {
  id: string;
  name: string;
  genre: string[];
  activeYears: {
    start: number;
    end?: number;
  };
  description?: string;
  imageUrl?: string;
}

// 関係性のタイプ
export type RelationType = 'influence' | 'sampling' | 'collaboration' | 'rivalry';

// ミュージシャン間の関係性
export interface MusicianRelation {
  id: string;
  source: string; // Musician ID
  target: string; // Musician ID
  type: RelationType;
  description?: string;
  year?: number;
}

// グラフデータの型定義
export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface GraphNode {
  id: string;
  name: string;
  genre: string[];
  activeYears: {
    start: number;
    end?: number;
  };
  color?: string;
  size?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  type: RelationType;
  color?: string;
  width?: number;
}

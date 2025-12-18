# Music Influence Network

ミュージシャンの相関関係を視覚的に表現するインタラクティブなWebアプリケーションです。音楽を曲だけではなく、歴史的背景や影響関係を知りたい人が楽しめるサイトです。

![Music Influence Network](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react)

## ✨ 特徴

- 🎵 **ミュージシャン同士の関係性を視覚化**
  - 影響、サンプリング、コラボレーション、対立などの関係性をネットワークグラフで表示
- 🎨 **インタラクティブな操作**
  - ドラッグ、ズーム、ホバーで直感的に操作可能
- 🎯 **ジャンル別の色分け**
  - Rock、Hip Hop、Electronicなどジャンルごとに視覚的に識別
- ⚡ **リアルタイムアニメーション**
  - 関係性の方向性を示すパーティクルアニメーション

## 🚀 必要なアプリケーション

このプロジェクトを実行するには、以下のソフトウェアが必要です：

### 1. Node.js（必須）

**インストール方法：**

1. [Node.js公式サイト](https://nodejs.org/)にアクセス
2. **LTS版（推奨版）** をダウンロード
   - 現在の推奨バージョン: v20.x 以上
3. インストーラーを実行
4. インストール完了後、PowerShellまたはターミナルを再起動

**インストール確認：**

```powershell
node --version
# 出力例: v24.12.0

npm --version
# 出力例: 10.9.2
```

### 2. Git（推奨）

**インストール方法：**

1. [Git公式サイト](https://git-scm.com/)からダウンロード
2. インストーラーを実行（デフォルト設定でOK）

**インストール確認：**

```powershell
git --version
# 出力例: git version 2.43.0
```

### 3. VS Code（推奨エディタ）

1. [VS Code公式サイト](https://code.visualstudio.com/)からダウンロード
2. インストール後、以下の拡張機能を推奨：
   - ESLint
   - Prettier
   - TypeScript Vue Plugin (Volar)

## 📦 セットアップ手順

### 1. リポジトリのクローン

```powershell
git clone https://github.com/YOUR_USERNAME/music-influence-network.git
cd music-influence-network
```

### 2. 依存パッケージのインストール

**Windows PowerShellの場合（環境変数の読み込みが必要な場合）：**

```powershell
# 環境変数を再読み込み（Node.jsインストール直後の場合）
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# パッケージインストール
npm install
```

**通常の場合：**

```bash
npm install
```

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 🎮 使い方

### 基本操作

- **ドラッグ**: グラフ全体を移動
- **マウスホバー**: ミュージシャン名を確認
- **クリック**: ミュージシャンの詳細情報（コンソールに出力）
- **マウスホイール**: ズームイン/ズームアウト

### 凡例の見方

- 🔵 **青い線**: 影響関係
- 🟡 **黄色い線**: サンプリング
- 🟢 **緑の線**: コラボレーション
- 🔴 **赤い線**: 対立

## 📁 プロジェクト構造

```
music-influence-app-react/
├── app/
│   ├── page.tsx              # メインページ
│   ├── layout.tsx            # レイアウト設定
│   └── globals.css           # グローバルスタイル
├── components/
│   └── MusicInfluenceGraph.tsx  # グラフ可視化コンポーネント
├── data/
│   └── sampleData.ts         # サンプルデータ
├── types/
│   └── musician.ts           # TypeScript型定義
├── public/                   # 静的ファイル
├── package.json              # 依存関係
├── tsconfig.json             # TypeScript設定
└── README.md                 # このファイル
```

## 🛠️ 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/) (App Router)
- **言語**: [TypeScript](https://www.typescriptlang.org/)
- **UIライブラリ**: [React 19](https://react.dev/)
- **可視化**: [react-force-graph-2d](https://github.com/vasturiano/react-force-graph)
- **スタイリング**: [Tailwind CSS](https://tailwindcss.com/)
- **Linter**: ESLint

## 📊 データ構造

### Musician（ミュージシャン）

```typescript
interface Musician {
  id: string;
  name: string;
  genre: string[];
  activeYears: {
    start: number;
    end?: number;
  };
  description?: string;
}
```

### MusicianRelation（関係性）

```typescript
interface MusicianRelation {
  id: string;
  source: string;  // ミュージシャンID
  target: string;  // ミュージシャンID
  type: 'influence' | 'sampling' | 'collaboration' | 'rivalry';
  description?: string;
  year?: number;
}
```

## 🔧 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバー起動
npm start

# Lint実行
npm run lint
```

## 🌟 今後の実装予定

- [ ] 時系列フィルター機能
- [ ] ジャンル別フィルター
- [ ] ミュージシャン詳細モーダル
- [ ] 検索機能
- [ ] 3D表示への切り替え
- [ ] 外部API連携（Spotify、MusicBrainz等）
- [ ] データベース連携
- [ ] ユーザーによるデータ追加機能

## 📝 ライセンス

MIT License

## 🤝 コントリビューション

プルリクエストを歓迎します！大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📧 お問い合わせ

プロジェクトに関する質問や提案がありましたら、Issueを作成してください

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

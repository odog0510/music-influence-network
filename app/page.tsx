'use client';

import dynamic from 'next/dynamic';
import { convertToGraphData } from '@/data/sampleData';
import { useState, useEffect } from 'react';

// クライアントサイドでのみレンダリング
const MusicInfluenceGraph = dynamic(
  () => import('@/components/MusicInfluenceGraph'),
  { ssr: false }
);

export default function Home() {
  const [graphData, setGraphData] = useState<any>(null);

  useEffect(() => {
    setGraphData(convertToGraphData());
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* ヘッダー */}
      <header className="fixed top-0 left-0 right-0 z-10 bg-gray-800 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white">
            Music Influence Network
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            ミュージシャンの相関関係を視覚化
          </p>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="pt-20">
        {graphData ? (
          <MusicInfluenceGraph data={graphData} />
        ) : (
          <div className="flex items-center justify-center h-screen">
            <div className="text-white text-xl">Loading...</div>
          </div>
        )}
      </main>

      {/* 凡例 */}
      <div className="fixed bottom-4 left-4 bg-gray-800 rounded-lg p-4 shadow-lg">
        <h3 className="text-white font-semibold mb-2">関係性の種類</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-blue-500"></div>
            <span className="text-gray-300 text-sm">影響</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-yellow-500"></div>
            <span className="text-gray-300 text-sm">サンプリング</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-green-500"></div>
            <span className="text-gray-300 text-sm">コラボレーション</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-red-500"></div>
            <span className="text-gray-300 text-sm">対立</span>
          </div>
        </div>
      </div>
    </div>
  );
}

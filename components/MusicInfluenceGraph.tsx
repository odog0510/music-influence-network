'use client';

import React, { useRef, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { GraphData, GraphNode, GraphLink } from '@/types/musician';

interface MusicInfluenceGraphProps {
  data: GraphData;
}

export default function MusicInfluenceGraph({ data }: MusicInfluenceGraphProps) {
  const graphRef = useRef<any>();

  // ノードにカーソルを合わせた時の処理
  const handleNodeHover = useCallback((node: GraphNode | null) => {
    if (node) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'default';
    }
  }, []);

  // ノードをクリックした時の処理
  const handleNodeClick = useCallback((node: GraphNode) => {
    console.log('Clicked node:', node);
    // ここに詳細表示やモーダル表示などの処理を追加できます
  }, []);

  // ノードの描画カスタマイズ
  const paintNode = useCallback(
    (node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const label = node.name;
      const fontSize = 12 / globalScale;
      ctx.font = `${fontSize}px Sans-Serif`;
      
      // ノードの円を描画
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.size, 0, 2 * Math.PI, false);
      ctx.fillStyle = node.color || '#999';
      ctx.fill();
      
      // ボーダー
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1 / globalScale;
      ctx.stroke();

      // ラベルを描画
      const textWidth = ctx.measureText(label).width;
      const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(
        node.x - bckgDimensions[0] / 2,
        node.y + node.size + 2,
        bckgDimensions[0],
        bckgDimensions[1]
      );

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(label, node.x, node.y + node.size + 2 + fontSize * 0.6);
    },
    []
  );

  return (
    <div className="w-full h-full bg-gray-900">
      <ForceGraph2D
        ref={graphRef}
        graphData={data}
        nodeLabel="name"
        nodeAutoColorBy="genre"
        nodeCanvasObject={paintNode}
        nodeRelSize={8}
        onNodeHover={handleNodeHover}
        onNodeClick={handleNodeClick}
        linkColor={(link: any) => link.color || '#666'}
        linkWidth={(link: any) => link.width || 1}
        linkDirectionalParticles={2}
        linkDirectionalParticleWidth={2}
        linkDirectionalParticleSpeed={0.005}
        backgroundColor="#111827"
        width={typeof window !== 'undefined' ? window.innerWidth : 1200}
        height={typeof window !== 'undefined' ? window.innerHeight - 100 : 700}
        cooldownTicks={100}
        warmupTicks={50}
      />
    </div>
  );
}

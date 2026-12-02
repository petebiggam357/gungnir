import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PuzzleConfig } from '../../types/gungnir';
import { soundEngine } from '../../audio/SoundEngine';

interface Props {
  config: PuzzleConfig;
  onSolve: () => void;
  onError: () => void;
}

export const SigilTracePuzzle: React.FC<Props> = ({ config, onSolve, onError }) => {
  const nodes = config.nodes || [];
  const target = config.targetPath || [];
  const [path, setPath] = useState<string[]>([]);

  const handleNodeClick = (id: string) => {
    soundEngine.playClick();
    setPath((prev) => [...prev, id]);
  };

  const reset = () => {
    soundEngine.playClick();
    setPath([]);
  };

  const verify = () => {
    if (path.length === target.length && path.every((v, i) => v === target[i])) {
      soundEngine.playSolveChord();
      onSolve();
    } else {
      soundEngine.playError();
      onError();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-64 w-72 rounded-xl border border-brass/40 bg-obsidian/90 p-2 shadow-[0_0_30px_rgba(88,180,209,0.12)]">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {/* Sacred geometry guide circle */}
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(201,162,94,0.18)" strokeWidth="0.6" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(201,162,94,0.12)" strokeWidth="0.5" />

          {/* Drawn Path */}
          {path.length > 1 &&
            path.map((id, i) => {
              if (i === 0) return null;
              const a = nodes.find((n) => n.id === path[i - 1]);
              const b = nodes.find((n) => n.id === id);
              if (!a || !b) return null;
              return (
                <line
                  key={`${i}-${id}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="#58b4d1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              );
            })}

          {/* Nodes */}
          {nodes.map((node) => {
            const active = path.includes(node.id);
            return (
              <g
                key={node.id}
                onClick={() => handleNodeClick(node.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="6"
                  fill={active ? '#e8c476' : '#0b0c10'}
                  stroke={active ? '#58b4d1' : '#c9a25e'}
                  strokeWidth="1.4"
                />
                <text
                  x={node.x}
                  y={node.y + 11}
                  textAnchor="middle"
                  fill="#f3ead3"
                  fontSize="4.6"
                  fontFamily="serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-1.5 rounded-lg border border-brass/40 bg-obsidian px-4 py-2 text-sm text-parchment hover:border-gold"
        >
          <RotateCcw className="h-4 w-4" /> Clear Sigil
        </button>
        <button
          type="button"
          onClick={verify}
          className="rounded-lg bg-gradient-to-r from-brass to-gold px-5 py-2 text-sm font-bold text-obsidian shadow-lg transition hover:brightness-110"
        >
          Bind Sigil
        </button>
      </div>
    </div>
  );
};

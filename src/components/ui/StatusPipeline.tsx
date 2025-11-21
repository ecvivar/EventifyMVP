import React from 'react';
interface Stage {
  id: string;
  label: string;
  count: number;
  color: string;
}
interface StatusPipelineProps {
  stages: Stage[];
  onStageClick?: (stageId: string) => void;
}
export function StatusPipeline({
  stages,
  onStageClick
}: StatusPipelineProps) {
  const total = stages.reduce((sum, stage) => sum + stage.count, 0);
  return <div className="space-y-3">
      {stages.map((stage, index) => {
      const percentage = total > 0 ? stage.count / total * 100 : 0;
      return <div key={stage.id} onClick={() => onStageClick?.(stage.id)} className={`group ${onStageClick ? 'cursor-pointer' : ''}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">
                {stage.label}
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {stage.count}
              </span>
            </div>
            <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${stage.color} ${onStageClick ? 'group-hover:opacity-80' : ''}`} style={{
            width: `${percentage}%`
          }} />
            </div>
          </div>;
    })}
    </div>;
}
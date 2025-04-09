
import { Strategy } from '@/lib/types';
import { ArrowUpRight, ArrowDownRight, Cpu, Play, Pause, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';

interface StrategyCardProps {
  strategy: Strategy;
  isSelected?: boolean;
  onClick?: () => void;
  onToggleRunning?: () => void;
}

export function StrategyCard({ strategy, isSelected = false, onClick, onToggleRunning }: StrategyCardProps) {
  const [isRunning, setIsRunning] = useState(strategy.isRunning || false);
  
  // Atualiza o estado local quando a prop strategy muda
  useEffect(() => {
    setIsRunning(strategy.isRunning || false);
  }, [strategy.isRunning]);

  const handleToggleRunning = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRunning(!isRunning);
    if (onToggleRunning) {
      onToggleRunning();
    }
  };

  const primaryAsset = strategy.assets[0] || '';

  return (
    <div 
      className={cn(
        "relative rounded-lg border border-border p-4 hover:border-primary/50 cursor-pointer transition-all",
        isSelected && "border-primary border-2"
      )}
      onClick={onClick}
    >
      <div className="absolute right-3 top-3 flex gap-2">
        {strategy.hasNewAnalysis && (
          <Badge variant="default" className="bg-primary text-primary-foreground text-xs animate-pulse flex items-center gap-1">
            <Bell className="h-3 w-3" />
            Nova análise
          </Badge>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7 text-muted-foreground"
          onClick={handleToggleRunning}
        >
          {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>

      <div className="flex items-start space-x-3">
        <div className="bg-primary/10 p-2 rounded-md mt-0.5">
          <Cpu className="h-5 w-5 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="font-medium">{strategy.name}</span>
          <span className="text-xs text-muted-foreground line-clamp-1">{primaryAsset} • {strategy.timeframe}</span>
        </div>
      </div>

      {strategy.performance && (
        <div className="mt-3 flex justify-between items-center text-xs">
          <div className="flex items-center">
            <div className={cn(
              "h-2 w-2 rounded-full mr-2",
              isRunning ? "bg-green-500" : "bg-yellow-500"
            )} />
            <span className="text-muted-foreground">
              {isRunning ? "Executando" : "Pausado"}
            </span>
          </div>
          
          <div 
            className={cn(
              "flex items-center",
              strategy.performance.winRate > 50 ? "text-profit" : "text-loss"
            )}
          >
            {strategy.performance.winRate > 50 ? (
              <ArrowUpRight className="h-3 w-3 mr-1" />
            ) : (
              <ArrowDownRight className="h-3 w-3 mr-1" />
            )}
            Win rate: {strategy.performance.winRate}%
          </div>
        </div>
      )}
    </div>
  );
}

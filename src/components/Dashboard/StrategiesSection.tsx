
import { useState } from "react";
import { Strategy } from "@/lib/types";
import { StrategyCard } from "@/components/Strategies/StrategyCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface StrategiesSectionProps {
  strategies: Strategy[];
  selectedStrategy: Strategy | null;
  onSelectStrategy: (strategy: Strategy) => void;
  onToggleStrategyRunning: (strategyId: string) => void;
  onOpenCreateModal: () => void;
}

export function StrategiesSection({
  strategies,
  selectedStrategy,
  onSelectStrategy,
  onToggleStrategyRunning,
  onOpenCreateModal,
}: StrategiesSectionProps) {
  const safeStrategies = Array.isArray(strategies) ? strategies : [];

  return (
    <div className="lg:col-span-1 space-y-3">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium">Minhas Estratégias</h2>
        <Button onClick={onOpenCreateModal} size="sm" className="flex gap-2 items-center">
          <Plus className="h-4 w-4" />
          Nova
        </Button>
      </div>
      
      <div className="relative">
        <ScrollArea className="h-[350px] rounded-md border">
          <div className="space-y-3 p-3">
            {safeStrategies.map((strategy) => (
              <StrategyCard 
                key={strategy.id}
                strategy={strategy}
                isSelected={selectedStrategy?.id === strategy.id}
                onClick={() => onSelectStrategy(strategy)}
                onToggleRunning={() => onToggleStrategyRunning(strategy.id)}
              />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

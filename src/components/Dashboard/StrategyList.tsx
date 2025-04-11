
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Strategy } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, BarChart3, BrainCircuit, ArrowDownRight, LineChart } from "lucide-react";
import { cn } from "@/lib/utils";

interface StrategyListProps {
  strategies: Strategy[];
  onNewStrategy: () => void;
}

export function StrategyList({ strategies, onNewStrategy }: StrategyListProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">Minhas Estratégias</CardTitle>
        <Button variant="outline" size="sm" className="h-7" onClick={onNewStrategy}>
          Nova Estratégia
        </Button>
      </CardHeader>
      <CardContent className="px-2">
        <div className="space-y-2">
          {strategies.map((strategy) => (
            <div 
              key={strategy.id}
              className="flex items-center justify-between py-2 px-3 hover:bg-muted/50 rounded-md cursor-pointer"
            >
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded-md mt-0.5">
                  {strategy.priceActions && strategy.priceActions.length > 0 ? (
                    <LineChart className="h-5 w-5 text-primary" />
                  ) : (
                    <BrainCircuit className="h-5 w-5 text-primary" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{strategy.assets[0] || ""}</span>
                  <span className="text-xs text-muted-foreground line-clamp-1">
                    {strategy.name}
                  </span>
                </div>
              </div>
              
              {strategy.performance && (
                <div className="flex items-center space-x-2">
                  <div className="flex flex-col items-end">
                    <div 
                      className={cn(
                        "flex items-center text-xs font-medium",
                        strategy.performance.winRate > 50 ? "text-profit" : "text-loss"
                      )}
                    >
                      {strategy.performance.winRate > 50 ? (
                        <ArrowUpRight className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 mr-1" />
                      )}
                      {strategy.performance.winRate}% Win Rate
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {strategy.timeframe} • {strategy.performance.totalTrades} trades
                    </span>
                  </div>
                  <div className="p-1.5 bg-muted/80 rounded-md">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

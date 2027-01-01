import { Strategy } from "@/lib/types";
import { CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StrategyPanelHeaderProps {
  strategy: Strategy;
}

export function StrategyPanelHeader({ strategy }: StrategyPanelHeaderProps) {
  return (
    <CardHeader className="pb-2">
      <CardTitle>{strategy.name}</CardTitle>
      <div className="flex flex-wrap gap-2 mt-2">
        {strategy.assets.map((asset) => (
          <Badge key={asset} variant="outline">{asset}</Badge>
        ))}
        <Badge>{strategy.timeframe}</Badge>
      </div>
    </CardHeader>
  );
}
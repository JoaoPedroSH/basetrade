
import { Strategy } from "@/lib/types";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StrategyActionButtons } from "./StrategyActionButtons";

interface StrategyDataContentProps {
  strategy: Strategy;
}

export function StrategyDataContent({ strategy }: StrategyDataContentProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Parâmetros da Estratégia</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Descrição</h4>
              <p className="text-sm text-muted-foreground">{strategy.description}</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Timeframe</h4>
              <p className="text-sm">{strategy.timeframe}</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Porcentagem de Risco</h4>
              <p className="text-sm">{strategy.riskPercentage}%</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Stop Loss</h4>
              <p className="text-sm">{strategy.stopLossPercentage}%</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Take Profit</h4>
              <p className="text-sm">{strategy.takeProfitPercentage}%</p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Data de Criação</h4>
              <p className="text-sm">{new Date(strategy.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Ativos</h4>
            <div className="flex flex-wrap gap-2">
              {strategy.assets.map((asset) => (
                <Badge key={asset}>{asset}</Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Indicadores</h4>
            <div className="flex flex-wrap gap-2">
              {strategy.indicators.map((indicator) => (
                <Badge key={indicator.id} variant="outline">{indicator.type}</Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Condições de Entrada</h4>
            <p className="text-sm text-muted-foreground">{strategy.entryConditions}</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Condições de Saída</h4>
            <p className="text-sm text-muted-foreground">{strategy.exitConditions}</p>
          </div>
          
          <StrategyActionButtons strategy={strategy} />
        </div>
      </CardContent>
    </Card>
  );
}

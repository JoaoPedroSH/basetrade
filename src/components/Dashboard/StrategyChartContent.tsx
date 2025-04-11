
import { Strategy } from "@/lib/types";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { TechnicalChart } from "@/components/Strategies/TechnicalChart";

interface StrategyChartContentProps {
  strategy: Strategy;
}

export function StrategyChartContent({ strategy }: StrategyChartContentProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Gráfico da Estratégia</CardTitle>
      </CardHeader>
      <CardContent className="p-2 sm:p-4 overflow-hidden">
        <TechnicalChart strategy={strategy} />
      </CardContent>
    </Card>
  );
}

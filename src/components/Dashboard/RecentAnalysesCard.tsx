
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RecentAnalysis {
  id: string;
  timestamp: Date;
  strategyName: string;
  insight: string;
  recommendation: 'buy' | 'sell';
}

export function RecentAnalysesCard() {
  const recentAnalyses: RecentAnalysis[] = [
    {
      id: '1',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      strategyName: 'BTC Momentum Strategy',
      insight: 'Possível reversão de tendência detectada nos gráficos de 4 horas.',
      recommendation: 'buy'
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
      strategyName: 'ETH Breakout Strategy',
      insight: 'Formação de bandeira confirmada, volume suportando movimento de alta.',
      recommendation: 'buy'
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 16), // 16 hours ago
      strategyName: 'BTC Momentum Strategy',
      insight: 'Indicadores sugerem sobrecompra no timeframe de 1 hora.',
      recommendation: 'sell'
    }
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Análises Recentes da IA
          </CardTitle>
          <Button variant="outline" size="sm" className="flex gap-2 items-center">
            <BrainCircuit className="h-4 w-4" />
            Todas as Análises
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-2 sm:p-4">
        <ScrollArea className="h-[240px]">
          <div className="space-y-3">
            {recentAnalyses.map((analysis) => (
              <div key={analysis.id} className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">{analysis.strategyName}</div>
                  <Badge variant={analysis.recommendation === 'buy' ? 'default' : 'destructive'}>
                    {analysis.recommendation === 'buy' ? 'COMPRA' : 'VENDA'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{analysis.insight}</p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>{analysis.timestamp.toLocaleString('pt-BR', { 
                    day: '2-digit', 
                    month: '2-digit', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}</span>
                  <Button variant="ghost" size="sm" className="h-7 px-2">
                    Ver detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="pt-0 pb-3">
        <Button 
          variant="ghost" 
          className="w-full text-center text-muted-foreground"
          onClick={() => window.location.href = '/reports'}
        >
          Ver todas as análises
        </Button>
      </CardFooter>
    </Card>
  );
}


import { Strategy } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Brain, Code, Eye, LineChart, ArrowUpRight, ArrowDownRight, Plus, BrainCircuit, AlertCircle, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { OperationsList } from '@/components/Operations/OperationsList';
import { cn } from '@/lib/utils';

interface StrategyDetailProps {
  strategy: Strategy;
}

export function StrategyDetail({ strategy }: StrategyDetailProps) {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [aiInsights] = useState([
    {
      text: "Divergência de RSI detectada no timeframe de 4h",
      priority: "high",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      text: "Volume acima da média nas últimas 3 candles",
      priority: "medium",
      timestamp: new Date(Date.now() - 32 * 60000).toISOString()
    },
    {
      text: "Padrão de duplo fundo formando-se no suporte",
      priority: "high",
      timestamp: new Date(Date.now() - 45 * 60000).toISOString()
    },
    {
      text: "Cruzamento de médias móveis detectado (9 e 21)",
      priority: "medium",
      timestamp: new Date(Date.now() - 65 * 60000).toISOString()
    },
    {
      text: "Possível formação de bandeira em andamento",
      priority: "low",
      timestamp: new Date(Date.now() - 120 * 60000).toISOString()
    }
  ]);
  
  const [processingStatus] = useState(78);
  
  const aiPrompt = `analisar ${strategy.assets.join('/')} no timeframe de 
${strategy.timeframe} utilizando indicadores RSI, 
MACD e Volume. Identificar padrões de candle 
e pontos de suporte/resistência. Alertar 
sobre possíveis divergências.`;

  const getInsightIcon = (priority: string) => {
    switch(priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      case 'medium':
        return <TrendingUp className="h-4 w-4 text-amber-500" />;
      default:
        return <BrainCircuit className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffMinutes < 1) return "agora";
    if (diffMinutes < 60) return `${diffMinutes}m atrás`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h atrás`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d atrás`;
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle>{strategy.name}</CardTitle>
            <Button 
              onClick={() => setIsTradeModalOpen(true)}
              className="flex gap-2 items-center"
            >
              <Plus className="h-4 w-4" />
              Nova Operação
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {strategy.assets.map((asset) => (
              <Badge key={asset} variant="outline">{asset}</Badge>
            ))}
            <Badge>{strategy.timeframe}</Badge>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="ai-analysis">
        <TabsList className="grid grid-cols-3 mb-4">
          <TabsTrigger value="ai-analysis" className="flex gap-2">
            <Brain className="h-4 w-4" />
            <span className="hidden sm:inline">Análise da IA</span>
          </TabsTrigger>
          <TabsTrigger value="operations" className="flex gap-2">
            <LineChart className="h-4 w-4" />
            <span className="hidden sm:inline">Operações</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex gap-2">
            <BarChart className="h-4 w-4" />
            <span className="hidden sm:inline">Performance</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="ai-analysis" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Trade Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Processamento</span>
                </div>
                <span>{processingStatus}%</span>
              </div>
              <Progress value={processingStatus} className="h-2" />
              
              <div className="bg-muted/30 rounded-md p-3 text-sm">
                <span className="text-muted-foreground">Analisando padrões de price action e volume em {strategy.assets.join('/')}</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <Brain className="h-4 w-4" />
                    Insights da IA
                  </h4>
                  <Badge variant="outline" className="text-xs">{aiInsights.length} novos</Badge>
                </div>
                
                <div className="space-y-3">
                  {aiInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm p-2 rounded-md hover:bg-muted/40 transition-colors">
                      <div className="mt-0.5">
                        {getInsightIcon(insight.priority)}
                      </div>
                      <div className="flex-1">
                        <p>{insight.text}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatTimeAgo(insight.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Prompt Transparente
                </h4>
                <div className="bg-muted/30 rounded-md p-3 text-xs font-mono whitespace-pre-wrap">
                  {aiPrompt}
                </div>
              </div>
              
              <Button variant="outline" className="w-full flex gap-2 items-center">
                <Eye className="h-4 w-4" />
                Ver Análise Completa
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="operations">
          <OperationsList strategyId={strategy.id} />
        </TabsContent>
        
        <TabsContent value="performance">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Performance da Estratégia</CardTitle>
            </CardHeader>
            <CardContent>
              {strategy.performance ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">Win Rate</span>
                    <div className={cn(
                      "text-xl font-semibold flex items-center",
                      strategy.performance.winRate > 50 ? "text-profit" : "text-loss"
                    )}>
                      {strategy.performance.winRate > 50 ? (
                        <ArrowUpRight className="h-4 w-4 mr-1" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 mr-1" />
                      )}
                      {strategy.performance.winRate}%
                    </div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">Profit Factor</span>
                    <div className="text-xl font-semibold">{strategy.performance.profitFactor}</div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">Total de Trades</span>
                    <div className="text-xl font-semibold">{strategy.performance.totalTrades}</div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">Drawdown Máx.</span>
                    <div className="text-xl font-semibold">{strategy.performance.maxDrawdown}%</div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Sem dados de performance disponíveis
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <CreateTradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)}
        onCreateTrade={() => {}} 
        strategyId={strategy.id}
      />
    </div>
  );
}

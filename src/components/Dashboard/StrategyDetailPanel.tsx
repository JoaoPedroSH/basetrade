
import { useState } from "react";
import { Strategy } from "@/lib/types";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Brain, LineChart, BarChart, BrainCircuit } from "lucide-react";
import { StrategyDetail } from "@/components/Strategies/StrategyDetail";
import { EnhancedTradingChart } from "@/components/Trading/EnhancedTradingChart";
import { mockBTCChartData } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

interface StrategyDetailPanelProps {
  strategy: Strategy | null;
  onSimulateAnalysis: () => void;
  onOpenCreateModal: () => void;
}

export function StrategyDetailPanel({ 
  strategy, 
  onSimulateAnalysis,
  onOpenCreateModal
}: StrategyDetailPanelProps) {
  const [activeTab, setActiveTab] = useState('ai-analysis');

  if (!strategy) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border p-8 text-center">
        <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
          <BrainCircuit className="h-10 w-10 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">Nenhuma estratégia selecionada</h3>
          <p className="text-sm text-muted-foreground mt-2 mb-4">
            Selecione uma estratégia para visualizar seus detalhes, insights da IA e performance.
          </p>
          <Button onClick={onOpenCreateModal}>
            Criar Nova Estratégia
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Tabs defaultValue="details">
        <TabsList className="w-full">
          <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="details">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{strategy.name}</CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                {strategy.assets.map((asset) => (
                  <Badge key={asset} variant="outline">{asset}</Badge>
                ))}
                <Badge>{strategy.timeframe}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="ai-analysis" onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="ai-analysis" className="flex gap-2">
                    <Brain className="h-4 w-4" />
                    <span className="hidden sm:inline">Análise da IA</span>
                  </TabsTrigger>
                  <TabsTrigger value="chart" className="flex gap-2">
                    <LineChart className="h-4 w-4" />
                    <span className="hidden sm:inline">Gráfico</span>
                  </TabsTrigger>
                  <TabsTrigger value="strategy-data" className="flex gap-2">
                    <BarChart className="h-4 w-4" />
                    <span className="hidden sm:inline">Dados da Estratégia</span>
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="ai-analysis" className="space-y-4">
                  <StrategyDetail 
                    strategy={strategy}
                    onSimulateAnalysis={onSimulateAnalysis}
                  />
                </TabsContent>
                
                <TabsContent value="chart">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Gráfico da Estratégia</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 sm:p-4 overflow-hidden">
                      <EnhancedTradingChart 
                        data={mockBTCChartData} 
                        symbol={strategy.assets[0] || "BTCUSDT"} 
                        name={`${strategy.assets[0]} / USDT`} 
                        strategy={strategy}
                        onTimeframeChange={(tf) => console.log(`Timeframe changed to ${tf}`)}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="strategy-data">
                  <StrategyDataContent strategy={strategy} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StrategyDataContent({ strategy }: { strategy: Strategy }) {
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

function StrategyActionButtons({ strategy }: { strategy: Strategy }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  return (
    <div className="flex flex-wrap gap-2 pt-4">
      <Button
        variant="outline"
        className="flex gap-2 items-center"
        onClick={() => setIsEditModalOpen(true)}
      >
        <Edit className="h-4 w-4" />
        Editar Estratégia
      </Button>
      <Button
        variant="destructive"
        onClick={() => setIsDeleteDialogOpen(true)}
        className="flex gap-2 items-center"
      >
        <Trash className="h-4 w-4" />
        Deletar Estratégia
      </Button>
    </div>
  );
}

// Adicione o import faltante
import { Trash, Edit } from "lucide-react";


import { useState, useEffect } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { mockStrategies, mockEconomicEvents } from "@/lib/mock-data";
import { CreateStrategyModal } from "@/components/Modals/CreateStrategyModal";
import { Strategy, EconomicEvent } from "@/lib/types";
import { StrategyCard } from "@/components/Strategies/StrategyCard";
import { StrategyDetail } from "@/components/Strategies/StrategyDetail";
import { Filter, SortDesc, Plus, BrainCircuit, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { EconomicCalendar } from "@/components/Dashboard/EconomicCalendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AnalysisAlert } from "@/components/Notifications/AnalysisAlert";
import { useAnalysisNotification } from "@/hooks/use-analysis-notification";
import { EnhancedTradingChart } from "@/components/Trading/EnhancedTradingChart";
import { mockBTCChartData } from "@/lib/mock-data";

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies || []);
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [activeTab, setActiveTab] = useState('details');
  const [economicEvents, setEconomicEvents] = useState<EconomicEvent[]>(mockEconomicEvents || []);
  const { showAlert, currentAnalysis, notifyNewAnalysis, dismissAlert } = useAnalysisNotification();
  
  const handleNewStrategy = () => {
    setShowCreateStrategyModal(true);
  };
  
  const handleCreateStrategy = (newStrategy: Strategy) => {
    setStrategies([newStrategy, ...strategies]);
    setSelectedStrategy(newStrategy);
  };
  
  // Função para alternar o status de execução de uma estratégia
  const toggleStrategyRunning = (strategyId: string) => {
    const updatedStrategies = strategies.map(strategy => {
      if (strategy.id === strategyId) {
        // Cria uma cópia da estratégia com o status de execução alternado
        return { ...strategy, isRunning: !strategy.isRunning };
      }
      return strategy;
    });

    // Reordenar as estratégias - estratégias em execução vão para o topo
    const runningStrategies = updatedStrategies.filter(s => s.isRunning);
    const pausedStrategies = updatedStrategies.filter(s => !s.isRunning);
    
    setStrategies([...runningStrategies, ...pausedStrategies]);
  };

  // Para simular uma nova análise da IA chegando (apenas para demonstração)
  const simulateNewAnalysis = () => {
    if (strategies.length > 0) {
      const randomIndex = Math.floor(Math.random() * strategies.length);
      const strategyToUpdate = {...strategies[randomIndex]};
      const recommendation = Math.random() > 0.5 ? 'buy' : 'sell';
      
      // Atualiza a estratégia com a nova análise
      strategyToUpdate.hasNewAnalysis = true;
      
      // Notifica o usuário
      notifyNewAnalysis(strategyToUpdate, recommendation);
      
      // Atualiza a lista de estratégias
      setStrategies(strategies.map(s => 
        s.id === strategyToUpdate.id ? strategyToUpdate : s
      ));
    }
  };
  
  // Safe versions of arrays
  const safeStrategies = Array.isArray(strategies) ? strategies : [];
  
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Painel de Controle</h1>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex gap-2 items-center">
              <Filter className="h-4 w-4" />
              Filtrar
            </Button>
            <Button variant="outline" size="sm" className="flex gap-2 items-center">
              <SortDesc className="h-4 w-4" />
              Ordenar
            </Button>
            <Button onClick={handleNewStrategy} className="flex gap-2 items-center">
              <Plus className="h-4 w-4" />
              Nova Estratégia
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-lg font-medium">Minhas Estratégias</h2>
            
            <div className="relative">
              <ScrollArea className="h-[400px] rounded-md border">
                <div className="space-y-3 p-4">
                  {safeStrategies.map((strategy) => (
                    <StrategyCard 
                      key={strategy.id}
                      strategy={strategy}
                      isSelected={selectedStrategy?.id === strategy.id}
                      onClick={() => setSelectedStrategy(strategy)}
                      onToggleRunning={() => toggleStrategyRunning(strategy.id)}
                    />
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
          
          <div className="md:col-span-2">
            {selectedStrategy ? (
              <div className="space-y-4">
                <Tabs defaultValue="details" onValueChange={setActiveTab}>
                  <TabsList className="w-full">
                    <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
                    <TabsTrigger value="chart" className="flex-1">Gráfico</TabsTrigger>
                    <TabsTrigger value="data" className="flex-1">Dados da Estratégia</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <StrategyDetail strategy={selectedStrategy} />
                  </TabsContent>
                  
                  <TabsContent value="chart">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Gráfico da Estratégia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <EnhancedTradingChart 
                          data={mockBTCChartData} 
                          symbol={selectedStrategy.assets[0] || "BTCUSDT"} 
                          name={`${selectedStrategy.assets[0]} / USDT`} 
                          onTimeframeChange={(tf) => console.log(`Timeframe changed to ${tf}`)}
                        />
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="data">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">Dados Estatísticos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <div className="text-sm text-muted-foreground">Win Rate</div>
                              <div className="text-2xl font-bold mt-1">
                                {selectedStrategy.performance?.winRate || 0}%
                              </div>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <div className="text-sm text-muted-foreground">Profit Factor</div>
                              <div className="text-2xl font-bold mt-1">
                                {selectedStrategy.performance?.profitFactor || 0}
                              </div>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <div className="text-sm text-muted-foreground">Total de Operações</div>
                              <div className="text-2xl font-bold mt-1">
                                {selectedStrategy.performance?.totalTrades || 0}
                              </div>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <div className="text-sm text-muted-foreground">Drawdown Máx</div>
                              <div className="text-2xl font-bold mt-1">
                                {selectedStrategy.performance?.maxDrawdown || 0}%
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-6">
                            <h3 className="text-lg font-medium mb-3">Distribuição por Ativo</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {selectedStrategy.assets.map((asset, index) => (
                                <div key={asset} className="flex justify-between items-center p-3 bg-muted/20 rounded-lg">
                                  <span>{asset}</span>
                                  <span className="font-medium">{25 + (index * 5)}%</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg border p-8 text-center">
                <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                  <BrainCircuit className="h-10 w-10 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold">Nenhuma estratégia selecionada</h3>
                  <p className="text-sm text-muted-foreground mt-2 mb-4">
                    Selecione uma estratégia para visualizar seus detalhes, insights da IA e performance.
                  </p>
                  <Button onClick={handleNewStrategy}>
                    Criar Nova Estratégia
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="col-span-1">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Análise da IA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center space-y-4 py-8">
                  <BrainCircuit className="h-16 w-16 text-primary/50" />
                  <h3 className="text-xl font-semibold">Assistente de Trading IA</h3>
                  <p className="text-center text-muted-foreground max-w-md">
                    Utilize o poder da inteligência artificial para receber insights e recomendações sobre suas estratégias.
                  </p>
                  
                  <Button
                    onClick={() => simulateNewAnalysis()}
                    className="mt-4"
                  >
                    Simular Nova Análise (Demo)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="col-span-1">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Calendário Econômico</CardTitle>
                  <Button variant="outline" size="sm" className="flex gap-2 items-center">
                    <Calendar className="h-4 w-4" />
                    Filtrar Eventos
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <EconomicCalendar events={economicEvents || []} />
              </CardContent>
            </Card>
          </div>
        </div>

        <CreateStrategyModal 
          isOpen={showCreateStrategyModal} 
          onClose={() => setShowCreateStrategyModal(false)}
          onCreateStrategy={handleCreateStrategy}
        />
        
        {currentAnalysis && (
          <AnalysisAlert
            show={showAlert}
            strategyName={currentAnalysis.strategyName}
            recommendation={currentAnalysis.recommendation}
            onClose={dismissAlert}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default Index;

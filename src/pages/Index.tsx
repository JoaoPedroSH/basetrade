import { useState, useEffect } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { mockStrategies, mockEconomicEvents, mockTrades } from "@/lib/mock-data";
import { CreateStrategyModal } from "@/components/Modals/CreateStrategyModal";
import { Strategy, EconomicEvent } from "@/lib/types";
import { StrategyCard } from "@/components/Strategies/StrategyCard";
import { StrategyDetail } from "@/components/Strategies/StrategyDetail";
import { Plus, BrainCircuit, Calendar, Brain, LineChart, BarChart, Trash, Edit, Download, Sparkles, LightbulbIcon } from "lucide-react";
import { EconomicCalendar } from "@/components/Dashboard/EconomicCalendar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AnalysisAlert } from "@/components/Notifications/AnalysisAlert";
import { useAnalysisNotification } from "@/hooks/use-analysis-notification";
import { EnhancedTradingChart } from "@/components/Trading/EnhancedTradingChart";
import { mockBTCChartData } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CreateTradeModal } from "@/components/Modals/CreateTradeModal";
import { exportToCSV } from "@/lib/exportUtils";

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies || []);
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [activeTab, setActiveTab] = useState('ai-analysis');
  const [economicEvents, setEconomicEvents] = useState<EconomicEvent[]>(mockEconomicEvents || []);
  const { showAlert, currentAnalysis, notifyNewAnalysis, dismissAlert } = useAnalysisNotification();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  
  const handleNewStrategy = () => {
    setShowCreateStrategyModal(true);
  };
  
  const handleCreateStrategy = (newStrategy: Strategy) => {
    setStrategies([newStrategy, ...strategies]);
    setSelectedStrategy(newStrategy);
  };
  
  const toggleStrategyRunning = (strategyId: string) => {
    const updatedStrategies = strategies.map(strategy => {
      if (strategy.id === strategyId) {
        return { ...strategy, isRunning: !strategy.isRunning };
      }
      return strategy;
    });

    const runningStrategies = updatedStrategies.filter(s => s.isRunning);
    const pausedStrategies = updatedStrategies.filter(s => !s.isRunning);
    
    setStrategies([...runningStrategies, ...pausedStrategies]);
  };

  const simulateNewAnalysis = () => {
    if (strategies.length > 0) {
      const randomIndex = Math.floor(Math.random() * strategies.length);
      const strategyToUpdate = {...strategies[randomIndex]};
      const recommendation = Math.random() > 0.5 ? 'buy' : 'sell';
      
      strategyToUpdate.hasNewAnalysis = true;
      
      notifyNewAnalysis(strategyToUpdate, recommendation);
      
      setStrategies(strategies.map(s => 
        s.id === strategyToUpdate.id ? strategyToUpdate : s
      ));
    }
  };

  const handleDeleteStrategy = () => {
    if (selectedStrategy) {
      const updatedStrategies = strategies.filter(strategy => strategy.id !== selectedStrategy.id);
      setStrategies(updatedStrategies);
      setSelectedStrategy(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleExportTrades = () => {
    const selectedStrategyTrades = selectedStrategy 
      ? mockTrades.filter(trade => trade.strategyId === selectedStrategy.id)
      : mockTrades;
    
    exportToCSV(
      selectedStrategyTrades, 
      selectedStrategy ? `trades_strategy_${selectedStrategy.id}` : 'all_trades'
    );
  };

  const safeStrategies = Array.isArray(strategies) ? strategies : [];

  const recentAnalyses = [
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
    <MainLayout>
      <div className="flex flex-col space-y-4 max-w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Painel de Controle</h1>
          <div className="flex space-x-2">
            <Button onClick={handleNewStrategy} className="flex gap-2 items-center">
              <Plus className="h-4 w-4" />
              Nova Estratégia
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1 space-y-3">
            <h2 className="text-lg font-medium">Minhas Estratégias</h2>
            
            <div className="relative">
              <ScrollArea className="h-[350px] rounded-md border">
                <div className="space-y-3 p-3">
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
          
          <div className="lg:col-span-2">
            {selectedStrategy ? (
              <div className="space-y-3">
                <Tabs defaultValue="details">
                  <TabsList className="w-full">
                    <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle>{selectedStrategy.name}</CardTitle>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedStrategy.assets.map((asset) => (
                            <Badge key={asset} variant="outline">{asset}</Badge>
                          ))}
                          <Badge>{selectedStrategy.timeframe}</Badge>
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
                              strategy={selectedStrategy}
                              onSimulateAnalysis={simulateNewAnalysis}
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
                                  symbol={selectedStrategy.assets[0] || "BTCUSDT"} 
                                  name={`${selectedStrategy.assets[0]} / USDT`} 
                                  strategy={selectedStrategy}
                                  onTimeframeChange={(tf) => console.log(`Timeframe changed to ${tf}`)}
                                />
                              </CardContent>
                            </Card>
                          </TabsContent>
                          
                          <TabsContent value="strategy-data">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">Parâmetros da Estratégia</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-6">
                                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Descrição</h4>
                                      <p className="text-sm text-muted-foreground">{selectedStrategy.description}</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Timeframe</h4>
                                      <p className="text-sm">{selectedStrategy.timeframe}</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Porcentagem de Risco</h4>
                                      <p className="text-sm">{selectedStrategy.riskPercentage}%</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Stop Loss</h4>
                                      <p className="text-sm">{selectedStrategy.stopLossPercentage}%</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Take Profit</h4>
                                      <p className="text-sm">{selectedStrategy.takeProfitPercentage}%</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="text-sm font-medium">Data de Criação</h4>
                                      <p className="text-sm">{new Date(selectedStrategy.createdAt).toLocaleDateString()}</p>
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <h4 className="text-sm font-medium">Ativos</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {selectedStrategy.assets.map((asset) => (
                                        <Badge key={asset}>{asset}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <h4 className="text-sm font-medium">Indicadores</h4>
                                    <div className="flex flex-wrap gap-2">
                                      {selectedStrategy.indicators.map((indicator) => (
                                        <Badge key={indicator.id} variant="outline">{indicator.type}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <h4 className="text-sm font-medium">Condições de Entrada</h4>
                                    <p className="text-sm text-muted-foreground">{selectedStrategy.entryConditions}</p>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <h4 className="text-sm font-medium">Condições de Saída</h4>
                                    <p className="text-sm text-muted-foreground">{selectedStrategy.exitConditions}</p>
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2 pt-4">
                                    <Button
                                      onClick={() => setIsEditModalOpen(true)}
                                      className="flex gap-2 items-center"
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
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>
                        </Tabs>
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
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="col-span-1">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Operações Recentes</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex gap-2 items-center" onClick={handleExportTrades}>
                      <Download className="h-4 w-4" />
                      Exportar
                    </Button>
                    <Button variant="default" size="sm" className="flex gap-2 items-center" onClick={() => setIsTradeModalOpen(true)}>
                      <Plus className="h-4 w-4" />
                      Nova Operação
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-2 sm:p-4 overflow-x-auto">
                <div className="text-center py-10 text-muted-foreground">
                  <p>Visualize todas as operações detalhadas na página de Operações</p>
                </div>
              </CardContent>
              <CardFooter className="pt-0 pb-3">
                <Button 
                  variant="ghost" 
                  className="w-full text-center text-muted-foreground"
                  onClick={() => window.location.href = '/operations'}
                >
                  Ver todas as operações
                </Button>
              </CardFooter>
            </Card>
          </div>
          
          <div className="col-span-1">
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
          </div>
          
          <div className="col-span-1 xl:col-span-2">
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
              <CardContent className="p-2 sm:p-4">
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
        
        <CreateStrategyModal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)}
          onCreateStrategy={(updatedStrategy) => {
            const updatedStrategies = strategies.map(strategy => 
              strategy.id === updatedStrategy.id ? updatedStrategy : strategy
            );
            setStrategies(updatedStrategies);
            setSelectedStrategy(updatedStrategy);
          }}
          initialStrategy={selectedStrategy || undefined}
        />
        
        <CreateTradeModal
          isOpen={isTradeModalOpen}
          onClose={() => setIsTradeModalOpen(false)}
          onCreateTrade={() => {
            setIsTradeModalOpen(false);
          }}
          strategyId={selectedStrategy?.id}
        />
        
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta ação não pode ser desfeita. Isso excluirá permanentemente a estratégia
                {selectedStrategy ? ` "${selectedStrategy.name}"` : ''} e todos os dados associados.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteStrategy} className="bg-destructive text-destructive-foreground">
                Deletar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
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

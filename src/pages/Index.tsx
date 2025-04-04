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
import { Filter, SortDesc, Plus, BrainCircuit, ChevronLeft, ChevronRight, Calendar, Brain, LineChart, BarChart, Trash, Edit } from "lucide-react";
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

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies || []);
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [activeTab, setActiveTab] = useState('ai-analysis');
  const [economicEvents, setEconomicEvents] = useState<EconomicEvent[]>(mockEconomicEvents || []);
  const { showAlert, currentAnalysis, notifyNewAnalysis, dismissAlert } = useAnalysisNotification();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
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
                <Tabs defaultValue="details">
                  <TabsList className="w-full">
                    <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                          <CardTitle>{selectedStrategy.name}</CardTitle>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setIsEditModalOpen(true)}
                            className="flex gap-2 items-center"
                          >
                            <Edit className="h-4 w-4" />
                            Editar Estratégia
                          </Button>
                        </div>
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
                                  
                                  <div className="flex space-x-2 pt-4">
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

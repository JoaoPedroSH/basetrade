
import { useState, useEffect } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { OperationsList } from "@/components/Operations/OperationsList";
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

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies);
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
  
  // Apenas para fins de demonstração, simula uma nova análise a cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      // Comente a linha abaixo para desativar a simulação
      // simulateNewAnalysis();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [strategies]);
  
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
                  {strategies.map((strategy) => (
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
                    <TabsTrigger value="operations" className="flex-1">Operações</TabsTrigger>
                    <TabsTrigger value="ai" className="flex-1">Análise IA</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <StrategyDetail strategy={selectedStrategy} />
                  </TabsContent>
                  
                  <TabsContent value="operations">
                    <OperationsList strategyId={selectedStrategy.id} />
                  </TabsContent>
                  
                  <TabsContent value="ai">
                    <div className="bg-card p-6 rounded-lg border">
                      <div className="flex flex-col items-center justify-center space-y-4 py-8">
                        <BrainCircuit className="h-16 w-16 text-primary/50" />
                        <h3 className="text-xl font-semibold">Análise Inteligente</h3>
                        <p className="text-center text-muted-foreground max-w-md">
                          A análise detalhada da IA está disponível para esta estratégia.
                          Utilize as ferramentas de IA para obter insights em tempo real.
                        </p>
                        
                        {/* Botão para testar o sistema de alerta (apenas para fins de demonstração) */}
                        <Button
                          onClick={() => simulateNewAnalysis()}
                          className="mt-4"
                        >
                          Simular Nova Análise (Demo)
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-8 text-center">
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
          <OperationsList />
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Calendário Econômico</CardTitle>
                <Button variant="outline" size="sm" className="h-8 flex gap-2 items-center">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Filtrar Eventos</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <EconomicCalendar events={economicEvents} />
            </CardContent>
          </Card>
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

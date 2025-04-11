
import { useState } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { StrategyCard } from '@/components/Strategies/StrategyCard';
import { Strategy } from '@/lib/types';
import { mockStrategies, mockBTCChartData } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Plus, Filter, SortDesc, BrainCircuit } from 'lucide-react';
import { CreateStrategyModal } from '@/components/Modals/CreateStrategyModal';
import { StrategyDetail } from '@/components/Strategies/StrategyDetail';
import { EnhancedTradingChart } from '@/components/Trading/EnhancedTradingChart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TechnicalChart } from '@/components/Strategies/TechnicalChart';

const Strategies = () => {
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [activeTab, setActiveTab] = useState('details');

  const handleCreateStrategy = (newStrategy: Strategy) => {
    setStrategies([newStrategy, ...strategies]);
    setSelectedStrategy(newStrategy);
  };

  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Estratégias em Execução</h1>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex gap-2 items-center">
              <Filter className="h-4 w-4" />
              Filtrar
            </Button>
            <Button variant="outline" size="sm" className="flex gap-2 items-center">
              <SortDesc className="h-4 w-4" />
              Ordenar
            </Button>
            <Button onClick={() => setIsCreateModalOpen(true)} className="flex gap-2 items-center">
              <Plus className="h-4 w-4" />
              Nova Estratégia
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-lg font-medium">Minhas Estratégias</h2>
            <div className="space-y-3">
              {strategies.map((strategy) => (
                <StrategyCard 
                  key={strategy.id}
                  strategy={strategy}
                  isSelected={selectedStrategy?.id === strategy.id}
                  onClick={() => setSelectedStrategy(strategy)}
                />
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            {selectedStrategy ? (
              <div className="space-y-4">
                <Tabs defaultValue="details" onValueChange={setActiveTab}>
                  <TabsList className="w-full">
                    <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
                    <TabsTrigger value="chart" className="flex-1">Gráfico</TabsTrigger>
                    <TabsTrigger value="technical" className="flex-1">Análise Técnica</TabsTrigger>
                    <TabsTrigger value="ai" className="flex-1">Análise IA</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details">
                    <StrategyDetail strategy={selectedStrategy} />
                  </TabsContent>
                  
                  <TabsContent value="chart">
                    <EnhancedTradingChart 
                      data={mockBTCChartData} 
                      symbol={selectedStrategy.assets[0] || "BTCUSDT"} 
                      name={`${selectedStrategy.assets[0]} / USDT`} 
                      onTimeframeChange={(tf) => console.log(`Timeframe changed to ${tf}`)}
                    />
                  </TabsContent>
                  
                  <TabsContent value="technical">
                    <TechnicalChart strategy={selectedStrategy} />
                  </TabsContent>
                  
                  <TabsContent value="ai">
                    <div className="bg-card p-6 rounded-lg border">
                      <div className="flex flex-col items-center justify-center space-y-4 py-8">
                        <BrainCircuit className="h-16 w-16 text-primary/50" />
                        <h3 className="text-xl font-semibold">Análise Inteligente</h3>
                        <p className="text-center text-muted-foreground max-w-md">
                          A análise detalhada da IA está disponível para esta estratégia no painel do gráfico. 
                          Utilize o botão de IA no gráfico para obter insights em tempo real.
                        </p>
                        <Button
                          onClick={() => setActiveTab('chart')}
                          className="mt-4"
                        >
                          Ver Gráfico com Análise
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
                  <Button onClick={() => setIsCreateModalOpen(true)}>
                    Criar Nova Estratégia
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateStrategyModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreateStrategy={handleCreateStrategy}
      />
    </MainLayout>
  );
};

export default Strategies;

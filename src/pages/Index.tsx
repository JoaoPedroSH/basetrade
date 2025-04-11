
import { useState, useEffect } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Button } from "@/components/ui/button";
import { mockStrategies, mockEconomicEvents } from "@/lib/mock-data";
import { CreateStrategyModal } from "@/components/Modals/CreateStrategyModal";
import { Strategy } from "@/lib/types";
import { Plus } from "lucide-react";
import { AnalysisAlert } from "@/components/Notifications/AnalysisAlert";
import { useAnalysisNotification } from "@/hooks/use-analysis-notification";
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

// Componentes refatorados
import { StrategiesSection } from "@/components/Dashboard/StrategiesSection";
import { StrategyDetailPanel } from "@/components/Dashboard/StrategyDetailPanel";
import { RecentTradesCard } from "@/components/Dashboard/RecentTradesCard";
import { RecentAnalysesCard } from "@/components/Dashboard/RecentAnalysesCard";
import { EconomicCalendarCard } from "@/components/Dashboard/EconomicCalendarCard";

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies || []);
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null);
  const [economicEvents] = useState(mockEconomicEvents || []);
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
          <StrategiesSection 
            strategies={strategies} 
            selectedStrategy={selectedStrategy} 
            onSelectStrategy={setSelectedStrategy}
            onToggleStrategyRunning={toggleStrategyRunning}
            onOpenCreateModal={handleNewStrategy}
          />
          
          <div className="lg:col-span-2">
            <StrategyDetailPanel 
              strategy={selectedStrategy} 
              onSimulateAnalysis={simulateNewAnalysis}
              onOpenCreateModal={handleNewStrategy}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="col-span-1">
            <RecentTradesCard selectedStrategyId={selectedStrategy?.id || null} />
          </div>
          
          <div className="col-span-1">
            <RecentAnalysesCard />
          </div>
          
          <div className="col-span-1 xl:col-span-2">
            <EconomicCalendarCard events={economicEvents} />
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

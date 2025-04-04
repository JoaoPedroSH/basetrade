
import { useState } from 'react';
import { Trade } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Plus, Filter, SortDesc } from 'lucide-react';
import { OperationsTable } from './OperationsTable';
import { mockTrades } from '@/lib/mock-data';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { exportToCSV } from '@/lib/exportUtils';

interface OperationsListProps {
  strategyId?: string;
}

export function OperationsList({ strategyId }: OperationsListProps) {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  
  const filteredTrades = strategyId 
    ? mockTrades.filter(trade => trade.strategyId === strategyId) 
    : mockTrades;

  const handleCreateTrade = (trade: Trade) => {
    // In a real app, this would update the trades state
    console.log('New trade created:', trade);
  };

  const handleExportData = () => {
    exportToCSV(filteredTrades, strategyId ? `trades_strategy_${strategyId}` : 'all_trades');
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <CardTitle className="text-base">Operações Recentes</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 flex gap-2 items-center">
              <Filter className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filtrar</span>
            </Button>
            <Button variant="outline" size="sm" className="h-8 flex gap-2 items-center">
              <SortDesc className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ordenar</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 flex gap-2 items-center"
              onClick={handleExportData}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exportar</span>
            </Button>
            <Button 
              size="sm" 
              className="h-8 flex gap-2 items-center"
              onClick={() => setIsTradeModalOpen(true)}
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Nova Operação</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <OperationsTable trades={filteredTrades} />
      </CardContent>
      
      <CreateTradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)}
        onCreateTrade={handleCreateTrade} 
        strategyId={strategyId}
      />
    </Card>
  );
}

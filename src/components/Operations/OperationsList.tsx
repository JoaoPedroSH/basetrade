
import { useState } from 'react';
import { Trade } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Plus } from 'lucide-react';
import { OperationsTable } from './OperationsTable';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { exportToCSV } from '@/lib/exportUtils';

interface OperationsListProps {
  strategyId?: string;
  trades?: Trade[];
}

export function OperationsList({ strategyId, trades }: OperationsListProps) {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  
  // Use provided trades or empty array
  const operationTrades = trades || [];

  const handleCreateTrade = (trade: Trade) => {
    // In a real app, this would update the trades state
    console.log('New trade created:', trade);
  };

  const handleExportData = () => {
    exportToCSV(operationTrades, strategyId ? `trades_strategy_${strategyId}` : 'all_trades');
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <div className="flex gap-2">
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
      
      <OperationsTable trades={operationTrades} />
      
      <CreateTradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)}
        onCreateTrade={handleCreateTrade} 
        strategyId={strategyId}
      />
    </div>
  );
}


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Plus } from "lucide-react";
import { useState } from "react";
import { CreateTradeModal } from "@/components/Modals/CreateTradeModal";
import { exportToCSV } from "@/lib/exportUtils";
import { mockTrades } from "@/lib/mock-data";

interface RecentTradesCardProps {
  selectedStrategyId: string | null;
}

export function RecentTradesCard({ selectedStrategyId }: RecentTradesCardProps) {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);

  const handleExportTrades = () => {
    const selectedStrategyTrades = selectedStrategyId 
      ? mockTrades.filter(trade => trade.strategyId === selectedStrategyId)
      : mockTrades;
    
    exportToCSV(
      selectedStrategyTrades, 
      selectedStrategyId ? `trades_strategy_${selectedStrategyId}` : 'all_trades'
    );
  };

  return (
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

      <CreateTradeModal
        isOpen={isTradeModalOpen}
        onClose={() => setIsTradeModalOpen(false)}
        onCreateTrade={() => {
          setIsTradeModalOpen(false);
        }}
        strategyId={selectedStrategyId || undefined}
      />
    </Card>
  );
}

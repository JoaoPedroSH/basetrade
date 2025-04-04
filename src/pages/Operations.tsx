
import { MainLayout } from '@/components/Layout/MainLayout';
import { OperationsList } from '@/components/Operations/OperationsList';
import { Card, CardContent } from '@/components/ui/card';
import { mockBacktestResult } from '@/lib/mock-data';
import { OperationsStats } from '@/components/Operations/OperationsStats';
import { mockTrades } from '@/lib/mock-data';

const Operations = () => {
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Operações</h1>
        </div>

        <OperationsStats trades={mockTrades} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm">Total de Operações</span>
                  <span className="text-2xl font-bold">
                    {mockBacktestResult.totalTrades}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Win Rate</span>
                    <span className="text-lg font-semibold text-profit">
                      {mockBacktestResult.winRate}%
                    </span>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Profit Factor</span>
                    <span className="text-lg font-semibold">
                      {mockBacktestResult.profitFactor}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Trades Ganhos</span>
                    <span className="text-lg font-semibold text-profit">
                      {mockBacktestResult.winningTrades}
                    </span>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Trades Perdidos</span>
                    <span className="text-lg font-semibold text-loss">
                      {mockBacktestResult.losingTrades}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="md:col-span-2">
            <OperationsList />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Operations;

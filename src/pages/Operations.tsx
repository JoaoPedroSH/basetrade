
import { MainLayout } from '@/components/Layout/MainLayout';
import { OperationsList } from '@/components/Operations/OperationsList';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, LineChart, PieChart } from 'lucide-react';
import { mockBacktestResult } from '@/lib/mock-data';

const Operations = () => {
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Operações</h1>
        </div>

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
          
          <Card className="md:col-span-2">
            <CardContent className="p-2">
              <Tabs defaultValue="performance">
                <TabsList className="grid grid-cols-3 mb-2">
                  <TabsTrigger value="performance" className="flex gap-2">
                    <LineChart className="h-4 w-4" />
                    <span>Performance</span>
                  </TabsTrigger>
                  <TabsTrigger value="distribution" className="flex gap-2">
                    <PieChart className="h-4 w-4" />
                    <span>Distribuição</span>
                  </TabsTrigger>
                  <TabsTrigger value="metrics" className="flex gap-2">
                    <BarChart3 className="h-4 w-4" />
                    <span>Métricas</span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="performance" className="h-[250px] flex items-center justify-center text-muted-foreground">
                  Gráfico de performance não disponível no momento
                </TabsContent>
                <TabsContent value="distribution" className="h-[250px] flex items-center justify-center text-muted-foreground">
                  Gráfico de distribuição não disponível no momento
                </TabsContent>
                <TabsContent value="metrics" className="h-[250px] flex items-center justify-center text-muted-foreground">
                  Gráfico de métricas não disponível no momento
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        
        <OperationsList />
      </div>
    </MainLayout>
  );
};

export default Operations;

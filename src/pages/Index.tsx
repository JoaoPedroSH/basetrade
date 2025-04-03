
import { useState } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PerformanceCard } from "@/components/Dashboard/PerformanceCard";
import { StrategyList } from "@/components/Dashboard/StrategyList";
import { OperationsList } from "@/components/Operations/OperationsList";
import { mockBacktestResult, mockBTCChartData, mockTrades, mockStrategies } from "@/lib/mock-data";
import { TradingChart } from "@/components/Trading/TradingChart";
import { CreateStrategyModal } from "@/components/Modals/CreateStrategyModal";

const Index = () => {
  const [showCreateStrategyModal, setShowCreateStrategyModal] = useState(false);
  
  const handleNewStrategy = () => {
    setShowCreateStrategyModal(true);
  };
  
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PerformanceCard 
            title="Performance Total"
            value={mockBacktestResult.totalPnl || mockBacktestResult.finalBalance - mockBacktestResult.initialBalance}
            percentageChange={mockBacktestResult.winRate}
            trend="up"
          />
          
          <PerformanceCard 
            title="Trades Ativos"
            value={mockTrades.filter(t => !t.exitPrice).length}
            percentageChange={15}
            trend="up"
          />
          
          <PerformanceCard 
            title="Win Rate"
            value={`${mockBacktestResult.winRate}%`}
            percentageChange={3.2}
            trend="up"
            isPercentage
          />
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <TradingChart 
              data={mockBTCChartData}
              symbol="BTCUSDT"
              name="Bitcoin / USDT"
            />
          </div>
          
          <div>
            <Card className="bg-[#0F172A] border-slate-800 h-full">
              <CardHeader>
                <CardTitle className="text-base font-medium">Minhas Estratégias</CardTitle>
              </CardHeader>
              <CardContent className="px-2">
                <div className="space-y-2">
                  {mockStrategies.slice(0, 3).map((strategy) => (
                    <div 
                      key={strategy.id}
                      className="flex items-center justify-between py-2 px-3 hover:bg-slate-800/50 rounded-md cursor-pointer"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="bg-blue-500/20 p-2 rounded-md mt-0.5">
                          <div className="h-5 w-5 text-blue-500 flex items-center justify-center">
                            C
                          </div>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">{strategy.name}</span>
                          <span className="text-xs text-muted-foreground line-clamp-1">
                            {strategy.timeframe} • {strategy.performance?.totalTrades || 0} trades
                          </span>
                        </div>
                      </div>
                      
                      {strategy.performance && (
                        <div 
                          className={
                            strategy.performance.winRate > 50 
                              ? "text-green-500 text-sm font-medium" 
                              : "text-red-500 text-sm font-medium"
                          }
                        >
                          {strategy.performance.winRate}% Win
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={handleNewStrategy}
                >
                  Nova Estratégia
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
          <OperationsList />
        </div>

        <CreateStrategyModal 
          isOpen={showCreateStrategyModal} 
          onClose={() => setShowCreateStrategyModal(false)}
          onCreateStrategy={(strategy) => console.log('Nova estratégia:', strategy)}
        />
      </div>
    </MainLayout>
  );
};

export default Index;

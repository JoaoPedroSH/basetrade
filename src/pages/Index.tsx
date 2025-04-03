
import { useState } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PerformanceCard } from "@/components/Dashboard/PerformanceCard";
import { StrategyList } from "@/components/Dashboard/StrategyList";
import { OpenPositions } from "@/components/Dashboard/OpenPositions";
import { EconomicCalendar } from "@/components/Dashboard/EconomicCalendar";
import { MarketOverview } from "@/components/Dashboard/MarketOverview";
import { mockBacktestResult, mockBTCChartData, mockTrades, mockEconomicEvents, mockAssets, mockStrategies } from "@/lib/mock-data";
import { TradingChart } from "@/components/Trading/TradingChart";

const Index = () => {
  const [activeChart, setActiveChart] = useState("btc");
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
            title="Trades Abertos"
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
            <OpenPositions
              trades={mockTrades.filter(t => !t.exitPrice)} 
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <Card className="h-full">
              <Tabs defaultValue="strategies">
                <CardHeader className="pb-0">
                  <div className="flex items-center justify-between">
                    <CardTitle>Visão Geral</CardTitle>
                    <TabsList>
                      <TabsTrigger value="strategies">Estratégias</TabsTrigger>
                      <TabsTrigger value="calendar">Calendário</TabsTrigger>
                      <TabsTrigger value="market">Mercado</TabsTrigger>
                    </TabsList>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <TabsContent value="strategies">
                    <StrategyList 
                      strategies={mockStrategies} 
                      onNewStrategy={handleNewStrategy} 
                    />
                  </TabsContent>
                  <TabsContent value="calendar">
                    <EconomicCalendar 
                      events={mockEconomicEvents}
                    />
                  </TabsContent>
                  <TabsContent value="market">
                    <MarketOverview 
                      assets={mockAssets}
                    />
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </div>
          
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Notícias do Mercado</CardTitle>
              <CardDescription>Últimas atualizações do mercado</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="border-b pb-3 last:border-0 last:pb-0">
                  <h3 className="font-medium">Fed mantém taxa de juros inalterada</h3>
                  <p className="text-sm text-muted-foreground">
                    Federal Reserve mantém taxa de juros em 5,5% na reunião de hoje.
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-muted-foreground">
                      Há 2 horas
                    </span>
                    <Button variant="link" size="sm" className="h-auto p-0">
                      Ler mais
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Ver todas as notícias</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;

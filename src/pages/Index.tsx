
import { useState } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { MarketOverview } from "@/components/Dashboard/MarketOverview";
import { PerformanceCard } from "@/components/Dashboard/PerformanceCard";
import { OpenPositions } from "@/components/Dashboard/OpenPositions";
import { EconomicCalendar } from "@/components/Dashboard/EconomicCalendar";
import { StrategyList } from "@/components/Dashboard/StrategyList";
import { EnhancedTradingChart } from "@/components/Trading/EnhancedTradingChart";
import { Strategy } from "@/lib/types";
import { mockStrategies, mockBacktestResult, mockBTCChartData, mockAssets, mockTrades, mockEconomicEvents } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateStrategyModal } from "@/components/Modals/CreateStrategyModal";

const Index = () => {
  const [strategies] = useState<Strategy[]>(mockStrategies);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedAsset] = useState({
    symbol: "BTCUSDT",
    name: "Bitcoin / USDT",
  });

  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <EnhancedTradingChart 
            data={mockBTCChartData} 
            symbol={selectedAsset.symbol} 
            name={selectedAsset.name}
          />
        </div>
        <div className="md:col-span-1">
          <StrategyList 
            strategies={strategies} 
            onNewStrategy={() => setIsCreateModalOpen(true)} 
          />
        </div>

        <div className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PerformanceCard performanceData={mockBacktestResult} />
            <OpenPositions trades={mockTrades} />
          </div>
        </div>
        <div className="md:col-span-1">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                Próximos Eventos Econômicos
              </CardTitle>
              <CardDescription>
                Eventos que podem impactar o mercado
              </CardDescription>
            </CardHeader>
            <CardContent className="px-2">
              <EconomicCalendar events={mockEconomicEvents} />
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <MarketOverview assets={mockAssets} />
        </div>
      </div>

      <CreateStrategyModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateStrategy={() => {}}
      />
    </MainLayout>
  );
};

export default Index;


import { useState } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { PerformanceCard } from '@/components/Dashboard/PerformanceCard';
import { MarketOverview } from '@/components/Dashboard/MarketOverview';
import { OpenPositions } from '@/components/Dashboard/OpenPositions';
import { EconomicCalendar } from '@/components/Dashboard/EconomicCalendar';
import { StrategyList } from '@/components/Dashboard/StrategyList';
import { TradingChart } from '@/components/Trading/TradingChart';
import { CreateStrategyModal } from '@/components/Modals/CreateStrategyModal';
import { CreateAlertModal } from '@/components/Modals/CreateAlertModal';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { Button } from '@/components/ui/button';
import { PlusCircle, LineChart, Bell } from 'lucide-react';
import { mockAssets, mockTrades, mockEconomicEvents, mockStrategies, mockAlerts, mockBacktestResult, mockBTCChartData } from '@/lib/mock-data';
import { Trade, Alert, Strategy } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

const Index = () => {
  // State for modal visibility
  const [isStrategyModalOpen, setIsStrategyModalOpen] = useState(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  
  // State for data
  const [trades, setTrades] = useState<Trade[]>(mockTrades);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [strategies, setStrategies] = useState<Strategy[]>(mockStrategies);
  
  // Handlers for creating new items
  const handleCreateStrategy = (strategy: Strategy) => {
    setStrategies([strategy, ...strategies]);
  };
  
  const handleCreateAlert = (alert: Alert) => {
    setAlerts([alert, ...alerts]);
  };
  
  const handleCreateTrade = (trade: Trade) => {
    setTrades([trade, ...trades]);
  };
  
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setIsAlertModalOpen(true)}
              className="flex gap-2 items-center"
            >
              <Bell className="h-4 w-4" />
              Novo Alerta
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsTradeModalOpen(true)}
              className="flex gap-2 items-center"
            >
              <LineChart className="h-4 w-4" />
              Nova Operação
            </Button>
            <Button 
              onClick={() => setIsStrategyModalOpen(true)}
              className="flex gap-2 items-center"
            >
              <PlusCircle className="h-4 w-4" />
              Nova Estratégia
            </Button>
          </div>
        </div>
        
        {/* Trading Chart */}
        <TradingChart 
          data={mockBTCChartData} 
          symbol="BTCUSD" 
          name="Bitcoin"
        />
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <PerformanceCard performanceData={mockBacktestResult} />
          </div>
          <div>
            <MarketOverview assets={mockAssets} />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OpenPositions trades={trades} />
          <StrategyList 
            strategies={strategies} 
            onNewStrategy={() => setIsStrategyModalOpen(true)} 
          />
        </div>
        
        <div>
          <EconomicCalendar events={mockEconomicEvents} />
        </div>
      </div>
      
      {/* Modals */}
      <CreateStrategyModal 
        isOpen={isStrategyModalOpen} 
        onClose={() => setIsStrategyModalOpen(false)} 
        onCreateStrategy={handleCreateStrategy}
      />
      
      <CreateAlertModal 
        isOpen={isAlertModalOpen} 
        onClose={() => setIsAlertModalOpen(false)} 
        onCreateAlert={handleCreateAlert}
      />
      
      <CreateTradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)} 
        onCreateTrade={handleCreateTrade}
      />
    </MainLayout>
  );
};

export default Index;

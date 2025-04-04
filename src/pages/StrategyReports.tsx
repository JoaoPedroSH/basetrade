
import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Plus, Download, Calendar, Filter, SortDesc, PieChart, FileDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTrades, mockEconomicEvents } from '@/lib/mock-data';
import { OperationsTable } from '@/components/Operations/OperationsTable';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePickerWithRange } from '@/components/Operations/DatePickerWithRange';
import { Badge } from '@/components/ui/badge';
import { DateRange } from 'react-day-picker';
import { EconomicCalendar } from '@/components/Dashboard/EconomicCalendar';
import { exportToCSV } from '@/lib/exportUtils';
import { OperationsStats } from '@/components/Operations/OperationsStats';

const StrategyReports = () => {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("operations");
  const [date, setDate] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  });
  const [strategy, setStrategy] = useState<string>('all');
  const [asset, setAsset] = useState<string>('all');
  const [resultType, setResultType] = useState<string>('all');
  const [filteredTrades, setFilteredTrades] = useState(mockTrades);
  const [economicEvents, setEconomicEvents] = useState(mockEconomicEvents);

  // Apply filters when they change
  useEffect(() => {
    let filtered = [...mockTrades];
    
    // Filter by strategy
    if (strategy !== 'all') {
      filtered = filtered.filter(trade => trade.strategyId === strategy);
    }
    
    // Filter by asset
    if (asset !== 'all') {
      filtered = filtered.filter(trade => trade.asset.symbol.includes(asset));
    }
    
    // Filter by date range
    if (date?.from) {
      filtered = filtered.filter(trade => new Date(trade.entryDate) >= date.from!);
    }
    if (date?.to) {
      filtered = filtered.filter(trade => new Date(trade.entryDate) <= date.to!);
    }
    
    // Filter by result type (profit/loss)
    if (resultType === 'profit') {
      filtered = filtered.filter(trade => trade.pnl > 0);
    } else if (resultType === 'loss') {
      filtered = filtered.filter(trade => trade.pnl < 0);
    }
    
    setFilteredTrades(filtered);
  }, [strategy, asset, date, resultType]);

  const handleCreateTrade = (trade: any) => {
    console.log('New trade created:', trade);
  };
  
  const handleExportOperations = () => {
    exportToCSV(filteredTrades, 'operations-report');
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Relatórios de Operações</h1>
          <div className="flex gap-2">
            <Button 
              onClick={() => setIsTradeModalOpen(true)} 
              className="flex gap-2 items-center"
            >
              <Plus className="h-4 w-4" />
              Nova Operação
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Filtros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <Select value={strategy} onValueChange={setStrategy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas as estratégias" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as estratégias</SelectItem>
                    <SelectItem value="trend">Trend Following</SelectItem>
                    <SelectItem value="breakout">Breakout Strategy</SelectItem>
                    <SelectItem value="rsi">RSI Strategy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={asset} onValueChange={setAsset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os ativos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os ativos</SelectItem>
                    <SelectItem value="BTC">BTC/USDT</SelectItem>
                    <SelectItem value="ETH">ETH/USDT</SelectItem>
                    <SelectItem value="AAPL">AAPL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={resultType} onValueChange={setResultType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os resultados" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os resultados</SelectItem>
                    <SelectItem value="profit">Operações com lucro</SelectItem>
                    <SelectItem value="loss">Operações com prejuízo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <DatePickerWithRange date={date} setDate={setDate} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 mb-4 w-full sm:w-auto">
            <TabsTrigger value="operations" className="flex gap-2">
              <Calendar className="h-4 w-4" />
              <span>Operações</span>
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex gap-2">
              <PieChart className="h-4 w-4" />
              <span>Resumo</span>
            </TabsTrigger>
            <TabsTrigger value="economic-calendar" className="flex gap-2">
              <Calendar className="h-4 w-4" />
              <span>Calendário Econômico</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="operations">
            <OperationsStats trades={filteredTrades} />
            
            <Card className="mt-4">
              <CardHeader className="pb-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-base">Lista de Operações</CardTitle>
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
                      onClick={handleExportOperations}
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Exportar</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <OperationsTable trades={filteredTrades} />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="summary">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Performance Geral</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Win Rate</span>
                      <div className="text-xl font-semibold flex items-center text-profit">
                        {((filteredTrades.filter(t => t.pnl > 0).length / filteredTrades.length) * 100).toFixed(1)}%
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Profit Factor</span>
                      <div className="text-xl font-semibold">
                        {(Math.abs(filteredTrades.filter(t => t.pnl > 0).reduce((sum, t) => sum + t.pnl, 0)) / 
                          Math.abs(filteredTrades.filter(t => t.pnl < 0).reduce((sum, t) => sum + t.pnl, 0) || 1)).toFixed(2)}
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Operações</span>
                      <div className="text-xl font-semibold">{filteredTrades.length}</div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Retorno</span>
                      <div className="text-xl font-semibold text-profit">
                        {filteredTrades.reduce((sum, t) => sum + t.pnl, 0).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'USD'
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Operações por Estratégia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Array.from(new Set(filteredTrades.map(t => t.strategyId))).map(strategyId => {
                      const strategyTrades = filteredTrades.filter(t => t.strategyId === strategyId);
                      const wins = strategyTrades.filter(t => t.pnl > 0).length;
                      const winRate = (wins / strategyTrades.length) * 100;
                      const totalPnl = strategyTrades.reduce((sum, t) => sum + t.pnl, 0);
                      
                      return (
                        <div key={strategyId} className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">
                              {strategyId === 'trend' ? 'Trend Following' : 
                               strategyId === 'breakout' ? 'Breakout Strategy' : 
                               strategyId === 'rsi' ? 'RSI Strategy' : strategyId}
                            </Badge>
                          </div>
                          <div className="flex flex-col items-end">
                            <div className={`text-sm font-medium ${winRate > 50 ? 'text-profit' : 'text-loss'}`}>
                              Win Rate: {winRate.toFixed(0)}%
                            </div>
                            <div className={`text-xs ${totalPnl > 0 ? 'text-profit' : 'text-loss'}`}>
                              {totalPnl.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'USD'
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="economic-calendar">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Calendário Econômico</CardTitle>
              </CardHeader>
              <CardContent>
                <EconomicCalendar events={economicEvents} />
              </CardContent>
            </Card>
            
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base">Integração com Calendário Externo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="bg-muted rounded-md p-4 text-center">
                    <p className="text-muted-foreground mb-2">Alternativa: calendário via iframe</p>
                    <iframe 
                      src="https://sslecal2.investing.com/index.php?columns=exc_flags,exc_currency,exc_importance,exc_actual,exc_forecast,exc_previous&features=datepicker,timezone&countries=25,32,6,37,72,22,17,39,14,10,35,43,56,36,110,11,26,12,4,5&calType=day&timeZone=12&lang=12" 
                      width="100%" 
                      height="600" 
                      frameBorder="0" 
                      allowTransparency={true}
                      className="rounded border"
                    ></iframe>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      
      <CreateTradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)}
        onCreateTrade={handleCreateTrade} 
      />
    </MainLayout>
  );
};

export default StrategyReports;

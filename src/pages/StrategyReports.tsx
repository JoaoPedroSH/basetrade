
import { useState } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Plus, Download, Calendar, Filter, SortDesc, PieChart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTrades } from '@/lib/mock-data';
import { OperationsTable } from '@/components/Operations/OperationsTable';
import { CreateTradeModal } from '@/components/Modals/CreateTradeModal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePickerWithRange } from '@/components/Operations/DatePickerWithRange';
import { Badge } from '@/components/ui/badge';
import { DateRange } from 'react-day-picker';

const StrategyReports = () => {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("operations");
  const [date, setDate] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  });

  const handleCreateTrade = (trade: any) => {
    console.log('New trade created:', trade);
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <Select>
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
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos os ativos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os ativos</SelectItem>
                    <SelectItem value="btc">BTC/USDT</SelectItem>
                    <SelectItem value="eth">ETH/USDT</SelectItem>
                    <SelectItem value="aapl">AAPL</SelectItem>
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
          <TabsList className="grid grid-cols-2 mb-4 w-full sm:w-auto">
            <TabsTrigger value="operations" className="flex gap-2">
              <Calendar className="h-4 w-4" />
              <span>Operações</span>
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex gap-2">
              <PieChart className="h-4 w-4" />
              <span>Resumo</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="operations">
            <Card>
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
                    <Button variant="outline" size="sm" className="h-8 flex gap-2 items-center">
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Exportar</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <OperationsTable trades={mockTrades} />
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
                        62%
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Profit Factor</span>
                      <div className="text-xl font-semibold">2.1</div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Operações</span>
                      <div className="text-xl font-semibold">{mockTrades.length}</div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Retorno</span>
                      <div className="text-xl font-semibold text-profit">+16.4%</div>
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
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Trend Following</Badge>
                      </div>
                      <div className="text-sm font-medium text-profit">
                        Win Rate: 68%
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Breakout Strategy</Badge>
                      </div>
                      <div className="text-sm font-medium text-profit">
                        Win Rate: 55%
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">RSI Strategy</Badge>
                      </div>
                      <div className="text-sm font-medium text-loss">
                        Win Rate: 45%
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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


import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { OperationsList } from '@/components/Operations/OperationsList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTrades } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ArrowDownRight, ArrowUpRight, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Trade, TradePosition, TradeStatus } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const Operations = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<string | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'pnl' | 'asset'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [statusFilter, setStatusFilter] = useState<TradeStatus | 'all'>('all');
  const [positionFilter, setPositionFilter] = useState<TradePosition | 'all'>('all');
  
  // Filter trades based on all criteria
  const filteredTrades = useMemo(() => {
    let result = selectedStrategy 
      ? mockTrades.filter(trade => trade.strategyId === selectedStrategy)
      : mockTrades;
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(trade => 
        trade.asset.symbol.toLowerCase().includes(term) ||
        trade.asset.name.toLowerCase().includes(term)
      );
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(trade => trade.status === statusFilter);
    }
    
    // Apply position filter
    if (positionFilter !== 'all') {
      result = result.filter(trade => trade.position === positionFilter);
    }
    
    // Sort the results
    return result.sort((a, b) => {
      if (sortBy === 'date') {
        const dateA = new Date(a.entryDate).getTime();
        const dateB = new Date(b.entryDate).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      } else if (sortBy === 'pnl') {
        return sortOrder === 'asc' ? a.pnl - b.pnl : b.pnl - a.pnl;
      } else if (sortBy === 'asset') {
        return sortOrder === 'asc' 
          ? a.asset.symbol.localeCompare(b.asset.symbol)
          : b.asset.symbol.localeCompare(a.asset.symbol);
      }
      return 0;
    });
  }, [selectedStrategy, searchTerm, sortBy, sortOrder, statusFilter, positionFilter]);
  
  // Calculate statistics from filtered trades
  const totalTrades = filteredTrades.length;
  const winningTrades = filteredTrades.filter(trade => trade.pnl > 0).length;
  const losingTrades = filteredTrades.filter(trade => trade.pnl < 0).length;
  
  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
  
  const totalProfit = filteredTrades
    .filter(trade => trade.pnl > 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);
    
  const totalLoss = filteredTrades
    .filter(trade => trade.pnl < 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);
    
  const netPnL = totalProfit + totalLoss;
  
  const averageTradeResult = totalTrades > 0 ? netPnL / totalTrades : 0;
  
  // Extract unique strategies for filter
  const strategies = Array.from(new Set(mockTrades.map(trade => trade.strategyId)))
    .filter(Boolean)
    .map(id => ({
      id: id as string,
      name: `Estratégia ${id}`
    }));

  // Get unique assets for filter
  const uniqueAssets = Array.from(new Set(mockTrades.map(trade => trade.asset.symbol)));

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedStrategy(undefined);
    setStatusFilter('all');
    setPositionFilter('all');
  };

  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h1 className="text-2xl font-bold">Operações</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Resumo de Desempenho</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">Filtrar por Estratégia</label>
                  <Select 
                    value={selectedStrategy} 
                    onValueChange={value => setSelectedStrategy(value || undefined)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todas as estratégias" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as estratégias</SelectItem>
                      {strategies.map(strategy => (
                        <SelectItem key={strategy.id} value={strategy.id}>
                          {strategy.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm">Total de Operações</span>
                  <span className="text-2xl font-bold">
                    {totalTrades}
                  </span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm">Win Rate</span>
                  <div className={cn(
                    "flex items-center text-lg font-semibold",
                    winRate >= 50 ? "text-profit" : "text-loss"
                  )}>
                    {winRate >= 50 ? (
                      <ArrowUpRight className="h-5 w-5 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 mr-1" />
                    )}
                    {winRate.toFixed(1)}%
                  </div>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm">Resultado Líquido</span>
                  <div className={cn(
                    "flex items-center text-lg font-semibold",
                    netPnL > 0 ? "text-profit" : "text-loss"
                  )}>
                    {netPnL > 0 ? (
                      <ArrowUpRight className="h-5 w-5 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 mr-1" />
                    )}
                    {netPnL.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'USD'
                    })}
                  </div>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm">Média por Operação</span>
                  <div className={cn(
                    "flex items-center text-lg font-semibold",
                    averageTradeResult > 0 ? "text-profit" : "text-loss"
                  )}>
                    {averageTradeResult > 0 ? (
                      <ArrowUpRight className="h-5 w-5 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5 mr-1" />
                    )}
                    {averageTradeResult.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'USD'
                    })}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Trades Ganhos</span>
                    <span className="text-lg font-semibold text-profit">
                      {winningTrades}
                    </span>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-sm">Trades Perdidos</span>
                    <span className="text-lg font-semibold text-loss">
                      {losingTrades}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="md:col-span-2">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-base">Operações</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative w-full sm:w-auto">
                      <Input
                        placeholder="Buscar operação..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8 h-8"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                      </svg>
                    </div>
                    
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" size="sm" className="flex items-center gap-1.5 h-8">
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                          <span className="hidden sm:inline-block">Filtros</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="space-y-4">
                          <h4 className="font-medium">Filtros</h4>
                          
                          <div className="space-y-2">
                            <Label>Status</Label>
                            <div className="flex flex-wrap gap-2">
                              <Badge 
                                onClick={() => setStatusFilter('all')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  statusFilter === 'all' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Todos
                              </Badge>
                              <Badge 
                                onClick={() => setStatusFilter('open')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  statusFilter === 'open' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Aberta
                              </Badge>
                              <Badge 
                                onClick={() => setStatusFilter('closed')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  statusFilter === 'closed' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Fechada
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Posição</Label>
                            <div className="flex flex-wrap gap-2">
                              <Badge 
                                onClick={() => setPositionFilter('all')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  positionFilter === 'all' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Todas
                              </Badge>
                              <Badge 
                                onClick={() => setPositionFilter('long')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  positionFilter === 'long' ? "bg-green-500 text-white hover:bg-green-600" : "bg-secondary"
                                )}
                              >
                                Compra
                              </Badge>
                              <Badge 
                                onClick={() => setPositionFilter('short')}
                                className={cn(
                                  "cursor-pointer hover:bg-accent",
                                  positionFilter === 'short' ? "bg-red-500 text-white hover:bg-red-600" : "bg-secondary"
                                )}
                              >
                                Venda
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Ordenar por</Label>
                            <Select 
                              value={sortBy} 
                              onValueChange={(value) => setSortBy(value as 'date' | 'pnl' | 'asset')}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Selecione o critério" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="date">Data</SelectItem>
                                <SelectItem value="pnl">Lucro/Prejuízo</SelectItem>
                                <SelectItem value="asset">Ativo</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Direção</Label>
                            <div className="flex items-center justify-between">
                              <Badge 
                                onClick={() => setSortOrder('asc')}
                                className={cn(
                                  "flex-1 justify-center cursor-pointer hover:bg-accent",
                                  sortOrder === 'asc' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Crescente
                              </Badge>
                              <Badge 
                                onClick={() => setSortOrder('desc')}
                                className={cn(
                                  "flex-1 justify-center cursor-pointer hover:bg-accent ml-2",
                                  sortOrder === 'desc' ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary"
                                )}
                              >
                                Decrescente
                              </Badge>
                            </div>
                          </div>
                          
                          <Button variant="outline" className="w-full" onClick={clearFilters}>
                            Limpar Filtros
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <OperationsList 
                  strategyId={selectedStrategy === "all" ? undefined : selectedStrategy} 
                  trades={filteredTrades}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Operations;

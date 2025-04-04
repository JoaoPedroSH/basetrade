
import { useState } from 'react';
import { MainLayout } from '@/components/Layout/MainLayout';
import { OperationsList } from '@/components/Operations/OperationsList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockBacktestResult } from '@/lib/mock-data';
import { mockTrades } from '@/lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const Operations = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<string | undefined>(undefined);
  
  // Filtrar trades baseados na estratégia selecionada
  const filteredTrades = selectedStrategy 
    ? mockTrades.filter(trade => trade.strategyId === selectedStrategy)
    : mockTrades;
  
  // Calcular estatísticas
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
  
  // Média por operação
  const averageTradeResult = totalTrades > 0 ? netPnL / totalTrades : 0;
  
  // Extrair estratégias únicas para o filtro
  const strategies = Array.from(new Set(mockTrades.map(trade => trade.strategyId)))
    .filter(Boolean)
    .map(id => ({
      id: id as string,
      name: `Estratégia ${id}`  // Idealmente, buscaria o nome da estratégia de algum lugar
    }));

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
            <OperationsList strategyId={selectedStrategy === "all" ? undefined : selectedStrategy} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Operations;


import { Trade } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OperationsStatsProps {
  trades: Trade[];
}

export function OperationsStats({ trades }: OperationsStatsProps) {
  // Calculate statistics
  const totalTrades = trades.length;
  const winningTrades = trades.filter(trade => trade.pnl > 0).length;
  const losingTrades = trades.filter(trade => trade.pnl < 0).length;
  
  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
  
  const totalProfit = trades
    .filter(trade => trade.pnl > 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);
    
  const totalLoss = trades
    .filter(trade => trade.pnl < 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);
    
  const netPnL = totalProfit + totalLoss;
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Operações Totais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalTrades}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {winningTrades} ganhos / {losingTrades} perdas
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-2xl font-bold flex items-center",
            winRate >= 50 ? "text-profit" : "text-loss"
          )}>
            {winRate >= 50 ? (
              <ArrowUpRight className="h-5 w-5 mr-1" />
            ) : (
              <ArrowDownRight className="h-5 w-5 mr-1" />
            )}
            {winRate.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Win Rate
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Resultado Líquido</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-2xl font-bold flex items-center",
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
          <p className="text-xs text-muted-foreground mt-1">
            Lucro / Prejuízo Total
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Média por Operação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-2xl font-bold",
            totalTrades > 0 && netPnL / totalTrades > 0 ? "text-profit" : "text-loss"
          )}>
            {totalTrades > 0 
              ? (netPnL / totalTrades).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'USD'
                })
              : '$0.00'
            }
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Resultado médio por trade
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

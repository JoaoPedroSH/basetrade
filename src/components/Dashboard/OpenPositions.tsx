
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trade } from "@/lib/types";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OpenPositionsProps {
  trades: Trade[];
}

export function OpenPositions({ trades = [] }: OpenPositionsProps) {
  // Filter open trades
  const openTrades = trades.filter(trade => trade.status === 'open');
  
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Operações Abertas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {openTrades.length > 0 ? (
            openTrades.map((trade) => (
              <div 
                key={trade.id}
                className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Badge 
                    variant={trade.position === 'long' ? 'default' : 'destructive'}
                    className="uppercase text-xs font-semibold"
                  >
                    {trade.position}
                  </Badge>
                  <div className="flex flex-col">
                    <span className="font-medium">{trade.asset.symbol}</span>
                    <span className="text-xs text-muted-foreground">
                      Entrada: {trade.entryPrice.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div 
                    className={cn(
                      "flex items-center text-sm font-medium",
                      trade.pnl > 0 ? "text-profit" : "text-loss"
                    )}
                  >
                    {trade.pnl > 0 ? (
                      <ArrowUpRight className="h-3 w-3 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 mr-1" />
                    )}
                    {trade.pnl.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </div>
                  <span 
                    className={cn(
                      "text-xs",
                      trade.pnlPercentage > 0 ? "text-profit" : "text-loss" 
                    )}
                  >
                    {trade.pnlPercentage.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <p className="text-muted-foreground">Nenhuma operação aberta</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

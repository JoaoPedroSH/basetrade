
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Trade } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface OpenPositionsProps {
  trades: Trade[];
}

export function OpenPositions({ trades }: OpenPositionsProps) {
  const openTrades = trades.filter(trade => trade.status === 'open');
  
  return (
    <Card className="h-full">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium">Posições Abertas</CardTitle>
        <Button variant="outline" size="sm" className="h-7">Ver Todas</Button>
      </CardHeader>
      <CardContent className="px-2">
        {openTrades.length === 0 ? (
          <div className="flex justify-center items-center h-32 text-muted-foreground">
            Nenhuma posição aberta no momento
          </div>
        ) : (
          <div className="space-y-2">
            {openTrades.map((trade) => (
              <div 
                key={trade.id}
                className="flex items-center justify-between py-2 px-3 hover:bg-muted/50 rounded-md"
              >
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <span className="font-medium">{trade.asset.symbol}</span>
                    <span className={cn(
                      "ml-2 px-1.5 py-0.5 rounded text-xs font-medium",
                      trade.position === 'long' ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"
                    )}>
                      {trade.position === 'long' ? 'COMPRA' : 'VENDA'}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Entrada: {trade.entryPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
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
                    {Math.abs(trade.pnlPercentage).toFixed(2)}%
                  </div>
                  <span className={cn(
                    "text-xs",
                    trade.pnl > 0 ? "text-profit" : "text-loss"
                  )}>
                    {trade.pnl > 0 ? '+' : ''}
                    {trade.pnl.toLocaleString('pt-BR', { 
                      style: 'currency', 
                      currency: 'BRL' 
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

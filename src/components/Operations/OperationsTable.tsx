
import { Trade } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface OperationsTableProps {
  trades: Trade[];
}

export function OperationsTable({ trades }: OperationsTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ativo</TableHead>
            <TableHead>Posição</TableHead>
            <TableHead>Entrada</TableHead>
            <TableHead>Saída</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">P&L</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trades.length > 0 ? (
            trades.map((trade) => (
              <TableRow key={trade.id}>
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span>{trade.asset.symbol}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(trade.entryDate), { 
                        addSuffix: true,
                        locale: ptBR
                      })}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={trade.position === 'long' ? 'default' : 'destructive'}>
                    {trade.position === 'long' ? 'Compra' : 'Venda'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{trade.entryPrice.toLocaleString('pt-BR', { 
                      style: 'currency', 
                      currency: 'USD' 
                    })}</span>
                    <span className="text-xs text-muted-foreground">
                      Tam: {trade.size}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  {trade.status === 'closed' && trade.closeDate ? (
                    <div className="flex flex-col">
                      <span>{trade.currentPrice.toLocaleString('pt-BR', { 
                        style: 'currency', 
                        currency: 'USD' 
                      })}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(trade.closeDate), { 
                          addSuffix: true,
                          locale: ptBR
                        })}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={trade.status === 'open' ? 'outline' : 'secondary'}>
                    {trade.status === 'open' ? 'Aberta' : 'Fechada'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className={cn(
                    "flex flex-col items-end",
                    trade.pnl > 0 ? "text-profit" : "text-loss"
                  )}>
                    <div className="flex items-center">
                      {trade.pnl > 0 ? (
                        <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5 mr-1" />
                      )}
                      <span>{trade.pnl.toLocaleString('pt-BR', { 
                        style: 'currency', 
                        currency: 'USD' 
                      })}</span>
                    </div>
                    <span className="text-xs">
                      {trade.pnlPercentage.toFixed(2)}%
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                Nenhuma operação encontrada
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

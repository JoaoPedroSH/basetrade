
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { BacktestResult } from "@/lib/types";

interface PerformanceCardProps {
  performanceData: BacktestResult;
}

export function PerformanceCard({ performanceData }: PerformanceCardProps) {
  // Format dates for chart
  const equityData = performanceData.equity.map(item => ({
    date: new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    value: item.value
  }));

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Desempenho da Estratégia</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={equityData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <XAxis 
                dataKey="date" 
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10 }}
                tickMargin={5}
              />
              <YAxis 
                hide={true}
                domain={['dataMin - 500', 'dataMax + 500']}
              />
              <Tooltip 
                formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Patrimônio']}
                labelFormatter={(label) => `Data: ${label}`}
                contentStyle={{
                  backgroundColor: 'rgba(30, 41, 59, 0.9)',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  padding: '8px',
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(var(--primary))" 
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Win Rate</p>
            <p className="font-medium">{performanceData.winRate}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Profit Factor</p>
            <p className="font-medium">{performanceData.profitFactor}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Drawdown</p>
            <p className="font-medium">{performanceData.maxDrawdown}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Total de Trades</p>
            <p className="font-medium">{performanceData.totalTrades}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

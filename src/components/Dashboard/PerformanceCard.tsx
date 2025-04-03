
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";

interface PerformanceCardProps {
  title: string;
  value: number | string;
  percentageChange: number;
  trend: 'up' | 'down';
  isPercentage?: boolean;
  performanceData?: any;
}

export function PerformanceCard({ 
  title, 
  value, 
  percentageChange, 
  trend, 
  isPercentage = false,
  performanceData
}: PerformanceCardProps) {
  // Create sample data for the small chart if performanceData isn't provided
  const sampleData = Array.from({ length: 10 }, (_, i) => ({
    date: `Day ${i + 1}`,
    value: 1000 + Math.random() * 500
  }));

  // Use equity data from performanceData if available, otherwise use sample data
  const chartData = performanceData?.equity 
    ? performanceData.equity.map((item: any) => ({
        date: new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        value: item.value
      }))
    : sampleData;

  return (
    <Card className="bg-[#0F172A] border-slate-800 overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-2xl font-bold text-white">
              {isPercentage ? value : typeof value === 'number' ? `R$ ${value.toLocaleString('pt-BR')}` : value}
            </p>
            <div className="flex items-center mt-1">
              {trend === 'up' ? (
                <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
              ) : (
                <ArrowDownIcon className="h-4 w-4 text-red-500 mr-1" />
              )}
              <span className={trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                {percentageChange}%
              </span>
            </div>
          </div>
          <div className="h-[50px] w-[100px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3B82F6" 
                  dot={false}
                  strokeWidth={1.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

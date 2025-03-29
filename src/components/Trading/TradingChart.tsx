
import { useEffect, useState, useRef } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ChartData } from '@/lib/types';
import { 
  AreaChart, 
  Area, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Button } from '@/components/ui/button';
import { 
  CandlestickChart, 
  LineChart, 
  Maximize2,
  ChevronUp,
  ChevronDown,
  BrainCircuit,
  Play,
  Pause
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TradingChartProps {
  data: ChartData[];
  symbol: string;
  name: string;
}

export function TradingChart({ data, symbol, name }: TradingChartProps) {
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');
  const [timeframe, setTimeframe] = useState<string>('1h');
  const [isAiActive, setIsAiActive] = useState(false);
  
  // Mock price movement effect
  const [currentPrice, setCurrentPrice] = useState(data[data.length - 1].close);
  const [priceChange, setPriceChange] = useState(0);
  const lastPriceRef = useRef(currentPrice);
  
  useEffect(() => {
    const interval = setInterval(() => {
      // Random price change with slight bias
      const change = (Math.random() - 0.48) * 50;
      const newPrice = Number((lastPriceRef.current + change).toFixed(2));
      
      setCurrentPrice(newPrice);
      setPriceChange(newPrice - lastPriceRef.current);
      lastPriceRef.current = newPrice;
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  const formatVolumeData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      volume: item.volume
    }));
  };
  
  const formatPriceData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      price: item.close
    }));
  };
  
  return (
    <Card className="chart-container">
      <CardContent className="p-4">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center">
                {symbol}
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  {name}
                </span>
              </h2>
              <div className="flex items-center mt-1">
                <span className="text-2xl font-medium">{currentPrice.toLocaleString('pt-BR')}</span>
                <Badge 
                  variant="outline" 
                  className={`ml-2 ${priceChange >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}
                >
                  {priceChange >= 0 ? <ChevronUp className="h-3 w-3 mr-0.5" /> : <ChevronDown className="h-3 w-3 mr-0.5" />}
                  {Math.abs(priceChange).toFixed(2)}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 mr-4">
                <Button 
                  variant={isAiActive ? "default" : "outline"} 
                  size="sm"
                  className={`${isAiActive ? 'animate-pulse-blue' : ''}`}
                  onClick={() => setIsAiActive(!isAiActive)}
                >
                  <BrainCircuit className="h-4 w-4 mr-1" />
                  IA
                  {isAiActive ? (
                    <Pause className="h-3 w-3 ml-1" />
                  ) : (
                    <Play className="h-3 w-3 ml-1" />
                  )}
                </Button>
              </div>
              
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-24 h-8">
                  <SelectValue placeholder="Timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">1m</SelectItem>
                  <SelectItem value="5m">5m</SelectItem>
                  <SelectItem value="15m">15m</SelectItem>
                  <SelectItem value="30m">30m</SelectItem>
                  <SelectItem value="1h">1h</SelectItem>
                  <SelectItem value="4h">4h</SelectItem>
                  <SelectItem value="1d">1d</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex border rounded-md overflow-hidden">
                <Button 
                  variant={chartType === 'candlestick' ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="rounded-none border-none px-2 h-8"
                  onClick={() => setChartType('candlestick')}
                >
                  <CandlestickChart className="h-4 w-4" />
                </Button>
                <Button 
                  variant={chartType === 'line' ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="rounded-none border-none px-2 h-8"
                  onClick={() => setChartType('line')}
                >
                  <LineChart className="h-4 w-4" />
                </Button>
              </div>
              
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="h-[400px]">
            <Tabs defaultValue="price" className="h-full">
              <TabsList className="mb-2">
                <TabsTrigger value="price">Preço</TabsTrigger>
                <TabsTrigger value="volume">Volume</TabsTrigger>
              </TabsList>
              
              <TabsContent value="price" className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={formatPriceData(data)} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="time" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                      tickLine={false}
                    />
                    <YAxis 
                      domain={['dataMin - 100', 'dataMax + 100']}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                      tickLine={false}
                      orientation="right"
                    />
                    <Tooltip 
                      formatter={(value: number) => [value.toLocaleString('pt-BR'), 'Preço']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: 'none',
                        borderRadius: '4px',
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorPrice)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </TabsContent>
              
              <TabsContent value="volume" className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={formatVolumeData(data)} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <XAxis 
                      dataKey="time" 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                      tickLine={false}
                      orientation="right"
                    />
                    <Tooltip 
                      formatter={(value: number) => [value.toLocaleString('pt-BR'), 'Volume']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: 'none',
                        borderRadius: '4px',
                      }}
                    />
                    <Bar 
                      dataKey="volume" 
                      fill="hsl(var(--primary))" 
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  AreaChart, Area, 
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid,
  ComposedChart, Scatter
} from "recharts";
import { 
  CandlestickChart, 
  LineChart as LineChartIcon, 
  ChevronUp,
  ChevronDown
} from "lucide-react";
import { ChartData, Strategy } from "@/lib/types";

interface EnhancedTradingChartProps {
  data: ChartData[];
  symbol: string;
  name: string;
  strategy?: Strategy;
  onTimeframeChange?: (timeframe: string) => void;
}

export function EnhancedTradingChart({ 
  data, 
  symbol, 
  name,
  strategy,
  onTimeframeChange
}: EnhancedTradingChartProps) {
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');
  const [timeframe, setTimeframe] = useState<string>(strategy?.timeframe || '1h');
  const [activeTab, setActiveTab] = useState('price');
  
  const [currentPrice, setCurrentPrice] = useState(data[data.length - 1]?.close || 0);
  const [priceChange, setPriceChange] = useState(0);
  
  // Filter active indicators in the strategy
  const activeIndicators = strategy?.indicators || [];
  const hasRsiIndicator = activeIndicators.some(ind => ind.type.toLowerCase().includes('rsi'));
  const hasMacdIndicator = activeIndicators.some(ind => ind.type.toLowerCase().includes('macd'));
  
  useEffect(() => {
    if (strategy?.timeframe) {
      setTimeframe(strategy.timeframe);
    }
  }, [strategy?.timeframe]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.48) * 50;
      const newPrice = Number((currentPrice + change).toFixed(2));
      
      setCurrentPrice(newPrice);
      setPriceChange(change);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [currentPrice]);
  
  const handleTimeframeChange = (value: string) => {
    setTimeframe(value);
    if (onTimeframeChange) {
      onTimeframeChange(value);
    }
  };
  
  const formatVolumeData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      volume: item.volume
    }));
  };
  
  const formatCandleData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      open: item.open,
      high: item.high,
      low: item.low,
      close: item.close,
      // For colored candle
      gain: item.close >= item.open,
    }));
  };
  
  const formatPriceData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      price: item.close
    }));
  };
  
  const generateRsiData = (data: ChartData[]) => {
    return data.map((item, index) => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      rsi: 30 + Math.sin(index * 0.2) * 20 + Math.random() * 10
    }));
  };
  
  const generateMacdData = (data: ChartData[]) => {
    return data.map((item, index) => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      macd: Math.sin(index * 0.1) * 20,
      signal: Math.sin(index * 0.1 + 1) * 15,
      histogram: Math.sin(index * 0.1) * 20 - Math.sin(index * 0.1 + 1) * 15,
      histogramColor: Math.sin(index * 0.1) * 20 - Math.sin(index * 0.1 + 1) * 15 >= 0 ? "#22c55e" : "#ef4444"
    }));
  };
  
  const renderTabs = () => {
    const tabs = [
      { id: 'price', label: 'Preço' },
      { id: 'volume', label: 'Volume' }
    ];
    
    if (hasRsiIndicator) {
      tabs.push({ id: 'rsi', label: 'RSI' });
    }
    
    if (hasMacdIndicator) {
      tabs.push({ id: 'macd', label: 'MACD' });
    }
    
    return (
      <TabsList>
        {tabs.map(tab => (
          <TabsTrigger key={tab.id} value={tab.id}>{tab.label}</TabsTrigger>
        ))}
      </TabsList>
    );
  };
  
  const renderCandlestickChart = (data: any[]) => {
    return (
      <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.1} />
        <XAxis 
          dataKey="time" 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
          axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
          tickLine={false}
        />
        <YAxis 
          domain={['dataMin', 'dataMax']}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
          axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
          tickLine={false}
          orientation="right"
        />
        <Tooltip 
          formatter={(value: number) => [value.toLocaleString('pt-BR'), '']}
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '4px',
          }}
          labelFormatter={(label) => `Time: ${label}`}
        />
        
        {/* Candle wicks (high-low lines) */}
        {data.map((entry, index) => (
          <Scatter
            key={`wick-${index}`}
            name="Wick"
            data={[{ x: index, y: entry.low, high: entry.high, gain: entry.gain }]}
            line={{ stroke: entry.gain ? '#22c55e' : '#ef4444' }}
            lineType="joint"
            shape={(props) => {
              const { cx, cy, payload } = props;
              return (
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx}
                  y2={cy - (payload.high - payload.y)}
                  stroke={payload.gain ? '#22c55e' : '#ef4444'}
                  strokeWidth={1}
                />
              );
            }}
          />
        ))}
        
        {/* Candle bodies */}
        <Bar
          dataKey="open"
          fill="transparent"
          stroke="transparent"
          shape={(props) => {
            const { x, y, width, height, gain } = props;
            const candleX = x - 4;
            const candleWidth = 8;
            const openY = props.y;
            const closeY = props.y - height;
            const candleHeight = Math.abs(closeY - openY);
            const candleY = Math.min(openY, closeY);
            
            return (
              <rect
                x={candleX}
                y={candleY}
                width={candleWidth}
                height={candleHeight || 1} // Min height of 1px
                fill={gain ? '#22c55e' : '#ef4444'}
                stroke={gain ? '#22c55e' : '#ef4444'}
              />
            );
          }}
        />
      </ComposedChart>
    );
  };
  
  return (
    <Card className="chart-container h-full">
      <CardContent className="p-4">
        <div className="flex flex-col h-full space-y-4">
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
              {strategy?.timeframe ? (
                <div className="px-3 py-1 border rounded-md text-sm">
                  {strategy.timeframe}
                </div>
              ) : (
                <Select value={timeframe} onValueChange={handleTimeframeChange}>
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
              )}
              
              <div className="flex border rounded-md overflow-hidden">
                <button 
                  className={`px-2 h-8 flex items-center justify-center ${chartType === 'candlestick' ? 'bg-secondary' : 'bg-transparent'}`}
                  onClick={() => setChartType('candlestick')}
                >
                  <CandlestickChart className="h-4 w-4" />
                </button>
                <button 
                  className={`px-2 h-8 flex items-center justify-center ${chartType === 'line' ? 'bg-secondary' : 'bg-transparent'}`}
                  onClick={() => setChartType('line')}
                >
                  <LineChartIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex-1 h-[calc(100vh-220px)]">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
              {renderTabs()}
              
              <TabsContent value="price" className="h-[calc(100%-40px)]">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'candlestick' ? (
                    renderCandlestickChart(formatCandleData(data))
                  ) : (
                    <AreaChart 
                      data={formatPriceData(data)} 
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.1} />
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
                          border: '1px solid hsl(var(--border))',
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
                  )}
                </ResponsiveContainer>
              </TabsContent>
              
              <TabsContent value="volume" className="h-[calc(100%-40px)]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={formatVolumeData(data)} 
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.1} />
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
                        border: '1px solid hsl(var(--border))',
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
              
              {hasRsiIndicator && (
                <TabsContent value="rsi" className="h-[calc(100%-40px)]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={generateRsiData(data)} 
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.1} />
                      <XAxis 
                        dataKey="time" 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                        axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                        tickLine={false}
                      />
                      <YAxis 
                        domain={[0, 100]}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                        axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }}
                        tickLine={false}
                        orientation="right"
                      />
                      <Tooltip 
                        formatter={(value: number) => [value.toFixed(2), 'RSI']}
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '4px',
                        }}
                      />
                      <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="3 3" />
                      <ReferenceLine y={30} stroke="#22c55e" strokeDasharray="3 3" />
                      <Line 
                        type="monotone" 
                        dataKey="rsi" 
                        stroke="hsl(var(--primary))" 
                        dot={false}
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </TabsContent>
              )}
              
              {hasMacdIndicator && (
                <TabsContent value="macd" className="h-[calc(100%-40px)]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={generateMacdData(data)} 
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.1} />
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
                        formatter={(value: number) => [value.toFixed(2), 'MACD']}
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '4px',
                        }}
                      />
                      <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeOpacity={0.8} />
                      <Line 
                        type="monotone" 
                        dataKey="macd" 
                        stroke="hsl(var(--primary))" 
                        dot={false}
                        strokeWidth={2}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="signal" 
                        stroke="#ef4444" 
                        dot={false}
                        strokeWidth={2}
                      />
                      <Bar
                        dataKey="histogram"
                        fill="#22c55e"
                        stroke="none"
                        name="Histogram"
                        isAnimationActive={false}
                        shape={(props) => {
                          const { x, y, width, height, payload } = props;
                          return (
                            <rect
                              x={x}
                              y={y}
                              width={width}
                              height={height}
                              fill={payload.histogramColor}
                            />
                          );
                        }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </TabsContent>
              )}
            </Tabs>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

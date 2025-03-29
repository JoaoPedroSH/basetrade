
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  AreaChart, Area, 
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid
} from "recharts";
import { 
  CandlestickChart, 
  LineChart as LineChartIcon, 
  Maximize2, 
  Brain, 
  BrainCircuit,
  Play, 
  Pause,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  Settings,
  PanelRight,
  MousePointerClick
} from "lucide-react";
import { ChartData } from "@/lib/types";

interface EnhancedTradingChartProps {
  data: ChartData[];
  symbol: string;
  name: string;
  onTimeframeChange?: (timeframe: string) => void;
}

export function EnhancedTradingChart({ 
  data, 
  symbol, 
  name,
  onTimeframeChange
}: EnhancedTradingChartProps) {
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');
  const [timeframe, setTimeframe] = useState<string>('1h');
  const [isAiActive, setIsAiActive] = useState(false);
  const [activeTab, setActiveTab] = useState('price');
  const [showSidebar, setShowSidebar] = useState(true);
  
  const [currentPrice, setCurrentPrice] = useState(data[data.length - 1]?.close || 0);
  const [priceChange, setPriceChange] = useState(0);
  
  const [indicatorData] = useState([
    { name: 'RSI', value: 63, color: 'hsl(var(--primary))' },
    { name: 'MACD', value: 'Bullish', color: 'hsl(var(--success))' },
    { name: 'Bollinger', value: 'Upper', color: 'hsl(var(--warning))' },
  ]);
  
  const [levels] = useState([
    { price: 51200, type: 'support', strength: 'strong' },
    { price: 53000, type: 'resistance', strength: 'medium' },
    { price: 49800, type: 'support', strength: 'weak' },
  ]);
  
  const [aiInsights] = useState([
    {
      text: "Divergência de RSI detectada no timeframe de 4h",
      priority: "high",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      text: "Volume acima da média nas últimas 3 candles",
      priority: "medium",
      timestamp: new Date(Date.now() - 32 * 60000).toISOString()
    },
    {
      text: "Padrão de duplo fundo formando-se no suporte",
      priority: "high",
      timestamp: new Date(Date.now() - 45 * 60000).toISOString()
    }
  ]);
  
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
  
  const formatPriceData = (data: ChartData[]) => {
    return data.map(item => ({
      time: new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      price: item.close,
      open: item.open,
      high: item.high,
      low: item.low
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
      // Add a color property to determine the bar color
      histogramColor: Math.sin(index * 0.1) * 20 - Math.sin(index * 0.1 + 1) * 15 >= 0 ? "#22c55e" : "#ef4444"
    }));
  };
  
  const getInsightIcon = (priority: string) => {
    switch(priority) {
      case 'high':
        return <BrainCircuit className="h-4 w-4 text-destructive" />;
      case 'medium':
        return <BrainCircuit className="h-4 w-4 text-amber-500" />;
      default:
        return <BrainCircuit className="h-4 w-4 text-muted-foreground" />;
    }
  };
  
  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffMinutes < 1) return "agora";
    if (diffMinutes < 60) return `${diffMinutes}m atrás`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h atrás`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d atrás`;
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
                  {priceChange >= 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                  {Math.abs(priceChange).toFixed(2)}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant={isAiActive ? "default" : "outline"} 
                size="sm"
                className={`${isAiActive ? 'animate-pulse-blue' : ''}`}
                onClick={() => setIsAiActive(!isAiActive)}
              >
                <Brain className="h-4 w-4 mr-1" />
                IA
                {isAiActive ? (
                  <Pause className="h-3 w-3 ml-1" />
                ) : (
                  <Play className="h-3 w-3 ml-1" />
                )}
              </Button>
              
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
                  <LineChartIcon className="h-4 w-4" />
                </Button>
              </div>
              
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setShowSidebar(!showSidebar)}
              >
                <PanelRight className="h-4 w-4" />
              </Button>
              
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex gap-4 h-[calc(100vh-220px)]">
            <div className={`flex-1 ${showSidebar ? 'w-3/4' : 'w-full'}`}>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
                <TabsList>
                  <TabsTrigger value="price">Preço</TabsTrigger>
                  <TabsTrigger value="volume">Volume</TabsTrigger>
                  <TabsTrigger value="rsi">RSI</TabsTrigger>
                  <TabsTrigger value="macd">MACD</TabsTrigger>
                </TabsList>
                
                <TabsContent value="price" className="h-[calc(100%-40px)]">
                  <ChartContainer 
                    className="h-full"
                    config={{
                      price: { label: "Price" },
                      support: { 
                        color: "#22c55e", 
                        label: "Support"  
                      },
                      resistance: { 
                        color: "#ef4444", 
                        label: "Resistance" 
                      }
                    }}
                  >
                    <ResponsiveContainer width="100%" height="100%">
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
                        <ChartTooltip
                          content={<ChartTooltipContent />}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="price" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={2}
                          fillOpacity={1}
                          fill="url(#colorPrice)" 
                        />
                        
                        {levels.map((level, index) => (
                          <ReferenceLine 
                            key={index} 
                            y={level.price} 
                            stroke={level.type === 'support' ? "#22c55e" : "#ef4444"} 
                            strokeDasharray={level.strength === 'strong' ? "0" : "3 3"}
                            strokeWidth={level.strength === 'strong' ? 2 : 1}
                            label={{ 
                              value: `${level.type === 'support' ? 'S' : 'R'}: ${level.price}`, 
                              fill: level.type === 'support' ? "#22c55e" : "#ef4444",
                              fontSize: 10,
                              position: 'right'
                            }}
                          />
                        ))}
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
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
                          // Custom shape to handle dynamic fill color based on the data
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
              </Tabs>
            </div>
            
            {showSidebar && (
              <div className="w-1/4 h-full overflow-auto">
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <BrainCircuit className="h-5 w-5" />
                      AI Trade Assistant
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 py-3">
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">Indicadores Técnicos</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {indicatorData.map((indicator, index) => (
                          <div 
                            key={index} 
                            className="flex flex-col p-2 rounded-md bg-muted/50 border border-border"
                          >
                            <span className="text-xs text-muted-foreground">{indicator.name}</span>
                            <span className="font-medium">{indicator.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                          <MousePointerClick className="h-4 w-4" />
                          Níveis-Chave
                        </h4>
                      </div>
                      
                      <div className="space-y-2">
                        {levels.map((level, index) => (
                          <div 
                            key={index}
                            className="flex justify-between items-center rounded-md p-2 hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <div 
                                className={`w-2 h-2 rounded-full ${
                                  level.type === 'support' ? 'bg-green-500' : 'bg-red-500'
                                }`}
                              />
                              <span className="text-sm capitalize">{level.type}</span>
                            </div>
                            <span className="font-medium">{level.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                          <BrainCircuit className="h-4 w-4" />
                          Insights da IA
                        </h4>
                        <Badge variant="outline" className="text-xs">{aiInsights.length} novos</Badge>
                      </div>
                      
                      <div className="space-y-3">
                        {aiInsights.map((insight, index) => (
                          <div 
                            key={index} 
                            className="flex items-start gap-2 text-sm p-2 rounded-md hover:bg-muted/40 transition-colors"
                          >
                            <div className="mt-0.5">
                              {getInsightIcon(insight.priority)}
                            </div>
                            <div className="flex-1">
                              <p>{insight.text}</p>
                              <p className="text-xs text-muted-foreground mt-1">{formatTimeAgo(insight.timestamp)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <Button variant="outline" className="w-full flex gap-2 items-center">
                        <Layers className="h-4 w-4" />
                        Ver Análise Completa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

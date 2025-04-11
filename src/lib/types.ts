
export type TimeFrame = '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d' | '1w';

export type AssetType = 'stock' | 'crypto' | 'forex' | 'commodity' | 'index';

export type Asset = {
  id: string;
  symbol: string;
  name: string;
  type: AssetType;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap?: number;
};

export type IndicatorType = 
  | 'RSI' 
  | 'MACD' 
  | 'Bollinger Bands' 
  | 'Moving Average' 
  | 'Stochastic' 
  | 'Volume'
  | 'ATR'
  | 'OBV';

export type PriceActionType =
  | 'Support/Resistance'
  | 'Trend Lines'
  | 'Chart Patterns'
  | 'Candlestick Patterns'
  | 'Price Channels'
  | 'Fibonacci Levels'
  | 'Market Structure'
  | 'Supply/Demand Zones';

export type Indicator = {
  id: string;
  type: IndicatorType;
  parameters: Record<string, any>;
};

export type PriceAction = {
  id: string;
  type: PriceActionType;
  parameters: Record<string, any>;
};

export type TradePosition = 'long' | 'short';

export type TradeStatus = 'open' | 'closed';

export type Trade = {
  id: string;
  assetId: string;
  asset: Asset;
  entryPrice: number;
  currentPrice: number;
  position: TradePosition;
  size: number;
  leverage: number;
  entryDate: Date;
  closeDate?: Date;
  status: TradeStatus;
  pnl: number;
  pnlPercentage: number;
  stopLoss?: number;
  takeProfit?: number;
  strategyId?: string;
};

export type AlertType = 'price' | 'indicator' | 'pattern' | 'news';

export type Alert = {
  id: string;
  assetId: string;
  type: AlertType;
  condition: string;
  value: number;
  createdAt: Date;
  triggered: boolean;
  triggeredAt?: Date;
};

export type Strategy = {
  id: string;
  name: string;
  description: string;
  assets: string[];
  timeframe: TimeFrame;
  indicators: Indicator[];
  priceActions?: PriceAction[];
  riskPercentage: number;
  stopLossPercentage: number;
  takeProfitPercentage: number;
  entryConditions: string;
  exitConditions: string;
  createdAt: Date;
  updatedAt: Date;
  isRunning?: boolean;
  performance?: StrategyPerformance;
  hasNewAnalysis?: boolean;
};

export type StrategyPerformance = {
  winRate: number;
  totalTrades: number;
  profitFactor: number;
  averageProfit: number;
  averageLoss: number;
  maxDrawdown: number;
  sharpeRatio: number;
};

export type BacktestResult = {
  strategyId: string;
  startDate: Date;
  endDate: Date;
  initialBalance: number;
  finalBalance: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  profitFactor: number;
  averageProfit: number;
  averageLoss: number;
  maxDrawdown: number;
  sharpeRatio: number;
  trades: Trade[];
  equity: Array<{date: Date, value: number}>;
};

export type EconomicEvent = {
  id: string;
  title: string;
  date: Date;
  country: string;
  impact: 'low' | 'medium' | 'high';
  forecast?: string;
  previous?: string;
  actual?: string;
};

export type ChartData = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

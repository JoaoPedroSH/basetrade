
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IndicatorType, TimeFrame, AssetType, Strategy, PriceActionType } from "@/lib/types";
import { Check, X, Plus, LineChart } from "lucide-react";
import { mockAssets } from "@/lib/mock-data";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const indicatorOptions: IndicatorType[] = [
  'RSI', 
  'MACD', 
  'Bollinger Bands', 
  'Moving Average',
  'Stochastic',
  'Volume',
  'ATR',
  'OBV'
];

const priceActionOptions: PriceActionType[] = [
  'Support/Resistance',
  'Trend Lines',
  'Chart Patterns',
  'Candlestick Patterns',
  'Price Channels',
  'Fibonacci Levels',
  'Market Structure',
  'Supply/Demand Zones'
];

const timeframeOptions: TimeFrame[] = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '1w'];

interface CreateStrategyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateStrategy: (strategy: any) => void;
  initialStrategy?: Strategy;
}

export function CreateStrategyModal({ isOpen, onClose, onCreateStrategy, initialStrategy }: CreateStrategyModalProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    description: '',
    assets: [] as string[],
    timeframe: '1h' as TimeFrame,
    indicators: [] as IndicatorType[],
    priceActions: [] as PriceActionType[],
    riskPercentage: 1,
    stopLossPercentage: 2,
    takeProfitPercentage: 3,
    entryConditions: '',
    exitConditions: '',
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  
  useEffect(() => {
    if (initialStrategy) {
      setFormData({
        id: initialStrategy.id,
        name: initialStrategy.name || '',
        description: initialStrategy.description || '',
        assets: initialStrategy.assets || [],
        timeframe: initialStrategy.timeframe || '1h',
        indicators: initialStrategy.indicators?.map(ind => ind.type) || [],
        priceActions: initialStrategy.priceActions?.map(pa => pa.type) || [],
        riskPercentage: initialStrategy.riskPercentage || 1,
        stopLossPercentage: initialStrategy.stopLossPercentage || 2,
        takeProfitPercentage: initialStrategy.takeProfitPercentage || 3,
        entryConditions: initialStrategy.entryConditions || '',
        exitConditions: initialStrategy.exitConditions || '',
        createdAt: initialStrategy.createdAt,
        updatedAt: new Date(),
      });
    }
  }, [initialStrategy]);
  
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleSelectAsset = (assetId: string) => {
    setFormData(prev => ({
      ...prev,
      assets: [assetId]
    }));
  };
  
  const handleRemoveAsset = () => {
    setFormData(prev => ({
      ...prev,
      assets: []
    }));
  };
  
  const handleAddIndicator = (indicator: IndicatorType) => {
    if (!formData.indicators.includes(indicator)) {
      setFormData(prev => ({
        ...prev,
        indicators: [...prev.indicators, indicator]
      }));
    }
  };
  
  const handleRemoveIndicator = (indicator: IndicatorType) => {
    setFormData(prev => ({
      ...prev,
      indicators: prev.indicators.filter(ind => ind !== indicator)
    }));
  };

  const handleAddPriceAction = (priceAction: PriceActionType) => {
    if (!formData.priceActions.includes(priceAction)) {
      setFormData(prev => ({
        ...prev,
        priceActions: [...prev.priceActions, priceAction]
      }));
    }
  };
  
  const handleRemovePriceAction = (priceAction: PriceActionType) => {
    setFormData(prev => ({
      ...prev,
      priceActions: prev.priceActions.filter(pa => pa !== priceAction)
    }));
  };
  
  const handleSubmit = () => {
    if (!formData.name || formData.assets.length === 0 || formData.indicators.length === 0) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    
    const newStrategy = {
      ...formData,
      id: formData.id || Math.random().toString(36).substring(2, 11),
      indicators: formData.indicators.map(indicator => ({
        id: Math.random().toString(36).substring(2, 9),
        type: indicator,
        parameters: {}
      })),
      priceActions: formData.priceActions.map(priceAction => ({
        id: Math.random().toString(36).substring(2, 9),
        type: priceAction,
        parameters: {}
      })),
      createdAt: formData.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    onCreateStrategy(newStrategy);
    
    toast({
      title: initialStrategy ? "Estratégia atualizada" : "Estratégia criada",
      description: `A estratégia "${formData.name}" foi ${initialStrategy ? 'atualizada' : 'criada'} com sucesso.`,
    });
    
    if (!initialStrategy) {
      setFormData({
        id: '',
        name: '',
        description: '',
        assets: [],
        timeframe: '1h',
        indicators: [],
        priceActions: [],
        riskPercentage: 1,
        stopLossPercentage: 2,
        takeProfitPercentage: 3,
        entryConditions: '',
        exitConditions: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
    
    setStep(1);
    onClose();
  };
  
  const nextStep = () => {
    if (step === 1 && (!formData.name || formData.assets.length === 0)) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, informe o nome da estratégia e selecione um ativo.",
        variant: "destructive",
      });
      return;
    }
    
    if (step === 2 && formData.indicators.length === 0) {
      toast({
        title: "Indicador obrigatório",
        description: "Por favor, selecione pelo menos um indicador técnico.",
        variant: "destructive",
      });
      return;
    }
    
    setStep(prev => prev + 1);
  };
  
  const prevStep = () => {
    setStep(prev => prev - 1);
  };
  
  const availableAssets = Array.isArray(mockAssets) ? mockAssets : [];
  
  const selectedAsset = formData.assets.length > 0 
    ? availableAssets.find(a => a.id === formData.assets[0]) 
    : null;
  
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Nome da Estratégia</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Cruzamento de Médias Móveis"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="description">Descrição (opcional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Descreva brevemente sua estratégia..."
                  rows={3}
                />
              </div>
              
              <div className="grid gap-2">
                <Label>Selecione o Ativo</Label>
                {selectedAsset ? (
                  <div className="flex items-center gap-2 p-2 border rounded-md">
                    <Badge variant="secondary" className="gap-1">
                      {selectedAsset.symbol}
                      <button 
                        onClick={handleRemoveAsset}
                        className="ml-1 rounded-full h-4 w-4 inline-flex items-center justify-center hover:bg-muted"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                    <span className="text-sm text-muted-foreground">{selectedAsset.name}</span>
                  </div>
                ) : (
                  <Select onValueChange={handleSelectAsset}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecionar Ativo" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableAssets.map((asset) => (
                        <SelectItem key={asset.id} value={asset.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{asset.symbol}</span>
                            <span className="text-muted-foreground text-xs ml-2">{asset.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="timeframe">Timeframe</Label>
                <Select 
                  value={formData.timeframe} 
                  onValueChange={(value) => handleInputChange('timeframe', value as TimeFrame)}
                >
                  <SelectTrigger id="timeframe">
                    <SelectValue placeholder="Selecione um timeframe" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeframeOptions.map((tf) => (
                      <SelectItem key={tf} value={tf}>
                        {tf}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </>
        );
        
      case 2:
        return (
          <>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Indicadores Técnicos</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.indicators.map(indicator => (
                    <Badge key={indicator} variant="secondary" className="gap-1">
                      {indicator}
                      <button 
                        onClick={() => handleRemoveIndicator(indicator)}
                        className="ml-1 rounded-full h-4 w-4 inline-flex items-center justify-center hover:bg-muted"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {indicatorOptions.map((indicator) => (
                    <Button
                      key={indicator}
                      variant="outline"
                      size="sm"
                      className={cn(
                        "h-auto py-1.5 px-2 justify-start gap-2",
                        formData.indicators.includes(indicator) && "border-primary"
                      )}
                      onClick={() => {
                        if (formData.indicators.includes(indicator)) {
                          handleRemoveIndicator(indicator);
                        } else {
                          handleAddIndicator(indicator);
                        }
                      }}
                    >
                      {formData.indicators.includes(indicator) && (
                        <Check className="h-3.5 w-3.5 text-primary" />
                      )}
                      <span className={formData.indicators.includes(indicator) ? "text-primary" : ""}>
                        {indicator}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label>Price Actions</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.priceActions.map(priceAction => (
                    <Badge key={priceAction} variant="secondary" className="gap-1">
                      {priceAction}
                      <button 
                        onClick={() => handleRemovePriceAction(priceAction)}
                        className="ml-1 rounded-full h-4 w-4 inline-flex items-center justify-center hover:bg-muted"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {priceActionOptions.map((priceAction) => (
                    <Button
                      key={priceAction}
                      variant="outline"
                      size="sm"
                      className={cn(
                        "h-auto py-1.5 px-2 justify-start gap-2",
                        formData.priceActions.includes(priceAction) && "border-primary"
                      )}
                      onClick={() => {
                        if (formData.priceActions.includes(priceAction)) {
                          handleRemovePriceAction(priceAction);
                        } else {
                          handleAddPriceAction(priceAction);
                        }
                      }}
                    >
                      {formData.priceActions.includes(priceAction) && (
                        <Check className="h-3.5 w-3.5 text-primary" />
                      )}
                      <span className={formData.priceActions.includes(priceAction) ? "text-primary" : ""}>
                        {priceAction}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="entry-conditions">Condições de Entrada</Label>
                <Textarea
                  id="entry-conditions"
                  value={formData.entryConditions}
                  onChange={(e) => handleInputChange('entryConditions', e.target.value)}
                  placeholder="Ex: Cruzamento da EMA9 acima da EMA21"
                  rows={2}
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="exit-conditions">Condições de Saída</Label>
                <Textarea
                  id="exit-conditions"
                  value={formData.exitConditions}
                  onChange={(e) => handleInputChange('exitConditions', e.target.value)}
                  placeholder="Ex: Cruzamento da EMA9 abaixo da EMA21 ou Stop Loss atingido"
                  rows={2}
                />
              </div>
            </div>
          </>
        );
        
      case 3:
        return (
          <>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <Label htmlFor="risk">Risco por Operação: {formData.riskPercentage}%</Label>
                </div>
                <Slider
                  id="risk"
                  min={0.1}
                  max={5}
                  step={0.1}
                  value={[formData.riskPercentage]}
                  onValueChange={(value) => handleInputChange('riskPercentage', value[0])}
                />
              </div>
              
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <Label htmlFor="stop-loss">Stop Loss: {formData.stopLossPercentage}%</Label>
                </div>
                <Slider
                  id="stop-loss"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={[formData.stopLossPercentage]}
                  onValueChange={(value) => handleInputChange('stopLossPercentage', value[0])}
                />
              </div>
              
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <Label htmlFor="take-profit">Take Profit: {formData.takeProfitPercentage}%</Label>
                </div>
                <Slider
                  id="take-profit"
                  min={0.5}
                  max={20}
                  step={0.5}
                  value={[formData.takeProfitPercentage]}
                  onValueChange={(value) => handleInputChange('takeProfitPercentage', value[0])}
                />
              </div>
              
              <div className="bg-muted rounded-md p-4 mt-2">
                <h3 className="font-medium mb-2">Resumo da Estratégia</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Nome:</dt>
                    <dd>{formData.name}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Timeframe:</dt>
                    <dd>{formData.timeframe}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Ativo:</dt>
                    <dd>
                      {selectedAsset?.symbol || "Nenhum ativo selecionado"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Indicadores:</dt>
                    <dd>{formData.indicators.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Price Actions:</dt>
                    <dd>{formData.priceActions.length > 0 ? formData.priceActions.join(', ') : "Nenhum selecionado"}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Gestão de Risco:</dt>
                    <dd>
                      {formData.riskPercentage}% por operação, SL {formData.stopLossPercentage}%, TP {formData.takeProfitPercentage}%
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{initialStrategy ? 'Editar Estratégia' : 'Nova Estratégia de Trading'}</DialogTitle>
          <DialogDescription>
            {initialStrategy 
              ? 'Atualize as configurações da sua estratégia de trading.' 
              : 'Configure sua estratégia de trading para análise automática.'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex justify-between mb-4 pt-4 border-t">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex flex-col items-center">
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center mb-1",
                  step === stepNumber 
                    ? "bg-primary text-primary-foreground" 
                    : step > stepNumber 
                      ? "bg-primary/20 text-primary" 
                      : "bg-muted text-muted-foreground"
                )}
              >
                {step > stepNumber ? <Check className="h-4 w-4" /> : stepNumber}
              </div>
              <span className={cn(
                "text-xs",
                step === stepNumber 
                  ? "text-primary font-medium" 
                  : step > stepNumber 
                    ? "text-primary/70"
                    : "text-muted-foreground"
              )}>
                {stepNumber === 1 ? 'Detalhes' : stepNumber === 2 ? 'Indicadores' : 'Risco'}
              </span>
            </div>
          ))}
        </div>
        
        {renderStepContent()}
        
        <DialogFooter className="flex space-x-2 justify-between">
          {step > 1 ? (
            <Button variant="outline" onClick={prevStep}>
              Anterior
            </Button>
          ) : (
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          )}
          
          {step < 3 ? (
            <Button onClick={nextStep}>
              Próximo
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              {initialStrategy ? 'Atualizar Estratégia' : 'Criar Estratégia'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

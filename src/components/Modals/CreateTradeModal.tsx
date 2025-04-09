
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
import { TradePosition } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { mockAssets, mockStrategies } from "@/lib/mock-data";
import { ChevronsUpDown, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

interface CreateTradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTrade: (trade: any) => void;
  strategyId?: string;
}

export function CreateTradeModal({ isOpen, onClose, onCreateTrade, strategyId }: CreateTradeModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    assetId: '',
    assetSymbol: '',
    position: 'long' as TradePosition,
    entryPrice: 0,
    size: 1,
    leverage: 1,
    useStopLoss: true,
    stopLossPercentage: 2,
    stopLossPrice: 0,
    useTakeProfit: true,
    takeProfitPercentage: 3,
    takeProfitPrice: 0,
    strategyId: strategyId || '',
  });
  
  // Se houver um strategyId, preenche automaticamente com o ativo da estratégia
  useEffect(() => {
    if (strategyId) {
      const strategy = mockStrategies?.find(s => s.id === strategyId);
      if (strategy && strategy.assets.length > 0) {
        const assetId = strategy.assets[0];
        const asset = mockAssets?.find(a => a.id === assetId);
        if (asset) {
          handleSelectAsset(assetId);
        }
      }
      setFormData(prev => ({
        ...prev,
        strategyId
      }));
    }
  }, [strategyId]);
  
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const newState = {
        ...prev,
        [field]: value
      };
      
      if (['entryPrice', 'stopLossPercentage', 'takeProfitPercentage', 'position'].includes(field)) {
        if (newState.position === 'long') {
          newState.stopLossPrice = parseFloat((newState.entryPrice * (1 - newState.stopLossPercentage / 100)).toFixed(2));
          newState.takeProfitPrice = parseFloat((newState.entryPrice * (1 + newState.takeProfitPercentage / 100)).toFixed(2));
        } else {
          newState.stopLossPrice = parseFloat((newState.entryPrice * (1 + newState.stopLossPercentage / 100)).toFixed(2));
          newState.takeProfitPrice = parseFloat((newState.entryPrice * (1 - newState.takeProfitPercentage / 100)).toFixed(2));
        }
      }
      
      return newState;
    });
  };
  
  const handleSelectAsset = (assetId: string) => {
    const asset = Array.isArray(mockAssets) ? mockAssets.find(a => a.id === assetId) : null;
    if (asset) {
      setFormData(prev => {
        const newState = {
          ...prev,
          assetId,
          assetSymbol: asset.symbol,
          entryPrice: asset.price,
        };
        
        if (newState.position === 'long') {
          newState.stopLossPrice = parseFloat((newState.entryPrice * (1 - newState.stopLossPercentage / 100)).toFixed(2));
          newState.takeProfitPrice = parseFloat((newState.entryPrice * (1 + newState.takeProfitPercentage / 100)).toFixed(2));
        } else {
          newState.stopLossPrice = parseFloat((newState.entryPrice * (1 + newState.stopLossPercentage / 100)).toFixed(2));
          newState.takeProfitPrice = parseFloat((newState.entryPrice * (1 - newState.takeProfitPercentage / 100)).toFixed(2));
        }
        
        return newState;
      });
    }
  };
  
  const calculatePositionValue = () => {
    return formData.entryPrice * formData.size * formData.leverage;
  };
  
  const handleSubmit = () => {
    if (!formData.assetId || formData.size <= 0) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    
    const newTrade = {
      id: Math.random().toString(36).substring(2, 11),
      assetId: formData.assetId,
      asset: Array.isArray(mockAssets) ? mockAssets.find(a => a.id === formData.assetId) : null,
      entryPrice: formData.entryPrice,
      currentPrice: formData.entryPrice,
      position: formData.position,
      size: formData.size,
      leverage: formData.leverage,
      entryDate: new Date(),
      status: 'open',
      pnl: 0,
      pnlPercentage: 0,
      stopLoss: formData.useStopLoss ? formData.stopLossPrice : undefined,
      takeProfit: formData.useTakeProfit ? formData.takeProfitPrice : undefined,
      strategyId: formData.strategyId || undefined,
    };
    
    onCreateTrade(newTrade);
    
    toast({
      title: "Operação aberta",
      description: `${formData.position === 'long' ? 'Compra' : 'Venda'} de ${formData.assetSymbol} executada com sucesso.`,
    });
    
    setFormData({
      assetId: '',
      assetSymbol: '',
      position: 'long',
      entryPrice: 0,
      size: 1,
      leverage: 1,
      useStopLoss: true,
      stopLossPercentage: 2,
      stopLossPrice: 0,
      useTakeProfit: true,
      takeProfitPercentage: 3,
      takeProfitPrice: 0,
      strategyId: strategyId || '',
    });
    onClose();
  };
  
  // Ensure arrays are valid
  const safeAssets = Array.isArray(mockAssets) ? mockAssets : [];
  const safeStrategies = Array.isArray(mockStrategies) ? mockStrategies : [];
  
  const selectedStrategy = formData.strategyId 
    ? safeStrategies.find(s => s.id === formData.strategyId) 
    : null;

  // If a strategy is selected, filter assets to only show the one from the strategy
  const availableAssets = selectedStrategy && selectedStrategy.assets.length > 0
    ? safeAssets.filter(asset => selectedStrategy.assets.includes(asset.id))
    : safeAssets;
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Nova Operação</DialogTitle>
          <DialogDescription>
            Configure e abra uma nova posição de trading.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Selecione o Ativo</Label>
            {formData.assetId ? (
              <div className="flex items-center gap-2 p-2 border rounded-md">
                <Badge variant="secondary">{formData.assetSymbol}</Badge>
                <span className="text-sm text-muted-foreground">
                  {safeAssets.find(a => a.id === formData.assetId)?.name || ''}
                </span>
                {!selectedStrategy && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="ml-auto" 
                    onClick={() => handleInputChange('assetId', '')}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-between">
                    Selecionar Ativo
                    <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0 w-[300px]" align="start">
                  <Command>
                    <CommandInput placeholder="Buscar ativo..." className="h-9" />
                    <CommandEmpty>Nenhum ativo encontrado.</CommandEmpty>
                    <CommandGroup>
                      {availableAssets.length > 0 ? availableAssets.map((asset) => (
                        <CommandItem
                          key={asset.id}
                          onSelect={() => handleSelectAsset(asset.id)}
                        >
                          <span className="font-medium">{asset.symbol}</span>
                          <span className="ml-2 text-muted-foreground text-sm">{asset.name}</span>
                        </CommandItem>
                      )) : (
                        <CommandItem disabled>Nenhum ativo disponível</CommandItem>
                      )}
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
            )}
          </div>
          
          <div className="grid gap-2">
            <Label>Direção</Label>
            <div className="flex gap-2">
              <Button
                variant={formData.position === 'long' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => handleInputChange('position', 'long')}
              >
                <ArrowUpCircle className="h-4 w-4 mr-2" />
                Compra (Long)
              </Button>
              <Button
                variant={formData.position === 'short' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => handleInputChange('position', 'short')}
              >
                <ArrowDownCircle className="h-4 w-4 mr-2" />
                Venda (Short)
              </Button>
            </div>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="entry-price">Preço de Entrada</Label>
            <Input
              id="entry-price"
              type="number"
              step="0.01"
              value={formData.entryPrice}
              onChange={(e) => handleInputChange('entryPrice', parseFloat(e.target.value))}
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="size">Quantidade</Label>
            <Input
              id="size"
              type="number"
              step="0.01"
              value={formData.size}
              onChange={(e) => handleInputChange('size', parseFloat(e.target.value))}
            />
            <p className="text-xs text-muted-foreground">
              Valor da posição: {calculatePositionValue().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
          </div>
          
          <div className="grid gap-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="leverage">Alavancagem</Label>
            </div>
            <Slider
              id="leverage"
              min={1}
              max={10}
              step={1}
              value={[formData.leverage]}
              onValueChange={(value) => handleInputChange('leverage', value[0])}
            />
          </div>
          
          <div className="grid gap-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label htmlFor="use-sl" className="mb-1">Stop Loss</Label>
                <div className="flex items-center">
                  <Switch
                    id="use-sl"
                    checked={formData.useStopLoss}
                    onCheckedChange={(value) => handleInputChange('useStopLoss', value)}
                  />
                  <span className="ml-2 text-sm text-muted-foreground">
                    {formData.useStopLoss ? 'Ativado' : 'Desativado'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium">
                  {formData.stopLossPrice.toFixed(2)}
                </span>
                <p className="text-xs text-muted-foreground">
                  (-{formData.stopLossPercentage}%)
                </p>
              </div>
            </div>
            
            {formData.useStopLoss && (
              <Slider
                id="sl-percentage"
                min={0.5}
                max={10}
                step={0.5}
                value={[formData.stopLossPercentage]}
                onValueChange={(value) => handleInputChange('stopLossPercentage', value[0])}
                disabled={!formData.useStopLoss}
              />
            )}
          </div>
          
          <div className="grid gap-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label htmlFor="use-tp" className="mb-1">Take Profit</Label>
                <div className="flex items-center">
                  <Switch
                    id="use-tp"
                    checked={formData.useTakeProfit}
                    onCheckedChange={(value) => handleInputChange('useTakeProfit', value)}
                  />
                  <span className="ml-2 text-sm text-muted-foreground">
                    {formData.useTakeProfit ? 'Ativado' : 'Desativado'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium">
                  {formData.takeProfitPrice.toFixed(2)}
                </span>
                <p className="text-xs text-muted-foreground">
                  (+{formData.takeProfitPercentage}%)
                </p>
              </div>
            </div>
            
            {formData.useTakeProfit && (
              <Slider
                id="tp-percentage"
                min={1}
                max={20}
                step={1}
                value={[formData.takeProfitPercentage]}
                onValueChange={(value) => handleInputChange('takeProfitPercentage', value[0])}
                disabled={!formData.useTakeProfit}
              />
            )}
          </div>
          
          {!strategyId && (
            <div className="grid gap-2 pt-2">
              <Label htmlFor="strategy">Estratégia (opcional)</Label>
              <Select 
                value={formData.strategyId} 
                onValueChange={(value) => handleInputChange('strategyId', value)}
              >
                <SelectTrigger id="strategy">
                  <SelectValue placeholder="Selecione uma estratégia" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Nenhuma</SelectItem>
                  {safeStrategies.length > 0 && safeStrategies.map((strategy) => (
                    <SelectItem key={strategy.id} value={strategy.id}>
                      {strategy.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="mr-2">
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            Abrir Posição
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

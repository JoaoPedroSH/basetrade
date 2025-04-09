
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AssetType } from '@/lib/types';
import { FlaskConical } from 'lucide-react';

interface AssetCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateAsset: (asset: AssetCreationFormData) => void;
}

interface AssetCreationFormData {
  symbol: string;
  name: string;
  type: AssetType;
  price: number;
  change24h: number;
  volume24h: number;
}

export function AssetCreationModal({ isOpen, onClose, onCreateAsset }: AssetCreationModalProps) {
  const initialFormData: AssetCreationFormData = {
    symbol: '',
    name: '',
    type: 'crypto',
    price: 0,
    change24h: 0,
    volume24h: 0
  };

  const [formData, setFormData] = useState<AssetCreationFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let parsedValue: string | number = value;
    
    // Parse numeric values
    if (['price', 'change24h', 'volume24h'].includes(name)) {
      parsedValue = parseFloat(value) || 0;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: parsedValue
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      type: value as AssetType
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.symbol) {
      newErrors.symbol = 'O símbolo do ativo é obrigatório';
    } else if (formData.symbol.length < 2) {
      newErrors.symbol = 'O símbolo deve ter pelo menos 2 caracteres';
    }
    
    if (!formData.name) {
      newErrors.name = 'O nome do ativo é obrigatório';
    }
    
    if (formData.price <= 0) {
      newErrors.price = 'O preço deve ser maior que zero';
    }
    
    if (formData.volume24h < 0) {
      newErrors.volume24h = 'O volume não pode ser negativo';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onCreateAsset(formData);
      setFormData(initialFormData);
      onClose();
    }
  };

  const handleCancel = () => {
    setFormData(initialFormData);
    setErrors({});
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-amber-500" />
            Criar Ativo de Teste
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="symbol">Símbolo</Label>
              <Input
                id="symbol"
                name="symbol"
                value={formData.symbol}
                onChange={handleInputChange}
                placeholder="BTC"
                className={errors.symbol ? "border-red-500" : ""}
              />
              {errors.symbol && (
                <p className="text-xs text-red-500">{errors.symbol}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="type">Tipo</Label>
              <Select 
                value={formData.type} 
                onValueChange={handleSelectChange}
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Tipo de ativo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="crypto">Criptomoeda</SelectItem>
                  <SelectItem value="stock">Ação</SelectItem>
                  <SelectItem value="forex">Forex</SelectItem>
                  <SelectItem value="commodity">Commodity</SelectItem>
                  <SelectItem value="index">Índice</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Bitcoin"
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name}</p>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Preço ($)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="30000"
                className={errors.price ? "border-red-500" : ""}
              />
              {errors.price && (
                <p className="text-xs text-red-500">{errors.price}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="change24h">Variação 24h (%)</Label>
              <Input
                id="change24h"
                name="change24h"
                type="number"
                step="0.01"
                value={formData.change24h}
                onChange={handleInputChange}
                placeholder="2.5"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="volume24h">Volume 24h ($)</Label>
              <Input
                id="volume24h"
                name="volume24h"
                type="number"
                value={formData.volume24h}
                onChange={handleInputChange}
                placeholder="1500000"
                className={errors.volume24h ? "border-red-500" : ""}
              />
              {errors.volume24h && (
                <p className="text-xs text-red-500">{errors.volume24h}</p>
              )}
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button type="submit">Criar Ativo</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

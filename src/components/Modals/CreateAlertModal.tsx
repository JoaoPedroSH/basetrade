
import { useState } from "react";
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
import { AlertType } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { mockAssets } from "@/lib/mock-data";
import { ChevronsUpDown } from "lucide-react";

const alertTypes: AlertType[] = ['price', 'indicator', 'pattern', 'news'];
const alertConditions = {
  price: ['acima de', 'abaixo de', 'igual a'],
  indicator: [
    'RSI acima de', 'RSI abaixo de', 
    'MACD cruzamento positivo', 'MACD cruzamento negativo',
    'Bollinger Band superior', 'Bollinger Band inferior',
  ],
  pattern: [
    'Doji detectado', 
    'Martelo detectado', 
    'Estrela da Manhã', 
    'Estrela da Noite',
    'Engolfo de Alta',
    'Engolfo de Baixa',
  ],
  news: [
    'Qualquer notícia sobre', 
    'Relatório financeiro', 
    'Anúncio de dividendos', 
    'Evento corporativo'
  ],
};

interface CreateAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateAlert: (alert: any) => void;
}

export function CreateAlertModal({ isOpen, onClose, onCreateAlert }: CreateAlertModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    assetId: '',
    assetSymbol: '',
    type: 'price' as AlertType,
    condition: alertConditions.price[0],
    value: 0,
  });
  
  const [selectedConditions, setSelectedConditions] = useState(alertConditions.price);
  
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleTypeChange = (type: AlertType) => {
    setFormData(prev => ({
      ...prev,
      type,
      condition: alertConditions[type][0]
    }));
    setSelectedConditions(alertConditions[type]);
  };
  
  const handleSelectAsset = (assetId: string) => {
    const asset = mockAssets.find(a => a.id === assetId);
    if (asset) {
      setFormData(prev => ({
        ...prev,
        assetId,
        assetSymbol: asset.symbol,
        value: asset.price,
      }));
    }
  };
  
  const handleSubmit = () => {
    // Validate the form
    if (!formData.assetId || !formData.condition) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    
    // Create a new alert with a random ID
    const newAlert = {
      ...formData,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date(),
      triggered: false,
    };
    
    // Call the onCreateAlert function
    onCreateAlert(newAlert);
    
    // Show success toast
    toast({
      title: "Alerta criado",
      description: `Alerta para ${formData.assetSymbol} criado com sucesso.`,
    });
    
    // Reset form and close modal
    setFormData({
      assetId: '',
      assetSymbol: '',
      type: 'price',
      condition: alertConditions.price[0],
      value: 0,
    });
    setSelectedConditions(alertConditions.price);
    onClose();
  };
  
  // Ensure assets array is valid
  const safeAssets = Array.isArray(mockAssets) ? mockAssets : [];
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Criar Novo Alerta</DialogTitle>
          <DialogDescription>
            Configure um alerta para ser notificado sobre condições específicas de mercado.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Selecione o Ativo</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-between">
                  {formData.assetSymbol ? formData.assetSymbol : "Selecione um ativo"}
                  <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-[300px]" align="start">
                <Command>
                  <CommandInput placeholder="Buscar ativo..." className="h-9" />
                  <CommandEmpty>Nenhum ativo encontrado.</CommandEmpty>
                  <CommandGroup>
                    {safeAssets.length > 0 ? (
                      safeAssets.map((asset) => (
                        <CommandItem
                          key={asset.id}
                          onSelect={() => handleSelectAsset(asset.id)}
                          value={asset.id}
                        >
                          <span className="font-medium">{asset.symbol}</span>
                          <span className="ml-2 text-muted-foreground text-sm">{asset.name}</span>
                        </CommandItem>
                      ))
                    ) : (
                      <CommandItem disabled value="no-assets">Nenhum ativo disponível</CommandItem>
                    )}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="alert-type">Tipo de Alerta</Label>
            <Select 
              value={formData.type} 
              onValueChange={(value) => handleTypeChange(value as AlertType)}
            >
              <SelectTrigger id="alert-type">
                <SelectValue placeholder="Selecione o tipo de alerta" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price">Preço</SelectItem>
                <SelectItem value="indicator">Indicador</SelectItem>
                <SelectItem value="pattern">Padrão de Velas</SelectItem>
                <SelectItem value="news">Notícias</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="condition">Condição</Label>
            <Select 
              value={formData.condition} 
              onValueChange={(value) => handleInputChange('condition', value)}
            >
              <SelectTrigger id="condition">
                <SelectValue placeholder="Selecione uma condição" />
              </SelectTrigger>
              <SelectContent>
                {selectedConditions.map((condition) => (
                  <SelectItem key={condition} value={condition}>
                    {condition}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {formData.type === 'price' || formData.type === 'indicator' ? (
            <div className="grid gap-2">
              <Label htmlFor="value">Valor</Label>
              <Input
                id="value"
                type="number"
                value={formData.value}
                onChange={(e) => handleInputChange('value', parseFloat(e.target.value))}
              />
            </div>
          ) : null}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="mr-2">
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            Criar Alerta
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

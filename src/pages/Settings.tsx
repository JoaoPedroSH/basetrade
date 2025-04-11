
import { useState, useEffect } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, Sliders, Clock, BrainCircuit, Bell, Shield, User, 
  Key, CircleDollarSign, Bot, AlertTriangle, Plus, LineChart 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { IndicatorType, AssetType, PriceActionType } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { AssetCreationModal } from "@/components/Modals/AssetCreationModal";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

export default function SettingsPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("general");
  
  // Timeframes state
  const [timeframes, setTimeframes] = useState([
    { id: "1m", name: "1 minuto", enabled: true },
    { id: "5m", name: "5 minutos", enabled: true },
    { id: "15m", name: "15 minutos", enabled: true },
    { id: "30m", name: "30 minutos", enabled: true },
    { id: "1h", name: "1 hora", enabled: true },
    { id: "4h", name: "4 horas", enabled: true },
    { id: "1d", name: "1 dia", enabled: true },
    { id: "1w", name: "1 semana", enabled: false },
  ]);
  
  // Indicators state
  const [indicators, setIndicators] = useState([
    { id: "RSI", name: "RSI", description: "Relative Strength Index", enabled: true },
    { id: "MACD", name: "MACD", description: "Moving Average Convergence Divergence", enabled: true },
    { id: "Bollinger Bands", name: "Bollinger Bands", description: "Bandas de Bollinger", enabled: true },
    { id: "Moving Average", name: "Moving Average", description: "Médias Móveis", enabled: true },
    { id: "Stochastic", name: "Stochastic", description: "Oscilador Estocástico", enabled: true },
    { id: "Volume", name: "Volume", description: "Volume", enabled: true },
    { id: "ATR", name: "ATR", description: "Average True Range", enabled: false },
    { id: "OBV", name: "OBV", description: "On-Balance Volume", enabled: false },
  ]);
  
  // Price actions state
  const [priceActions, setPriceActions] = useState([
    { id: "Support/Resistance", name: "Suporte/Resistência", description: "Níveis de suporte e resistência", enabled: true },
    { id: "Trend Lines", name: "Linhas de Tendência", description: "Identificação de tendências", enabled: true },
    { id: "Chart Patterns", name: "Padrões Gráficos", description: "Head and Shoulders, Double Top/Bottom, etc", enabled: true },
    { id: "Candlestick Patterns", name: "Padrões de Candles", description: "Doji, Hammer, Engulfing, etc", enabled: true },
    { id: "Price Channels", name: "Canais de Preço", description: "Canais de alta, baixa e laterais", enabled: false },
    { id: "Fibonacci Levels", name: "Níveis de Fibonacci", description: "Retracement, Extension, Fan", enabled: false },
    { id: "Market Structure", name: "Estrutura de Mercado", description: "Higher Highs/Lows, Lower Highs/Lows", enabled: true },
    { id: "Supply/Demand Zones", name: "Zonas de Oferta/Demanda", description: "Áreas com forte pressão de compra/venda", enabled: false },
  ]);
  
  // Test assets state
  const [testAssets, setTestAssets] = useState([
    { id: "TEST-BTC", symbol: "TEST-BTC", name: "Test Bitcoin", type: "crypto" as AssetType, price: 65000, change24h: 2.5, volume24h: 1200000 },
    { id: "TEST-ETH", symbol: "TEST-ETH", name: "Test Ethereum", type: "crypto" as AssetType, price: 3500, change24h: -1.2, volume24h: 800000 }
  ]);
  
  // AI Configuration state
  const [aiApiKey, setAiApiKey] = useState("");
  const [aiModel, setAiModel] = useState("gpt-3.5-turbo");
  const [aiTemperature, setAiTemperature] = useState(0.5);
  const [isApiKeyValid, setIsApiKeyValid] = useState(false);
  const [isAiEnabled, setIsAiEnabled] = useState(false);
  const [isShowingKey, setIsShowingKey] = useState(false);
  const [isAssetCreationModalOpen, setIsAssetCreationModalOpen] = useState(false);
  
  // New indicator form state
  const [newIndicator, setNewIndicator] = useState({ name: "", description: "" });
  
  // New price action form state
  const [newPriceAction, setNewPriceAction] = useState({ name: "", description: "" });
  
  // Validate API key when it changes
  useEffect(() => {
    // Simple validation - at least 20 chars for demo purposes
    setIsApiKeyValid(aiApiKey.length >= 20);
    
    // If API key becomes invalid, disable AI
    if (!isApiKeyValid && isAiEnabled) {
      setIsAiEnabled(false);
    }
  }, [aiApiKey, isApiKeyValid, isAiEnabled]);
  
  const getTemperatureLabel = (value: number) => {
    if (value <= 0.3) return "Conservador";
    if (value <= 0.7) return "Balanceado";
    return "Criativo";
  };
  
  const toggleTimeframe = (id: string) => {
    setTimeframes(
      timeframes.map((tf) =>
        tf.id === id ? { ...tf, enabled: !tf.enabled } : tf
      )
    );
    
    toast({
      title: "Timeframe atualizado",
      description: `Alterações salvas com sucesso.`,
    });
  };
  
  const toggleIndicator = (id: string) => {
    setIndicators(
      indicators.map((ind) =>
        ind.id === id ? { ...ind, enabled: !ind.enabled } : ind
      )
    );
    
    toast({
      title: "Indicador atualizado",
      description: `Alterações salvas com sucesso.`,
    });
  };
  
  const togglePriceAction = (id: string) => {
    setPriceActions(
      priceActions.map((pa) =>
        pa.id === id ? { ...pa, enabled: !pa.enabled } : pa
      )
    );
    
    toast({
      title: "Price Action atualizado",
      description: `Alterações salvas com sucesso.`,
    });
  };
  
  const addIndicator = () => {
    if (!newIndicator.name) return;
    
    const id = newIndicator.name.replace(/\s+/g, "_") as IndicatorType;
    setIndicators([
      ...indicators,
      { 
        id, 
        name: newIndicator.name, 
        description: newIndicator.description || newIndicator.name, 
        enabled: true 
      },
    ]);
    
    setNewIndicator({ name: "", description: "" });
    
    toast({
      title: "Indicador adicionado",
      description: `O indicador "${newIndicator.name}" foi adicionado com sucesso.`,
    });
  };
  
  const addPriceAction = () => {
    if (!newPriceAction.name) return;
    
    const id = newPriceAction.name.replace(/\s+/g, "_") as PriceActionType;
    setPriceActions([
      ...priceActions,
      { 
        id, 
        name: newPriceAction.name, 
        description: newPriceAction.description || newPriceAction.name, 
        enabled: true 
      },
    ]);
    
    setNewPriceAction({ name: "", description: "" });
    
    toast({
      title: "Price Action adicionado",
      description: `O Price Action "${newPriceAction.name}" foi adicionado com sucesso.`,
    });
  };

  const handleSaveAiSettings = () => {
    toast({
      title: "Configurações de IA salvas",
      description: `As configurações da IA foram atualizadas com sucesso.`,
    });
  };
  
  const handleAddTestAsset = (newAsset: any) => {
    setTestAssets([...testAssets, { 
      ...newAsset, 
      id: `TEST-${newAsset.symbol}`,
      symbol: `TEST-${newAsset.symbol}`
    }]);
    
    toast({
      title: "Ativo de teste adicionado",
      description: `O ativo de teste "${newAsset.name}" foi adicionado com sucesso.`,
    });
  };
  
  const removeTestAsset = (id: string) => {
    setTestAssets(testAssets.filter(asset => asset.id !== id));
    
    toast({
      title: "Ativo de teste removido",
      description: `O ativo de teste foi removido com sucesso.`,
    });
  };
  
  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Settings className="h-6 w-6" />
            Configurações
          </h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-base">Categorias</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <Tabs
                orientation="vertical"
                value={activeTab}
                onValueChange={setActiveTab}
                className="h-full"
              >
                <TabsList className="flex flex-col items-stretch h-auto bg-transparent space-y-1">
                  <TabsTrigger
                    value="general"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Geral
                  </TabsTrigger>
                  <TabsTrigger
                    value="timeframes"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Timeframes
                  </TabsTrigger>
                  <TabsTrigger
                    value="indicators"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <Sliders className="h-4 w-4 mr-2" />
                    Indicadores
                  </TabsTrigger>
                  <TabsTrigger
                    value="price-actions"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <LineChart className="h-4 w-4 mr-2" />
                    Price Actions
                  </TabsTrigger>
                  <TabsTrigger
                    value="ai"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <BrainCircuit className="h-4 w-4 mr-2" />
                    Inteligência Artificial
                  </TabsTrigger>
                  <TabsTrigger
                    value="test-assets"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <CircleDollarSign className="h-4 w-4 mr-2" />
                    Ativos
                  </TabsTrigger>
                  <TabsTrigger
                    value="notifications"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Notificações
                  </TabsTrigger>
                  <TabsTrigger
                    value="security"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Segurança
                  </TabsTrigger>
                  <TabsTrigger
                    value="account"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Conta
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>
          
          <Card className="md:col-span-3">
            <Tabs value={activeTab}>
              <TabsContent value="general" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações Gerais</CardTitle>
                  <CardDescription>
                    Gerencie suas preferências gerais de interface e comportamento da plataforma.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Comportamento</h3>
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="autosave">Salvamento Automático</Label>
                          <p className="text-sm text-muted-foreground">
                            Salvar automaticamente configurações e estratégias
                          </p>
                        </div>
                        <Switch id="autosave" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="confirm">Confirmações</Label>
                          <p className="text-sm text-muted-foreground">
                            Solicitar confirmação antes de ações importantes
                          </p>
                        </div>
                        <Switch id="confirm" defaultChecked />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="timeframes" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de Timeframes</CardTitle>
                  <CardDescription>
                    Gerencie os timeframes disponíveis para análise e trading.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Timeframes Disponíveis</h3>
                    <p className="text-sm text-muted-foreground">
                      Selecione quais timeframes estarão disponíveis na plataforma.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {timeframes.map((timeframe) => (
                        <div
                          key={timeframe.id}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{timeframe.name}</p>
                            <p className="text-sm text-muted-foreground">
                              ID: {timeframe.id}
                            </p>
                          </div>
                          <Switch
                            checked={timeframe.enabled}
                            onCheckedChange={() => toggleTimeframe(timeframe.id)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Timeframe Padrão</h3>
                    <p className="text-sm text-muted-foreground">
                      Defina qual timeframe será usado por padrão em novos gráficos.
                    </p>
                    
                    <div className="flex gap-2 flex-wrap">
                      {timeframes
                        .filter((tf) => tf.enabled)
                        .map((timeframe) => (
                          <Badge
                            key={timeframe.id}
                            variant="outline"
                            className="cursor-pointer hover:bg-accent px-3 py-1 h-8"
                          >
                            {timeframe.name}
                          </Badge>
                        ))}
                    </div>
                  </div>
                  
                  <Button>Salvar Alterações</Button>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="indicators" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de Indicadores</CardTitle>
                  <CardDescription>
                    Gerencie os indicadores técnicos disponíveis para análise.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Indicadores Disponíveis</h3>
                    <p className="text-sm text-muted-foreground">
                      Habilite ou desabilite indicadores técnicos.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {indicators.map((indicator) => (
                        <div
                          key={indicator.id}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{indicator.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {indicator.description}
                            </p>
                          </div>
                          <Switch
                            checked={indicator.enabled}
                            onCheckedChange={() => toggleIndicator(indicator.id)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Adicionar Indicador Personalizado</h3>
                    <div className="grid gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nome do Indicador</Label>
                          <Input
                            id="name"
                            value={newIndicator.name}
                            onChange={(e) =>
                              setNewIndicator({ ...newIndicator, name: e.target.value })
                            }
                            placeholder="Ex: Ichimoku Cloud"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Descrição</Label>
                          <Input
                            id="description"
                            value={newIndicator.description}
                            onChange={(e) =>
                              setNewIndicator({
                                ...newIndicator,
                                description: e.target.value,
                              })
                            }
                            placeholder="Breve descrição do indicador"
                          />
                        </div>
                      </div>
                      <Button onClick={addIndicator} className="w-full">
                        Adicionar Indicador
                      </Button>
                    </div>
                  </div>
                  
                  <Button>Salvar Alterações</Button>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="price-actions" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de Price Actions</CardTitle>
                  <CardDescription>
                    Gerencie as análises de price action disponíveis para suas estratégias.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Price Actions Disponíveis</h3>
                    <p className="text-sm text-muted-foreground">
                      Habilite ou desabilite análises de price action.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {priceActions.map((priceAction) => (
                        <div
                          key={priceAction.id}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{priceAction.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {priceAction.description}
                            </p>
                          </div>
                          <Switch
                            checked={priceAction.enabled}
                            onCheckedChange={() => togglePriceAction(priceAction.id)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Adicionar Price Action Personalizado</h3>
                    <div className="grid gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="pa-name">Nome do Price Action</Label>
                          <Input
                            id="pa-name"
                            value={newPriceAction.name}
                            onChange={(e) =>
                              setNewPriceAction({ ...newPriceAction, name: e.target.value })
                            }
                            placeholder="Ex: Harmonic Patterns"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pa-description">Descrição</Label>
                          <Input
                            id="pa-description"
                            value={newPriceAction.description}
                            onChange={(e) =>
                              setNewPriceAction({
                                ...newPriceAction,
                                description: e.target.value,
                              })
                            }
                            placeholder="Breve descrição do price action"
                          />
                        </div>
                      </div>
                      <Button onClick={addPriceAction} className="w-full">
                        Adicionar Price Action
                      </Button>
                    </div>
                  </div>
                  
                  <Button>Salvar Alterações</Button>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="ai" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de IA</CardTitle>
                  <CardDescription>
                    Configure os parâmetros da inteligência artificial para análises e recomendações.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Configuração da API</h3>
                    
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="api-key" className="flex items-center gap-1.5">
                            <Key className="h-4 w-4" />
                            API Key
                          </Label>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setIsShowingKey(!isShowingKey)}
                            className="h-6 px-2 text-xs"
                          >
                            {isShowingKey ? "Esconder" : "Mostrar"}
                          </Button>
                        </div>
                        <div className="relative">
                          <Input
                            id="api-key"
                            type={isShowingKey ? "text" : "password"}
                            value={aiApiKey}
                            onChange={(e) => setAiApiKey(e.target.value)}
                            placeholder="sk-..."
                            className={!isApiKeyValid && aiApiKey ? "border-red-500" : ""}
                          />
                          {!isApiKeyValid && aiApiKey && (
                            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Chave de API para acessar serviços de IA. 
                          {!isApiKeyValid && aiApiKey && (
                            <span className="text-red-500 ml-1">
                              Chave inválida. Deve conter pelo menos 20 caracteres.
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ai-model">Modelo de IA</Label>
                        <Select 
                          value={aiModel} 
                          onValueChange={setAiModel}
                        >
                          <SelectTrigger id="ai-model">
                            <SelectValue placeholder="Selecione um modelo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="gpt-3.5-turbo">OpenAI GPT-3.5 Turbo</SelectItem>
                            <SelectItem value="gpt-4o">OpenAI GPT-4o</SelectItem>
                            <SelectItem value="gpt-4o-mini">OpenAI GPT-4o Mini</SelectItem>
                            <SelectItem value="gpt-4.5-preview">OpenAI GPT-4.5 Preview</SelectItem>
                            <SelectItem value="claude-3-haiku">Anthropic Claude 3 Haiku</SelectItem>
                            <SelectItem value="claude-3-sonnet">Anthropic Claude 3 Sonnet</SelectItem>
                            <SelectItem value="claude-3-opus">Anthropic Claude 3 Opus</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-sm text-muted-foreground">
                          Selecione o modelo de IA que será utilizado para análises.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label>Comportamento da IA ({getTemperatureLabel(aiTemperature)})</Label>
                            <span className="text-sm text-muted-foreground">{aiTemperature.toFixed(1)}</span>
                          </div>
                          <Slider
                            value={[aiTemperature]}
                            min={0}
                            max={1}
                            step={0.1}
                            onValueChange={(values) => setAiTemperature(values[0])}
                            className="py-2"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Conservador</span>
                            <span>Balanceado</span>
                            <span>Criativo</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Ajuste o comportamento da IA: valores mais baixos para respostas mais conservadoras e previsíveis, 
                          valores mais altos para maior criatividade.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Ativação</h3>
                    
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-enabled" className="flex items-center gap-1.5">
                            <Bot className="h-4 w-4" />
                            IA Ativa
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Habilitar análises e sugestões de IA
                          </p>
                        </div>
                        <Switch 
                          id="ai-enabled" 
                          checked={isAiEnabled}
                          onCheckedChange={setIsAiEnabled}
                          disabled={!isApiKeyValid}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-notifications">Notificações da IA</Label>
                          <p className="text-sm text-muted-foreground">
                            Receber alertas sobre análises da IA
                          </p>
                        </div>
                        <Switch 
                          id="ai-notifications" 
                          defaultChecked 
                          disabled={!isAiEnabled}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-autotrading">Trading Automático</Label>
                          <p className="text-sm text-muted-foreground">
                            Permitir que a IA execute operações automaticamente
                          </p>
                        </div>
                        <Switch 
                          id="ai-autotrading" 
                          disabled={!isAiEnabled}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleSaveAiSettings}
                    disabled={!isApiKeyValid && isAiEnabled}
                  >
                    Salvar Configurações de IA
                  </Button>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="test-assets" className="mt-0">
                <CardHeader>
                  <CardTitle>Ativos</CardTitle>
                  <CardDescription>
                    Crie e gerencie ativos fictícios para testes e simulações.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Ativos Disponíveis</h3>
                    <Button 
                      onClick={() => setIsAssetCreationModalOpen(true)}
                      className="flex items-center gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      Novo Ativo
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {testAssets.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {testAssets.map((asset) => (
                          <div
                            key={asset.id}
                            className="flex items-center justify-between p-4 border rounded-lg"
                          >
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <CircleDollarSign className="h-4 w-4 text-amber-500" />
                                <p className="font-medium">{asset.symbol}</p>
                                <Badge variant="outline" className="h-5 rounded-sm">
                                  {asset.type}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {asset.name}
                              </p>
                              <div className="flex items-center mt-1">
                                <span className="text-sm font-medium">
                                  {asset.price.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'USD'
                                  })}
                                </span>
                                <Badge 
                                  variant={asset.change24h >= 0 ? "default" : "destructive"}
                                  className="ml-2 h-5"
                                >
                                  {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                                </Badge>
                              </div>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="h-8 hover:bg-red-50 hover:text-red-600 hover:border-red-600"
                              onClick={() => removeTestAsset(asset.id)}
                            >
                              Remover
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg">
                        <CircleDollarSign className="h-10 w-10 text-muted-foreground mb-2" />
                        <h4 className="text-lg font-medium">Nenhum ativo</h4>
                        <p className="text-sm text-muted-foreground mt-1 mb-4">
                          Crie ativos fictícios para testar suas estratégias sem risco.
                        </p>
                        <Button 
                          onClick={() => setIsAssetCreationModalOpen(true)}
                        >
                          Criar Primeiro Ativo
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div className="rounded-lg border bg-card p-4">
                    <h4 className="font-medium flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      Informação Importante
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Os ativos são completamente fictícios e destinados apenas para simulações. 
                      Eles podem ser utilizados em estratégias para testar sua eficácia sem envolver 
                      qualquer risco real. Os dados desses ativos são aleatórios e não refletem 
                      o mercado real.
                    </p>
                  </div>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="notifications" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de Notificações</CardTitle>
                  <CardDescription>
                    Gerencie suas preferências de notificações.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Tipos de Notificações</h3>
                    
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Estratégias</p>
                          <p className="text-sm text-muted-foreground">
                            Alertas relacionados às suas estratégias
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                  
                  <Button className="mt-6">Salvar Alterações</Button>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="security" className="space-y-4 mt-0">
                <CardHeader>
                  <CardTitle>Segurança</CardTitle>
                  <CardDescription>
                    Configurações de segurança da sua conta.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Configure opções de segurança como autenticação de dois fatores.</p>
                </CardContent>
              </TabsContent>
              
              <TabsContent value="account" className="space-y-4 mt-0">
                <CardHeader>
                  <CardTitle>Conta</CardTitle>
                  <CardDescription>
                    Gerencie as informações da sua conta.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Atualize suas informações pessoais e preferências de conta.</p>
                </CardContent>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
      
      <AssetCreationModal 
        isOpen={isAssetCreationModalOpen}
        onClose={() => setIsAssetCreationModalOpen(false)}
        onCreateAsset={handleAddTestAsset}
      />
    </MainLayout>
  );
}

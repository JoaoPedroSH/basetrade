import { useState } from "react";
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Settings, Sliders, Clock, BrainCircuit, Bell, Shield, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { IndicatorType } from "@/lib/types";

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
  
  // New indicator form state
  const [newIndicator, setNewIndicator] = useState({ name: "", description: "" });
  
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
                    value="ai"
                    className="justify-start text-left px-3 py-2 h-9"
                  >
                    <BrainCircuit className="h-4 w-4 mr-2" />
                    Inteligência Artificial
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
                    <h3 className="text-lg font-medium">Aparência</h3>
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="theme">Tema Escuro</Label>
                          <p className="text-sm text-muted-foreground">
                            Alterne entre o tema claro e escuro
                          </p>
                        </div>
                        <Switch id="theme" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="animations">Animações</Label>
                          <p className="text-sm text-muted-foreground">
                            Habilitar animações na interface
                          </p>
                        </div>
                        <Switch id="animations" defaultChecked />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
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
              
              <TabsContent value="ai" className="mt-0">
                <CardHeader>
                  <CardTitle>Configurações de IA</CardTitle>
                  <CardDescription>
                    Configure os parâmetros da inteligência artificial.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Parâmetros da IA</h3>
                    
                    <div className="grid gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-enabled">IA Ativa</Label>
                          <p className="text-sm text-muted-foreground">
                            Habilitar análises e sugestões de IA
                          </p>
                        </div>
                        <Switch id="ai-enabled" defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-notifications">Notificações da IA</Label>
                          <p className="text-sm text-muted-foreground">
                            Receber alertas sobre análises da IA
                          </p>
                        </div>
                        <Switch id="ai-notifications" defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="ai-autotrading">Trading Automático</Label>
                          <p className="text-sm text-muted-foreground">
                            Permitir que a IA execute operações automaticamente
                          </p>
                        </div>
                        <Switch id="ai-autotrading" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Modelo de IA</h3>
                    <p className="text-sm text-muted-foreground">
                      Selecione o modelo de inteligência artificial a ser utilizado.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: "standard", name: "Padrão", description: "Balanceado entre velocidade e precisão" },
                        { id: "precision", name: "Precisão", description: "Maior precisão, processamento mais lento" },
                        { id: "fast", name: "Rápido", description: "Respostas mais rápidas, menor precisão" },
                        { id: "conservative", name: "Conservador", description: "Favorece segurança nas operações" },
                      ].map((model) => (
                        <div
                          key={model.id}
                          className="border rounded-lg p-3 cursor-pointer hover:bg-accent transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{model.name}</p>
                            <Badge variant="outline" className="ml-2">
                              {model.id === "standard" ? "Ativo" : ""}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {model.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button>Salvar Alterações</Button>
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
                      {[
                        { id: "price", name: "Alertas de Preço", description: "Notificações quando o preço atingir níveis definidos" },
                        { id: "pattern", name: "Padrões de Gráfico", description: "Alertas sobre formações de padrões técnicos" },
                        { id: "news", name: "Notícias", description: "Informações sobre notícias relevantes do mercado" },
                        { id: "strategy", name: "Estratégias", description: "Alertas relacionados às suas estratégias" },
                      ].map((notification) => (
                        <div key={notification.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{notification.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {notification.description}
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      ))}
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
    </MainLayout>
  );
}

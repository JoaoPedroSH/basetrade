import { useState } from "react";
import { Strategy } from "@/lib/types";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LineChart, BarChart } from "lucide-react";
import { StrategyDetail } from "@/components/Strategies/StrategyDetail";
import { StrategyEmptyState } from "./StrategyEmptyState";
import { StrategyDataContent } from "./StrategyDataContent";
import { StrategyChartContent } from "./StrategyChartContent";

interface StrategyDetailPanelProps {
  strategy: Strategy | null;
  onSimulateAnalysis: () => void;
  onOpenCreateModal: () => void;
}

export function StrategyDetailPanel({ 
  strategy, 
  onSimulateAnalysis,
  onOpenCreateModal
}: StrategyDetailPanelProps) {
  const [activeTab, setActiveTab] = useState('ai-analysis');

  if (!strategy) {
    return <StrategyEmptyState onOpenCreateModal={onOpenCreateModal} />;
  }

  return (
    <div className="space-y-3">
      <Tabs defaultValue="details">
        <TabsList className="w-full">
          <TabsTrigger value="details" className="flex-1">Detalhes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="details">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>{strategy.name}</CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                {strategy.assets.map((asset) => (
                  <Badge key={asset} variant="outline">{asset}</Badge>
                ))}
                <Badge>{strategy.timeframe}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="ai-analysis" onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="ai-analysis" className="flex gap-2">
                    <Brain className="h-4 w-4" />
                    <span className="hidden sm:inline">Análise da IA</span>
                  </TabsTrigger>
                  <TabsTrigger value="chart" className="flex gap-2">
                    <LineChart className="h-4 w-4" />
                    <span className="hidden sm:inline">Gráfico</span>
                  </TabsTrigger>
                  <TabsTrigger value="strategy-data" className="flex gap-2">
                    <BarChart className="h-4 w-4" />
                    <span className="hidden sm:inline">Dados da Estratégia</span>
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="ai-analysis" className="space-y-4">
                  <StrategyDetail 
                    strategy={strategy}
                    onSimulateAnalysis={onSimulateAnalysis}
                    onViewTechnicalChart={() => setActiveTab('chart')}
                  />
                </TabsContent>
                
                <TabsContent value="chart">
                  <StrategyChartContent strategy={strategy} />
                </TabsContent>
                
                <TabsContent value="strategy-data">
                  <StrategyDataContent strategy={strategy} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { Brain } from "lucide-react";

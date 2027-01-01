import { useState } from "react";
import { BarChart, Brain, LineChart } from "lucide-react";
import { Strategy } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StrategyDetail } from "@/components/Strategies/StrategyDetail";
import { StrategyChartContent } from "./StrategyChartContent";
import { StrategyDataContent } from "./StrategyDataContent";

interface StrategyPanelTabsProps {
  strategy: Strategy;
  onSimulateAnalysis: () => void;
}

export function StrategyPanelTabs({ strategy, onSimulateAnalysis }: StrategyPanelTabsProps) {
  const [activeTab, setActiveTab] = useState("ai-analysis");

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid grid-cols-3 mb-4">
        <TabsTrigger value="ai-analysis" className="flex gap-2" aria-label="Análise da IA">
          <Brain className="h-4 w-4" />
          <span className="hidden sm:inline">Análise da IA</span>
        </TabsTrigger>
        <TabsTrigger value="chart" className="flex gap-2" aria-label="Gráfico">
          <LineChart className="h-4 w-4" />
          <span className="hidden sm:inline">Gráfico</span>
        </TabsTrigger>
        <TabsTrigger value="strategy-data" className="flex gap-2" aria-label="Dados da Estratégia">
          <BarChart className="h-4 w-4" />
          <span className="hidden sm:inline">Dados da Estratégia</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="ai-analysis" className="space-y-4">
        <StrategyDetail
          strategy={strategy}
          onSimulateAnalysis={onSimulateAnalysis}
          onViewTechnicalChart={() => setActiveTab("chart")}
        />
      </TabsContent>
      <TabsContent value="chart">
        <StrategyChartContent strategy={strategy} />
      </TabsContent>
      <TabsContent value="strategy-data">
        <StrategyDataContent strategy={strategy} />
      </TabsContent>
    </Tabs>
  );
}
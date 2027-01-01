import { Strategy } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StrategyEmptyState } from "./StrategyEmptyState";
import { StrategyPanelHeader } from "./StrategyPanelHeader";
import { StrategyPanelTabs } from "./StrategyPanelTabs";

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
            <StrategyPanelHeader strategy={strategy} />
            <CardContent>
              <StrategyPanelTabs strategy={strategy} onSimulateAnalysis={onSimulateAnalysis} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

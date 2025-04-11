
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StrategyEmptyStateProps {
  onOpenCreateModal: () => void;
}

export function StrategyEmptyState({ onOpenCreateModal }: StrategyEmptyStateProps) {
  return (
    <div className="flex h-full items-center justify-center rounded-lg border p-8 text-center">
      <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
        <BrainCircuit className="h-10 w-10 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold">Nenhuma estratégia selecionada</h3>
        <p className="text-sm text-muted-foreground mt-2 mb-4">
          Selecione uma estratégia para visualizar seus detalhes, insights da IA e performance.
        </p>
        <Button onClick={onOpenCreateModal}>
          Criar Nova Estratégia
        </Button>
      </div>
    </div>
  );
}

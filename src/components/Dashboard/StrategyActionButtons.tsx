
import { useState } from "react";
import { Strategy } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Trash, Edit } from "lucide-react";

interface StrategyActionButtonsProps {
  strategy: Strategy;
}

export function StrategyActionButtons({ strategy }: StrategyActionButtonsProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  return (
    <div className="flex flex-wrap gap-2 pt-4">
      <Button
        variant="outline"
        className="flex gap-2 items-center"
        onClick={() => setIsEditModalOpen(true)}
      >
        <Edit className="h-4 w-4" />
        Editar Estratégia
      </Button>
      <Button
        variant="destructive"
        onClick={() => setIsDeleteDialogOpen(true)}
        className="flex gap-2 items-center"
      >
        <Trash className="h-4 w-4" />
        Deletar Estratégia
      </Button>
    </div>
  );
}

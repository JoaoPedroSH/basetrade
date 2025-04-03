
import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Strategy } from '@/lib/types';

export function useAnalysisNotification() {
  const [showAlert, setShowAlert] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<{
    strategyName: string;
    recommendation: 'buy' | 'sell';
    strategyId: string;
  } | null>(null);
  
  const { toast } = useToast();

  const notifyNewAnalysis = useCallback((strategy: Strategy, recommendation: 'buy' | 'sell') => {
    // Show the visual alert
    setCurrentAnalysis({
      strategyName: strategy.name,
      recommendation,
      strategyId: strategy.id
    });
    setShowAlert(true);
    
    // Also show a toast notification
    toast({
      title: "Nova análise disponível",
      description: `${strategy.name}: Recomendação de ${recommendation === 'buy' ? 'COMPRA' : 'VENDA'}`,
      duration: 5000,
    });
    
    return strategy.id;
  }, [toast]);

  const dismissAlert = useCallback(() => {
    setShowAlert(false);
    setCurrentAnalysis(null);
  }, []);

  return {
    showAlert,
    currentAnalysis,
    notifyNewAnalysis,
    dismissAlert
  };
}


import { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SoundAlert } from './SoundAlert';
import notificationSound from '@/assets/notification.mp3';

interface AnalysisAlertProps {
  show: boolean;
  strategyName: string;
  recommendation: 'buy' | 'sell';
  onClose: () => void;
}

export function AnalysisAlert({ show, strategyName, recommendation, onClose }: AnalysisAlertProps) {
  const [visible, setVisible] = useState(false);
  const [playSound, setPlaySound] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      setPlaySound(true);
    }
  }, [show]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose();
    }, 300); // Match the transition duration
  };

  return (
    <>
      <SoundAlert play={playSound} soundSrc={notificationSound} onFinish={() => setPlaySound(false)} />
      
      {show && (
        <div 
          className={cn(
            "fixed top-4 right-4 z-50 w-72 bg-card border shadow-lg rounded-lg p-4 transform transition-all duration-300",
            visible 
              ? "translate-x-0 opacity-100" 
              : "translate-x-full opacity-0"
          )}
        >
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <div className={cn(
                "p-2 rounded-full",
                recommendation === 'buy' ? "bg-green-500/10" : "bg-red-500/10"
              )}>
                <Bell className={cn(
                  "h-5 w-5",
                  recommendation === 'buy' ? "text-green-500" : "text-red-500"
                )} />
              </div>
              <div>
                <h4 className="font-medium">Nova Análise</h4>
                <p className="text-sm text-muted-foreground">Estratégia: {strategyName}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClose} className="h-6 w-6">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="mt-3 p-3 rounded-md bg-muted">
            <p className="text-sm font-medium">
              Recomendação: <span className={cn(
                recommendation === 'buy' ? "text-green-500" : "text-red-500"
              )}>
                {recommendation === 'buy' ? 'COMPRAR' : 'VENDER'}
              </span>
            </p>
            <p className="text-xs mt-1 text-muted-foreground">
              Clique para ver a análise completa.
            </p>
          </div>
          
          <div className="mt-3 flex justify-end">
            <Button size="sm">Ver Detalhes</Button>
          </div>
        </div>
      )}
    </>
  );
}

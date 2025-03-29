
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EconomicEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

interface EconomicCalendarProps {
  events: EconomicEvent[];
}

export function EconomicCalendar({ events }: EconomicCalendarProps) {
  // Sort events by date
  const sortedEvents = [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
  
  // Format date and time
  const formatDateTime = (date: Date) => {
    return {
      date: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      time: date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
  };
  
  // Impact color
  const getImpactColor = (impact: 'low' | 'medium' | 'high') => {
    switch (impact) {
      case 'low':
        return 'bg-blue-500/20 text-blue-500';
      case 'medium':
        return 'bg-orange-500/20 text-orange-500';
      case 'high':
        return 'bg-red-500/20 text-red-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };
  
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Calendário Econômico</CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        <div className="space-y-2">
          {sortedEvents.map((event) => {
            const { date, time } = formatDateTime(event.date);
            
            return (
              <div 
                key={event.id}
                className="flex py-2 px-3 hover:bg-muted/50 rounded-md"
              >
                <div className="flex flex-col items-center mr-3 min-w-[60px]">
                  <span className="text-xs font-medium">{date}</span>
                  <span className="text-xs text-muted-foreground">{time}</span>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center">
                    <span className="font-medium text-sm">{event.title}</span>
                    <span className={cn(
                      "ml-2 px-1.5 py-0.5 rounded text-xs font-medium",
                      getImpactColor(event.impact)
                    )}>
                      {event.country}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-xs mt-1">
                    <div>
                      <span className="text-muted-foreground">Anterior:</span>{' '}
                      <span>{event.previous}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Previsto:</span>{' '}
                      <span>{event.forecast}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Atual:</span>{' '}
                      <span>{event.actual || '-'}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

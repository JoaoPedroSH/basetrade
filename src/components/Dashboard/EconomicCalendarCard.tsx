
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { EconomicCalendar } from "@/components/Dashboard/EconomicCalendar";
import { EconomicEvent } from "@/lib/types";

interface EconomicCalendarCardProps {
  events: EconomicEvent[];
}

export function EconomicCalendarCard({ events }: EconomicCalendarCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Calendário Econômico</CardTitle>
          <Button variant="outline" size="sm" className="flex gap-2 items-center">
            <Calendar className="h-4 w-4" />
            Filtrar Eventos
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-2 sm:p-4">
        <EconomicCalendar events={events || []} />
      </CardContent>
    </Card>
  );
}


import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Asset } from "@/lib/types";

interface MarketOverviewProps {
  assets: Asset[];
}

export function MarketOverview({ assets }: MarketOverviewProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Visão Geral do Mercado</CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        <div className="space-y-1">
          {assets && assets.map((asset) => (
            <div 
              key={asset.id}
              className="flex items-center justify-between py-2 px-3 hover:bg-muted/50 rounded-md cursor-pointer"
            >
              <div className="flex flex-col">
                <span className="font-medium">{asset.symbol}</span>
                <span className="text-xs text-muted-foreground">{asset.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-right font-medium">
                  {asset.type === 'forex' 
                    ? asset.price.toFixed(4)
                    : asset.price.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                        minimumFractionDigits: asset.type === 'crypto' ? 2 : 2,
                        maximumFractionDigits: asset.type === 'crypto' ? 2 : 2,
                      })
                  }
                </span>
                <div 
                  className={cn(
                    "flex items-center text-xs font-medium",
                    asset.change24h > 0 ? "text-profit" : "text-loss"
                  )}
                >
                  {asset.change24h > 0 ? (
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                  )}
                  {Math.abs(asset.change24h).toFixed(2)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

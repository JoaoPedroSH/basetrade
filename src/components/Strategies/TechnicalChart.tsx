
import React from 'react';
import Plot from 'react-plotly.js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Strategy } from '@/lib/types';
import { mockBTCChartData } from '@/lib/mock-data';

// Support both ESM and CommonJS interop exports of react-plotly.js.
const PlotComponent = typeof Plot === 'function'
  ? Plot
  : (Plot as unknown as { default: typeof Plot }).default;

interface TechnicalChartProps {
  strategy: Strategy;
}

export function TechnicalChart({ strategy }: TechnicalChartProps) {
  // Exemplo de dados formatados para o gráfico de velas
  const candlestickData = {
    x: mockBTCChartData.map(d => new Date(d.time)),
    open: mockBTCChartData.map(d => d.open),
    high: mockBTCChartData.map(d => d.high),
    low: mockBTCChartData.map(d => d.low),
    close: mockBTCChartData.map(d => d.close),
    type: 'candlestick',
    name: 'Preço',
    increasing: { line: { color: '#26a69a' } },
    decreasing: { line: { color: '#ef5350' } },
  };
  
  // Indicador de volume
  const volumeData = {
    x: mockBTCChartData.map(d => new Date(d.time)),
    y: mockBTCChartData.map(d => d.volume),
    type: 'bar',
    name: 'Volume',
    marker: {
      color: mockBTCChartData.map(d => d.close > d.open ? '#26a69a80' : '#ef535080'),
    },
    yaxis: 'y2'
  };
  
  // Configuração básica do layout
  const layout = {
    autosize: true,
    title: `${strategy.assets[0]} ${strategy.timeframe} Análise Técnica`,
    dragmode: 'zoom',
    showlegend: false,
    margin: {
      l: 40,
      r: 10,
      t: 60,
      b: 40
    },
    xaxis: {
      type: 'date',
      rangeslider: {
        visible: false
      }
    },
    yaxis: {
      domain: [0.3, 1],
      autorange: true,
      title: 'Preço',
      type: 'linear',
      showgrid: true,
    },
    yaxis2: {
      domain: [0, 0.2],
      autorange: true,
      title: 'Volume',
      showgrid: true,
    },
    grid: {
      rows: 2,
      columns: 1,
      subplots: [['xy'], ['xy2']],
      roworder: 'top to bottom'
    },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: {
      family: 'var(--font-sans)',
      color: 'rgb(var(--foreground))'
    },
    hovermode: 'closest',
  };
  
  // Possíveis suportes e resistências baseados nos indicadores 
  // e price actions da estratégia
  const supportResistanceLines = [];
  
  if (strategy.priceActions && strategy.priceActions.some(pa => pa.type === 'Support/Resistance')) {
    // Exemplo de níveis de suporte e resistência (normalmente calculados com algoritmos)
    supportResistanceLines.push(
      {
        x: [mockBTCChartData[0].time, mockBTCChartData[mockBTCChartData.length - 1].time],
        y: [36500, 36500],
        mode: 'lines',
        name: 'Resistência',
        line: {
          color: 'red',
          width: 1,
          dash: 'dash',
        },
      },
      {
        x: [mockBTCChartData[0].time, mockBTCChartData[mockBTCChartData.length - 1].time],
        y: [33800, 33800],
        mode: 'lines',
        name: 'Suporte',
        line: {
          color: 'green',
          width: 1,
          dash: 'dash',
        },
      }
    );
  }
  
  // Adiciona indicadores conforme configurado na estratégia
  const indicators = [];
  
  if (strategy.indicators.some(ind => ind.type === 'Moving Average')) {
    // Exemplo de médias móveis (20 e 50 períodos)
    const sma20 = calculateSMA(mockBTCChartData.map(d => d.close), 20);
    const sma50 = calculateSMA(mockBTCChartData.map(d => d.close), 50);
    
    indicators.push(
      {
        x: mockBTCChartData.slice(19).map(d => new Date(d.time)),
        y: sma20,
        type: 'scatter',
        mode: 'lines',
        name: 'SMA 20',
        line: { color: '#2196F3', width: 1 }
      },
      {
        x: mockBTCChartData.slice(49).map(d => new Date(d.time)),
        y: sma50,
        type: 'scatter',
        mode: 'lines',
        name: 'SMA 50',
        line: { color: '#FF9800', width: 1 }
      }
    );
  }
  
  const data = [
    candlestickData,
    volumeData,
    ...supportResistanceLines,
    ...indicators
  ];
  
  const config = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToAdd: ['drawline', 'drawopenpath', 'eraseshape'],
    modeBarButtonsToRemove: ['lasso2d']
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Análise Técnica</CardTitle>
      </CardHeader>
      <CardContent className="p-1 h-[500px]">
        <PlotComponent
          data={data}
          layout={layout}
          config={config}
          style={{ width: '100%', height: '100%' }}
          useResizeHandler={true}
        />
      </CardContent>
    </Card>
  );
}

// Função utilitária para calcular média móvel simples (SMA)
function calculateSMA(data: number[], period: number): number[] {
  const result = [];
  
  for (let i = period - 1; i < data.length; i++) {
    const sum = data.slice(i - period + 1, i + 1).reduce((acc, val) => acc + val, 0);
    result.push(sum / period);
  }
  
  return result;
}

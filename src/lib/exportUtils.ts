
import { Trade } from './types';

export const exportToCSV = (data: Trade[], filename: string) => {
  // Define the headers for the CSV file
  const headers = [
    'ID',
    'Asset',
    'Entry Price',
    'Current Price',
    'Position',
    'Size',
    'Leverage',
    'Entry Date',
    'Close Date',
    'Status',
    'P&L',
    'P&L %',
    'Strategy'
  ];

  // Format the data into rows
  const rows = data.map(trade => [
    trade.id,
    trade.asset.symbol,
    trade.entryPrice,
    trade.currentPrice,
    trade.position,
    trade.size,
    trade.leverage,
    new Date(trade.entryDate).toLocaleString(),
    trade.closeDate ? new Date(trade.closeDate).toLocaleString() : '',
    trade.status,
    trade.pnl,
    `${trade.pnlPercentage.toFixed(2)}%`,
    trade.strategyId || ''
  ]);

  // Create the CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Create a Blob with the CSV data
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Create a URL for the Blob
  const url = URL.createObjectURL(blob);
  
  // Create a temporary link element
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
  
  // Append to the document, click it, and remove it
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up by revoking the URL
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 100);
};

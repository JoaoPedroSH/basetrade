
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  LineChart, 
  Settings, 
  AlertCircle, 
  CalendarDays, 
  Activity,
  BookOpen,
  Users,
  BrainCircuit,
  Menu,
  ChevronRight,
  Home,
  LayoutDashboard,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type SidebarItem = {
  name: string;
  href: string;
  icon: React.ElementType;
};

const menuItems: SidebarItem[] = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Estratégias', href: '/strategies', icon: BrainCircuit },
  { name: 'Operações', href: '/operations', icon: Activity },
  { name: 'Relatórios', href: '/reports', icon: FileText },
  { name: 'Trading', href: '/trading', icon: LineChart },
  { name: 'Calendário', href: '/calendar', icon: CalendarDays },
  { name: 'Backtesting', href: '/backtesting', icon: BookOpen },
  { name: 'Análise', href: '/analysis', icon: BarChart3 },
  { name: 'Comunidade', href: '/community', icon: Users },
  { name: 'Alertas', href: '/alerts', icon: AlertCircle },
  { name: 'Configurações', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  
  return (
    <div className={cn(
      "fixed h-full z-40 bg-sidebar transition-all duration-300 ease-in-out shadow-lg",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex h-16 items-center px-4 border-b border-sidebar-border">
        {!collapsed && (
          <h1 className="text-xl font-bold text-sidebar-foreground">
            QuantiVision
          </h1>
        )}
        <Button 
          onClick={() => setCollapsed(!collapsed)} 
          variant="ghost" 
          size="icon"
          className={cn(
            "text-sidebar-foreground ml-auto", 
            collapsed && "mx-auto"
          )}
        >
          {collapsed ? <ChevronRight size={18} /> : <Menu size={18} />}
        </Button>
      </div>
      
      <nav className="mt-4 px-2 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={cn(
              "flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "text-sidebar-foreground",
              location.pathname === item.href && "bg-sidebar-accent text-primary"
            )}
          >
            <item.icon size={20} className={cn("flex-shrink-0", !collapsed && "mr-3")} />
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}

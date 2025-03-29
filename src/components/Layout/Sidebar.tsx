
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { HomeIcon, BarChart3, LineChart, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  {
    title: "Dashboard",
    icon: <HomeIcon className="h-5 w-5" />,
    href: "/",
  },
  {
    title: "Estratégias",
    icon: <BarChart3 className="h-5 w-5" />,
    href: "/strategies",
  },
  {
    title: "Operações",
    icon: <LineChart className="h-5 w-5" />,
    href: "/operations",
  },
  {
    title: "Configurações",
    icon: <Settings className="h-5 w-5" />,
    href: "/settings",
  },
];

export function Sidebar() {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    toast({
      title: "Logout realizado",
      description: "Você foi desconectado com sucesso",
    });
    navigate("/login");
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div
      className={cn(
        "fixed top-0 left-0 h-screen bg-card border-r text-card-foreground z-40 transition-all duration-300 ease-in-out",
        isExpanded && !isMobile ? "w-64" : "w-16"
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-14 border-b">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
              <LineChart className="h-5 w-5 text-primary" />
            </div>
            {isExpanded && !isMobile && (
              <span className="text-lg font-bold">TradingAI</span>
            )}
          </Link>
        </div>

        <div className="flex-1 py-4 overflow-y-auto">
          <nav className="px-2 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center px-2 py-2 rounded-md text-sm font-medium transition-colors",
                  location.pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <div className="flex items-center justify-center w-8 h-8">
                  {item.icon}
                </div>
                {isExpanded && !isMobile && (
                  <span className="ml-3">{item.title}</span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-2 border-t">
          <Button
            variant="ghost"
            size="icon"
            className="w-full flex items-center justify-center h-12 rounded-md hover:bg-destructive/10 hover:text-destructive"
            onClick={handleLogout}
            title="Sair"
          >
            <LogOut className="h-5 w-5" />
            {isExpanded && !isMobile && (
              <span className="ml-3">Sair</span>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="mt-2 w-full h-12 rounded-md"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="w-5 h-5 flex items-center justify-center">
              {isExpanded ? "«" : "»"}
            </div>
            {isExpanded && !isMobile && (
              <span className="ml-3">Recolher</span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

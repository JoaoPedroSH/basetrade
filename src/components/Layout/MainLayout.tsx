
import { ReactNode, useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleStorageChange = () => {
      const sidebarState = localStorage.getItem('sidebar:state');
      setIsExpanded(sidebarState === 'true' || sidebarState === null);
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('sidebar:toggle', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('sidebar:toggle', handleStorageChange);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Sidebar />
      <div className={cn(
        "flex-1 transition-all duration-300 overflow-hidden",
        isMobile ? "ml-16" : (isExpanded ? "ml-64" : "ml-16")
      )}>
        <Header />
        <main className="p-4 sm:p-6 max-w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

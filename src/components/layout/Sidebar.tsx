import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Calendar, 
  QrCode, 
  BarChart3, 
  Settings, 
  User,
  Warehouse,
  Clock,
  FileText,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    name: 'Operations',
    href: '/dashboard/operations',
    icon: LayoutDashboard,
    badge: null,
  },
  {
    name: 'Schedule',
    href: '/dashboard/schedule',
    icon: Calendar,
    badge: null,
  },
  {
    name: 'Gate Check-in',
    href: '/dashboard/gate-checkin',
    icon: QrCode,
    badge: null,
  },
  {
    name: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
    badge: null,
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
    badge: null,
  },
];

const secondaryNavigation = [
  {
    name: 'Profile',
    href: '/dashboard/profile',
    icon: User,
  },
  {
    name: 'Help & Support',
    href: '/help',
    icon: FileText,
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <Warehouse className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">DockFlow</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-4 py-4">
            <nav className="space-y-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "dockflow-sidebar-item group",
                      isActive ? "dockflow-sidebar-item-active" : "dockflow-sidebar-item-inactive"
                    )
                  }
                  onClick={onClose}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  <span className="flex-1">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            <Separator className="my-4" />

            {/* Secondary navigation */}
            <nav className="space-y-2">
              {secondaryNavigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "dockflow-sidebar-item group",
                      isActive ? "dockflow-sidebar-item-active" : "dockflow-sidebar-item-inactive"
                    )
                  }
                  onClick={onClose}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  <span className="flex-1">{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </ScrollArea>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  John Doe
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Operations Manager
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Home,
  Bot,
  BookOpen,
  LineChart,
  Target,
  NotebookText,
  Dumbbell,
  Swords,
  Star,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { href: '/', label: 'Panel', icon: Home },
  { href: '/workout-plan', label: 'Plan de Entrenamiento IA', icon: Bot },
  { href: '/exercise-library', label: 'Biblioteca de Ejercicios', icon: BookOpen },
  { href: '/progress', label: 'Progreso', icon: LineChart },
  { href: '/goals', label: 'Metas', icon: Target },
  { href: '/nutrition', label: 'Nutrición', icon: NotebookText },
  { href: '/challenges', label: 'Desafíos', icon: Swords },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2.5">
            <Dumbbell className="size-7 text-primary" />
            <h1 className="text-xl font-bold font-headline">FitPulse</h1>
          </div>
        </SidebarHeader>
        <SidebarMenu className="flex-1">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarFooter className="mt-auto">
            <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname.startsWith('/memberships')}
                        tooltip="Membresías"
                    >
                        <Link href="/memberships">
                            <Star />
                            <span>Membresías</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
          <SidebarTrigger />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

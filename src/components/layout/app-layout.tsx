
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
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/workout-plan', label: 'AI Workout Plan', icon: Bot },
  { href: '/exercise-library', label: 'Exercise Library', icon: BookOpen },
  { href: '/progress', label: 'Progress', icon: LineChart },
  { href: '/goals', label: 'Goals', icon: Target },
  { href: '/nutrition', label: 'Nutrition', icon: NotebookText },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2.5">
            <Dumbbell className="size-7 text-primary" />
            <h1 className="text-xl font-bold font-headline">FitSmart</h1>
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
          <SidebarTrigger />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

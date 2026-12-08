import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Badge, LayoutGrid, NotebookTabs, School, Users } from 'lucide-react';
import AppLogo from './app-logo';

const dashboardNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutGrid,
  },
];

const mainNavItems: NavItem[] = [
  {
    title: 'Kelola Jurusan',
    url: '/majors',
    icon: Badge,
  },
  {
    title: 'Kelola Kelas',
    url: '/school-classes',
    icon: School,
  },
  {
    title: 'Kelola Siswa',
    url: '/students',
    icon: Users,
  },
  {
    title: 'Kelola Jadwal',
    url: '/attendances',
    icon: NotebookTabs,
  },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard" prefetch>
                <AppLogo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain title="Home" items={dashboardNavItems} />
        <NavMain title="Manajemen" items={mainNavItems} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}

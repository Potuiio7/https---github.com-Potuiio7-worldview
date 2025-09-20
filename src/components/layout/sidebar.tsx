
'use client';

import {
  Camera,
  Globe,
  ShoppingCart,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Explore', icon: Globe, tooltip: 'Explore Destinations' },
    { href: '/shop', label: 'Shop', icon: ShoppingBag, tooltip: 'Marketplace' },
    {
      href: '/outfit-generator',
      label: 'Outfit AI',
      icon: Sparkles,
      tooltip: 'AI Outfit Generator',
    },
    {
      href: '/try-on',
      label: 'AR Try-on',
      icon: Camera,
      tooltip: 'Virtual Try-On',
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-semibold text-sidebar-foreground">
              WorldView
            </span>
          </Link>
          <SidebarTrigger className="hidden md:flex" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.tooltip}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/cart'}
              tooltip="Shopping Cart"
            >
              <Link href="/cart">
                <ShoppingCart />
                <span>Cart</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

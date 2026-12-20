'use client';
// The only client boundary in the (app) layout: it owns UI state (sidebar collapsed, mobile sheet open).
// Pages are passed in as children, so they stay server components.
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import ThemeToggle from './ThemeToggle';

const NAV = [
  ['/courses', 'Course catalogue'],
  ['/profile', 'My profile'],
  ['/state-table', 'State table'],
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {NAV.map(([href, label]) => {
        const active = path === href || path.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} onClick={onNavigate} aria-current={active ? 'page' : undefined}
            className={`rounded-md px-3 py-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring ${active ? 'bg-muted font-semibold' : ''}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center gap-2 border-b px-4">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}>
            <Menu aria-hidden />
          </SheetTrigger>
          <SheetContent side="left" className="p-4">
            <SheetTitle>CUI Registration</SheetTitle>
            <NavLinks onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
        <Button variant="ghost" size="icon" className="hidden md:inline-flex" onClick={() => setCollapsed(c => !c)}
          aria-expanded={!collapsed} aria-controls="sidebar" aria-label={collapsed ? 'Show sidebar' : 'Hide sidebar'}>
          {collapsed ? <PanelLeftOpen aria-hidden /> : <PanelLeftClose aria-hidden />}
        </Button>
        <span className="font-semibold">CUI Registration</span>
        <div className="ml-auto"><ThemeToggle /></div>
      </header>
      <div className="flex">
        {!collapsed && (
          <aside id="sidebar" aria-label="Sidebar" className="hidden w-56 shrink-0 border-r p-3 md:block">
            <NavLinks />
          </aside>
        )}
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

import { Slot } from "radix-ui";
import { createContext, use, useId, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Thread } from "./Thread.tsx";

const NavThread = createContext("tapestry-nav");

export interface AppShellProps {
  label: string;
  brand: ReactNode;
  aside?: ReactNode;
  nav: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function AppShell({ label, brand, aside, nav, footer, children }: AppShellProps) {
  const thread = useId();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15.5rem_minmax(0,1fr)]">
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-canvas px-4 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] md:h-dvh md:flex-col md:items-stretch md:gap-5 md:border-r md:border-b-0 md:px-4 md:py-6">
        <div className="mr-auto min-w-0 md:mr-0 md:px-2">{brand}</div>
        {aside}
        <NavThread value={thread}>
          <nav
            aria-label={label}
            className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-surface px-1.5 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:static md:flex-col md:gap-0.5 md:border-0 md:bg-transparent md:p-0"
          >
            {nav}
          </nav>
        </NavThread>
        {footer && <div className="md:mt-auto">{footer}</div>}
      </header>
      <div className="min-w-0 pb-24 md:pb-0">{children}</div>
    </div>
  );
}

export interface NavItemProps {
  icon: ReactNode;
  label: string;
  current?: boolean;
  children: ReactNode;
}

export function NavItem({ icon, label, current = false, children }: NavItemProps) {
  const thread = use(NavThread);
  return (
    <Slot.Root
      aria-current={current ? "page" : undefined}
      className={cn(
        "relative flex min-h-13 flex-1 cursor-pointer flex-col items-center justify-center rounded-md text-[0.72rem] font-semibold text-muted transition-colors duration-150 hover:text-fg md:min-h-11 md:flex-none md:flex-row md:justify-start md:gap-3 md:px-3 md:text-[0.95rem] md:hover:bg-fg/6",
        current && "text-fg md:bg-raised md:hover:bg-raised",
      )}
    >
      <span aria-hidden className="grid w-6 place-items-center text-lg leading-none">
        {icon}
      </span>
      <Slot.Slottable>{children}</Slot.Slottable>
      <span>{label}</span>
      {current && (
        <Thread
          layoutId={thread}
          className="inset-x-[28%] top-0 bottom-auto md:inset-x-auto md:top-2.5 md:bottom-2.5 md:left-0 md:h-auto md:w-(--thread)"
        />
      )}
    </Slot.Root>
  );
}

import { useRef } from "react";

function menuTrigger(item: Element): HTMLElement | null {
  const menu = item.closest("[role=menu]");
  return menu && document.getElementById(menu.getAttribute("aria-labelledby") ?? "");
}

export function useOpenerFocus() {
  const opener = useRef<Element | null>(null);
  return {
    onOpenAutoFocus: () => {
      const focused = document.activeElement;
      opener.current = (focused && menuTrigger(focused)) ?? focused;
    },
    onCloseAutoFocus: (event: Event) => {
      if (!(opener.current instanceof HTMLElement) || !opener.current.isConnected) return;
      event.preventDefault();
      opener.current.focus();
    },
  };
}

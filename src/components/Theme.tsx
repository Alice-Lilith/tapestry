import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { SegmentedControl } from "./SegmentedControl.tsx";

export type ThemeChoice = "system" | "light" | "dark";

const key = "tapestry-theme";

function stored(): ThemeChoice {
  const value = localStorage.getItem(key);
  return value === "light" || value === "dark" ? value : "system";
}

function apply(choice: ThemeChoice) {
  if (choice === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = choice;
}

export function useTheme(): [ThemeChoice, (choice: ThemeChoice) => void] {
  const [choice, setChoice] = useState(stored);
  useEffect(() => {
    apply(choice);
    if (choice === "system") localStorage.removeItem(key);
    else localStorage.setItem(key, choice);
  }, [choice]);
  return [choice, setChoice];
}

export function ThemeSwitch({ className }: { className?: string }) {
  const [choice, setChoice] = useTheme();
  return (
    <SegmentedControl
      label="Theme"
      iconOnly
      value={choice}
      onValueChange={setChoice}
      className={className}
      options={[
        { value: "light", label: "Light", icon: <Sun /> },
        { value: "dark", label: "Dark", icon: <Moon /> },
        { value: "system", label: "Match system", icon: <Monitor /> },
      ]}
    />
  );
}

import {
  BookOpen,
  ChefHat,
  Columns2,
  Monitor,
  Moon,
  Plus,
  Rows3,
  Settings,
  Share,
  Square,
  Sun,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  Alert,
  Ambient,
  Button,
  DropZone,
  EmptyState,
  IconButton,
  PageHeader,
  SegmentedControl,
  Skeleton,
  Slider,
  TapZones,
  Toolbar,
  ToolbarSeparator,
} from "../src/index.ts";

type Theme = "light" | "dark" | "system";

const apps: {
  name: string;
  icon: ReactNode;
  theme: "light" | "dark";
  accent: string;
  onAccent: string;
}[] = [
  { name: "Reader", icon: <BookOpen />, theme: "dark", accent: "#f4f4f7", onAccent: "#08080c" },
  { name: "Recipes", icon: <ChefHat />, theme: "light", accent: "#d9480f", onAccent: "#ffffff" },
  { name: "Budget", icon: <Wallet />, theme: "dark", accent: "#2fbf71", onAccent: "#04140b" },
];

export function Showcase() {
  const [theme, setTheme] = useState<Theme>("system");
  const [dropped, setDropped] = useState<string[]>([]);

  useEffect(() => {
    if (theme === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <DropZone
      label="Drop files to try the drop zone"
      onFiles={(files) => setDropped(files.map((file) => file.name))}
      className="min-h-dvh"
    >
      <Ambient />
      <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-8">
        <PageHeader
          eyebrow="alice-lilith"
          title="Tapestry"
          actions={
            <SegmentedControl
              label="Theme"
              iconOnly
              value={theme}
              onValueChange={setTheme}
              options={[
                { value: "light", label: "Light", icon: <Sun /> },
                { value: "dark", label: "Dark", icon: <Moon /> },
                { value: "system", label: "System", icon: <Monitor /> },
              ]}
            />
          }
        />
        <p className="mt-3 max-w-xl text-muted">
          One set of components, tokens, and motion for every app. Each app picks its own colors and
          layout; the shapes, type, and feel stay the same.
        </p>

        <Section title="Same family, different apps">
          <div className="grid gap-5 md:grid-cols-3">
            {apps.map((app) => (
              <AppPreview key={app.name} {...app} />
            ))}
          </div>
        </Section>

        <Section title="Buttons">
          <Row>
            <Button>
              <Plus /> Primary
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="glass">Glass</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button disabled>Disabled</Button>
          </Row>
          <Row>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <IconButton label="Share" size="sm">
              <Share />
            </IconButton>
            <IconButton label="Settings">
              <Settings />
            </IconButton>
            <IconButton label="Add" variant="primary" size="lg">
              <Plus />
            </IconButton>
          </Row>
        </Section>

        <Section title="Controls">
          <ControlsDemo />
        </Section>

        <Section title="Feedback">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Alert>Imported 3 books into your library.</Alert>
              <Alert tone="danger" icon={<TriangleAlert />}>
                broken.cbz: No pages found in this archive
              </Alert>
              {dropped.length > 0 && <Alert>Dropped {dropped.join(", ")}</Alert>}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="aspect-[2/3]" />
              <Skeleton className="aspect-[2/3]" />
              <Skeleton className="aspect-[2/3]" />
            </div>
          </div>
          <div className="mt-8 rounded-3xl bg-surface/60 py-12 ring-1 ring-line">
            <EmptyState
              icon={<BookOpen />}
              title="Your shelf is empty"
              description="Add some files, or drop them anywhere on this page."
              action={
                <Button>
                  <Plus /> Add files
                </Button>
              }
            />
          </div>
        </Section>
      </div>
    </DropZone>
  );
}

function AppPreview({
  name,
  icon,
  theme,
  accent,
  onAccent,
}: {
  name: string;
  icon: ReactNode;
  theme: "light" | "dark";
  accent: string;
  onAccent: string;
}) {
  const [view, setView] = useState("grid");
  const [amount, setAmount] = useState(40);
  return (
    <div
      data-theme={theme}
      style={{ "--color-accent": accent, "--color-on-accent": onAccent } as CSSProperties}
      className="relative overflow-hidden rounded-3xl bg-canvas p-5 text-fg shadow-2xl shadow-black/20 ring-1 ring-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-accent opacity-25 blur-3xl"
      />
      <div className="relative">
        <PageHeader
          eyebrow={name}
          title="Library"
          className="[&_h1]:text-2xl sm:[&_h1]:text-2xl"
          actions={
            <IconButton label="Add" variant="primary" size="sm">
              <Plus />
            </IconButton>
          }
        />
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="grid aspect-[3/4] place-items-center rounded-xl bg-surface text-subtle ring-1 ring-line [&_svg]:size-6"
            >
              {icon}
            </div>
          ))}
        </div>
        <Slider
          label="Amount"
          value={amount}
          max={100}
          onValueChange={setAmount}
          className="mt-5"
        />
        <div className="mt-4 flex items-center justify-between gap-2">
          <SegmentedControl
            label="View"
            value={view}
            onValueChange={setView}
            options={[
              { value: "grid", label: "Grid" },
              { value: "list", label: "List" },
            ]}
          />
          <Button size="sm" variant="secondary">
            Settings
          </Button>
        </div>
      </div>
    </div>
  );
}

function ControlsDemo() {
  const [layout, setLayout] = useState("single");
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const [page, setPage] = useState(3);
  const [tapped, setTapped] = useState("Tap the left, middle, or right of this panel");
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="relative grid h-40 w-full max-w-md place-items-center rounded-2xl bg-surface text-sm text-muted ring-1 ring-line">
        {tapped}
        <TapZones
          left={{ label: "Previous", onTap: () => setTapped("Previous") }}
          center={{ label: "Toggle controls", onTap: () => setTapped("Toggle controls") }}
          right={{ label: "Next", onTap: () => setTapped("Next") }}
        />
      </div>
      <Row>
        <SegmentedControl
          label="Direction"
          value={direction}
          onValueChange={setDirection}
          options={[
            { value: "ltr", label: "Left to right" },
            { value: "rtl", label: "Right to left" },
          ]}
        />
      </Row>
      <div className="w-full max-w-md">
        <Slider label="Page" value={page} max={11} dir={direction} onValueChange={setPage} />
        <p className="mt-2 text-xs text-subtle">Page {page + 1} of 12</p>
      </div>
      <Toolbar aria-label="Reader controls">
        <SegmentedControl
          label="Layout"
          iconOnly
          value={layout}
          onValueChange={setLayout}
          className="bg-transparent p-0"
          options={[
            { value: "single", label: "Single page", icon: <Square /> },
            { value: "spread", label: "Two-page spread", icon: <Columns2 /> },
            { value: "scroll", label: "Vertical scroll", icon: <Rows3 /> },
          ]}
        />
        <ToolbarSeparator />
        <Button variant="ghost" size="sm">
          Comic
        </Button>
      </Toolbar>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-5 text-sm font-semibold tracking-wide text-subtle uppercase">{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex flex-wrap items-center gap-3">{children}</div>;
}

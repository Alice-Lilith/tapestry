import {
  CalendarDays,
  Columns2,
  Ellipsis,
  NotebookPen,
  Plus,
  Rows3,
  Settings2,
  Square,
  Trash2,
  TriangleAlert,
  Upload,
  Wallet,
} from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Alert,
  AppShell,
  Button,
  CardGrid,
  ChoiceList,
  CodeBlock,
  ConfirmDialog,
  Dialog,
  DropZone,
  EmptyState,
  FilterChips,
  Filmstrip,
  Halftone,
  IconButton,
  Menu,
  NavItem,
  ProgressButton,
  SelectableList,
  TaskList,
  type Task,
  NavList,
  PageHeader,
  Popover,
  Progress,
  RadioCards,
  SearchField,
  SegmentedControl,
  SegmentedProgress,
  Sheet,
  SheetSection,
  Skeleton,
  SketchPad,
  type SketchStroke,
  Slider,
  StepMeter,
  Switch,
  Tabs,
  TapZones,
  TextField,
  ThemeSwitch,
} from "../src/index.ts";

const apps = [
  {
    name: "Reader",
    color: "Lacquer",
    accent: "#b52b27",
    ink: "light-dark(#b52b27, #d0665f)",
    value: 40,
  },
  {
    name: "Recipes",
    color: "Saffron",
    accent: "#9a6410",
    ink: "light-dark(#8a5a0e, #e0a640)",
    value: 65,
  },
  {
    name: "Budget",
    color: "Moss",
    accent: "#3f7a4b",
    ink: "light-dark(#3f7a4b, #7fb88a)",
    value: 25,
  },
  {
    name: "Calendar",
    color: "Indigo",
    accent: "#4c5bd4",
    ink: "light-dark(#4250c2, #8f9af0)",
    value: 80,
  },
];

const swatches = [
  "#c75b39",
  "#d9a441",
  "#4f8a5b",
  "#3a5a8c",
  "#7b4a8f",
  "#c9b79c",
  "#2f6f73",
  "#b52b27",
];

function thumbnail(color: string, wide = false) {
  const width = wide ? 96 : 48;
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="64"><rect width="${width}" height="64" fill="#efe7d8"/><rect x="5" y="6" width="${width - 10}" height="24" fill="${color}"/><rect x="5" y="34" width="${(width - 13) / 2}" height="24" fill="${color}" opacity=".6"/><rect x="${width / 2 + 1.5}" y="34" width="${(width - 13) / 2}" height="24" fill="${color}" opacity=".35"/></svg>`,
  )}`;
}

const halftoneSource = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><defs><linearGradient id="g"><stop offset="0" stop-color="#b52b27"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#3a5a8c"/></linearGradient></defs><rect width="400" height="200" fill="url(#g)"/><circle cx="120" cy="110" r="70" fill="#1d1a16"/><circle cx="300" cy="60" r="40" fill="#f4efe6"/></svg>`,
)}`;

function Section({
  title,
  children,
  note,
}: {
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="font-display text-display-md">{title}</h2>
      {note && <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 ${className}`}
    >
      {children}
    </div>
  );
}

const sections = [
  { key: "prep", label: "Prep", weight: 4 },
  { key: "dough", label: "Dough", weight: 7 },
  { key: "rest", label: "Rest", weight: 2 },
  { key: "bake", label: "Bake", weight: 5 },
  { key: "serve", label: "Serve", weight: 2 },
];

const recipes = [
  {
    id: "shakshuka",
    title: "Shakshuka",
    by: "Breakfast · 30 min",
    kind: "breakfast",
    color: "#b52b27",
  },
  { id: "dal", title: "Tadka dal", by: "Dinner · 40 min", kind: "dinner", color: "#d9a441" },
  {
    id: "focaccia",
    title: "Rosemary focaccia",
    by: "Baking · 3 h",
    kind: "baking",
    color: "#7a8f4a",
  },
  { id: "pho", title: "Chicken pho", by: "Dinner · 2 h", kind: "dinner", color: "#3a5a8c" },
  {
    id: "scones",
    title: "Cheddar scones",
    by: "Baking · 45 min",
    kind: "baking",
    color: "#8a5a2b",
  },
];

const groceries = [
  { id: "eggs", title: "Eggs", detail: "6" },
  { id: "tomatoes", title: "Tomatoes", detail: "4, ripe" },
  { id: "cumin", title: "Cumin", detail: "Already in the pantry", disabled: true },
  { id: "feta", title: "Feta", detail: "200 g" },
  { id: "bread", title: "Crusty bread", detail: "1 loaf" },
];

function FindAndQueue() {
  const [kind, setKind] = useState(["all"]);
  const [diets, setDiets] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [picked, setPicked] = useState<string[]>(["eggs"]);
  const [saving, setSaving] = useState<{ state: Task["state"] | "idle"; progress: number }>({
    state: "idle",
    progress: 0,
  });
  const shown = recipes.filter((recipe) => kind[0] === "all" || recipe.kind === kind[0]);
  function save() {
    setSaving({ state: "running", progress: 0 });
    let progress = 0;
    const tick = setInterval(() => {
      progress += 25;
      setSaving({ state: progress >= 100 ? "done" : "running", progress });
      if (progress >= 100) clearInterval(tick);
    }, 400);
  }
  return (
    <Section
      title="Find, pick, and queue"
      note="Filter chips narrow a list, single or several at a time. A card grid lays out results as a grid or one scrolling row, with placeholders while more load, and loads more only when asked. A selectable list picks rows one by one, by range with shift, or all at once. A task list follows work in the background, and a progress button shows one task's state where it started."
    >
      <div className="flex flex-col gap-4">
        <FilterChips
          label="Kind of recipe"
          single
          value={kind}
          onValueChange={setKind}
          chips={[
            { value: "all", label: "All" },
            { value: "breakfast", label: "Breakfast" },
            { value: "dinner", label: "Dinner" },
            { value: "baking", label: "Baking" },
          ]}
        />
        <FilterChips
          label="Diet"
          value={diets}
          onValueChange={setDiets}
          chips={[
            { value: "vegetarian", label: "Vegetarian", count: 3 },
            { value: "vegan", label: "Vegan", count: 1 },
            { value: "gluten-free", label: "Gluten free", count: 2 },
          ]}
        />
        <CardGrid
          label="Recipes"
          pending={loading ? 3 : 0}
          placeholderClassName="aspect-square"
          more={{
            label: "Load more",
            loading,
            onLoad: () => {
              setLoading(true);
              setTimeout(() => setLoading(false), 1200);
            },
          }}
        >
          {shown.map((recipe) => (
            <div key={recipe.id}>
              <img
                src={thumbnail(recipe.color, true)}
                alt=""
                className="aspect-square w-full rounded-md object-cover"
              />
              <p className="mt-2.5 font-semibold">{recipe.title}</p>
              <p className="text-sm text-muted">{recipe.by}</p>
            </div>
          ))}
        </CardGrid>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <SelectableList
              label="Groceries for shakshuka"
              items={groceries}
              selected={picked}
              onSelectedChange={setPicked}
              actions={
                <Button variant="primary" size="sm" disabled={picked.length === 0}>
                  Add to list
                </Button>
              }
            />
          </Card>
          <Card>
            <TaskList
              label="Imports"
              onCancel={() => undefined}
              onRetry={() => undefined}
              tasks={[
                { id: "a", title: "Grandma's recipe cards.pdf", state: "running", progress: 64 },
                { id: "b", title: "Weeknight dinners.csv", state: "queued" },
                {
                  id: "c",
                  title: "bread-notes.txt",
                  state: "failed",
                  problem: "This file has no recipes in it.",
                },
                { id: "d", title: "Holiday baking.pdf", state: "done", detail: "12 recipes" },
              ]}
            />
            <ProgressButton
              state={saving.state}
              progress={saving.progress}
              working="Saving"
              done="Saved"
              onClick={
                saving.state === "idle" ? save : () => setSaving({ state: "idle", progress: 0 })
              }
              className="self-start"
            >
              Save for offline
            </ProgressButton>
          </Card>
        </div>
      </div>
    </Section>
  );
}

export function Showcase() {
  const [reading, setReading] = useState(0.3);
  const [tab, setTab] = useState<"overview" | "details" | "history">("overview");
  const [range, setRange] = useState<"day" | "week" | "month">("week");
  const [layout, setLayout] = useState<"single" | "spread" | "scroll">("single");
  const [query, setQuery] = useState("");
  const [bucket, setBucket] = useState("");
  const [secret, setSecret] = useState("not-a-real-key");
  const [wide, setWide] = useState(true);
  const [slider, setSlider] = useState(4);
  const [frame, setFrame] = useState(2);
  const [sheet, setSheet] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [tapped, setTapped] = useState("Tap the left, middle, or right of this panel");
  const [dropped, setDropped] = useState<string[]>([]);
  const [sketch, setSketch] = useState<SketchStroke[]>([]);
  const [section, setSection] = useState("today");
  const [chosen, setChosen] = useState<string>();
  const [dialog, setDialog] = useState(false);
  const [dialogStep, setDialogStep] = useState(0);
  const [pace, setPace] = useState<"daily" | "weekly" | "never">("weekly");
  const [reminders, setReminders] = useState(3);

  return (
    <DropZone
      label="Drop files to try the drop zone"
      onFiles={(files) => setDropped(files.map((file) => file.name))}
      className="min-h-dvh"
    >
      <div className="relative isolate overflow-hidden pb-10">
        <Halftone
          src={halftoneSource}
          className="[mask-image:linear-gradient(250deg,black_5%,transparent_55%)]"
        />
        <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
          <PageHeader kicker="Tapestry" title="One voice, many rooms" actions={<ThemeSwitch />} />
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">
            Every app shares the type, the shapes, the motion, and the thread. Each app brings one
            accent and its own layout.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <Section
          title="The thread marks where you are"
          note="One 2px line in the accent color is the family signature. It underlines the selected tab and segment, fills progress, marks the current item, and draws focus."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <Tabs
                label="Example tabs"
                value={tab}
                onValueChange={setTab}
                items={[
                  { value: "overview", label: "Overview" },
                  { value: "details", label: "Details", count: 12 },
                  { value: "history", label: "History", count: 3 },
                ]}
              >
                <p className="pt-4 text-sm text-muted">Showing the {tab} panel.</p>
              </Tabs>
            </Card>
            <Card>
              <SegmentedControl
                label="Range"
                value={range}
                onValueChange={setRange}
                options={[
                  { value: "day", label: "Day" },
                  { value: "week", label: "Week" },
                  { value: "month", label: "Month" },
                ]}
              />
              <SegmentedControl
                label="Layout"
                iconOnly
                value={layout}
                onValueChange={setLayout}
                options={[
                  { value: "single", label: "Single page", icon: <Square /> },
                  { value: "spread", label: "Two-page spread", icon: <Columns2 /> },
                  { value: "scroll", label: "Vertical scroll", icon: <Rows3 /> },
                ]}
              />
            </Card>
            <Card>
              <Progress label="Example progress" value={62} />
              <p className="text-sm text-muted tabular-nums">62%</p>
              <StepMeter
                label="Steps"
                valueText={`Step ${frame + 1} of 8`}
                steps={swatches.map((_, index) => ({
                  state: index < frame ? "done" : index === frame ? "current" : "todo",
                  weight: index === 5 ? 1.6 : 1,
                }))}
              />
              <p className="text-sm text-muted tabular-nums">Step {frame + 1} of 8</p>
            </Card>
            <Card>
              <SegmentedProgress
                label="Chapters"
                valueText={`${Math.round(reading * 100)}%`}
                value={reading}
                onSelect={(index) =>
                  setReading(
                    sections.slice(0, index).reduce((sum, part) => sum + part.weight, 0) / 20,
                  )
                }
                segments={sections}
              />
              <p className="text-sm text-muted tabular-nums">{Math.round(reading * 100)}% read</p>
              <NavList
                label="Sections"
                current={
                  sections.find(
                    (_, index) =>
                      sections.slice(0, index + 1).reduce((sum, part) => sum + part.weight, 0) /
                        20 >
                      reading,
                  )?.key
                }
                onSelect={(key) =>
                  setReading(
                    sections
                      .slice(
                        0,
                        sections.findIndex((part) => part.key === key),
                      )
                      .reduce((sum, part) => sum + part.weight, 0) / 20,
                  )
                }
                items={sections.map((part) => ({
                  key: part.key,
                  label: part.label,
                  detail: `${part.weight} min`,
                }))}
              />
            </Card>
            <Card className="overflow-hidden px-0">
              <Filmstrip
                label="Frames"
                current={[frame]}
                onSelect={setFrame}
                items={swatches.map((color, index) => ({
                  key: color,
                  label: `Frame ${index + 1}`,
                  thumbnail: <img src={thumbnail(color, index === 5)} alt="" height={64} />,
                }))}
              />
            </Card>
          </div>
        </Section>

        <Section
          title="Type: a bookish display face over a quiet interface face"
          note="Fraunces sets titles and Instrument Sans the interface. Japanese text falls through to Shippori Mincho and Zen Kaku Gothic, simplified Chinese to Noto Serif and Sans SC, and traditional Chinese to Noto Serif and Sans TC, loaded only when a page uses them. Mark Chinese text with its lang so it never takes the Japanese faces."
        >
          <p className="font-display text-display-xl">Fraunces for titles</p>
          <p lang="ja" className="mt-4 font-display text-display-lg">
            北斎漫画 初編
          </p>
          <p lang="zh-Hans" className="mt-2 font-display text-display-lg">
            小尼莫梦乡历险记
          </p>
          <p lang="zh-Hant" className="mt-2 font-display text-display-lg">
            狂人日記 · 吶喊
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">
            Instrument Sans carries the interface, with Zen Kaku Gothic for 日本語のラベル. It stays
            clear at small sizes and fits long titles.
          </p>
        </Section>

        <Section title="Controls are soft squares, never pills">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">
              <Plus />
              Primary
            </Button>
            <Button>Secondary</Button>
            <Button variant="quiet">Quiet</Button>
            <Button variant="danger" onClick={() => setConfirm(true)}>
              <Trash2 />
              Remove
            </Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
            <IconButton label="Open settings" variant="secondary" onClick={() => setSheet(true)}>
              <Settings2 />
            </IconButton>
            <Menu
              trigger={
                <IconButton label="More actions" variant="secondary">
                  <Ellipsis />
                </IconButton>
              }
              items={[
                { label: "Restore example", icon: <Upload />, onSelect: () => setRemoved(false) },
                {
                  label: "Remove",
                  icon: <Trash2 />,
                  tone: "danger",
                  onSelect: () => setConfirm(true),
                },
              ]}
            />
          </div>
          <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
            <SearchField
              label="Search"
              placeholder="Search titles"
              value={query}
              onValueChange={setQuery}
            />
            <Switch label="Show wide pages on their own" checked={wide} onCheckedChange={setWide} />
            <Slider
              label="Page"
              value={slider}
              max={11}
              valueText={`${slider + 1} of 12`}
              onValueChange={setSlider}
            />
            <TextField
              label="Bucket"
              placeholder="library"
              hint="Lowercase letters, numbers, and hyphens."
              error={
                /[^a-z0-9-]/.test(bucket)
                  ? "Use only lowercase letters, numbers, and hyphens."
                  : undefined
              }
              value={bucket}
              onValueChange={setBucket}
            />
            <TextField
              label="Secret access key"
              type="password"
              autoComplete="off"
              value={secret}
              onValueChange={setSecret}
            />
          </div>
          {removed && (
            <Alert className="mt-6 max-w-3xl">
              Removed the example item. Restore it from the menu.
            </Alert>
          )}
        </Section>

        <Section
          title="A choice list leads to the next step"
          note="Use it when picking one thing opens what comes next. For a setting that stays on the same screen, use a segmented control."
        >
          <div className="max-w-md">
            <ChoiceList
              label="What to plan"
              onChoose={setChosen}
              choices={[
                {
                  value: "A week of dinners",
                  title: "A week of dinners",
                  description: "Seven recipes and one shopping list.",
                  icon: <NotebookPen />,
                },
                {
                  value: "A trip",
                  title: "A trip",
                  description: "Days, places, and who is coming.",
                  icon: <CalendarDays />,
                },
                { value: "A budget", title: "A budget", icon: <Wallet /> },
              ]}
            />
            {chosen && <p className="mt-3 text-sm text-muted">Chose: {chosen}</p>}
          </div>
        </Section>

        <Section
          title="Radio cards hold a setting that needs a sentence"
          note="Use them when each option needs explaining. The chosen card can open a detail of its own, such as a slider. For short labels that explain themselves, use a segmented control."
        >
          <div className="max-w-md">
            <RadioCards
              label="How often to remind"
              value={pace}
              onValueChange={setPace}
              options={[
                {
                  value: "daily",
                  title: "Every day",
                  description: "One reminder each morning.",
                },
                {
                  value: "weekly",
                  title: "Once a week",
                  description: "A summary on Monday, with what is left from last week.",
                  detail: (
                    <Slider
                      label="Items in the summary"
                      min={1}
                      max={10}
                      value={reminders}
                      valueText={`${reminders}`}
                      onValueChange={setReminders}
                    />
                  ),
                },
                { value: "never", title: "Never" },
              ]}
            />
          </div>
        </Section>

        <Section
          title="A dialog walks through a few steps"
          note="Use it for a task with a start and an end, such as setting something up. It can show a back button between steps. For settings that stay open beside the page, use a sheet."
        >
          <Button
            onClick={() => {
              setDialogStep(0);
              setDialog(true);
            }}
          >
            Open the dialog
          </Button>
          <Dialog
            open={dialog}
            onOpenChange={setDialog}
            title={dialogStep === 0 ? "Plan something" : chosen}
            description={
              dialogStep === 0
                ? "Pick what to plan. You can change it later."
                : "This is the second step. The arrow goes back to the first."
            }
            onBack={dialogStep === 1 ? () => setDialogStep(0) : undefined}
          >
            {dialogStep === 0 ? (
              <ChoiceList
                label="What to plan"
                onChoose={(value) => {
                  setChosen(value);
                  setDialogStep(1);
                }}
                choices={[
                  {
                    value: "A week of dinners",
                    title: "A week of dinners",
                    description: "Seven recipes and one shopping list.",
                    icon: <NotebookPen />,
                  },
                  {
                    value: "A trip",
                    title: "A trip",
                    description: "Days, places, and who is coming.",
                    icon: <CalendarDays />,
                  },
                ]}
              />
            ) : (
              <Button variant="primary" onClick={() => setDialog(false)}>
                Done
              </Button>
            )}
          </Dialog>
        </Section>

        <Section title="Feedback and empty states">
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-3">
              <Alert>Imported 3 books into your library.</Alert>
              <Alert tone="danger" icon={<TriangleAlert />}>
                broken.cbz: No pages found in this archive
              </Alert>
              {dropped.length > 0 && <Alert>Dropped {dropped.join(", ")}</Alert>}
              <div className="relative grid h-36 place-items-center rounded-lg border border-line bg-surface text-sm text-muted">
                {tapped}
                <TapZones
                  left={{ label: "Left", onTap: () => setTapped("Left zone") }}
                  center={{ label: "Middle", onTap: () => setTapped("Middle zone") }}
                  right={{ label: "Right", onTap: () => setTapped("Right zone") }}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="aspect-[2/3]" />
              <Skeleton className="aspect-[2/3]" />
              <Skeleton className="aspect-[2/3]" />
            </div>
          </div>
          <Card className="mt-4 py-14">
            <EmptyState
              icon={<Upload />}
              title="Nothing here yet"
              description="Add some files, or drop them anywhere on this page."
              action={<Button variant="primary">Add files</Button>}
            />
          </Card>
          <CodeBlock
            className="mt-4 max-w-xl"
            code={"git clone https://github.com/Alice-Lilith/tapestry\ncd tapestry\nmake dev"}
          />
        </Section>

        <FindAndQueue />

        <Section
          title="Notes, drawing, and app navigation"
          note="A popover opens from any inline word or value. The sketch pad records strokes from a mouse, finger, or pencil over whatever guide sits behind it. The app shell puts navigation in a side rail on wide screens and a bottom bar on phones."
        >
          <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <Card>
              <p className="leading-loose">
                Tap{" "}
                <Popover
                  trigger="this word"
                  triggerClassName="underline decoration-accent decoration-2 underline-offset-4"
                >
                  <p className="font-display text-display-sm">A popover</p>
                  <p className="text-sm text-muted">It closes on Escape or a click outside.</p>
                </Popover>{" "}
                to open a note beside it.
              </p>
              <div className="max-w-64">
                <SketchPad label="Sketch pad" strokes={sketch} onStrokesChange={setSketch}>
                  <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" />
                  <span className="absolute inset-y-0 left-1/2 border-l border-dashed border-line" />
                </SketchPad>
              </div>
              <Button
                size="sm"
                variant="quiet"
                className="self-start"
                onClick={() => setSketch([])}
              >
                Clear sketch
              </Button>
            </Card>
            <div className="h-80 overflow-hidden rounded-lg border border-line [transform:translateZ(0)]">
              <AppShell
                label="Sections"
                brand={<span className="font-display text-display-sm">App</span>}
                nav={["today", "notes", "settings"].map((item, index) => (
                  <NavItem
                    key={item}
                    icon={["今", "記", "設"][index]}
                    label={item[0]!.toUpperCase() + item.slice(1)}
                    current={section === item}
                  >
                    <button type="button" aria-label={item} onClick={() => setSection(item)} />
                  </NavItem>
                ))}
              >
                <p className="p-6 text-muted">Showing {section}.</p>
              </AppShell>
            </div>
          </div>
        </Section>

        <Section
          title="Same family, different apps"
          note="The same pieces in four accents. Only the accent tokens change; the content is placeholder text."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apps.map((app) => (
              <div
                key={app.name}
                style={
                  { "--color-accent": app.accent, "--color-accent-ink": app.ink } as CSSProperties
                }
              >
                <Card>
                  <p className="text-sm font-semibold text-accent-ink">{app.name}</p>
                  <p className="font-display text-display-sm">{app.color}</p>
                  <Progress label={`${app.name} progress`} value={app.value} />
                  <Button variant="primary" className="self-start">
                    Primary
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <Sheet title="Settings" open={sheet} onOpenChange={setSheet}>
        <SheetSection label="Layout">
          <SegmentedControl
            label="Layout"
            stretch
            value={layout}
            onValueChange={setLayout}
            options={[
              { value: "single", label: "Single" },
              { value: "spread", label: "Spread" },
              { value: "scroll", label: "Scroll" },
            ]}
          />
        </SheetSection>
        <Switch label="Show wide pages on their own" checked={wide} onCheckedChange={setWide} />
      </Sheet>

      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        tone="danger"
        title="Remove this item?"
        description="This removes the example item from the showcase."
        confirmLabel="Remove"
        onConfirm={() => setRemoved(true)}
      />
    </DropZone>
  );
}

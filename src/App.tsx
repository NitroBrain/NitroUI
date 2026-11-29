import { useState } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Banner,
  BottomNavbar,
  Breadcrumbs,
  Button,
  Card,
  Carousel,
  Chip,
  Divider,
  Drawer,
  EmptyState,
  IconButton,
  Input,
  KeyValueList,
  ListGroup,
  Modal,
  Navbar,
  NumberTicker,
  Pagination,
  Panel,
  ProgressBar,
  SegmentedControl,
  Select,
  Sidebar,
  SimpleTable,
  Skeleton,
  SpeedDial,
  StatusDot,
  Stepper,
  Switch,
  Tabs,
  Timeline,
  Tooltip,
  Kbd,
  Checkbox,
  Radio,
  RadioGroup,
  Textarea,
  Form,
  FormGroup,
  FormLabel,
  FormDescription,
  FormActions,
  ToastProvider,
  useToast,
  Popover,
  Combobox,
  DataTable,
  DatePicker,
  TagInput,
  Slider,
  ThemeToggle,
} from "./components";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  Download,
  FileText,
  Home,
  LayoutGrid,
  Lightbulb,
  Mail,
  MessageCircle,
  Plus,
  Rocket,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Zap,
  Play,
  Layers,
  Keyboard,
  Menu,
  Type,
  Palette,
  MousePointerClick,
  ClipboardList,
  PanelsTopLeft,
  ChevronDown,
  Table,
  SquareStack,
  MessageSquare,
  ListCollapse,
  UserCircle,
  Loader,
  Activity,
  ChartNoAxesCombined,
  Plug,
  Code,
  Webhook,
  ShieldCheck,
  Database,
  Gauge,
  ScrollText,
  Bug,
  User,
  Users,
  CreditCard,
  Lock,
  SlidersHorizontal,
  CircleHelp,
  PanelLeft,
} from "lucide-react";
import PostCard from "./components/PostCard/PostCard";

import { Github, Twitter } from "lucide-react";
import Footer from "./components/Footer/Footer";
import CodeSnippet from "./components/CodeSnippet/CodeSnippet";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Components", href: "/components" },
      { label: "Documentation", href: "/docs" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "GitHub", href: "https://github.com", external: true },
      { label: "Examples", href: "/examples" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

const navItems = [
  { id: "overview", label: "Overview", href: "#overview", icon: Home },
  { id: "layout", label: "Layout", href: "#layout", icon: LayoutGrid },
  { id: "inputs", label: "Inputs", href: "#inputs", icon: Search },
  { id: "feedback", label: "Feedback", href: "#feedback", icon: Bell },
];

const sidebarSections = [
  {
    title: "Getting Started",
    items: [
      { id: "overview", label: "Overview", icon: Home },
      { id: "layout", label: "Layout", icon: LayoutGrid },
      {
        id: "system",
        label: "System",
        icon: Layers,
        children: [
          { id: "inputs", label: "Inputs", icon: Search },
          { id: "feedback", label: "Feedback", icon: Bell },
          { id: "navigation", label: "Navigation", icon: Menu },
          { id: "typography", label: "Typography", icon: Type },
          { id: "colors", label: "Colors", icon: Palette },
        ],
      },
      { id: "installation", label: "Installation", icon: Download },
      { id: "quick-start", label: "Quick Start Guide", icon: Rocket },
    ],
  },
  {
    title: "Components",
    items: [
      { id: "buttons", label: "Buttons", icon: MousePointerClick },
      { id: "forms", label: "Form Elements", icon: ClipboardList },
      { id: "dialogs", label: "Dialogs & Modals", icon: PanelsTopLeft },
      { id: "dropdowns", label: "Dropdowns", icon: ChevronDown },
      { id: "tables", label: "Data Tables", icon: Table },
      { id: "cards", label: "Cards", icon: SquareStack },
      { id: "tooltips", label: "Tooltips", icon: MessageSquare },
      { id: "accordions", label: "Accordions", icon: ListCollapse },
      { id: "avatars", label: "Avatars", icon: UserCircle },
      { id: "skeletons", label: "Skeleton Loaders", icon: Loader },
    ],
  },
  {
    title: "Utilities",
    items: [
      { id: "docs", label: "Documentation", icon: FileText, badge: 12 },
      { id: "support", label: "Support", icon: MessageCircle },
      { id: "settings", label: "Settings", icon: Settings },
      { id: "notifications", label: "Notifications", icon: Bell, badge: 99 },
      { id: "activity", label: "Activity Log", icon: Activity },
      { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined },
      { id: "integrations", label: "Integrations", icon: Plug },
    ],
  },
  {
    title: "Development",
    items: [
      { id: "api", label: "API Reference", icon: Code },
      { id: "webhooks", label: "Webhooks", icon: Webhook },
      { id: "authentication", label: "Authentication", icon: ShieldCheck },
      { id: "database", label: "Database", icon: Database },
      { id: "performance", label: "Performance Monitoring", icon: Gauge },
      { id: "logs", label: "System Logs", icon: ScrollText },
      { id: "debugging", label: "Debugging Tools", icon: Bug },
    ],
  },
  {
    title: "Account",
    items: [
      { id: "profile", label: "My Profile", icon: User },
      { id: "team", label: "Team Management", icon: Users },
      { id: "billing", label: "Billing & Subscription", icon: CreditCard },
      { id: "security", label: "Security & Privacy", icon: Lock },
      { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
      { id: "help", label: "Help Center", icon: CircleHelp },
    ],
  },
];

const bottomNavItems = [
  { id: "overview", label: "Home", icon: <Home className="h-5 w-5" />, href: "#overview" },
  { id: "layout", label: "Layout", icon: <LayoutGrid className="h-5 w-5" />, href: "#layout" },
  { id: "inputs", label: "Inputs", icon: <Search className="h-5 w-5" />, href: "#inputs" },
  { id: "feedback", label: "Feedback", icon: <Bell className="h-5 w-5" />, href: "#feedback", badge: 3 },
];

const tableColumns = [
  { key: "name", header: "Component" },
  { key: "status", header: "Status" },
  { key: "variant", header: "Variant" },
  { key: "notes", header: "Notes" },
] as const;

type DemoRow = {
  id: string;
  name: string;
  status: string;
  variant: string;
  notes: string;
};

type NewComponentRow = Record<string, unknown> & {
  id: string;
  component: string;
  status: string;
  usage: string;
};

const tableRows: DemoRow[] = [
  {
    id: "button",
    name: "Button",
    status: "Ready",
    variant: "Primary",
    notes: "Filled and outlined",
  },
  { id: "tabs", name: "Tabs", status: "Ready", variant: "Primary", notes: "Vertical nav rail" },
  { id: "modal", name: "Modal", status: "Ready", variant: "Controlled", notes: "Escape closes" },
];

const newComponentRows: NewComponentRow[] = [
  { id: "forms", component: "Form primitives", status: "Ready", usage: "Validation layouts" },
  { id: "data", component: "DataTable", status: "Ready", usage: "Search and sorting" },
  { id: "feedback", component: "Toast", status: "Ready", usage: "Action feedback" },
];
const cards = [
  <Card
    key="card-1"
    title="Launch checklist"
    eyebrow="Release · 4 tasks"
    icon={<Rocket />}
    description="Everything you need to prepare your next release."
    buttonLabel="Open checklist"
    imageUrl="/user.jpg"
  />,

  <Card
    key="card-2"
    title="Glass workspace"
    eyebrow="Surface"
    icon={<Layers />}
    description="A translucent surface with subtle depth and backdrop blur."
    variant="glass"
    buttonLabel="Explore"
  />,

  <Card
    key="card-3"
    title="Release notes"
    eyebrow="v1.0 · Changelog"
    icon={<ScrollText />}
    description="Review the latest changes, improvements, and fixes."
    variant="outlined"
    orientation="horizontal"
    buttonLabel="Read notes"
  />,

  <Card
    key="card-4"
    title="Minimal documentation"
    eyebrow="Docs"
    icon={<FileText />}
    description="A quiet card style designed for content-heavy interfaces."
    variant="minimal"
    buttonLabel="View docs"
  />,

  <Card
    key="card-5"
    title="Dark workspace"
    eyebrow="Workspace"
    icon={<Gauge />}
    description="A high-contrast surface for focused actions and important content."
    variant="gradient"
    buttonLabel="Open workspace"
  />,
];

function ToastDemoButton() {
  const { toast } = useToast();

  return (
    <Button
      size="sm"
      onClick={() =>
        toast({
          title: "Changes saved",
          description: "The new component primitives are wired into the showcase.",
          variant: "success",
        })
      }
    >
      Show toast
    </Button>
  );
}

export default function App() {
  const [searchValue, setSearchValue] = useState("Component atlas");
  const [passwordValue, setPasswordValue] = useState("nitro-ui");
  const [textValue, setTextValue] = useState("Ship polished UI faster");
  const [activeSegment, setActiveSegment] = useState("week");
  const [switchOn, setSwitchOn] = useState(true);
  const [currentPage, setCurrentPage] = useState(2);
  const [activeStep, setActiveStep] = useState(1);
  const [activeListItem, setActiveListItem] = useState("alpha");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedSidebarItem, setSelectedSidebarItem] = useState("overview");
  const [selectedBottomItem, setSelectedBottomItem] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [tagValues, setTagValues] = useState(["Design", "Motion", "Systems"]);
  const [latestAction, setLatestAction] = useState("No quick action used yet");
  const [checkboxOn, setCheckboxOn] = useState(true);
  const [radioValue, setRadioValue] = useState("balanced");
  const [comboValue, setComboValue] = useState<string | null>("pro");
  const [dateValue, setDateValue] = useState<Date | null>(null);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [inputTags, setInputTags] = useState([
    { id: "design", label: "Design" },
    { id: "systems", label: "Systems" },
  ]);
  const [sliderValue, setSliderValue] = useState(68);

  const handleRemoveTag = (label: string) => {
    setTagValues((current) => current.filter((tag) => tag !== label));
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-canvas bg-[radial-gradient(60%_40%_at_20%_0%,rgb(var(--nb-help)/calc(0.08*var(--nb-glow))),transparent),radial-gradient(50%_35%_at_85%_0%,rgb(var(--nb-info)/calc(0.07*var(--nb-glow))),transparent)] text-fg">
        <Navbar
          sticky
          surface="glass"
          startSlot={
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="-ml-2 order-first inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] text-fg-muted transition-colors hover:bg-overlay/[0.06] hover:text-fg lg:hidden"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          }
          logo={
            <span className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-fg">
              <Sparkles className="h-4 w-4" />
              NitroUI
            </span>
          }
          items={navItems}
          activeItemId={selectedSidebarItem}
          onItemClick={(item) => setSelectedSidebarItem(item.id)}
          search
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          searchPlaceholder="Search the showcase"
          userMenu={
            <div className="flex h-10 items-center gap-2 rounded-xl border border-line bg-inset pl-1.5 pr-3 text-[13px] text-fg-muted shadow-highlight">
              <Avatar name="Nitro Brain" size="sm" className="!h-7 !w-7 !rounded-lg text-[10px]" />
              <span className="hidden sm:inline">Preview mode</span>
            </div>
          }
          endSlot={
            <div className="flex items-center gap-2">
              <ThemeToggle size="md" />
              <Button size="md" appearance="outlined" variant="primary">
                View docs
              </Button>
            </div>
          }
        />

        <main
          className={`mx-auto grid grid-cols-[minmax(0,1fr)] px-4 py-6 pb-28 gap-6 transition-[grid-template-columns] duration-[350ms] ease-smooth ${sidebarCollapsed
            ? "lg:grid-cols-[68px_minmax(0,1fr)]"
            : "lg:grid-cols-[272px_minmax(0,1fr)]"
            } lg:px-6`}
        >
          <aside className="hidden lg:sticky lg:top-[84px] lg:block lg:h-[calc(100vh-100px)] lg:self-start">
            <Sidebar
              sections={sidebarSections}
              sticky
              collapsed={sidebarCollapsed}
              onCollapseChange={setSidebarCollapsed}
              mobileOpen={sidebarOpen}
              onMobileOpenChange={setSidebarOpen}
              mobileBar={false}
              activeItemId={selectedSidebarItem}
              onItemSelect={setSelectedSidebarItem}
              logo={
                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-b from-primary-hi to-primary text-primary-fg">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <span className="text-[17px] font-medium tracking-tight text-fg">Nitro UI</span>
                </div>
              }
              className="rounded-2xl border border-line"
            />
          </aside>

          <div className="space-y-6">
            <section id="overview" className="ui-surface overflow-hidden p-6 xl:p-8">
              <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
                <div className="space-y-5">
                  <div className="ui-caption inline-flex items-center gap-2 rounded-full border border-line-strong bg-overlay/[0.03] px-3 py-1 text-fg-muted">
                    <Zap className="h-3.5 w-3.5" />
                    Complete component showcase
                  </div>
                  <h1 className="max-w-2xl text-4xl font-medium tracking-tighter text-fg sm:text-5xl">
                    A single page that calls every exported component.
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-fg-muted">
                    This demo is organized like a product surface: navigation on the left, controls
                    in the middle, and responsive feedback patterns below. It exercises the full
                    library without turning into a blank catalog.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="primary">Atlas mode</Badge>
                    <Badge variant="info">Responsive</Badge>
                    <Badge variant="success">Type-safe</Badge>
                    <Badge variant="warning">Interactive</Badge>
                  </div>

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-3">
                    <NumberTicker value={18240} label="UI calls" prefix="+" />
                    <NumberTicker value={96} label="Variants explored" suffix="%" />
                    <NumberTicker value={24} label="Component groups" />
                  </div>
                </div>

                <Panel title="Quick state" description="Live values that feed the showcase.">
                  <div className="space-y-4">
                    <StatusDot variant="online" label="Showcase active" />
                    <Breadcrumbs
                      items={[
                        { label: "Home", href: "#overview" },
                        { label: "Library", href: "#layout" },
                        { label: "Atlas" },
                      ]}
                    />
                    <KeyValueList
                      items={[
                        { key: "Search", value: searchValue },
                        { key: "Segment", value: activeSegment },
                        { key: "Switch", value: switchOn ? "Enabled" : "Disabled" },
                        { key: "Last action", value: latestAction },
                      ]}
                    />
                  </div>
                </Panel>
              </div>
            </section>

            <section id="layout" className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
              <Panel
                title="Navigation systems"
                description="Navbar, breadcrumbs, sidebar, bottom bar, tabs, and segmented controls."
              >
                <div className="space-y-6">
                  <SegmentedControl
                    items={[
                      { id: "day", label: "Day" },
                      { id: "week", label: "Week" },
                      { id: "month", label: "Month" },
                    ]}
                    value={activeSegment}
                    onChange={setActiveSegment}
                  />

                  <Tabs
                    items={[
                      {
                        id: "summary",
                        label: "Summary",
                        icon: Sparkles,
                        content: (
                          <div className="space-y-3">
                            <p className="text-sm text-fg-muted">
                              Tabs can switch between any JSX content, not just text.
                            </p>
                            <ProgressBar value={72} variant="primary" />
                            <div className="flex flex-wrap gap-2">
                              <Chip label="Overview" />
                              <Chip label="Systems" />
                              <Chip label="Motion" />
                            </div>
                          </div>
                        ),
                      },
                      {
                        id: "metrics",
                        label: "Metrics",
                        icon: BarChart3,
                        content: (
                          <div className="space-y-3">
                            <KeyValueList
                              items={[
                                { key: "Render path", value: "Client" },
                                { key: "Latency", value: "12 ms" },
                                { key: "Coverage", value: "Full" },
                              ]}
                            />
                          </div>
                        ),
                      },
                      {
                        id: "notes",
                        label: "Notes",
                        icon: FileText,
                        content: <Timeline items={timelineItems} />,
                      },
                    ]}
                    variant="primary"
                  />

                  <CodeSnippet language="typescript" code=" import { useState } from 'react'; " />
                  <CodeSnippet
                    language="javascript"
                    code={` useEffect(() => {
    let cancelled = false;

    codeToTokens(code, {
      lang: language,
      theme: "light-plus",
    }).then((result) => {
      if (!cancelled) {
        setTokens(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [code, language]); `}
                  />
                </div>
              </Panel>

              <Panel
                title="Structure and presentation"
                description="Breadcrumbs, cards, panels, avatars, badges, divider, and status indicators."
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Avatar name="Ada Lovelace" size="lg" />
                    <Avatar name="Grace Hopper" shape="rounded" />
                    <Avatar name="Alan Turing" shape="square" />
                    <StatusDot variant="busy" label="Busy" />
                    <StatusDot variant="away" label="Away" />
                    <StatusDot variant="offline" label="Offline" />
                  </div>

                  <Divider label="Content cards" />

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
                    {cards.map((card) => card)}
                  </div>

                  <Banner
                    title="Banner message"
                    description="Use this for a high-visibility notice or promotional callout."
                    variant="info"
                    action={<Button size="sm">Action</Button>}
                  />
                </div>
              </Panel>
            </section>

            <section
              id="inputs"
              className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
            >
              <Panel
                title="Inputs and controls"
                description="Buttons, icon buttons, inputs, select, switch, tooltips, pagination, and progress."
              >
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-3">
                    <Button>Primary button</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="success">Success</Button>
                    <Button variant="warning" appearance="outlined">
                      Outlined
                    </Button>
                    <Button loading variant="info">
                      Loading
                    </Button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Tooltip content="Create new item">
                      <IconButton
                        icon={<Plus className="h-4 w-4" />}
                        label="Create item"
                        variant="primary"
                      />
                    </Tooltip>
                    <IconButton icon={<Download className="h-4 w-4" />} label="Download" />
                    <IconButton
                      icon={<Trash2 className="h-4 w-4" />}
                      label="Delete"
                      variant="danger"
                    />
                    <Button
                      variant="primary"
                      appearance="outlined"
                      className="inline-flex items-center gap-2"
                    >
                      <Play className="h-4 w-4" />
                      Play demo
                    </Button>
                  </div>

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
                    <Input
                      label="Search"
                      type="search"
                      value={searchValue}
                      onChange={(event) => setSearchValue(event.target.value)}
                      placeholder="Search the library"
                      clearable
                    />
                    <Input
                      label="Password"
                      type="password"
                      value={passwordValue}
                      onChange={(event) => setPasswordValue(event.target.value)}
                      placeholder="Type a secret"
                    />
                    <Input
                      label="Text"
                      value={textValue}
                      onChange={(event) => setTextValue(event.target.value)}
                      placeholder="Describe the experience"
                      variant="filled"
                    />
                  </div>

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
                    <Select
                      options={[
                        { id: "starter", label: "Starter" },
                        { id: "pro", label: "Pro" },
                        { id: "enterprise", label: "Enterprise" },
                      ]}
                      defaultOptionId="pro"
                    />
                    <div className="rounded-2xl border border-line/80 bg-surface p-4 shadow-sm shadow-black/20">
                      <Switch label="Feature flag" checked={switchOn} onChange={setSwitchOn} />
                      <div className="mt-3">
                        <ProgressBar
                          value={switchOn ? 84 : 36}
                          variant={switchOn ? "success" : "warning"}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={5}
                      onPageChange={setCurrentPage}
                    />
                    <div className="text-sm text-fg-muted">
                      Page {currentPage} of 5 in the demo pager.
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel
                title="Micro interactions"
                description="Chips, divider, skeleton, tooltip, and quick notes."
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {tagValues.map((tag) => (
                      <Chip key={tag} label={tag} onRemove={() => handleRemoveTag(tag)} />
                    ))}
                  </div>

                  <Divider label="Loading states" />

                  <div className="space-y-3">
                    <Skeleton />
                    <Skeleton variant="circle" />
                    <Skeleton variant="block" />
                  </div>

                  <div className="flex items-center gap-3">
                    <Tooltip content="Helpful hint">
                      <Button appearance="outlined" variant="help">
                        Hover me
                      </Button>
                    </Tooltip>
                    <StatusDot variant="online" label="Live" />
                  </div>
                </div>
              </Panel>
            </section>

            <section id="new-components" className="space-y-6">
              <Panel
                title="New v1 primitives"
                description="Form, data, feedback, and selection components wired as real controlled examples."
              >
                <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
                  <Form className="space-y-4">
                    <FormGroup>
                      <FormLabel required>Workspace settings</FormLabel>
                      <FormDescription>These controls share the same form surface.</FormDescription>
                      <Checkbox
                        label="Enable notifications"
                        description="Receive updates about this workspace."
                        checked={checkboxOn}
                        onChange={setCheckboxOn}
                      />
                      <RadioGroup
                        name="density"
                        label="Density"
                        value={radioValue}
                        onChange={setRadioValue}
                        orientation="horizontal"
                      >
                        <Radio value="compact" label="Compact" />
                        <Radio value="balanced" label="Balanced" />
                        <Radio value="comfortable" label="Comfortable" />
                      </RadioGroup>
                      <Textarea
                        label="Notes"
                        value={textValue}
                        onChange={(event) => setTextValue(event.target.value)}
                        showCount
                        maxLength={80}
                        resize="vertical"
                      />
                    </FormGroup>
                    <FormActions align="left">
                      <ToastDemoButton />
                      <Popover>
                        <Popover.Trigger>
                          <Button type="button" size="sm" appearance="outlined">
                            Preview settings
                          </Button>
                        </Popover.Trigger>
                        <Popover.Content>
                          <div className="space-y-1 px-2 py-2 text-xs text-fg-muted">
                            <p className="font-medium text-fg">Live preview</p>
                            <p>{checkboxOn ? "Notifications on" : "Notifications off"}</p>
                            <p>{radioValue} density</p>
                          </div>
                        </Popover.Content>
                      </Popover>
                    </FormActions>
                  </Form>

                  <div className="space-y-4">
                    <Combobox
                      label="Plan"
                      options={[
                        { value: "starter", label: "Starter", description: "For small projects" },
                        { value: "pro", label: "Pro", description: "For growing teams" },
                        {
                          value: "enterprise",
                          label: "Enterprise",
                          description: "For larger organizations",
                        },
                      ]}
                      value={comboValue}
                      onChange={setComboValue}
                    />
                    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
                      <DatePicker
                        label="Launch date"
                        value={dateValue}
                        onChange={(value) => setDateValue(value as Date | null)}
                      />
                      <DatePicker
                        label="Review window"
                        mode="range"
                        value={dateRange}
                        onChange={(value) => setDateRange(value as [Date | null, Date | null])}
                      />
                    </div>
                    <TagInput label="Tags" value={inputTags} onChange={setInputTags} maxTags={5} />
                    <Slider
                      label="Rollout percentage"
                      value={sliderValue}
                      onChange={(value) => setSliderValue(value as number)}
                      showValue
                      formatValue={(value) => `${value}%`}
                      marks={[
                        { value: 0, label: "0" },
                        { value: 50, label: "50" },
                        { value: 100, label: "100" },
                      ]}
                    />
                  </div>
                </div>
              </Panel>

              <Panel
                title="DataTable"
                description="Search, sort, select, and paginate structured data."
              >
                <DataTable
                  columns={[
                    { key: "component", header: "Component", sortable: true },
                    { key: "status", header: "Status", sortable: true },
                    { key: "usage", header: "Usage" },
                  ]}
                  data={newComponentRows}
                  rowKey="id"
                  searchable
                  pagination={false}
                  selectable
                />
              </Panel>
            </section>

            <section id="feedback" className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
              <Panel
                title="Feedback and content"
                description="Alerts, banners, empty states, cards, table, list groups, stepper, accordion, carousel, drawer, speed dial, and modal."
              >
                <div className="space-y-5">
                  <Alert variant="warning" title="Heads up">
                    Alerts are good for immediate feedback and urgent guidance.
                  </Alert>
                  <Alert variant="success" styleType="outlined" title="Success state">
                    The surface styles still keep the message readable.
                  </Alert>

                  <EmptyState
                    title="Nothing selected"
                    description="Show an empty state when a filter, folder, or dataset has no results."
                    icon={<Lightbulb className="h-7 w-7" />}
                    action={<Button>Reset filters</Button>}
                  />

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
                    <Panel
                      title="List group"
                      description="Interactive rows with an active selection."
                    >
                      <ListGroup
                        items={[
                          { id: "alpha", label: "Alpha lane", description: "Primary path" },
                          { id: "beta", label: "Beta lane", description: "Experiments" },
                          { id: "gamma", label: "Gamma lane", description: "Archived" },
                        ]}
                        activeId={activeListItem}
                        onSelect={setActiveListItem}
                      />
                    </Panel>

                    <Panel
                      title="Stepper"
                      description="Useful for setup flows and multi-stage work."
                    >
                      <Stepper
                        items={[
                          { id: "plan", label: "Plan" },
                          { id: "build", label: "Build" },
                          { id: "ship", label: "Ship" },
                        ]}
                        activeStep={activeStep}
                      />
                      <div className="mt-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          appearance="outlined"
                          onClick={() => setActiveStep((value) => Math.max(0, value - 1))}
                        >
                          Back
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => setActiveStep((value) => Math.min(2, value + 1))}
                        >
                          Next
                        </Button>
                      </div>
                    </Panel>
                  </div>
                </div>
              </Panel>

              <div className="space-y-6">
                <Panel
                  title="Data views"
                  description="Timeline, key value list, and table components."
                >
                  <div className="space-y-5">
                    <Timeline items={timelineItems} />
                    <SimpleTable
                      columns={tableColumns as unknown as Array<(typeof tableColumns)[number]>}
                      rows={tableRows}
                    />
                  </div>
                </Panel>

                <Panel
                  title="Card carousel"
                  description="A compact slider for stitched content blocks."
                >
                  <Carousel items={carouselSlides} />
                </Panel>

                <Panel
                  title="Popover and drawers"
                  description="Use the built-in drawer and a separate modal trigger."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Drawer>
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium tracking-tight text-fg">
                          Drawer content
                        </h3>
                        <p className="text-sm text-fg-muted">
                          This drawer opens from the built-in trigger and closes when you click
                          outside it.
                        </p>
                        <Button size="sm">Inside drawer</Button>
                      </div>
                    </Drawer>

                    <Button onClick={() => setModalOpen(true)}>Open modal</Button>

                    <SpeedDial
                      direction="up"
                      actions={[
                        {
                          id: "refresh",
                          label: "Refresh",
                          icon: ArrowRight,
                          onClick: () => setLatestAction("Refreshed state"),
                        },
                        {
                          id: "save",
                          label: "Save",
                          icon: Check,
                          onClick: () => setLatestAction("Saved changes"),
                        },
                        {
                          id: "mail",
                          label: "Mail",
                          icon: Mail,
                          onClick: () => setLatestAction("Queued a message"),
                        },
                      ]}
                    />
                  </div>
                </Panel>
              </div>
            </section>

            <section id="kbd" className="space-y-6">
              <Panel
                title="Keyboard Shortcuts (Kbd)"
                description="Visual keycap indicators for hotkeys, key combinations, and system shortcuts."
              >
                <div className="space-y-6">
                  <div className="rounded-2xl border border-line bg-inset/50 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Keyboard className="h-4 w-4 text-fg-muted" />
                        <span className="ui-caption">Interactive Hotkey Integration</span>
                      </div>
                      <Badge size="sm" variant="info">
                        Semantic &lt;kbd&gt;
                      </Badge>
                    </div>

                    <div className="mt-4 flex flex-col md:flex-row gap-4 items-center">
                      <div className="relative w-full md:w-80 flex items-center">
                        <Search className="absolute left-3.5 h-4 w-4 text-fg-subtle" />
                        <input
                          type="text"
                          readOnly
                          placeholder="Search commands or files..."
                          className="w-full pl-10 pr-20 py-2.5 rounded-xl border border-line bg-surface text-xs text-fg placeholder:text-fg-subtle shadow-xs focus:outline-none"
                        />
                        <div className="absolute right-3 flex items-center gap-1">
                          <Kbd keys="cmd" size="xs" />
                          <Kbd size="xs">K</Kbd>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                        <span>Quick Actions:</span>
                        <Kbd.Group separator="+">
                          <Kbd keys="cmd" size="xs" />
                          <Kbd keys="shift" size="xs" />
                          <Kbd size="xs">P</Kbd>
                        </Kbd.Group>
                        <span className="text-fg-faint">•</span>
                        <Kbd.Group separator="+">
                          <Kbd keys="ctrl" size="xs" />
                          <Kbd size="xs">S</Kbd>
                        </Kbd.Group>
                        <span className="text-fg-faint">•</span>
                        <Kbd keys="esc" size="xs" variant="subtle" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                      <span className="ui-caption">Style Variants</span>
                      <div className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Outline (Default)</span>
                          <Kbd variant="outline">⌘ K</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Subtle</span>
                          <Kbd variant="subtle">Ctrl C</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Solid</span>
                          <Kbd variant="solid">Enter ↵</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Ghost</span>
                          <Kbd variant="ghost">Esc</Kbd>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                      <span className="ui-caption">Sizes</span>
                      <div className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Extra Small (xs)</span>
                          <Kbd size="xs">⌘</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Small (sm)</span>
                          <Kbd size="sm">⌘</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Medium (md)</span>
                          <Kbd size="md">⌘</Kbd>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Large (lg)</span>
                          <Kbd size="lg">⌘</Kbd>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line bg-surface p-4 space-y-3">
                      <span className="ui-caption">Combinations & Groups</span>
                      <div className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Reload</span>
                          <Kbd.Group separator="+">
                            <Kbd keys="ctrl" />
                            <Kbd keys="shift" />
                            <Kbd>R</Kbd>
                          </Kbd.Group>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Switch App</span>
                          <Kbd.Group separator="+">
                            <Kbd keys="alt" />
                            <Kbd keys="tab" />
                          </Kbd.Group>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Arrows</span>
                          <div className="flex gap-1">
                            <Kbd keys="up" />
                            <Kbd keys="down" />
                            <Kbd keys="left" />
                            <Kbd keys="right" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-fg-muted">Return / Backspace</span>
                          <div className="flex gap-1">
                            <Kbd keys="enter" />
                            <Kbd keys="backspace" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Panel>
            </section>

            <section className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
              <Panel title="Accordion" description="Expandable content for dense information.">
                <Accordion
                  items={[
                    {
                      id: "first",
                      header: "Why this layout?",
                      content:
                        "It keeps the showcase readable while still calling every component.",
                    },
                    {
                      id: "second",
                      header: "What is covered?",
                      content:
                        "Buttons, navigation, layout, data, controls, and feedback patterns.",
                    },
                    {
                      id: "third",
                      header: "Can this be trimmed?",
                      content:
                        "Yes, but this version is intentionally exhaustive for previewing the library.",
                    },
                  ]}
                  allowMultiple
                  defaultOpenIds={["first"]}
                />
              </Panel>

              <Panel
                title="Display variants"
                description="Banner, badge, divider, and status examples."
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>Neutral</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                  </div>

                  <Divider />

                  <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
                    <KeyValueList
                      items={[
                        { key: "Owner", value: "Design system" },
                        { key: "Version", value: "1.0" },
                        { key: "Theme", value: "Slate" },
                      ]}
                    />
                    <Card
                      title="Summary card"
                      description="Cards are useful for side content, previews, or a CTA block."
                      buttonLabel="Open"
                    />
                  </div>
                </div>
              </Panel>
            </section>

            <PostCard
              size="sm"
              views={40000}
              date="2022-05-13"
              imageUrl="https://i.pinimg.com/736x/2d/95/e5/2d95e5886fc4c65a6778b5fee94a7d59.jpg"
              title="Helllo"
              description="This is new future in this world"
              tags={["helo", "hola", "salam"]}
            />

            <Footer
              brand="NitroUI"
              align="left"
              description="A modern React component library built for developers."
              sections={footerSections}
              socials={[
                {
                  label: "GitHub",
                  href: "https://github.com",
                  icon: <Github className="h-4 w-4" />,
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com",
                  icon: <Twitter className="h-4 w-4" />,
                },
              ]}
              status={{ label: "All systems normal" }}
              copyright="© 2026 NitroUI. All rights reserved."
              bottomLinks={[
                { label: "Terms", href: "/terms" },
                { label: "Privacy", href: "/privacy" },
              ]}
            />
          </div>
        </main>

        <BottomNavbar
          items={bottomNavItems}
          value={selectedBottomItem}
          onValueChange={setSelectedBottomItem}
          fixed
          surface="glass"
          ariaLabel="Showcase navigation"
        />

        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Component atlas modal"
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="primary" appearance="outlined" onClick={() => setModalOpen(false)}>
                Close
              </Button>
              <Button onClick={() => setModalOpen(false)}>Confirm</Button>
            </div>
          }
        >
          <div className="space-y-4">
            <p className="text-sm text-fg-muted">
              The modal is controlled from App state so you can verify focus, overlay, and keyboard
              dismissal.
            </p>
            <KeyValueList
              items={[
                { key: "Open state", value: "Controlled" },
                { key: "Close method", value: "Escape or button" },
              ]}
            />
          </div>
        </Modal>
      </div>
    </ToastProvider>
  );
}

const timelineItems = [
  {
    id: "init",
    title: "Initialize the app shell",
    timestamp: "09:00",
    description: "Navbar, sidebar, and hero section establish the layout.",
  },
  {
    id: "controls",
    title: "Wire controlled inputs",
    timestamp: "09:30",
    description: "Inputs, switches, segmented controls, pagination, and modal state all live here.",
  },
  {
    id: "ship",
    title: "Render the full showcase",
    timestamp: "10:00",
    description: "Every exported component is visible in one long page.",
  },
];

const carouselSlides = [
  <div
    key="slide-1"
    className="grid grid-cols-[minmax(0,1fr)] gap-4 bg-surface bg-[radial-gradient(80%_120%_at_100%_0%,rgb(var(--nb-help)/0.18),transparent_60%),radial-gradient(70%_100%_at_0%_100%,rgb(var(--nb-success)/0.10),transparent_60%)] p-6 text-fg sm:grid-cols-[1.1fr_0.9fr] h-full"
  >
    <div>
      <p className="ui-caption">Slide 01</p>
      <h3 className="mt-2 text-2xl font-medium tracking-tight">A sharp card inside a carousel</h3>
      <p className="mt-3 max-w-md text-sm text-fg-muted">
        Carousels are useful when the content is visual or sequential.
      </p>
    </div>
    <div className="rounded-xl border border-overlay/10 bg-overlay/5 p-5 backdrop-blur">
      <StatusDot variant="online" label="Live slide" />
      <ProgressBar value={68} variant="success" className="mt-4" />
    </div>
  </div>,
  <div
    key="slide-2"
    className="grid grid-cols-[minmax(0,1fr)] gap-4 bg-surface p-6 sm:grid-cols-[0.9fr_1.1fr] h-full"
  >
    <Panel title="Carousel slide" description="The slide content can be any JSX.">
      <p className="text-sm text-fg-muted">
        This is intentionally simple so the motion stays the focus.
      </p>
    </Panel>
    <Alert variant="info" title="Tip">
      Keep the child content short and scannable.
    </Alert>
  </div>,
  <div
    key="slide-3"
    className="grid grid-cols-[minmax(0,1fr)] gap-4 bg-inset p-6 sm:grid-cols-[1fr_1fr]"
  >
    <EmptyState
      title="No results"
      description="You can also place empty states inside a carousel item if the flow needs it."
      action={<Button size="sm">Try again</Button>}
    />
    <KeyValueList
      items={[
        { key: "Slides", value: 3 },
        { key: "Auto play", value: "Off" },
        { key: "Use case", value: "Feature demo" },
      ]}
    />
  </div>,
];

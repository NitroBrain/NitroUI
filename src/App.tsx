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
  ThemeToggle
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
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "layout", label: "Layout", href: "#layout" },
  { id: "inputs", label: "Inputs", href: "#inputs" },
  { id: "feedback", label: "Feedback", href: "#feedback" },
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
        ],
      },
    ],
  },
  {
    title: "Utilities",
    items: [
      { id: "docs", label: "Docs", icon: FileText, badge: 12 },
      { id: "support", label: "Support", icon: MessageCircle },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

const bottomNavItems = [
  { id: "overview", label: "Home", icon: <Home className="h-5 w-5" />, href: "#overview" },
  { id: "layout", label: "Layout", icon: <LayoutGrid className="h-5 w-5" />, href: "#layout" },
  { id: "inputs", label: "Inputs", icon: <Search className="h-5 w-5" />, href: "#inputs" },
  { id: "feedback", label: "Feedback", icon: <Bell className="h-5 w-5" />, href: "#feedback" },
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
const cards = [
  <Card
    key="card-1"
    title="Launch checklist"
    description="Everything you need to prepare your next release."
    buttonLabel="Open checklist"
    imageUrl="/user.jpg"
  />,

  <Card
    key="card-2"
    title="Glass workspace"
    description="A translucent surface with subtle depth and backdrop blur."
    variant="glass"
    buttonLabel="Explore"
  />,

  <Card
    key="card-3"
    title="Release notes"
    description="Review the latest changes, improvements, and fixes."
    variant="outlined"
    orientation="horizontal"
    buttonLabel="Read notes"
  />,

  <Card
    key="card-4"
    title="Minimal documentation"
    description="A quiet card style designed for content-heavy interfaces."
    variant="minimal"
    buttonLabel="View docs"
  />,

  <Card
    key="card-5"
    title="Dark workspace"
    description="A high-contrast surface for focused actions and important content."
    variant="gradient"
    buttonLabel="Open workspace"
  />,
];

export default function App() {
  const [searchValue, setSearchValue] = useState("Component atlas");
  const [passwordValue, setPasswordValue] = useState("nitro-ui");
  const [textValue, setTextValue] = useState("Ship polished UI faster");
  const [activeSegment, setActiveSegment] = useState("week");
  const [switchOn, setSwitchOn] = useState(true);
  const [currentPage, setCurrentPage] = useState(2);
  const [activeStep, setActiveStep] = useState(1);
  const [activeListItem, setActiveListItem] = useState("alpha");
  const [selectedSidebarItem, setSelectedSidebarItem] = useState("overview");
  const [selectedBottomItem, setSelectedBottomItem] = useState("overview");
  const [modalOpen, setModalOpen] = useState(false);
  const [tagValues, setTagValues] = useState(["Design", "Motion", "Systems"]);
  const [latestAction, setLatestAction] = useState("No quick action used yet");

  const handleRemoveTag = (label: string) => {
    setTagValues((current) => current.filter((tag) => tag !== label));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.12),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900">
      <Navbar
        sticky
        rounded="2xl"
        surface="glass"
        logo={
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900">
            <Sparkles className="h-4 w-4" />
            NitroUI Atlas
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
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-600">
            <Avatar name="Nitro Brain" size="sm" />
            <span className="hidden sm:inline">Preview mode</span>
          </div>
        }
        endSlot={
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" appearance="outlined" variant="primary">
              View docs
            </Button>
          </div>
        }
      />

      <main className="mx-auto grid px-4 py-6 pb-28 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-6">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Sidebar
            sections={sidebarSections}
            sticky
            defaultCollapsed={false}
            activeItemId={selectedSidebarItem}
            onItemSelect={setSelectedSidebarItem}
            logo={
              <div className="flex items-center gap-2 whitespace-nowrap">
                <Rocket className="h-4 w-4 text-slate-700" size={20} />
                <span className="font-semibold tracking-tight text-slate-900">Component rail</span>
              </div>
            }
            footer={
              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <StatusDot variant="online" label="Ready" />
                <span>Sidebar, nested items, and collapse control</span>
              </div>
            }
            className="overflow-hidden rounded-3xl shadow-sm"
          />
        </aside>

        <div className="space-y-6">
          <section
            id="overview"
            className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur xl:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
                  <Zap className="h-3.5 w-3.5" />
                  Complete component showcase
                </div>
                <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  A single page that calls every exported component.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  This demo is organized like a product surface: navigation on the left, controls in
                  the middle, and responsive feedback patterns below. It exercises the full library
                  without turning into a blank catalog.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="primary">Atlas mode</Badge>
                  <Badge variant="info">Responsive</Badge>
                  <Badge variant="success">Type-safe</Badge>
                  <Badge variant="warning">Interactive</Badge>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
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

          <section id="layout" className="grid gap-6 xl:grid-cols-2">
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
                          <p className="text-sm text-slate-600">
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
                <CodeSnippet language="javascript" code={` useEffect(() => {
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
  }, [code, language]); `} />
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

                <div className="grid gap-4 md:grid-cols-2">{cards.map((card) => card)}</div>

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
            className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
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

                <div className="grid gap-4 md:grid-cols-3">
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

                <div className="grid gap-4 md:grid-cols-2">
                  <Select
                    options={[
                      { id: "starter", label: "Starter" },
                      { id: "pro", label: "Pro" },
                      { id: "enterprise", label: "Enterprise" },
                    ]}
                    defaultOptionId="pro"
                  />
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <Switch label="Feature flag" checked={switchOn} onChange={setSwitchOn} />
                    <div className="mt-3">
                      <ProgressBar
                        value={switchOn ? 84 : 36}
                        variant={switchOn ? "success" : "warning"}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={5}
                    onPageChange={setCurrentPage}
                  />
                  <div className="text-sm text-slate-600">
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

          <section id="feedback" className="grid gap-6 xl:grid-cols-2">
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

                <div className="grid gap-4 md:grid-cols-2">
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

                  <Panel title="Stepper" description="Useful for setup flows and multi-stage work.">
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
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        Drawer content
                      </h3>
                      <p className="text-sm text-slate-600">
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

          <section className="grid gap-6 lg:grid-cols-2">
            <Panel title="Accordion" description="Expandable content for dense information.">
              <Accordion
                items={[
                  {
                    id: "first",
                    header: "Why this layout?",
                    content: "It keeps the showcase readable while still calling every component.",
                  },
                  {
                    id: "second",
                    header: "What is covered?",
                    content: "Buttons, navigation, layout, data, controls, and feedback patterns.",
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

                <div className="grid gap-3 sm:grid-cols-2">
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
          <p className="text-sm text-slate-600">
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
    className="grid gap-4 bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white sm:grid-cols-[1.1fr_0.9fr] h-full"
  >
    <div>
      <p className="text-xs uppercase tracking-[0.25em] text-slate-300">Slide 01</p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight">A sharp card inside a carousel</h3>
      <p className="mt-3 max-w-md text-sm text-slate-300">
        Carousels are useful when the content is visual or sequential.
      </p>
    </div>
    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
      <StatusDot variant="online" label="Live slide" />
      <ProgressBar value={68} variant="success" className="mt-4" />
    </div>
  </div>,
  <div key="slide-2" className="grid gap-4 bg-white p-6 sm:grid-cols-[0.9fr_1.1fr] h-full">
    <Panel title="Carousel slide" description="The slide content can be any JSX.">
      <p className="text-sm text-slate-600">
        This is intentionally simple so the motion stays the focus.
      </p>
    </Panel>
    <Alert variant="info" title="Tip">
      Keep the child content short and scannable.
    </Alert>
  </div>,
  <div key="slide-3" className="grid gap-4 bg-slate-50 p-6 sm:grid-cols-[1fr_1fr]">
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

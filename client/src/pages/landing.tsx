import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Globe,
  Layers,
  LineChart,
  Rocket,
  Settings,
  Target,
  TrendingUp,
  Users,
  Zap,
  Activity,
  Package,
  FileText,
  Clock,
  Star,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/70" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" data-testid="logo">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-lg tracking-tight text-white">NorthBridge Digital</span>
        </div>
        <div className="hidden md:flex items-center gap-8 flex-wrap">
          <a href="#framework" className="text-sm text-slate-400 transition-colors" data-testid="link-framework">Framework</a>
          <a href="#how-it-works" className="text-sm text-slate-400 transition-colors" data-testid="link-how-it-works">How It Works</a>
          <a href="#platform" className="text-sm text-slate-400 transition-colors" data-testid="link-platform">Platform</a>
        </div>
        <Button size="sm" data-testid="button-get-started-nav">
          Get Started <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/8 via-transparent to-transparent" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        className="relative max-w-7xl mx-auto px-6 text-center"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-8">
          <Zap className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-xs font-medium text-blue-300 tracking-wide uppercase">Step-by-Step Business Platform</span>
        </motion.div>

        <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]" data-testid="text-hero-headline">
          Build Your Digital Business{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Step-by-Step</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
          NorthBridge Digital helps beginners move from setup to growth to scalable systems using guided frameworks, automation tools, and structured learning paths.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="shadow-lg shadow-blue-500/20" data-testid="button-start-building">
            Start Building <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="border-white/10 text-slate-300" data-testid="button-see-how">
            See How It Works <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-16 md:mt-20">
          <DashboardMockup />
        </motion.div>
      </motion.div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative max-w-5xl mx-auto" data-testid="dashboard-mockup">
      <div className="absolute -inset-4 bg-gradient-to-b from-blue-500/10 to-transparent rounded-2xl blur-2xl pointer-events-none" />
      <div className="relative rounded-xl border border-white/10 bg-gradient-to-b from-slate-800/80 to-slate-900/90 backdrop-blur-sm p-1 shadow-2xl shadow-blue-500/5">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1 rounded-md bg-white/5 text-xs text-slate-500 font-mono">app.northbridge.digital/dashboard</div>
          </div>
        </div>

        <div className="p-4 md:p-6 grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-3 space-y-3">
            <div className="p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center">
                  <Layers className="w-3 h-3 text-blue-400" />
                </div>
                <span className="text-xs font-medium text-slate-300">Dashboard</span>
              </div>
              <div className="space-y-2">
                {["Overview", "Progress", "Content", "Analytics", "Settings"].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs ${i === 0 ? "bg-blue-500/10 text-blue-400" : "text-slate-500"}`}>
                    {i === 0 && <BarChart3 className="w-3 h-3" />}
                    {i === 1 && <Target className="w-3 h-3" />}
                    {i === 2 && <FileText className="w-3 h-3" />}
                    {i === 3 && <LineChart className="w-3 h-3" />}
                    {i === 4 && <Settings className="w-3 h-3" />}
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-9 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StatCard icon={<TrendingUp className="w-3.5 h-3.5 text-emerald-400" />} label="Growth Rate" value="24.5%" change="+4.2%" />
              <StatCard icon={<Users className="w-3.5 h-3.5 text-blue-400" />} label="Active Users" value="1,847" change="+12%" />
              <StatCard icon={<Activity className="w-3.5 h-3.5 text-purple-400" />} label="Completion" value="67%" change="+8.1%" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div className="md:col-span-3 p-4 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-slate-300">Revenue Analytics</span>
                  <span className="text-[10px] text-slate-500 font-mono">Last 7 days</span>
                </div>
                <MiniChart />
              </div>
              <div className="md:col-span-2 p-4 rounded-lg bg-white/5 border border-white/5">
                <span className="text-xs font-medium text-slate-300">Progress Tracker</span>
                <div className="mt-3 space-y-3">
                  <ProgressItem label="Foundation" progress={100} color="bg-emerald-500" />
                  <ProgressItem label="Growth" progress={65} color="bg-blue-500" />
                  <ProgressItem label="Scale" progress={20} color="bg-purple-500" />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium text-slate-300">Recent Activity</span>
                <button className="text-[10px] text-blue-400" data-testid="button-view-all">View All</button>
              </div>
              <div className="space-y-2">
                <ActivityRow icon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />} text="Completed: Set up business profile" time="2h ago" />
                <ActivityRow icon={<Package className="w-3.5 h-3.5 text-blue-400" />} text="Created: First digital product template" time="5h ago" />
                <ActivityRow icon={<Globe className="w-3.5 h-3.5 text-cyan-400" />} text="Published: Landing page went live" time="1d ago" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, change }: { icon: React.ReactNode; label: string; value: string; change: string }) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/5">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[11px] text-slate-500">{label}</span>
        {icon}
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className="text-lg font-semibold text-white">{value}</span>
        <span className="text-[10px] font-medium text-emerald-400">{change}</span>
      </div>
    </div>
  );
}

function MiniChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="flex items-end gap-2 h-24">
      {bars.map((h, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-sm bg-gradient-to-t from-blue-600 to-blue-400 transition-all duration-500"
            style={{ height: `${h}%` }}
          />
          <span className="text-[9px] text-slate-600">{days[i]}</span>
        </div>
      ))}
    </div>
  );
}

function ProgressItem({ label, progress, color }: { label: string; progress: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[11px] text-slate-400">{label}</span>
        <span className="text-[10px] font-mono text-slate-500">{progress}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function ActivityRow({ icon, text, time }: { icon: React.ReactNode; text: string; time: string }) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      {icon}
      <span className="text-xs text-slate-400 flex-1">{text}</span>
      <span className="text-[10px] text-slate-600 flex-shrink-0">{time}</span>
    </div>
  );
}

function ProblemSection() {
  const struggles = [
    { icon: <Globe className="w-5 h-5" />, text: "Choosing the right platform" },
    { icon: <Layers className="w-5 h-5" />, text: "Creating a professional online presence" },
    { icon: <Users className="w-5 h-5" />, text: "Building an audience" },
    { icon: <Settings className="w-5 h-5" />, text: "Turning effort into real systems" },
  ];

  return (
    <section className="relative py-24 md:py-32" data-testid="section-problem">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/3 to-transparent pointer-events-none" />
      <motion.div
        className="relative max-w-4xl mx-auto px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 mb-6">
          <Target className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-xs font-medium text-orange-300 tracking-wide uppercase">The Problem</span>
        </motion.div>

        <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white tracking-tight" data-testid="text-problem-headline">
          Most People Start Online Businesses the{" "}
          <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Wrong Way</span>
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Many beginners buy courses or watch endless videos but still don't know what to do next. They struggle with:
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {struggles.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4 rounded-lg border border-white/5 bg-white/[0.02]" data-testid={`card-struggle-${i}`}>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 flex-shrink-0">
                {item.icon}
              </div>
              <span className="text-sm text-slate-300 text-left">{item.text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 p-6 rounded-xl border border-blue-500/10 bg-blue-500/5 max-w-2xl mx-auto">
          <p className="text-sm md:text-base text-blue-300/90 leading-relaxed">
            <span className="font-semibold text-blue-300">NorthBridge Digital</span> removes confusion by guiding users step-by-step through the entire process.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FrameworkSection() {
  const stages = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Foundation",
      description: "Set up your digital business identity and platform correctly.",
      gradient: "from-blue-500 to-blue-600",
      glow: "bg-blue-500/20",
      number: "01",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Growth",
      description: "Build visibility, content strategy, and audience traffic.",
      gradient: "from-cyan-500 to-blue-500",
      glow: "bg-cyan-500/20",
      number: "02",
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Scale",
      description: "Turn your platform into structured systems using automation and digital assets.",
      gradient: "from-purple-500 to-blue-500",
      glow: "bg-purple-500/20",
      number: "03",
    },
  ];

  return (
    <section id="framework" className="relative py-24 md:py-32" data-testid="section-framework">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <motion.div
        className="relative max-w-6xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 mb-6">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-medium text-blue-300 tracking-wide uppercase">The Framework</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight" data-testid="text-framework-headline">
            The NorthBridge{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Framework</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto">
            A structured three-stage progression system designed to take you from zero to scalable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stages.map((stage, i) => (
            <motion.div key={i} variants={fadeUp} data-testid={`card-framework-${i}`}>
              <div className="group relative p-6 md:p-8 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 h-full">
                <div className={`absolute -top-px -left-px -right-px h-px bg-gradient-to-r ${stage.gradient} opacity-0 group-hover:opacity-50 transition-opacity rounded-t-xl`} />
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className={`w-12 h-12 rounded-xl ${stage.glow} flex items-center justify-center text-white`}>
                    {stage.icon}
                  </div>
                  <span className="text-3xl font-bold text-white/5">{stage.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{stage.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{stage.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="mt-8 flex justify-center">
          <div className="hidden md:flex items-center gap-4 text-slate-600">
            <div className="w-24 h-px bg-gradient-to-r from-transparent to-blue-500/30" />
            <ArrowRight className="w-4 h-4 text-blue-500/40" />
            <div className="w-24 h-px bg-gradient-to-r from-blue-500/30 via-cyan-500/30 to-transparent" />
            <ArrowRight className="w-4 h-4 text-cyan-500/40" />
            <div className="w-24 h-px bg-gradient-to-r from-cyan-500/30 to-purple-500/30" />
            <ArrowRight className="w-4 h-4 text-purple-500/40" />
            <div className="w-24 h-px bg-gradient-to-r from-purple-500/30 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Choose Your Platform",
      description: "Choose your platform and set up your digital foundation with guided setup wizards and templates.",
      icon: <Globe className="w-5 h-5" />,
    },
    {
      step: "02",
      title: "Build Your Presence",
      description: "Build your online presence using structured content strategies and proven frameworks.",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      step: "03",
      title: "Deploy Scalable Systems",
      description: "Deploy scalable systems that grow your digital business with automation and digital assets.",
      icon: <Rocket className="w-5 h-5" />,
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 md:py-32" data-testid="section-how-it-works">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent pointer-events-none" />
      <motion.div
        className="relative max-w-5xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-6">
            <Settings className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs font-medium text-cyan-300 tracking-wide uppercase">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight" data-testid="text-how-headline">
            Three Steps to{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Success</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/30 via-cyan-500/20 to-transparent" />

          <div className="space-y-8 md:space-y-12">
            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="relative flex gap-6 md:gap-10" data-testid={`step-${i}`}>
                <div className="hidden md:flex flex-col items-center flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 z-10 relative">
                    {step.icon}
                  </div>
                </div>
                <div className="flex-1 p-6 md:p-8 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">STEP {step.step}</span>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function PlatformPreviewSection() {
  return (
    <section id="platform" className="relative py-24 md:py-32" data-testid="section-platform">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
      <motion.div
        className="relative max-w-6xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 mb-6">
            <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-medium text-purple-300 tracking-wide uppercase">Platform Preview</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight" data-testid="text-platform-headline">
            Your Complete{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Digital Command Center</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto">
            Everything you need to build, track, and scale your digital business in one place.
          </p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <div className="relative rounded-xl border border-white/10 bg-gradient-to-b from-slate-800/60 to-slate-900/80 backdrop-blur-sm p-1 shadow-2xl shadow-purple-500/5">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex gap-1 items-center">
                  {["Progress", "Products", "Analytics", "Workflows"].map((tab, i) => (
                    <button key={tab} className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${i === 0 ? "bg-blue-500/10 text-blue-400" : "text-slate-500"}`} data-testid={`button-tab-${tab.toLowerCase()}`}>
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 md:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="p-5 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium text-white">Step Completion System</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Set up business profile", done: true },
                      { label: "Configure domain & branding", done: true },
                      { label: "Create first content piece", done: true },
                      { label: "Launch email sequence", done: false },
                      { label: "Deploy digital product", done: false },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-emerald-500/20" : "bg-white/5"}`}>
                          {item.done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </div>
                        <span className={`text-xs ${item.done ? "text-slate-400 line-through" : "text-slate-300"}`}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] text-slate-500">Overall Progress</span>
                      <span className="text-[11px] font-mono text-blue-400">60%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[60%]" />
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 mb-4">
                    <LineChart className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-medium text-white">Analytics Overview</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 rounded-md bg-white/[0.03] border border-white/5">
                      <span className="text-[10px] text-slate-500 block mb-0.5">Page Views</span>
                      <span className="text-lg font-semibold text-white">12.4k</span>
                    </div>
                    <div className="p-3 rounded-md bg-white/[0.03] border border-white/5">
                      <span className="text-[10px] text-slate-500 block mb-0.5">Conversions</span>
                      <span className="text-lg font-semibold text-white">342</span>
                    </div>
                    <div className="p-3 rounded-md bg-white/[0.03] border border-white/5">
                      <span className="text-[10px] text-slate-500 block mb-0.5">Revenue</span>
                      <span className="text-lg font-semibold text-white">$8,245</span>
                    </div>
                    <div className="p-3 rounded-md bg-white/[0.03] border border-white/5">
                      <span className="text-[10px] text-slate-500 block mb-0.5">Growth</span>
                      <span className="text-lg font-semibold text-emerald-400">+18.2%</span>
                    </div>
                  </div>
                  <AreaChart />
                </div>
              </div>

              <div className="p-5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-medium text-white">Digital Product Workflow</span>
                </div>
                <div className="flex flex-col md:flex-row items-stretch gap-3">
                  {[
                    { icon: <FileText className="w-4 h-4 text-blue-400" />, label: "Draft", count: "3 items", color: "border-blue-500/20" },
                    { icon: <Clock className="w-4 h-4 text-yellow-400" />, label: "Review", count: "2 items", color: "border-yellow-500/20" },
                    { icon: <Star className="w-4 h-4 text-emerald-400" />, label: "Published", count: "7 items", color: "border-emerald-500/20" },
                    { icon: <TrendingUp className="w-4 h-4 text-purple-400" />, label: "Optimizing", count: "4 items", color: "border-purple-500/20" },
                  ].map((stage, i) => (
                    <div key={i} className={`flex-1 p-4 rounded-lg bg-white/[0.02] border ${stage.color} flex flex-col items-center gap-2`}>
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        {stage.icon}
                      </div>
                      <span className="text-xs font-medium text-slate-300">{stage.label}</span>
                      <span className="text-[10px] text-slate-500">{stage.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function AreaChart() {
  const points = [20, 35, 25, 50, 40, 65, 55, 75, 60, 85];
  const max = Math.max(...points);
  const svgWidth = 280;
  const svgHeight = 60;
  const xStep = svgWidth / (points.length - 1);

  const pathD = points
    .map((p, i) => {
      const x = i * xStep;
      const y = svgHeight - (p / max) * svgHeight;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const areaD = pathD + ` L ${svgWidth} ${svgHeight} L 0 ${svgHeight} Z`;

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-16" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
          <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#areaGrad)" />
      <path d={pathD} fill="none" stroke="rgba(139, 92, 246, 0.6)" strokeWidth="2" />
    </svg>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 md:py-32" data-testid="section-cta">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-blue-500/10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

      <motion.div
        className="relative max-w-3xl mx-auto px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="p-10 md:p-16 rounded-2xl border border-white/10 bg-gradient-to-b from-slate-800/50 to-slate-900/50 backdrop-blur-sm">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight" data-testid="text-cta-headline">
            Start Your Digital Business the{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Right Way</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
            NorthBridge Digital gives beginners a clear, structured path from setup to growth to scalable systems.
          </p>
          <div className="mt-8">
            <Button size="lg" className="shadow-lg shadow-blue-500/25" data-testid="button-cta-get-started">
              Get Started <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Layers className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-white">NorthBridge Digital</span>
            </div>

            <p className="text-sm text-slate-400 mt-2 text-center md:text-left max-w-md leading-relaxed">
              NorthBridge Digital is a step-by-step digital business platform designed to help beginners build, grow, and scale online systems.
            </p>
          </div>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {["Framework", "How It Works", "Platform", "Resources", "Support"].map((item) => (
              <a key={item} href="#" className="text-sm text-slate-500 transition-colors" data-testid={`link-footer-${item.toLowerCase().replace(/ /g, "-")}`}>
                {item}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-sm text-slate-500" data-testid="text-copyright">
            © 2026 NorthBridge Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FrameworkSection />
      <HowItWorksSection />
      <PlatformPreviewSection />
      <CTASection />
      <Footer />
    </div>
  );
}

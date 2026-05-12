import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ShieldCheck, Users, ArrowRight, BarChart3, Package, Calendar,
  FileText, CheckCircle, TrendingUp, Bell, Lock, Globe, Zap,
  ClipboardList, FolderOpen, Mail, ChevronDown, Database,
  Activity, Layers, MousePointerClick, Sparkles
} from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

const features = [
  { icon: Package,      title: "Stock Intelligence",    desc: "Predictive inventory tracking with AI-driven low-stock forecasts.", color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20", size: "lg" },
  { icon: ClipboardList,title: "HR Workflows",      desc: "Seamless leave approvals with biometric-ready signatures.",     color: "text-blue-400",   bg: "bg-blue-400/10 border-blue-400/20",   size: "sm" },
  { icon: Calendar,     title: "Smart Meetings",             desc: "Branded invites and real-time calendar synchronization.",  color: "text-emerald-400",bg: "bg-emerald-400/10 border-emerald-400/20", size: "sm" },
  { icon: FolderOpen,   title: "Secure Vault",       desc: "Military-grade encryption for all enterprise documents.",          color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20", size: "md" },
  { icon: BarChart3,    title: "Live Analytics",  desc: "Real-time data visualization of every business operation.",    color: "text-pink-400",   bg: "bg-pink-400/10 border-pink-400/20",   size: "md" },
  { icon: Mail,         title: "Auto Communications",  desc: "Automated stakeholder updates via premium email channels.",       color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/20", size: "sm" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export function Landing() {
  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-[#D1131B]/30 overflow-x-hidden font-['Outfit',_sans-serif]">
      
      {/* Cinematic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D1131B]/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#030712]/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <img src="/Millenium_logo_white-removebg-preview.png" alt="Millenium" className="h-10 object-contain" />
          </motion.div>
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  Access Portals
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#0A0F1B]/90 backdrop-blur-2xl border-white/10 text-white rounded-[1.5rem] p-2 min-w-[200px] shadow-3xl animate-in fade-in zoom-in duration-200">
                <DropdownMenuItem asChild className="focus:bg-white/5 focus:text-white rounded-xl p-0 overflow-hidden">
                  <Link to="/login/admin" className="flex items-center gap-3 p-4 w-full">
                    <div className="w-10 h-10 rounded-xl bg-[#D1131B]/10 flex items-center justify-center border border-[#D1131B]/20">
                      <ShieldCheck className="w-5 h-5 text-[#D1131B]" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Admin Dashboard</p>
                      <p className="text-[10px] text-gray-500 font-medium">Enterprise Control</p>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="focus:bg-white/5 focus:text-white rounded-xl p-0 overflow-hidden mt-1">
                  <Link to="/login/hr" className="flex items-center gap-3 p-4 w-full">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                      <Users className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">HR Management</p>
                      <p className="text-[10px] text-gray-500 font-medium">Employee Portal</p>
                    </div>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeToggle />
          </motion.div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 px-6 z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#D1131B] mb-6 tracking-wide">
              <Sparkles className="w-3 h-3" />
              <span>Next-Gen Enterprise Management</span>
            </div>
            <h1 className="text-6xl sm:text-7xl font-bold tracking-tight mb-8 leading-[1.1] bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent">
              Unified Power.<br />
              <span className="text-[#D1131B]">Limitless</span> Reach.
            </h1>
            <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
              Experience the pinnacle of business operations. A seamless ecosystem designed for high-performance teams at Millenium Digital.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-full bg-[#D1131B] text-white font-bold text-lg shadow-[0_0_40px_rgba(209,19,27,0.3)] hover:shadow-[0_0_60px_rgba(209,19,27,0.5)] transition-all">
                Get Started Now
              </button>
              <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all">
                View Demo
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#D1131B]/20 blur-[100px] rounded-full" />
            <img 
              src="/hero-image.png" 
              alt="Digital Transformation" 
              className="relative z-10 w-full rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10 transform transition-transform hover:scale-[1.02] duration-700"
            />
            {/* Floating UI Element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-gray-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#D1131B] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Performance</p>
                  <p className="text-xl font-bold">+124% Growth</p>
                </div>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} transition={{ duration: 2, delay: 1 }} className="h-full bg-[#D1131B]" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BENTO BOX FEATURES */}
      <section className="relative py-32 px-6 z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6"
            >
              The Enterprise Ecosystem
            </motion.div>
            <h2 className="text-5xl sm:text-6xl font-bold mb-8 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Designed for Excellence
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-xl leading-relaxed">
              Every module is meticulously crafted to empower your team with speed, security, and intelligence.
            </p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Intelligence Card - Large */}
            <motion.div variants={itemVariants} className="md:col-span-8 group relative overflow-hidden rounded-[3rem] bg-[#0A0F1B] border border-white/10 p-12 hover:border-[#D1131B]/40 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D1131B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#D1131B]/10 blur-[100px] group-hover:bg-[#D1131B]/20 transition-all duration-700" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-orange-400/10 flex items-center justify-center mb-10 border border-orange-400/20 group-hover:scale-110 transition-transform duration-500">
                  <Package className="w-8 h-8 text-orange-400" />
                </div>
                <h3 className="text-4xl font-bold mb-6">Predictive Inventory</h3>
                <p className="text-gray-400 text-xl max-w-lg leading-relaxed">
                  Our AI algorithms analyze consumption patterns to forecast low-stock events before they happen, ensuring zero downtime for your operations.
                </p>
                
                <div className="mt-12 flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="h-2 w-16 bg-[#D1131B] rounded-full" />
                    <div className="h-2 w-8 bg-white/10 rounded-full" />
                    <div className="h-2 w-8 bg-white/10 rounded-full" />
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">98% Accuracy</span>
                </div>
              </div>
            </motion.div>

            {/* HR Card - Small */}
            <motion.div variants={itemVariants} className="md:col-span-4 group relative overflow-hidden rounded-[3rem] bg-[#0A0F1B] border border-white/10 p-12 hover:border-blue-500/40 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-400/10 flex items-center justify-center mb-8 border border-blue-400/20 group-hover:rotate-12 transition-transform duration-500">
                  <ClipboardList className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Swift HR</h3>
                <p className="text-gray-400 leading-relaxed">
                  Automate leave cycles and employee records with a single tap. Transparent, auditable, and incredibly fast.
                </p>
              </div>
            </motion.div>

            {/* Analytics Card - Small */}
            <motion.div variants={itemVariants} className="md:col-span-4 group relative overflow-hidden rounded-[3rem] bg-[#0A0F1B] border border-white/10 p-12 hover:border-pink-500/40 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-pink-400/10 flex items-center justify-center mb-8 border border-pink-400/20 group-hover:-translate-y-1 transition-transform duration-500">
                  <BarChart3 className="w-7 h-7 text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Live Insights</h3>
                <p className="text-gray-400 leading-relaxed">
                  Real-time dashboards providing a 360-degree interactive view of your entire organization's health.
                </p>
              </div>
            </motion.div>

            {/* Vault Card - Large */}
            <motion.div variants={itemVariants} className="md:col-span-8 group relative overflow-hidden rounded-[3rem] bg-[#0A0F1B] border border-white/10 p-12 hover:border-purple-500/40 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 blur-[100px]" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-12">
                <div className="flex-1">
                  <div className="w-16 h-16 rounded-2xl bg-purple-400/10 flex items-center justify-center mb-10 border border-purple-400/20">
                    <FolderOpen className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-4xl font-bold mb-6">Enterprise Vault</h3>
                  <p className="text-gray-400 text-xl leading-relaxed">
                    Secure document management with granular permissions and full version control. Your data, protected by military-grade standards.
                  </p>
                </div>
                <div className="md:w-1/3 flex justify-center items-center">
                  <div className="relative w-32 h-32">
                    <div className="absolute inset-0 bg-purple-500/20 rounded-full animate-ping [animation-duration:3s]" />
                    <div className="relative z-10 w-full h-full bg-[#030712] rounded-full border-2 border-purple-500/30 flex items-center justify-center">
                      <Lock className="w-12 h-12 text-purple-400" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[4rem] bg-[#0A0F1B] border border-white/10 p-12 md:p-24 overflow-hidden text-center shadow-3xl"
          >
            {/* Animated Mesh Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D1131B]/20 rounded-full blur-[150px] animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] animate-pulse [animation-delay:2s]" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

            <div className="relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.1]">
                  Ready to transform <br />
                  <span className="text-white">your business?</span>
                </h2>
                <p className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
                  Join the elite teams at Millenium Digital using the next generation of administrative intelligence. Experience zero-friction operations.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Link to="/login/admin" className="w-full sm:w-auto px-12 py-6 rounded-full bg-[#D1131B] text-white font-extrabold text-xl shadow-[0_0_50px_rgba(209,19,27,0.4)] hover:shadow-[0_0_70px_rgba(209,19,27,0.6)] hover:scale-105 active:scale-95 transition-all duration-300">
                    Access the Platform
                  </Link>
                  <button className="w-full sm:w-auto px-12 py-6 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xl hover:bg-white/10 transition-all">
                    Talk to Sales
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative pt-20 pb-10 px-6 border-t border-white/5 z-10 bg-[#030712]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <img src="/Millenium_logo_white-removebg-preview.png" alt="Millenium" className="h-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
          <div className="flex gap-8 text-gray-500 font-medium">
            <Link to="/login/admin" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/login/hr" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/login/admin" className="hover:text-white transition-colors">Security</Link>
          </div>
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} Millenium Digital. Engineered for Excellence.</p>
        </div>
      </footer>
    </div>
  );
}

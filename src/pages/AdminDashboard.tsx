import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/store/authStore';
import {
  LayoutDashboard, Settings, Shield, Cpu, Languages,
  Zap, Users, BarChart3, ArrowLeftRight, Gift,
  HelpCircle, LogOut, ChevronDown, ChevronRight, Bell,
  DollarSign, PieChart, Activity, Lock,
  Plug, Palette, TrendingUp, CreditCard,
  Layers, Eye
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart as RePieChart, Pie, Cell
} from 'recharts';

interface MenuItem {
  label: string;
  icon: React.ElementType;
  id: string;
  submenu?: { label: string; id: string }[];
}

const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    id: 'dashboard',
  },
  {
    label: 'Application Setting',
    icon: Settings,
    id: 'settings',
    submenu: [
      { label: 'General', id: 'general' },
      { label: 'System Configuration', id: 'system-config' },
      { label: 'Commission & Charges', id: 'commission' },
      { label: 'KYC Configuration', id: 'kyc-config' },
      { label: 'Plugin Configuration', id: 'plugin-config' },
      { label: 'System Information', id: 'system-info' },
    ],
  },
  {
    label: 'Automation',
    icon: Zap,
    id: 'automation',
  },
  {
    label: 'Manage Language',
    icon: Languages,
    id: 'language',
  },
  {
    label: 'Security Firewall',
    icon: Shield,
    id: 'security',
  },
  {
    label: 'Transaction Services',
    icon: ArrowLeftRight,
    id: 'transactions',
  },
  {
    label: 'Matrix Scheme',
    icon: Layers,
    id: 'matrix',
  },
  {
    label: 'Investment Controls',
    icon: PieChart,
    id: 'investment',
  },
  {
    label: 'Trade Activity',
    icon: Activity,
    id: 'trade',
  },
  {
    label: 'Manage Appearance',
    icon: Palette,
    id: 'appearance',
  },
  {
    label: 'User Panel',
    icon: Users,
    id: 'users',
  },
  {
    label: 'Deposit Management',
    icon: CreditCard,
    id: 'deposits',
  },
  {
    label: 'Cash Out',
    icon: DollarSign,
    id: 'cashout',
  },
  {
    label: 'Referrals',
    icon: Gift,
    id: 'referrals',
  },
  {
    label: 'Help & Support',
    icon: HelpCircle,
    id: 'support',
  },
];

const performanceData = [
  { month: 'Jan', value: 2.4 },
  { month: 'Feb', value: 3.1 },
  { month: 'Mar', value: 2.8 },
  { month: 'Apr', value: 4.2 },
  { month: 'May', value: 3.9 },
  { month: 'Jun', value: 5.1 },
  { month: 'Jul', value: 4.8 },
  { month: 'Aug', value: 6.2 },
  { month: 'Sep', value: 5.5 },
  { month: 'Oct', value: 7.1 },
  { month: 'Nov', value: 6.8 },
  { month: 'Dec', value: 8.4 },
];

const userGrowthData = [
  { month: 'Jan', users: 120 },
  { month: 'Feb', users: 180 },
  { month: 'Mar', users: 250 },
  { month: 'Apr', users: 340 },
  { month: 'May', users: 420 },
  { month: 'Jun', users: 510 },
];

const investmentData = [
  { name: 'Momentum Alpha', value: 35, color: '#C4A265' },
  { name: 'Volatility Arb', value: 25, color: '#8A8580' },
  { name: 'Multi-Factor', value: 25, color: '#0C1222' },
  { name: 'Macro RV', value: 15, color: '#4A4540' },
];

const recentTransactions = [
  { id: 'TXN001', user: 'John Smith', type: 'Deposit', amount: 50000, status: 'Completed', date: '2025-06-15' },
  { id: 'TXN002', user: 'Sarah Lee', type: 'Withdrawal', amount: 12000, status: 'Pending', date: '2025-06-15' },
  { id: 'TXN003', user: 'Mike Chen', type: 'Investment', amount: 25000, status: 'Completed', date: '2025-06-14' },
  { id: 'TXN004', user: 'Emma Davis', type: 'Deposit', amount: 100000, status: 'Completed', date: '2025-06-14' },
  { id: 'TXN005', user: 'Robert Kim', type: 'Cash Out', amount: 8000, status: 'Processing', date: '2025-06-13' },
];

const supportTickets = [
  { id: 'TKT001', subject: 'Deposit not reflecting', user: 'Alice Wang', status: 'Open', priority: 'High', date: '2025-06-15' },
  { id: 'TKT002', subject: 'KYC verification issue', user: 'Bob Martinez', status: 'In Progress', priority: 'Medium', date: '2025-06-14' },
  { id: 'TKT003', subject: 'Withdrawal delay', user: 'Carol White', status: 'Resolved', priority: 'Low', date: '2025-06-13' },
  { id: 'TKT004', subject: 'Account access problem', user: 'Dan Brown', status: 'Open', priority: 'High', date: '2025-06-12' },
];

export default function AdminDashboard() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({ settings: true });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate]);

  const toggleMenu = (id: string) => {
    setExpandedMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'general':
        return <GeneralSettings />;
      case 'system-config':
        return <SystemConfig />;
      case 'commission':
        return <CommissionCharges />;
      case 'kyc-config':
        return <KYCConfig />;
      case 'plugin-config':
        return <PluginConfig />;
      case 'system-info':
        return <SystemInfo />;
      case 'automation':
        return <AutomationPanel />;
      case 'language':
        return <LanguageManager />;
      case 'security':
        return <SecurityFirewall />;
      case 'transactions':
        return <TransactionServices />;
      case 'matrix':
        return <MatrixScheme />;
      case 'investment':
        return <InvestmentControls />;
      case 'trade':
        return <TradeActivity />;
      case 'appearance':
        return <AppearanceManager />;
      case 'users':
        return <UserPanel />;
      case 'deposits':
        return <DepositManagement />;
      case 'cashout':
        return <CashOutManagement />;
      case 'referrals':
        return <ReferralManagement />;
      case 'support':
        return <SupportPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-apex-bg">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-full flex-col border-r border-apex-dark/[0.06] bg-white transition-all duration-300 ${
          sidebarOpen ? 'w-[260px]' : 'w-[60px]'
        } hidden md:flex`}
      >
        {/* Logo */}
        <div className="flex h-[72px] items-center border-b border-apex-dark/[0.06] px-4">
          {sidebarOpen && (
            <span className="font-display text-[18px] text-apex-dark">
              Apex Admin
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-apex-slate hover:text-apex-dark"
          >
            {sidebarOpen ? <ChevronDown size={18} className="rotate-90" /> : <ChevronRight size={18} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (item.submenu) {
                    toggleMenu(item.id);
                  } else {
                    setActiveSection(item.id);
                  }
                }}
                className={`flex w-full items-center gap-3 px-4 py-2.5 font-sans text-[13px] transition-colors ${
                  activeSection === item.id || (item.submenu?.some((s) => s.id === activeSection))
                    ? 'text-apex-gold'
                    : 'text-apex-slate hover:text-apex-dark'
                }`}
              >
                <item.icon size={18} />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.submenu && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${expandedMenus[item.id] ? 'rotate-180' : ''}`}
                      />
                    )}
                  </>
                )}
              </button>
              {item.submenu && expandedMenus[item.id] && sidebarOpen && (
                <div className="ml-9 border-l border-apex-dark/[0.06]">
                  {item.submenu.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setActiveSection(sub.id)}
                      className={`block w-full px-4 py-2 text-left font-sans text-[12px] transition-colors ${
                        activeSection === sub.id
                          ? 'text-apex-gold'
                          : 'text-apex-slate hover:text-apex-dark'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-apex-dark/[0.06] p-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 font-sans text-[13px] text-apex-slate transition-colors hover:text-red-400"
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 overflow-y-auto transition-all duration-300 ${
          sidebarOpen ? 'md:ml-[260px]' : 'md:ml-[60px]'
        }`}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-apex-dark/[0.06] bg-white/95 px-6" style={{ backdropFilter: 'blur(12px)' }}>
          <h1 className="font-display text-[20px] text-apex-dark">
            {menuItems.find((m) => m.id === activeSection)?.label ||
              menuItems.find((m) => m.submenu?.some((s) => s.id === activeSection))?.submenu?.find(
                (s) => s.id === activeSection
              )?.label ||
              'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative text-apex-slate hover:text-apex-dark">
              <Bell size={20} />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-apex-gold text-[10px] text-apex-bg">
                3
              </span>
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-apex-gold/20 font-sans text-[12px] text-apex-gold">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <span className="hidden font-sans text-[13px] text-apex-dark sm:block">
                {user?.name || 'Admin'}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">{renderContent()}</div>
      </main>
    </div>
  );
}

/* ==================== DASHBOARD OVERVIEW ==================== */
function DashboardOverview() {
  const stats = [
    { label: 'Total Users', value: '1,248', change: '+12%', icon: Users },
    { label: 'AUM', value: '$4.2B', change: '+8.4%', icon: DollarSign },
    { label: 'Active Trades', value: '3,847', change: '+23%', icon: BarChart3 },
    { label: 'Revenue', value: '$18.2M', change: '+15%', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                {stat.label}
              </span>
              <stat.icon size={18} className="text-apex-gold" />
            </div>
            <p className="mt-2 font-display text-[28px] text-apex-dark">
              {stat.value}
            </p>
            <span className="mt-1 inline-block font-sans text-[12px] text-green-400">
              {stat.change} this month
            </span>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Monthly Returns
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4A265" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C4A265" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(240,237,232,0.06)" />
              <XAxis dataKey="month" stroke="#8A8580" fontSize={12} />
              <YAxis stroke="#8A8580" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(12,18,34,0.08)',
                  borderRadius: '8px',
                  color: '#0C1222',
                }}
              />
              <Area type="monotone" dataKey="value" stroke="#C4A265" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            User Growth
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(240,237,232,0.06)" />
              <XAxis dataKey="month" stroke="#8A8580" fontSize={12} />
              <YAxis stroke="#8A8580" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(12,18,34,0.08)',
                  borderRadius: '8px',
                  color: '#0C1222',
                }}
              />
              <Bar dataKey="users" fill="#C4A265" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions & Support Tickets */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Recent Transactions
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-apex-dark/[0.06]">
                  <th className="pb-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                    ID
                  </th>
                  <th className="pb-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                    User
                  </th>
                  <th className="pb-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                    Type
                  </th>
                  <th className="pb-3 text-right font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                    Amount
                  </th>
                  <th className="pb-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((txn) => (
                  <tr
                    key={txn.id}
                    className="border-b border-apex-dark/[0.04] last:border-0"
                  >
                    <td className="py-3 font-mono text-[12px] text-apex-slate">
                      {txn.id}
                    </td>
                    <td className="py-3 font-sans text-[13px] text-apex-dark">
                      {txn.user}
                    </td>
                    <td className="py-3 font-sans text-[13px] text-apex-slate">
                      {txn.type}
                    </td>
                    <td className="py-3 text-right font-sans text-[13px] text-apex-dark">
                      ${txn.amount.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 font-sans text-[11px] ${
                          txn.status === 'Completed'
                            ? 'bg-green-500/10 text-green-400'
                            : txn.status === 'Pending'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-blue-500/10 text-blue-400'
                        }`}
                      >
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Support Tickets
          </h3>
          <div className="flex flex-col gap-3">
            {supportTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-3"
              >
                <div>
                  <p className="font-sans text-[13px] text-apex-dark">
                    {ticket.subject}
                  </p>
                  <p className="mt-0.5 font-sans text-[12px] text-apex-slate">
                    {ticket.user} · {ticket.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      ticket.priority === 'High'
                        ? 'bg-red-500/10 text-red-400'
                        : ticket.priority === 'Medium'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-green-500/10 text-green-400'
                    }`}
                  >
                    {ticket.priority}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      ticket.status === 'Open'
                        ? 'bg-blue-500/10 text-blue-400'
                        : ticket.status === 'Resolved'
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== SETTINGS PAGES ==================== */
function GeneralSettings() {
  const [settings, setSettings] = useState({
    siteName: 'Apex Capital',
    siteTagline: 'Algorithmic wealth management for the discerning investor.',
    timezone: 'UTC',
    currency: 'USD',
    maintenanceMode: false,
    registrationOpen: true,
  });

  return (
    <div className="mx-auto max-w-[800px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-6 font-display text-[24px] text-apex-dark">
          General Settings
        </h2>
        <div className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Site Name
            </label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Site Tagline
            </label>
            <input
              type="text"
              value={settings.siteTagline}
              onChange={(e) => setSettings({ ...settings, siteTagline: e.target.value })}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                Default Timezone
              </label>
              <select
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
              >
                <option>UTC</option>
                <option>EST</option>
                <option>PST</option>
                <option>GMT</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                Default Currency
              </label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
              >
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
                <option>CHF</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4">
            <div>
              <p className="font-sans text-[14px] text-apex-dark">
                Maintenance Mode
              </p>
              <p className="font-sans text-[12px] text-apex-slate">
                Put the site in maintenance mode
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })
              }
              className={`relative h-6 w-11 rounded-full transition-colors ${
                settings.maintenanceMode ? 'bg-apex-gold' : 'bg-apex-text-muted/30'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  settings.maintenanceMode ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4">
            <div>
              <p className="font-sans text-[14px] text-apex-dark">
                Open Registration
              </p>
              <p className="font-sans text-[12px] text-apex-slate">
                Allow new users to register
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, registrationOpen: !settings.registrationOpen })
              }
              className={`relative h-6 w-11 rounded-full transition-colors ${
                settings.registrationOpen ? 'bg-apex-gold' : 'bg-apex-text-muted/30'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  settings.registrationOpen ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
          <button className="mt-2 w-full rounded-full bg-apex-gold py-3 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover sm:w-auto sm:self-start sm:px-8">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function SystemConfig() {
  return (
    <div className="mx-auto max-w-[800px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-6 font-display text-[24px] text-apex-dark">
          System Configuration
        </h2>
        <div className="flex flex-col gap-5">
          {[
            { label: 'Database Connection', value: 'PostgreSQL 15.2 — Active', status: 'good' },
            { label: 'Redis Cache', value: 'Connected — 99.9% hit rate', status: 'good' },
            { label: 'Email Service', value: 'SMTP — Operational', status: 'good' },
            { label: 'Queue Workers', value: '4/4 Running', status: 'good' },
            { label: 'Storage', value: 'AWS S3 — 42% used', status: 'warning' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4"
            >
              <div>
                <p className="font-sans text-[14px] text-apex-dark">
                  {item.label}
                </p>
                <p className="mt-0.5 font-sans text-[12px] text-apex-slate">
                  {item.value}
                </p>
              </div>
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  item.status === 'good'
                    ? 'bg-green-400'
                    : item.status === 'warning'
                    ? 'bg-yellow-400'
                    : 'bg-red-400'
                }`}
              />
            </div>
          ))}
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              API Rate Limit (requests/minute)
            </label>
            <input
              type="number"
              defaultValue={1000}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Session Timeout (minutes)
            </label>
            <input
              type="number"
              defaultValue={60}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <button className="mt-2 w-full rounded-full bg-apex-gold py-3 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover sm:w-auto sm:self-start sm:px-8">
            Update Configuration
          </button>
        </div>
      </div>
    </div>
  );
}

function CommissionCharges() {
  const commissions = [
    { type: 'Management Fee', rate: '2.0%', min: '$500', max: 'No limit' },
    { type: 'Performance Fee', rate: '20%', min: '$0', max: 'No limit' },
    { type: 'Deposit Fee', rate: '0%', min: '$0', max: 'No limit' },
    { type: 'Withdrawal Fee', rate: '1.5%', min: '$25', max: '$500' },
    { type: 'Trading Fee', rate: '0.1%', min: '$5', max: '$1,000' },
  ];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-[24px] text-apex-dark">
          Commission & Charges
        </h2>
        <button className="rounded-full bg-apex-gold px-6 py-2 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover">
          Add Commission
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['Type', 'Rate', 'Minimum', 'Maximum', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {commissions.map((c, i) => (
              <tr
                key={i}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {c.type}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-gold">
                  {c.rate}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                  {c.min}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                  {c.max}
                </td>
                <td className="px-4 py-3">
                  <button className="font-sans text-[12px] text-apex-gold hover:underline">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KYCConfig() {
  const levels = [
    { name: 'Level 1 — Basic', limit: '$10,000', requirements: 'Email, Phone', status: true },
    { name: 'Level 2 — Verified', limit: '$100,000', requirements: 'ID Document, Selfie', status: true },
    { name: 'Level 3 — Advanced', limit: '$500,000', requirements: 'Proof of Address, Source of Funds', status: true },
    { name: 'Level 4 — Institutional', limit: 'Unlimited', requirements: 'Corporate Docs, Bank Statements', status: true },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        KYC Configuration
      </h2>
      <div className="flex flex-col gap-4">
        {levels.map((level) => (
          <div
            key={level.name}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[18px] text-apex-dark">
                {level.name}
              </h3>
              <button
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  level.status ? 'bg-apex-gold' : 'bg-apex-text-muted/30'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                    level.status ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                  Deposit Limit
                </p>
                <p className="mt-1 font-sans text-[14px] text-apex-dark">
                  {level.limit}
                </p>
              </div>
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                  Requirements
                </p>
                <p className="mt-1 font-sans text-[14px] text-apex-dark">
                  {level.requirements}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PluginConfig() {
  const plugins = [
    { name: 'Payment Gateway — Stripe', version: 'v3.2.1', status: 'Active' },
    { name: 'Email Service — SendGrid', version: 'v2.1.0', status: 'Active' },
    { name: 'SMS Provider — Twilio', version: 'v4.0.2', status: 'Inactive' },
    { name: 'Analytics — Google Analytics', version: 'v1.5.0', status: 'Active' },
    { name: 'Live Chat — Intercom', version: 'v2.3.1', status: 'Active' },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Plugin Configuration
      </h2>
      <div className="flex flex-col gap-3">
        {plugins.map((plugin) => (
          <div
            key={plugin.name}
            className="flex items-center justify-between rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex items-center gap-4">
              <Plug size={20} className="text-apex-gold" />
              <div>
                <p className="font-sans text-[14px] text-apex-dark">
                  {plugin.name}
                </p>
                <p className="font-sans text-[12px] text-apex-slate">
                  {plugin.version}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-1 font-sans text-[11px] ${
                  plugin.status === 'Active'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-red-500/10 text-red-400'
                }`}
              >
                {plugin.status}
              </span>
              <button className="font-sans text-[12px] text-apex-gold hover:underline">
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemInfo() {
  return (
    <div className="mx-auto max-w-[800px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-6 font-display text-[24px] text-apex-dark">
          System Information
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { label: 'Application Version', value: 'v2.4.1 (Build 2025.06.15)' },
            { label: 'PHP Version', value: '8.3.6' },
            { label: 'Node.js Version', value: '20.12.0' },
            { label: 'Database', value: 'PostgreSQL 15.2' },
            { label: 'Server OS', value: 'Ubuntu 24.04 LTS' },
            { label: 'Web Server', value: 'Nginx 1.24.0' },
            { label: 'SSL Certificate', value: 'Valid until Dec 2025' },
            { label: 'Last Backup', value: '2025-06-15 03:00 UTC' },
            { label: 'Uptime', value: '99.97% (last 30 days)' },
            { label: 'Total Requests Today', value: '2,847,293' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-apex-dark/[0.04] p-4"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                {item.label}
              </p>
              <p className="mt-1 font-sans text-[14px] text-apex-dark">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== OTHER ADMIN PAGES ==================== */
function AutomationPanel() {
  const tasks = [
    { name: 'Daily Portfolio Rebalance', schedule: 'Every day at 9:30 AM EST', status: 'Active', lastRun: '2025-06-15 09:30' },
    { name: 'Weekly Risk Report', schedule: 'Every Monday at 6:00 AM', status: 'Active', lastRun: '2025-06-09 06:00' },
    { name: 'Monthly Statement Generation', schedule: '1st of every month', status: 'Active', lastRun: '2025-06-01 00:00' },
    { name: 'KYC Document Review', schedule: 'Every 6 hours', status: 'Active', lastRun: '2025-06-15 12:00' },
    { name: 'Database Backup', schedule: 'Daily at 3:00 AM', status: 'Active', lastRun: '2025-06-15 03:00' },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Automation Tasks
      </h2>
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div
            key={task.name}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Cpu size={18} className="text-apex-gold" />
                <h3 className="font-sans text-[14px] text-apex-dark">
                  {task.name}
                </h3>
              </div>
              <span className="rounded-full bg-green-500/10 px-2.5 py-1 font-sans text-[11px] text-green-400">
                {task.status}
              </span>
            </div>
            <div className="mt-3 flex gap-6">
              <p className="font-sans text-[12px] text-apex-slate">
                Schedule: {task.schedule}
              </p>
              <p className="font-sans text-[12px] text-apex-slate">
                Last run: {task.lastRun}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LanguageManager() {
  const languages = [
    { code: 'en', name: 'English', flag: 'EN', status: true, default: true },
    { code: 'es', name: 'Spanish', flag: 'ES', status: true, default: false },
    { code: 'fr', name: 'French', flag: 'FR', status: true, default: false },
    { code: 'de', name: 'German', flag: 'DE', status: false, default: false },
    { code: 'zh', name: 'Chinese', flag: 'ZH', status: true, default: false },
    { code: 'ja', name: 'Japanese', flag: 'JA', status: false, default: false },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Manage Languages
      </h2>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['Language', 'Code', 'Status', 'Default', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {languages.map((lang) => (
              <tr
                key={lang.code}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {lang.name}
                </td>
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {lang.code}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      lang.status
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {lang.status ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {lang.default && (
                    <span className="rounded-full bg-apex-gold/10 px-2 py-0.5 font-sans text-[11px] text-apex-gold">
                      Default
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <button className="font-sans text-[12px] text-apex-gold hover:underline">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SecurityFirewall() {
  const rules = [
    { id: 1, name: 'Block IP after 5 failed logins', action: 'Block', duration: '24 hours', status: true },
    { id: 2, name: 'Require 2FA for withdrawals', action: 'Enforce', duration: 'Permanent', status: true },
    { id: 3, name: 'Rate limit API calls', action: 'Throttle', duration: '15 min', status: true },
    { id: 4, name: 'Geo-block restricted countries', action: 'Block', duration: 'Permanent', status: false },
    { id: 5, name: 'Suspicious activity alert', action: 'Notify', duration: 'Immediate', status: true },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Security Firewall
      </h2>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: 'Blocked Attempts (24h)', value: '142', icon: Lock },
          { label: 'Active Sessions', value: '384', icon: Eye },
          { label: 'Security Score', value: '94/100', icon: Shield },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <stat.icon size={18} className="text-apex-gold" />
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                  {stat.label}
                </p>
                <p className="font-display text-[20px] text-apex-dark">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="flex items-center justify-between rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div>
              <p className="font-sans text-[14px] text-apex-dark">
                {rule.name}
              </p>
              <p className="mt-0.5 font-sans text-[12px] text-apex-slate">
                Action: {rule.action} · Duration: {rule.duration}
              </p>
            </div>
            <button
              className={`relative h-6 w-11 rounded-full transition-colors ${
                rule.status ? 'bg-apex-gold' : 'bg-apex-text-muted/30'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  rule.status ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionServices() {
  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Transaction Services
      </h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Deposits
          </h3>
          <div className="flex flex-col gap-3">
            {[
              { method: 'Bank Transfer', count: 1240, volume: '$42.1M' },
              { method: 'Crypto (BTC)', count: 892, volume: '$18.3M' },
              { method: 'Crypto (ETH)', count: 654, volume: '$12.7M' },
              { method: 'Wire Transfer', count: 432, volume: '$28.5M' },
            ].map((item) => (
              <div
                key={item.method}
                className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-3"
              >
                <div>
                  <p className="font-sans text-[13px] text-apex-dark">
                    {item.method}
                  </p>
                  <p className="font-sans text-[11px] text-apex-slate">
                    {item.count} transactions
                  </p>
                </div>
                <p className="font-sans text-[13px] text-apex-gold">
                  {item.volume}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Withdrawals
          </h3>
          <div className="flex flex-col gap-3">
            {[
              { method: 'Bank Transfer', count: 890, volume: '$31.2M' },
              { method: 'Crypto (BTC)', count: 567, volume: '$11.8M' },
              { method: 'Crypto (ETH)', count: 432, volume: '$8.9M' },
              { method: 'Wire Transfer', count: 321, volume: '$22.1M' },
            ].map((item) => (
              <div
                key={item.method}
                className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-3"
              >
                <div>
                  <p className="font-sans text-[13px] text-apex-dark">
                    {item.method}
                  </p>
                  <p className="font-sans text-[11px] text-apex-slate">
                    {item.count} transactions
                  </p>
                </div>
                <p className="font-sans text-[13px] text-apex-gold">
                  {item.volume}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Settings
          </h3>
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                Min Deposit Amount
              </label>
              <input
                type="number"
                defaultValue={100}
                className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-2.5 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
              />
            </div>
            <div>
              <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                Min Withdrawal Amount
              </label>
              <input
                type="number"
                defaultValue={50}
                className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-2.5 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
              />
            </div>
            <div>
              <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                Processing Time
              </label>
              <select className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-2.5 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50">
                <option>Instant</option>
                <option>1-2 Business Days</option>
                <option>3-5 Business Days</option>
              </select>
            </div>
            <button className="mt-2 w-full rounded-full bg-apex-gold py-2.5 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MatrixScheme() {
  const levels = [
    { level: 1, name: 'Bronze', directReferrals: 3, bonus: '5%', color: '#CD7F32' },
    { level: 2, name: 'Silver', directReferrals: 10, bonus: '7%', color: '#C0C0C0' },
    { level: 3, name: 'Gold', directReferrals: 25, bonus: '10%', color: '#C4A265' },
    { level: 4, name: 'Platinum', directReferrals: 50, bonus: '12%', color: '#E5E4E2' },
    { level: 5, name: 'Diamond', directReferrals: 100, bonus: '15%', color: '#B9F2FF' },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Matrix Scheme
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {levels.map((level) => (
          <div
            key={level.level}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{ backgroundColor: `${level.color}20` }}
              >
                <Layers size={18} style={{ color: level.color }} />
              </div>
              <div>
                <h3 className="font-display text-[18px] text-apex-dark">
                  {level.name}
                </h3>
                <p className="font-sans text-[12px] text-apex-slate">
                  Level {level.level}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="font-sans text-[12px] text-apex-slate">
                  Direct Referrals
                </span>
                <span className="font-sans text-[13px] text-apex-dark">
                  {level.directReferrals}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[12px] text-apex-slate">
                  Commission Bonus
                </span>
                <span className="font-sans text-[13px] text-apex-gold">
                  {level.bonus}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-apex-dark/[0.06] bg-white p-5">
        <h3 className="mb-4 font-display text-[18px] text-apex-dark">
          Matrix Statistics
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {[
            { label: 'Total Members', value: '2,847' },
            { label: 'Active Matrices', value: '1,923' },
            { label: 'Total Commissions Paid', value: '$1.2M' },
            { label: 'Avg. Fill Rate', value: '68%' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-apex-dark/[0.04] p-4"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-[20px] text-apex-dark">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InvestmentControls() {
  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Investment Controls
      </h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Portfolio Allocation
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <RePieChart>
              <Pie
                data={investmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
              >
                {investmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(12,18,34,0.08)',
                  borderRadius: '8px',
                  color: '#0C1222',
                }}
              />
            </RePieChart>
          </ResponsiveContainer>
          <div className="mt-4 flex flex-wrap gap-4">
            {investmentData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-sans text-[12px] text-apex-slate">
                  {item.name} ({item.value}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Strategy Controls
          </h3>
          <div className="flex flex-col gap-4">
            {[
              { name: 'Momentum Alpha', status: 'Active', risk: 'Medium', returns: '+31.4%' },
              { name: 'Volatility Arbitrage', status: 'Active', risk: 'Low', returns: '+18.2%' },
              { name: 'Multi-Factor Equity', status: 'Active', risk: 'Medium', returns: '+24.7%' },
              { name: 'Macro Relative Value', status: 'Paused', risk: 'High', returns: '+42.1%' },
            ].map((strategy) => (
              <div
                key={strategy.name}
                className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4"
              >
                <div>
                  <p className="font-sans text-[14px] text-apex-dark">
                    {strategy.name}
                  </p>
                  <div className="mt-1 flex gap-3">
                    <span
                      className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                        strategy.status === 'Active'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}
                    >
                      {strategy.status}
                    </span>
                    <span className="rounded-full bg-apex-text/[0.06] px-2 py-0.5 font-sans text-[11px] text-apex-slate">
                      Risk: {strategy.risk}
                    </span>
                  </div>
                </div>
                <p className="font-sans text-[14px] text-apex-gold">
                  {strategy.returns}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-apex-dark/[0.06] bg-white p-5">
        <h3 className="mb-4 font-display text-[18px] text-apex-dark">
          Risk Parameters
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Max Position Size (% of portfolio)
            </label>
            <input
              type="number"
              defaultValue={25}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Stop Loss (%)
            </label>
            <input
              type="number"
              defaultValue={5}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Max Daily Drawdown (%)
            </label>
            <input
              type="number"
              defaultValue={3}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
        </div>
        <button className="mt-4 rounded-full bg-apex-gold px-8 py-2.5 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover">
          Update Risk Parameters
        </button>
      </div>
    </div>
  );
}

function TradeActivity() {
  const trades = [
    { id: 'TRD001', symbol: 'AAPL', type: 'Buy', quantity: 500, price: 189.52, pnl: '+2.4%', status: 'Open', time: '2025-06-15 14:32' },
    { id: 'TRD002', symbol: 'TSLA', type: 'Sell', quantity: 200, price: 248.15, pnl: '+1.8%', status: 'Closed', time: '2025-06-15 13:15' },
    { id: 'TRD003', symbol: 'NVDA', type: 'Buy', quantity: 150, price: 135.42, pnl: '+5.1%', status: 'Open', time: '2025-06-15 11:48' },
    { id: 'TRD004', symbol: 'MSFT', type: 'Buy', quantity: 300, price: 442.78, pnl: '-0.3%', status: 'Open', time: '2025-06-15 10:22' },
    { id: 'TRD005', symbol: 'GOOGL', type: 'Sell', quantity: 250, price: 178.93, pnl: '+3.2%', status: 'Closed', time: '2025-06-15 09:45' },
  ];

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Trade Activity
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Open Positions', value: '47' },
          { label: 'Closed Today', value: '23' },
          { label: 'Win Rate', value: '68.4%' },
          { label: 'Avg. Return', value: '+2.1%' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-[20px] text-apex-dark">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['ID', 'Symbol', 'Type', 'Quantity', 'Price', 'P&L', 'Status', 'Time'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {trade.id}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {trade.symbol}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      trade.type === 'Buy'
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {trade.type}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {trade.quantity}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  ${trade.price}
                </td>
                <td
                  className={`px-4 py-3 font-sans text-[13px] ${
                    trade.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {trade.pnl}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      trade.status === 'Open'
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'bg-apex-text/[0.06] text-apex-slate'
                    }`}
                  >
                    {trade.status}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[12px] text-apex-slate">
                  {trade.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AppearanceManager() {
  const [theme, setTheme] = useState({
    primaryColor: '#C4A265',
    darkMode: true,
    logoText: 'Apex Capital',
    favicon: 'default',
  });

  return (
    <div className="mx-auto max-w-[800px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-6 font-display text-[24px] text-apex-dark">
          Manage Appearance
        </h2>
        <div className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Brand Logo Text
            </label>
            <input
              type="text"
              value={theme.logoText}
              onChange={(e) => setTheme({ ...theme, logoText: e.target.value })}
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Primary Brand Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={theme.primaryColor}
                onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                className="h-10 w-10 cursor-pointer rounded border-0 bg-transparent"
              />
              <input
                type="text"
                value={theme.primaryColor}
                onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
                className="flex-1 rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-mono text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4">
            <div>
              <p className="font-sans text-[14px] text-apex-dark">
                Dark Mode Default
              </p>
              <p className="font-sans text-[12px] text-apex-slate">
                Use dark theme as the default appearance
              </p>
            </div>
            <button
              onClick={() => setTheme({ ...theme, darkMode: !theme.darkMode })}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                theme.darkMode ? 'bg-apex-gold' : 'bg-apex-text-muted/30'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  theme.darkMode ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
          <button className="mt-2 w-full rounded-full bg-apex-gold py-3 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover sm:w-auto sm:self-start sm:px-8">
            Save Appearance
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== USER MANAGEMENT ==================== */
function UserPanel() {
  const [users] = useState([
    { id: 'USR001', name: 'John Smith', email: 'john@example.com', balance: 125000, status: 'Active', kyc: 'Verified', joinDate: '2024-03-15' },
    { id: 'USR002', name: 'Sarah Lee', email: 'sarah@example.com', balance: 89200, status: 'Active', kyc: 'Verified', joinDate: '2024-05-22' },
    { id: 'USR003', name: 'Mike Chen', email: 'mike@example.com', balance: 34000, status: 'Inactive', kyc: 'Pending', joinDate: '2024-08-10' },
    { id: 'USR004', name: 'Emma Davis', email: 'emma@example.com', balance: 210000, status: 'Active', kyc: 'Verified', joinDate: '2024-01-08' },
    { id: 'USR005', name: 'Robert Kim', email: 'robert@example.com', balance: 67000, status: 'Active', kyc: 'Verified', joinDate: '2024-06-30' },
    { id: 'USR006', name: 'Lisa Wang', email: 'lisa@example.com', balance: 15000, status: 'Suspended', kyc: 'Rejected', joinDate: '2024-09-12' },
  ]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-[24px] text-apex-dark">
          User Panel
        </h2>
        <button className="rounded-full bg-apex-gold px-6 py-2 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover">
          Add User
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['ID', 'Name', 'Email', 'Balance', 'Status', 'KYC', 'Join Date', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {u.id}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {u.name}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                  {u.email}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  ${u.balance.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      u.status === 'Active'
                        ? 'bg-green-500/10 text-green-400'
                        : u.status === 'Inactive'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      u.kyc === 'Verified'
                        ? 'bg-green-500/10 text-green-400'
                        : u.kyc === 'Pending'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {u.kyc}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[12px] text-apex-slate">
                  {u.joinDate}
                </td>
                <td className="px-4 py-3">
                  <button className="font-sans text-[12px] text-apex-gold hover:underline">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DepositManagement() {
  const [deposits] = useState([
    { id: 'DEP001', user: 'John Smith', method: 'Bank Transfer', amount: 50000, status: 'Completed', date: '2025-06-15' },
    { id: 'DEP002', user: 'Sarah Lee', method: 'Crypto (BTC)', amount: 25000, status: 'Pending', date: '2025-06-15' },
    { id: 'DEP003', user: 'Emma Davis', method: 'Wire Transfer', amount: 100000, status: 'Processing', date: '2025-06-14' },
    { id: 'DEP004', user: 'Robert Kim', method: 'Crypto (ETH)', amount: 15000, status: 'Completed', date: '2025-06-14' },
    { id: 'DEP005', user: 'Lisa Wang', method: 'Bank Transfer', amount: 75000, status: 'Pending', date: '2025-06-13' },
  ]);

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Deposit Management
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Today', value: '$245,000' },
          { label: 'This Week', value: '$1.2M' },
          { label: 'This Month', value: '$4.8M' },
          { label: 'Pending', value: '$125,000' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-[20px] text-apex-dark">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['ID', 'User', 'Method', 'Amount', 'Status', 'Date'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deposits.map((d) => (
              <tr
                key={d.id}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {d.id}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {d.user}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                  {d.method}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  ${d.amount.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      d.status === 'Completed'
                        ? 'bg-green-500/10 text-green-400'
                        : d.status === 'Pending'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-blue-500/10 text-blue-400'
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[12px] text-apex-slate">
                  {d.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CashOutManagement() {
  const [withdrawals] = useState([
    { id: 'WDR001', user: 'John Smith', method: 'Bank Transfer', amount: 12000, status: 'Completed', date: '2025-06-15' },
    { id: 'WDR002', user: 'Sarah Lee', method: 'Crypto (BTC)', amount: 5000, status: 'Processing', date: '2025-06-15' },
    { id: 'WDR003', user: 'Mike Chen', method: 'Wire Transfer', amount: 25000, status: 'Pending', date: '2025-06-14' },
    { id: 'WDR004', user: 'Emma Davis', method: 'Bank Transfer', amount: 8000, status: 'Completed', date: '2025-06-14' },
    { id: 'WDR005', user: 'Robert Kim', method: 'Crypto (ETH)', amount: 3000, status: 'Pending', date: '2025-06-13' },
  ]);

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Cash Out Management
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Today', value: '$53,000' },
          { label: 'This Week', value: '$312,000' },
          { label: 'This Month', value: '$1.1M' },
          { label: 'Pending', value: '$28,000' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-[20px] text-apex-dark">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['ID', 'User', 'Method', 'Amount', 'Status', 'Date'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {withdrawals.map((w) => (
              <tr
                key={w.id}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {w.id}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {w.user}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                  {w.method}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  ${w.amount.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                      w.status === 'Completed'
                        ? 'bg-green-500/10 text-green-400'
                        : w.status === 'Pending'
                        ? 'bg-yellow-500/10 text-yellow-400'
                        : 'bg-blue-500/10 text-blue-400'
                    }`}
                  >
                    {w.status}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[12px] text-apex-slate">
                  {w.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReferralManagement() {
  const [referrals] = useState([
    { id: 'REF001', referrer: 'John Smith', referred: 'Alice Wang', level: 'Gold', commission: '$1,250', date: '2025-06-15' },
    { id: 'REF002', referrer: 'Sarah Lee', referred: 'Bob Martinez', level: 'Silver', commission: '$420', date: '2025-06-14' },
    { id: 'REF003', referrer: 'Emma Davis', referred: 'Carol White', level: 'Platinum', commission: '$2,800', date: '2025-06-14' },
    { id: 'REF004', referrer: 'Robert Kim', referred: 'Dan Brown', level: 'Bronze', commission: '$150', date: '2025-06-13' },
    { id: 'REF005', referrer: 'John Smith', referred: 'Eve Johnson', level: 'Gold', commission: '$980', date: '2025-06-12' },
  ]);

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Referral Management
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Referrals', value: '1,284' },
          { label: 'Active Referrers', value: '423' },
          { label: 'Commission Paid', value: '$892K' },
          { label: 'Avg. Commission', value: '$694' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-[20px] text-apex-dark">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-apex-dark/[0.06] bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-apex-dark/[0.06]">
              {['ID', 'Referrer', 'Referred', 'Level', 'Commission', 'Date'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {referrals.map((r) => (
              <tr
                key={r.id}
                className="border-b border-apex-dark/[0.04] last:border-0"
              >
                <td className="px-4 py-3 font-mono text-[12px] text-apex-slate">
                  {r.id}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {r.referrer}
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                  {r.referred}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-apex-gold/10 px-2 py-0.5 font-sans text-[11px] text-apex-gold">
                    {r.level}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-[13px] text-apex-gold">
                  {r.commission}
                </td>
                <td className="px-4 py-3 font-sans text-[12px] text-apex-slate">
                  {r.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SupportPanel() {
  const [tickets, setTickets] = useState([
    { id: 'TKT001', subject: 'Deposit not reflecting', user: 'Alice Wang', status: 'Open', priority: 'High', date: '2025-06-15' },
    { id: 'TKT002', subject: 'KYC verification issue', user: 'Bob Martinez', status: 'In Progress', priority: 'Medium', date: '2025-06-14' },
    { id: 'TKT003', subject: 'Withdrawal delay', user: 'Carol White', status: 'Resolved', priority: 'Low', date: '2025-06-13' },
    { id: 'TKT004', subject: 'Account access problem', user: 'Dan Brown', status: 'Open', priority: 'High', date: '2025-06-12' },
    { id: 'TKT005', subject: 'Investment question', user: 'Eve Johnson', status: 'In Progress', priority: 'Medium', date: '2025-06-11' },
  ]);

  const [replyText, setReplyText] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

  return (
    <div>
      <h2 className="mb-6 font-display text-[24px] text-apex-dark">
        Help & Support
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Open Tickets', value: '12' },
          { label: 'In Progress', value: '8' },
          { label: 'Resolved Today', value: '15' },
          { label: 'Avg. Response', value: '2.4h' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-4"
          >
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-[20px] text-apex-dark">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="rounded-xl border border-apex-dark/[0.06] bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-apex-slate">
                    {ticket.id}
                  </span>
                  <h3 className="font-sans text-[14px] text-apex-dark">
                    {ticket.subject}
                  </h3>
                </div>
                <p className="mt-1 font-sans text-[12px] text-apex-slate">
                  {ticket.user} · {ticket.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                    ticket.priority === 'High'
                      ? 'bg-red-500/10 text-red-400'
                      : ticket.priority === 'Medium'
                      ? 'bg-yellow-500/10 text-yellow-400'
                      : 'bg-green-500/10 text-green-400'
                  }`}
                >
                  {ticket.priority}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                    ticket.status === 'Open'
                      ? 'bg-blue-500/10 text-blue-400'
                      : ticket.status === 'Resolved'
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}
                >
                  {ticket.status}
                </span>
              </div>
            </div>
            {selectedTicket === ticket.id && (
              <div className="mt-4 border-t border-apex-dark/[0.06] pt-4">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply..."
                  className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
                  rows={3}
                />
                <div className="mt-3 flex gap-3">
                  <button
                    onClick={() => {
                      setSelectedTicket(null);
                      setReplyText('');
                    }}
                    className="rounded-full bg-apex-gold px-6 py-2 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover"
                  >
                    Send Reply
                  </button>
                  <button
                    onClick={() => {
                      setTickets(
                        tickets.map((t) =>
                          t.id === ticket.id ? { ...t, status: 'Resolved' } : t
                        )
                      );
                    }}
                    className="rounded-full border border-apex-dark/[0.08] px-6 py-2 font-sans text-[13px] text-apex-slate transition-all hover:text-apex-dark"
                  >
                    Mark Resolved
                  </button>
                </div>
              </div>
            )}
            {selectedTicket !== ticket.id && (
              <button
                onClick={() => setSelectedTicket(ticket.id)}
                className="mt-3 font-sans text-[12px] text-apex-gold hover:underline"
              >
                Reply
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

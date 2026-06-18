import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/store/authStore';
import {
  LayoutDashboard, Wallet, Layers, PieChart, TrendingUp,
  DollarSign, Gift, HelpCircle, LogOut, ChevronLeft, ChevronRight,
  Bell, ArrowUpRight, ArrowDownRight, CreditCard,
  Bitcoin, Landmark, Copy, CheckCircle, AlertCircle, MessageSquare
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from 'recharts';

interface MenuItem {
  label: string;
  icon: React.ElementType;
  id: string;
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { label: 'Deposit Cash', icon: Wallet, id: 'deposit' },
  { label: 'Matrix Scheme', icon: Layers, id: 'matrix' },
  { label: 'Investment Scheme', icon: PieChart, id: 'investment' },
  { label: 'Trading', icon: TrendingUp, id: 'trading' },
  { label: 'Cash Out', icon: DollarSign, id: 'cashout' },
  { label: 'Referrals', icon: Gift, id: 'referrals' },
  { label: 'Help & Support', icon: HelpCircle, id: 'support' },
];

const portfolioData = [
  { month: 'Jan', value: 100000 },
  { month: 'Feb', value: 108500 },
  { month: 'Mar', value: 112000 },
  { month: 'Apr', value: 125000 },
  { month: 'May', value: 118000 },
  { month: 'Jun', value: 132000 },
];

const recentActivity = [
  { id: 'ACT001', type: 'deposit', description: 'Bank Transfer Deposit', amount: 25000, date: '2025-06-15', status: 'Completed' },
  { id: 'ACT002', type: 'investment', description: 'Momentum Alpha Investment', amount: 15000, date: '2025-06-14', status: 'Active' },
  { id: 'ACT003', type: 'withdrawal', description: 'Cash Out to Bank', amount: 5000, date: '2025-06-13', status: 'Completed' },
  { id: 'ACT004', type: 'dividend', description: 'Quarterly Dividend', amount: 2800, date: '2025-06-12', status: 'Credited' },
  { id: 'ACT005', type: 'referral', description: 'Referral Commission', amount: 420, date: '2025-06-11', status: 'Credited' },
];

export default function UserDashboard() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!isAuthenticated) {
    return null;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <UserDashboardOverview />;
      case 'deposit':
        return <DepositCash />;
      case 'matrix':
        return <UserMatrixScheme />;
      case 'investment':
        return <UserInvestmentScheme />;
      case 'trading':
        return <UserTrading />;
      case 'cashout':
        return <UserCashOut />;
      case 'referrals':
        return <UserReferrals />;
      case 'support':
        return <UserSupport />;
      default:
        return <UserDashboardOverview />;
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
              My Account
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-apex-slate hover:text-apex-dark"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        {/* Balance Card */}
        {sidebarOpen && (
          <div className="mx-4 mt-4 rounded-xl border border-apex-gold/20 bg-apex-gold/5 p-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-apex-slate">
              Total Balance
            </p>
            <p className="mt-1 font-display text-[24px] text-apex-gold">
              ${user?.balance?.toLocaleString() || '0'}
            </p>
            <p className="mt-1 font-sans text-[12px] text-green-400">
              +12.4% this month
            </p>
          </div>
        )}

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 font-sans text-[13px] transition-colors ${
                activeSection === item.id
                  ? 'text-apex-gold'
                  : 'text-apex-slate hover:text-apex-dark'
              }`}
            >
              <item.icon size={18} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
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
            {menuItems.find((m) => m.id === activeSection)?.label || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative text-apex-slate hover:text-apex-dark">
              <Bell size={20} />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-apex-gold text-[10px] text-apex-bg">
                2
              </span>
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-apex-gold/20 font-sans text-[12px] text-apex-gold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="hidden font-sans text-[13px] text-apex-dark sm:block">
                {user?.name || 'User'}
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

/* ==================== USER DASHBOARD OVERVIEW ==================== */
function UserDashboardOverview() {
  const { user } = useAuthStore();

  const stats = [
    { label: 'Total Balance', value: `$${user?.balance?.toLocaleString() || '0'}`, change: '+12.4%', icon: Wallet },
    { label: 'Active Investments', value: '$89,200', change: '+8.2%', icon: PieChart },
    { label: 'Total Returns', value: '$12,450', change: '+15.3%', icon: TrendingUp },
    { label: 'Referral Earnings', value: '$2,840', change: '+5.1%', icon: Gift },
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

      {/* Portfolio Chart & Recent Activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Portfolio Performance
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={portfolioData}>
              <defs>
                <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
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
              <Area type="monotone" dataKey="value" stroke="#C4A265" fillOpacity={1} fill="url(#colorPortfolio)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-5">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Recent Activity
          </h3>
          <div className="flex flex-col gap-3">
            {recentActivity.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-3"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    act.type === 'deposit' ? 'bg-green-500/10' :
                    act.type === 'withdrawal' ? 'bg-red-500/10' :
                    act.type === 'investment' ? 'bg-blue-500/10' :
                    'bg-apex-gold/10'
                  }`}>
                    {act.type === 'deposit' ? <ArrowDownRight size={14} className="text-green-400" /> :
                     act.type === 'withdrawal' ? <ArrowUpRight size={14} className="text-red-400" /> :
                     act.type === 'investment' ? <PieChart size={14} className="text-blue-400" /> :
                     <DollarSign size={14} className="text-apex-gold" />}
                  </div>
                  <div>
                    <p className="font-sans text-[13px] text-apex-dark">
                      {act.description}
                    </p>
                    <p className="font-sans text-[11px] text-apex-slate">
                      {act.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-sans text-[13px] ${
                    act.type === 'withdrawal' ? 'text-red-400' : 'text-green-400'
                  }`}>
                    {act.type === 'withdrawal' ? '-' : '+'}${act.amount.toLocaleString()}
                  </p>
                  <p className="font-sans text-[11px] text-apex-slate">
                    {act.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== DEPOSIT CASH ==================== */
function DepositCash() {
  const { updateBalance } = useAuthStore();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank');
  const [success, setSuccess] = useState(false);

  const depositMethods = [
    { id: 'bank', name: 'Bank Transfer', icon: Landmark, description: '1-2 business days' },
    { id: 'crypto-btc', name: 'Bitcoin (BTC)', icon: Bitcoin, description: 'Network confirmation required' },
    { id: 'crypto-eth', name: 'Ethereum (ETH)', icon: Bitcoin, description: 'Network confirmation required' },
    { id: 'wire', name: 'Wire Transfer', icon: CreditCard, description: 'Same day processing' },
  ];

  const handleDeposit = () => {
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      updateBalance(numAmount);
      setSuccess(true);
      setAmount('');
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="mx-auto max-w-[600px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-2 font-display text-[24px] text-apex-dark">
          Deposit Cash
        </h2>
        <p className="mb-6 font-sans text-[14px] text-apex-slate">
          Add funds to your investment account.
        </p>

        {success && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3">
            <CheckCircle size={16} className="text-green-400" />
            <span className="font-sans text-[14px] text-green-400">
              Deposit successful! Funds will be credited shortly.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Select Method
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {depositMethods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-3 rounded-lg border p-4 transition-all ${
                    method === m.id
                      ? 'border-apex-gold/50 bg-apex-gold/5'
                      : 'border-apex-dark/[0.06] hover:border-apex-dark/[0.12]'
                  }`}
                >
                  <m.icon size={20} className="text-apex-gold" />
                  <div className="text-left">
                    <p className="font-sans text-[13px] text-apex-dark">
                      {m.name}
                    </p>
                    <p className="font-sans text-[11px] text-apex-slate">
                      {m.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Amount (USD)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
          </div>

          <div className="rounded-lg border border-apex-dark/[0.04] p-4">
            <div className="flex justify-between">
              <span className="font-sans text-[13px] text-apex-slate">
                Deposit Fee
              </span>
              <span className="font-sans text-[13px] text-apex-dark">
                $0.00
              </span>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="font-sans text-[13px] text-apex-slate">
                Processing Time
              </span>
              <span className="font-sans text-[13px] text-apex-dark">
                Instant - 2 business days
              </span>
            </div>
          </div>

          <button
            onClick={handleDeposit}
            disabled={!amount || parseFloat(amount) <= 0}
            className="w-full rounded-full bg-apex-gold py-3.5 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover disabled:opacity-50"
          >
            Deposit Now
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== MATRIX SCHEME ==================== */
function UserMatrixScheme() {
  const matrixLevels = [
    { level: 1, name: 'Bronze', referrals: 3, bonus: '5%', progress: 100, color: '#CD7F32' },
    { level: 2, name: 'Silver', referrals: 10, bonus: '7%', progress: 70, color: '#C0C0C0' },
    { level: 3, name: 'Gold', referrals: 25, bonus: '10%', progress: 40, color: '#C4A265' },
    { level: 4, name: 'Platinum', referrals: 50, bonus: '12%', progress: 20, color: '#E5E4E2' },
    { level: 5, name: 'Diamond', referrals: 100, bonus: '15%', progress: 10, color: '#B9F2FF' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-2 font-display text-[24px] text-apex-dark">
          Matrix Scheme
        </h2>
        <p className="mb-6 font-sans text-[14px] text-apex-slate">
          Build your referral network and earn commissions at every level.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Your Level', value: 'Silver' },
            { label: 'Direct Referrals', value: '7' },
            { label: 'Network Size', value: '23' },
            { label: 'Total Earnings', value: '$1,840' },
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

        <div className="flex flex-col gap-4">
          {matrixLevels.map((level) => (
            <div
              key={level.level}
              className="rounded-lg border border-apex-dark/[0.04] p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${level.color}20` }}
                  >
                    <Layers size={18} style={{ color: level.color }} />
                  </div>
                  <div>
                    <h3 className="font-display text-[16px] text-apex-dark">
                      {level.name}
                    </h3>
                    <p className="font-sans text-[12px] text-apex-slate">
                      {level.referrals} referrals required · {level.bonus} bonus
                    </p>
                  </div>
                </div>
                <span className="font-sans text-[14px] text-apex-gold">
                  {level.progress}%
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-apex-text/[0.06]">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${level.progress}%`,
                    backgroundColor: level.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== INVESTMENT SCHEME ==================== */
function UserInvestmentScheme() {
  const { updateBalance } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [investAmount, setInvestAmount] = useState('');
  const [success, setSuccess] = useState(false);

  const plans = [
    {
      id: 'momentum',
      name: 'Momentum Alpha',
      minInvest: 10000,
      returns: '24-32%',
      risk: 'Medium',
      duration: '12 months',
      description: 'Systematic trend-following across 80+ global markets',
    },
    {
      id: 'volatility',
      name: 'Volatility Arbitrage',
      minInvest: 25000,
      returns: '15-22%',
      risk: 'Low',
      duration: '6 months',
      description: 'Exploiting mispriced volatility surfaces',
    },
    {
      id: 'multifactor',
      name: 'Multi-Factor Equity',
      minInvest: 5000,
      returns: '18-26%',
      risk: 'Medium',
      duration: '12 months',
      description: 'Proprietary factor models targeting market premia',
    },
    {
      id: 'macro',
      name: 'Macro Relative Value',
      minInvest: 50000,
      returns: '30-45%',
      risk: 'High',
      duration: '18 months',
      description: 'Cross-asset convergence trades',
    },
  ];

  const handleInvest = () => {
    const numAmount = parseFloat(investAmount);
    if (numAmount > 0) {
      updateBalance(-numAmount);
      setSuccess(true);
      setInvestAmount('');
      setSelectedPlan(null);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {success && (
        <div className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3">
          <CheckCircle size={16} className="text-green-400" />
          <span className="font-sans text-[14px] text-green-400">
            Investment successful! Your portfolio has been updated.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`cursor-pointer rounded-xl border p-5 transition-all ${
              selectedPlan === plan.id
                ? 'border-apex-gold/50 bg-apex-gold/5'
                : 'border-apex-dark/[0.06] bg-white hover:border-apex-dark/[0.12]'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[18px] text-apex-dark">
                {plan.name}
              </h3>
              <span
                className={`rounded-full px-2.5 py-1 font-sans text-[11px] ${
                  plan.risk === 'Low'
                    ? 'bg-green-500/10 text-green-400'
                    : plan.risk === 'Medium'
                    ? 'bg-yellow-500/10 text-yellow-400'
                    : 'bg-red-500/10 text-red-400'
                }`}
              >
                {plan.risk} Risk
              </span>
            </div>
            <p className="mt-2 font-sans text-[13px] text-apex-slate">
              {plan.description}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="font-sans text-[12px] text-apex-slate">
                  Expected Returns
                </span>
                <span className="font-sans text-[13px] text-apex-gold">
                  {plan.returns} APY
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[12px] text-apex-slate">
                  Min. Investment
                </span>
                <span className="font-sans text-[13px] text-apex-dark">
                  ${plan.minInvest.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[12px] text-apex-slate">
                  Duration
                </span>
                <span className="font-sans text-[13px] text-apex-dark">
                  {plan.duration}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
          <h3 className="mb-4 font-display text-[18px] text-apex-dark">
            Invest in {plans.find((p) => p.id === selectedPlan)?.name}
          </h3>
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              type="number"
              value={investAmount}
              onChange={(e) => setInvestAmount(e.target.value)}
              placeholder={`Min. $${plans.find((p) => p.id === selectedPlan)?.minInvest.toLocaleString()}`}
              className="flex-1 rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
            <button
              onClick={handleInvest}
              disabled={!investAmount || parseFloat(investAmount) <= 0}
              className="rounded-full bg-apex-gold px-8 py-3 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover disabled:opacity-50"
            >
              Invest Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== TRADING ==================== */
function UserTrading() {
  const watchlist = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.52, change: '+1.24%', volume: '52.3M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.15, change: '-0.82%', volume: '38.1M' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 135.42, change: '+3.15%', volume: '67.8M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 442.78, change: '+0.56%', volume: '21.4M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 178.93, change: '-1.12%', volume: '29.7M' },
    { symbol: 'AMZN', name: 'Amazon.com', price: 198.45, change: '+2.08%', volume: '43.2M' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-2 font-display text-[24px] text-apex-dark">
          Trading
        </h2>
        <p className="mb-6 font-sans text-[14px] text-apex-slate">
          Monitor market movements and execute trades.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Portfolio Value', value: '$125,000' },
            { label: 'Day P&L', value: '+$1,240' },
            { label: 'Open Positions', value: '8' },
            { label: 'Buying Power', value: '$35,800' },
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

        <h3 className="mb-4 font-display text-[18px] text-apex-dark">
          Watchlist
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-apex-dark/[0.06]">
                {['Symbol', 'Name', 'Price', 'Change', 'Volume', 'Action'].map((h) => (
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
              {watchlist.map((stock) => (
                <tr
                  key={stock.symbol}
                  className="border-b border-apex-dark/[0.04] last:border-0"
                >
                  <td className="px-4 py-3 font-sans text-[14px] font-medium text-apex-dark">
                    {stock.symbol}
                  </td>
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                    {stock.name}
                  </td>
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                    ${stock.price}
                  </td>
                  <td
                    className={`px-4 py-3 font-sans text-[13px] ${
                      stock.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {stock.change}
                  </td>
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                    {stock.volume}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="rounded bg-green-500/10 px-3 py-1 font-sans text-[11px] text-green-400 transition-colors hover:bg-green-500/20">
                        Buy
                      </button>
                      <button className="rounded bg-red-500/10 px-3 py-1 font-sans text-[11px] text-red-400 transition-colors hover:bg-red-500/20">
                        Sell
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ==================== CASH OUT ==================== */
function UserCashOut() {
  const { user, updateBalance } = useAuthStore();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank');
  const [success, setSuccess] = useState(false);

  const withdrawalMethods = [
    { id: 'bank', name: 'Bank Transfer', icon: Landmark, fee: '1.5%', min: 50 },
    { id: 'crypto-btc', name: 'Bitcoin (BTC)', icon: Bitcoin, fee: '0.5%', min: 100 },
    { id: 'wire', name: 'Wire Transfer', icon: CreditCard, fee: '$25', min: 500 },
  ];

  const handleWithdraw = () => {
    const numAmount = parseFloat(amount);
    if (numAmount > 0 && numAmount <= (user?.balance || 0)) {
      updateBalance(-numAmount);
      setSuccess(true);
      setAmount('');
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="mx-auto max-w-[600px]">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-2 font-display text-[24px] text-apex-dark">
          Cash Out
        </h2>
        <p className="mb-6 font-sans text-[14px] text-apex-slate">
          Withdraw funds from your account.
        </p>

        <div className="mb-4 rounded-lg border border-apex-gold/20 bg-apex-gold/5 p-4">
          <p className="font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
            Available Balance
          </p>
          <p className="mt-1 font-display text-[28px] text-apex-gold">
            ${user?.balance?.toLocaleString() || '0'}
          </p>
        </div>

        {success && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3">
            <CheckCircle size={16} className="text-green-400" />
            <span className="font-sans text-[14px] text-green-400">
              Withdrawal request submitted! Processing time: 1-2 business days.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Withdrawal Method
            </label>
            <div className="flex flex-col gap-3">
              {withdrawalMethods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center justify-between rounded-lg border p-4 transition-all ${
                    method === m.id
                      ? 'border-apex-gold/50 bg-apex-gold/5'
                      : 'border-apex-dark/[0.06] hover:border-apex-dark/[0.12]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <m.icon size={20} className="text-apex-gold" />
                    <span className="font-sans text-[13px] text-apex-dark">
                      {m.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[12px] text-apex-slate">
                      Fee: {m.fee}
                    </p>
                    <p className="font-sans text-[11px] text-apex-slate">
                      Min: ${m.min}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
              Amount (USD)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
            />
            {amount && parseFloat(amount) > (user?.balance || 0) && (
              <p className="mt-2 flex items-center gap-1 font-sans text-[12px] text-red-400">
                <AlertCircle size={12} />
                Amount exceeds available balance
              </p>
            )}
          </div>

          <button
            onClick={handleWithdraw}
            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > (user?.balance || 0)}
            className="w-full rounded-full bg-apex-gold py-3.5 font-sans text-[14px] text-apex-bg transition-all hover:bg-apex-gold-hover disabled:opacity-50"
          >
            Request Withdrawal
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== REFERRALS ==================== */
function UserReferrals() {
  const { user } = useAuthStore();
  const [copied, setCopied] = useState(false);

  const referralLink = `https://apexcapital.com/register?ref=${user?.referralCode || 'REF123'}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const referrals = [
    { name: 'Alice Wang', date: '2025-06-10', commission: '$250', status: 'Active' },
    { name: 'Bob Martinez', date: '2025-06-08', commission: '$180', status: 'Active' },
    { name: 'Carol White', date: '2025-06-05', commission: '$320', status: 'Active' },
    { name: 'Dan Brown', date: '2025-06-01', commission: '$95', status: 'Pending' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <h2 className="mb-2 font-display text-[24px] text-apex-dark">
          Referrals
        </h2>
        <p className="mb-6 font-sans text-[14px] text-apex-slate">
          Invite friends and earn commissions on their investments.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Total Referrals', value: '7' },
            { label: 'Active Referrals', value: '6' },
            { label: 'Commission Earned', value: '$2,840' },
            { label: 'This Month', value: '$420' },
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

        <div className="mb-6 rounded-lg border border-apex-gold/20 bg-apex-gold/5 p-4">
          <p className="font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
            Your Referral Link
          </p>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="flex-1 rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-2.5 font-mono text-[12px] text-apex-dark outline-none"
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg bg-apex-gold px-4 py-2.5 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover"
            >
              {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <h3 className="mb-4 font-display text-[18px] text-apex-dark">
          Your Referrals
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-apex-dark/[0.06]">
                {['Name', 'Date', 'Commission', 'Status'].map((h) => (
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
              {referrals.map((ref, i) => (
                <tr
                  key={i}
                  className="border-b border-apex-dark/[0.04] last:border-0"
                >
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-dark">
                    {ref.name}
                  </td>
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-slate">
                    {ref.date}
                  </td>
                  <td className="px-4 py-3 font-sans text-[13px] text-apex-gold">
                    {ref.commission}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 font-sans text-[11px] ${
                        ref.status === 'Active'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}
                    >
                      {ref.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ==================== HELP & SUPPORT ==================== */
function UserSupport() {
  const [tickets, setTickets] = useState([
    { id: 'TKT001', subject: 'Deposit not reflecting', status: 'Open', date: '2025-06-15', replies: 2 },
    { id: 'TKT002', subject: 'Question about Momentum Alpha', status: 'Resolved', date: '2025-06-10', replies: 5 },
  ]);

  const [newTicket, setNewTicket] = useState({ subject: '', message: '' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = () => {
    if (newTicket.subject && newTicket.message) {
      const ticket = {
        id: `TKT${String(tickets.length + 1).padStart(3, '0')}`,
        subject: newTicket.subject,
        status: 'Open' as const,
        date: new Date().toISOString().split('T')[0],
        replies: 0,
      };
      setTickets([ticket, ...tickets]);
      setNewTicket({ subject: '', message: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-apex-dark/[0.06] bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-[24px] text-apex-dark">
              Help & Support
            </h2>
            <p className="mt-1 font-sans text-[14px] text-apex-slate">
              Create a support ticket or view your existing tickets.
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-full bg-apex-gold px-6 py-2.5 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover"
          >
            <MessageSquare size={16} />
            New Ticket
          </button>
        </div>

        {showForm && (
          <div className="mb-6 rounded-lg border border-apex-dark/[0.06] p-4">
            <h3 className="mb-4 font-display text-[16px] text-apex-dark">
              Create New Ticket
            </h3>
            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                  Subject
                </label>
                <input
                  type="text"
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                  placeholder="Brief description of your issue"
                  className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
                />
              </div>
              <div>
                <label className="mb-2 block font-sans text-[12px] uppercase tracking-[0.08em] text-apex-slate">
                  Message
                </label>
                <textarea
                  value={newTicket.message}
                  onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                  placeholder="Describe your issue in detail..."
                  rows={4}
                  className="w-full rounded-lg border border-apex-dark/[0.08] bg-apex-bg px-4 py-3 font-sans text-[14px] text-apex-dark outline-none focus:border-apex-gold/50"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleSubmit}
                  className="rounded-full bg-apex-gold px-6 py-2.5 font-sans text-[13px] text-apex-bg transition-all hover:bg-apex-gold-hover"
                >
                  Submit Ticket
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-full border border-apex-dark/[0.08] px-6 py-2.5 font-sans text-[13px] text-apex-slate transition-all hover:text-apex-dark"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <h3 className="mb-4 font-display text-[18px] text-apex-dark">
          Your Tickets
        </h3>
        <div className="flex flex-col gap-3">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="flex items-center justify-between rounded-lg border border-apex-dark/[0.04] p-4"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-apex-slate">
                    {ticket.id}
                  </span>
                  <p className="font-sans text-[14px] text-apex-dark">
                    {ticket.subject}
                  </p>
                </div>
                <p className="mt-1 font-sans text-[12px] text-apex-slate">
                  {ticket.date} · {ticket.replies} replies
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 font-sans text-[11px] ${
                  ticket.status === 'Open'
                    ? 'bg-blue-500/10 text-blue-400'
                    : 'bg-green-500/10 text-green-400'
                }`}
              >
                {ticket.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

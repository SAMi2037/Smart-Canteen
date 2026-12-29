import React, { useState } from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  AlertTriangle, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Layers, 
  ArrowUpRight, 
  Filter, 
  RefreshCw, 
  ChevronRight,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { DASHBOARD_ORDERS, INVENTORY_STATUS } from '../data/mockData';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'inventory' | 'analytics'
  const [orders, setOrders] = useState(DASHBOARD_ORDERS);
  const [orderFilter, setOrderFilter] = useState('All');

  // Interactive demo action: change an order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status: newStatus,
            badgeColor:
              newStatus === 'Ready'
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : newStatus === 'Served'
                ? 'bg-blue-100 text-blue-800 border-blue-300'
                : ord.badgeColor,
          };
        }
        return ord;
      })
    );
  };

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'All') return true;
    return o.status === orderFilter;
  });

  return (
    <section id="dashboard-preview" className="py-24 bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Cafeteria Operations Suite</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight">
            Built for Cafeteria Managers & Kitchen Staff.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Gain complete visibility over kitchen preparation, table dispatches, inventory burn rates, and daily revenue in one unified, real-time command center.
          </p>
        </div>

        {/* Dashboard Mockup Outer Container */}
        <div className="mt-16 rounded-3xl bg-slate-900 shadow-2xl border border-slate-800 overflow-hidden text-slate-100">
          
          {/* Dashboard Window Header Bar */}
          <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            
            {/* Window Controls & Title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="h-4 w-px bg-slate-800" />
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>SmartCanteen (powered by The Noobs) OS v3.4 • North University Hub</span>
              </div>
            </div>

            {/* View Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-medium">
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'orders'
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Kitchen Orders (KDS)
              </button>
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'inventory'
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Food Stock Status
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'analytics'
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Revenue & Peaks
              </button>
            </div>

          </div>

          {/* Top 4 KPI Metrics Cards */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-900/60 border-b border-slate-800/80">
            
            {/* Total Orders Today */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 font-medium">Total Orders Today</span>
                <div className="text-2xl font-bold font-display text-white mt-1">348</div>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <TrendingUp className="w-3 h-3" />
                  +18.4% vs yesterday
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            {/* Pending Orders */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 font-medium">Pending In Kitchen</span>
                <div className="text-2xl font-bold font-display text-amber-400 mt-1">12</div>
                <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" />
                  Avg wait: 7.2 mins
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
                <ChefHat className="w-5 h-5" />
              </div>
            </div>

            {/* Completed Orders */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 font-medium">Completed Orders</span>
                <div className="text-2xl font-bold font-display text-emerald-400 mt-1">331</div>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3 h-3" />
                  95.1% fulfillment rate
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            {/* Total Sales in BDT */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 font-medium">Total Sales (Today)</span>
                <div className="text-2xl font-bold font-display text-white mt-1">৳84,250</div>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <TrendingUp className="w-3 h-3" />
                  +৳12,400 peak lunch
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold text-lg">
                ৳
              </div>
            </div>

          </div>

          {/* Main Content Area based on Tab */}
          <div className="p-6">
            
            {/* TAB 1: Kitchen Orders Display */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                
                {/* Orders table controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">Live Customer Orders</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-medium">
                      Real-time Feed
                    </span>
                  </div>

                  {/* Filter pills */}
                  <div className="flex items-center gap-1.5 text-xs">
                    {['All', 'Preparing', 'Ready', 'Served'].map((flt) => (
                      <button
                        key={flt}
                        onClick={() => setOrderFilter(flt)}
                        className={`px-2.5 py-1 rounded-lg transition-colors ${
                          orderFilter === flt
                            ? 'bg-slate-700 text-white font-bold'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {flt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Orders Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-4 py-3">Order ID</th>
                        <th className="px-4 py-3">Table</th>
                        <th className="px-4 py-3">Ordered Items</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Placed</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Quick Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-300">
                      {filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="px-4 py-3 font-mono font-bold text-emerald-400">
                            {ord.id}
                          </td>
                          <td className="px-4 py-3 font-semibold text-white">
                            {ord.table}
                          </td>
                          <td className="px-4 py-3 text-slate-200">
                            {ord.items}
                          </td>
                          <td className="px-4 py-3 font-bold text-white">
                            {ord.amount}
                          </td>
                          <td className="px-4 py-3 text-slate-400">
                            {ord.time}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border inline-flex items-center gap-1 ${ord.badgeColor}`}>
                              {ord.status === 'Preparing' && <ChefHat className="w-3 h-3" />}
                              {ord.status === 'Ready' && <CheckCircle2 className="w-3 h-3" />}
                              <span>{ord.status}</span>
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            {ord.status === 'Preparing' && (
                              <button
                                onClick={() => updateOrderStatus(ord.id, 'Ready')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-all shadow-sm"
                              >
                                Mark Ready
                              </button>
                            )}
                            {ord.status === 'Ready' && (
                              <button
                                onClick={() => updateOrderStatus(ord.id, 'Served')}
                                className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-all shadow-sm"
                              >
                                Mark Served
                              </button>
                            )}
                            {(ord.status === 'Served' || ord.status === 'Completed') && (
                              <span className="text-slate-500 text-[11px] italic">Delivered ✓</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                  <span>💡 Tip: Click "Mark Ready" to simulate kitchen ticket dispatch in real-time.</span>
                  <span className="font-semibold text-emerald-400">Auto-refresh: 5s</span>
                </div>

              </div>
            )}

            {/* TAB 2: Food Stock Status */}
            {activeTab === 'inventory' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">Smart Inventory & Ingredient Burn Rate</h4>
                    <p className="text-xs text-slate-400">Stock updates dynamically with each placed order to prevent counter stockouts.</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold">
                    4 Monitored Key Items
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {INVENTORY_STATUS.map((inv, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">{inv.item}</span>
                        <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                          inv.stock < 25 
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Remaining: <strong className="text-white">{inv.stock} {inv.unit}</strong></span>
                        <span>Capacity: {inv.total} {inv.unit}</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${inv.color}`} 
                          style={{ width: `${(inv.stock / inv.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span><strong>Stock Warning:</strong> Fresh Mango Pulp is below 20%. Kitchen notification sent to commissary supplier.</span>
                </div>
              </div>
            )}

            {/* TAB 3: Revenue & Hourly Peak Analytics */}
            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">Peak Hours Order Volume & Sales</h4>
                    <p className="text-xs text-slate-400">Shows order volume surge between 12:00 PM and 2:30 PM (lunch break rush).</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                    Highest: 1:00 PM Peak
                  </span>
                </div>

                {/* Simulated Chart Bars */}
                <div className="h-44 flex items-end justify-between gap-2 pt-6 px-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                  {[
                    { time: '9 AM', orders: 18, height: '20%' },
                    { time: '10 AM', orders: 32, height: '32%' },
                    { time: '11 AM', orders: 48, height: '45%' },
                    { time: '12 PM', orders: 94, height: '85%' },
                    { time: '1 PM', orders: 118, height: '100%', peak: true },
                    { time: '2 PM', orders: 76, height: '70%' },
                    { time: '3 PM', orders: 42, height: '40%' },
                    { time: '4 PM', orders: 25, height: '25%' },
                  ].map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                      <div className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                        {bar.orders}
                      </div>
                      <div 
                        className={`w-full max-w-[36px] rounded-t-lg transition-all ${
                          bar.peak 
                            ? 'bg-gradient-to-t from-emerald-600 to-brand-lime shadow-glow' 
                            : 'bg-slate-700 hover:bg-emerald-500/80'
                        }`}
                        style={{ height: bar.height }}
                      />
                      <span className="text-[10px] text-slate-400 font-medium">
                        {bar.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-400">Peak Turnaround Time</span>
                    <div className="text-base font-bold text-white mt-0.5">6.8 min / order</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-400">Average Ticket Size</span>
                    <div className="text-base font-bold text-white mt-0.5">৳365 BDT</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <span className="text-slate-400">Payment Breakdown</span>
                    <div className="text-base font-bold text-white mt-0.5">bKash 58% • Cash 42%</div>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Bottom Callout Bar */}
          <div className="px-6 py-4 bg-slate-950 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>SmartCanteen runs seamlessly on any tablet, POS terminal, or kitchen touchscreen display.</span>
            </span>
            <a href="#contact" className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1">
              <span>Request Cafeteria Manager Trial</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

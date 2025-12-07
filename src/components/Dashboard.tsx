import { useEffect, useState, useMemo } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import type { Quote, Order, Contract } from '../types';
import { useAuth } from '../hooks/useAuth';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { TrendingUp, FileText, Truck, FileSignature, DollarSign, Search, Download, RefreshCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface ChartDataItem {
  month: string;
  revenue: number;
  count: number;
}

interface StatusDataItem {
  name: string;
  value: number;
  color: string;
  [key: string]: any;
}

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  color: string;
}

const StatCard = ({ icon: Icon, title, value, color }: StatCardProps) => (
  <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 ${color} hover:shadow-xl transition-shadow`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
      <Icon className={`w-8 h-8 ${color.replace('border-l-', 'text-')}`} />
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { data: quotes } = useFirestore<Quote>('quotes');
  const { data: orders } = useFirestore<Order>('orders');
  const { data: contracts } = useFirestore<Contract>('contracts');
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [stats, setStats] = useState({
    totalQuotes: 0,
    totalOrders: 0,
    totalContracts: 0,
    monthlyRevenue: 0,
  });

  const [chartData, setChartData] = useState<ChartDataItem[]>([]);
  const [statusData, setStatusData] = useState<StatusDataItem[]>([]);

  const processedData = useMemo(() => {
    if (!user) return { stats: {
      totalQuotes: 0,
      totalOrders: 0,
      totalContracts: 0,
      monthlyRevenue: 0,
    }, chartData: [], statusData: [], filteredQuotes: [], filteredOrders: [] };

    const userQuotes = quotes.filter(q => q.userId === user.uid);
    const userOrders = orders.filter(o => o.userId === user.uid);
    const userContracts = contracts.filter(c => c.userId === user.uid);

    // 필터링 적용
    const filteredQuotes = userQuotes.filter(quote => {
      const matchesSearch = searchTerm === '' || 
        quote.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.clientEmail.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || quote.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    const filteredOrders = userOrders.filter(order => {
      const matchesSearch = searchTerm === '' || 
        order.supplierInfo.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });

    const currentMonth = new Date().getMonth();
    const monthlyQuotes = filteredQuotes.filter(q => new Date(q.createdAt).getMonth() === currentMonth);
    const monthlyRevenue = monthlyQuotes.reduce((sum, q) => sum + q.totalAmount, 0);

    const newStats = {
      totalQuotes: filteredQuotes.length,
      totalOrders: filteredOrders.length,
      totalContracts: userContracts.length,
      monthlyRevenue,
    };

    // Monthly chart data
    const monthlyData: ChartDataItem[] = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthQuotes = filteredQuotes.filter(q =>
        new Date(q.createdAt).getMonth() === date.getMonth() &&
        new Date(q.createdAt).getFullYear() === date.getFullYear()
      );
      monthlyData.push({
        month: `${date.getMonth() + 1}월`,
        revenue: monthQuotes.reduce((sum, q) => sum + q.totalAmount, 0),
        count: monthQuotes.length,
      });
    }

    // Status pie chart
    const statusCounts = {
      draft: filteredQuotes.filter(q => q.status === 'draft').length,
      review: filteredQuotes.filter(q => q.status === 'review').length,
      confirmed: filteredQuotes.filter(q => q.status === 'confirmed').length,
      signed: filteredQuotes.filter(q => q.status === 'signed').length,
    };
    const newStatusData: StatusDataItem[] = [
      { name: '임시', value: statusCounts.draft, color: '#fbbf24' },
      { name: '검토중', value: statusCounts.review, color: '#f59e0b' },
      { name: '확정', value: statusCounts.confirmed, color: '#10b981' },
      { name: '서명완료', value: statusCounts.signed, color: '#3b82f6' },
    ];

    return { stats: newStats, chartData: monthlyData, statusData: newStatusData, filteredQuotes, filteredOrders };
  }, [quotes, orders, contracts, user, searchTerm, filterStatus]);

  useEffect(() => {
    setStats(processedData.stats);
    setChartData(processedData.chartData);
    setStatusData(processedData.statusData);
  }, [processedData]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // 실제로는 데이터를 다시 가져오는 로직이 들어가야 하지만, 여기서는 시뮬레이션
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const exportData = () => {
    const data = {
      quotes: processedData.filteredQuotes,
      orders: processedData.filteredOrders,
      contracts: contracts.filter(c => c.userId === user?.uid),
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bizdocs-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">대시보드</h1>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white w-full sm:w-64"
            />
          </div>

          {/* Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">모든 상태</option>
            <option value="draft">임시</option>
            <option value="review">검토중</option>
            <option value="confirmed">확정</option>
            <option value="signed">서명완료</option>
          </select>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>새로고침</span>
            </button>
            <button
              onClick={exportData}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>내보내기</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <StatCard icon={FileText} title="총 견적서" value={stats.totalQuotes} color="border-l-blue-500" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <StatCard icon={Truck} title="총 발주서" value={stats.totalOrders} color="border-l-green-500" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <StatCard icon={FileSignature} title="총 계약서" value={stats.totalContracts} color="border-l-purple-500" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <StatCard icon={DollarSign} title="월 매출" value={`${stats.monthlyRevenue.toLocaleString()}원`} color="border-l-yellow-500" />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Revenue Chart */}
        <motion.div 
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-500" />
            월별 매출 추이
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => [`${value.toLocaleString()}원`, '매출']}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorRevenue)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Status Distribution */}
        <motion.div 
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-green-500" />
            견적서 상태 분포
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationBegin={0}
                animationDuration={1000}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center mt-4">
            {statusData.map((entry, index) => (
              <motion.div 
                key={index} 
                className="flex items-center mr-4 mb-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{entry.name}: {entry.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">최근 활동</h3>
        <div className="space-y-4">
          {/* Recent Quotes */}
          {quotes.slice(0, 3).map((quote) => (
            <div key={quote.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{quote.clientName} 견적서</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(quote.createdAt).toLocaleDateString('ko-KR')}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">{quote.totalAmount.toLocaleString()}원</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    quote.status === 'signed' ? 'bg-green-100 text-green-800' :
                    quote.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                    quote.status === 'review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {quote.status === 'signed' ? '서명완료' :
                     quote.status === 'confirmed' ? '확정' :
                     quote.status === 'review' ? '검토중' : '임시'}
                  </span>
                </div>
                <button
                  onClick={() => navigate('/order', { state: { quote } })}
                  className="px-3 py-1 bg-green-500 text-white text-sm rounded-md hover:bg-green-600 transition-colors flex items-center space-x-1"
                >
                  <Truck className="w-4 h-4" />
                  <span>발주</span>
                </button>
              </div>
            </div>
          ))}

          {/* Recent Orders */}
          {orders.slice(0, 3).map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Truck className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{order.supplierInfo.name} 발주서</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString('ko-KR')}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    납기: {new Date(order.deliveryDate).toLocaleDateString('ko-KR')}
                  </p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {order.status === 'completed' ? '완료' :
                     order.status === 'processing' ? '진행중' : '임시'}
                  </span>
                </div>
                <button
                  onClick={() => navigate('/contract', { state: { order } })}
                  className="px-3 py-1 bg-purple-500 text-white text-sm rounded-md hover:bg-purple-600 transition-colors flex items-center space-x-1"
                >
                  <FileSignature className="w-4 h-4" />
                  <span>계약</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
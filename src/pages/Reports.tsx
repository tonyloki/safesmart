import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function Reports() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeRange, setTimeRange] = useState('week');

  // Mock data for charts
  const temperatureData = [
    { day: 'Mon', avg: 26, peak: 32 },
    { day: 'Tue', avg: 25, peak: 30 },
    { day: 'Wed', avg: 27, peak: 35 },
    { day: 'Thu', avg: 26, peak: 31 },
    { day: 'Fri', avg: 28, peak: 36 },
    { day: 'Sat', avg: 24, peak: 28 },
    { day: 'Sun', avg: 25, peak: 29 }
  ];

  const gasLevelsData = [
    { day: 'Mon', level: 150 },
    { day: 'Tue', level: 140 },
    { day: 'Wed', level: 180 },
    { day: 'Thu', level: 160 },
    { day: 'Fri', level: 170 },
    { day: 'Sat', level: 130 },
    { day: 'Sun', level: 135 }
  ];

  const incidentData = [
    { name: 'Safe Events', value: 245, color: '#10b981' },
    { name: 'Warnings', value: 12, color: '#f59e0b' },
    { name: 'Critical', value: 3, color: '#ef4444' }
  ];

  const trendData = [
    { month: 'Apr', incidents: 8 },
    { month: 'May', incidents: 12 },
    { month: 'Jun', incidents: 7 },
    { month: 'Jul', incidents: 5 },
    { month: 'Aug', incidents: 9 },
    { month: 'Sep', incidents: 6 },
    { month: 'Oct', incidents: 4 }
  ];

  const handleExport = (format: string) => {
    // Prepare a combined report payload containing the current datasets and metadata
    const report = {
      metadata: {
        exportedAt: new Date().toISOString(),
        timeRange
      },
      temperatureData,
      gasLevelsData,
      incidentData,
      trendData
    };

    // Serialize to JSON and trigger a download in the browser
    try {
      const json = JSON.stringify(report, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      // Use a descriptive filename; keep extension as .json
      const safeTs = new Date().toISOString().slice(0,19).replace(/[:T]/g, '-');
      a.download = `safesmart-report-${safeTs}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      // fallback to alert only (preserve previous behavior if download fails)
      // eslint-disable-next-line no-alert
      alert(`Report export failed: ${e}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="p-6">
          <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="mb-2">Analytics & Reports</h1>
              <p className="text-gray-400">Historical trends and safety analytics</p>
            </div>
            <div className="flex gap-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="bg-gray-800 border-gray-700 w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="day">Last 24 Hours</SelectItem>
                  <SelectItem value="week">Last Week</SelectItem>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={() => handleExport('PDF')}
                className="bg-green-500 hover:bg-green-600 text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-400">Avg Temperature</p>
                <TrendingUp className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-3xl text-orange-500 mb-1">26.5°C</p>
              <p className="text-sm text-gray-500">+2.3% from last week</p>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-400">Peak Gas Level</p>
                <TrendingDown className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-3xl text-green-500 mb-1">180 ppm</p>
              <p className="text-sm text-gray-500">-5.2% from last week</p>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-400">Safety Score</p>
                <Calendar className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-3xl text-blue-500 mb-1">94.2%</p>
              <p className="text-sm text-gray-500">+1.8% from last week</p>
            </Card>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <h3 className="mb-4">Temperature Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={temperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="avg" name="Average (°C)" fill="#10b981" />
                  <Bar dataKey="peak" name="Peak (°C)" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <h3 className="mb-4">Gas Levels Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={gasLevelsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="level" 
                    name="Gas (ppm)" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <h3 className="mb-4">Event Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={incidentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {incidentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <h3 className="mb-4">Safety Incident Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="incidents" 
                    name="Total Incidents" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    dot={{ fill: '#ef4444', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-sm text-green-500">
                  📉 Incidents decreased by 50% over the last 6 months
                </p>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

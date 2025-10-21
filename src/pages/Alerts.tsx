import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { AlertTriangle, Flame, Wind, Thermometer, Download, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function Alerts() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  // Mock alerts data
  const alerts = [
    { id: 1, date: '2025-10-20', time: '14:30:45', sensor: 'Temperature', level: 'danger', message: 'Critical temperature: 45°C detected', icon: Thermometer },
    { id: 2, date: '2025-10-20', time: '12:15:30', sensor: 'Gas', level: 'warning', message: 'Gas levels elevated: 250 ppm', icon: Wind },
    { id: 3, date: '2025-10-20', time: '09:45:12', sensor: 'Fire', level: 'safe', message: 'Fire detection test completed', icon: Flame },
    { id: 4, date: '2025-10-20', time: '08:20:05', sensor: 'Temperature', level: 'warning', message: 'Temperature above threshold: 35°C', icon: Thermometer },
    { id: 5, date: '2025-10-19', time: '18:55:22', sensor: 'Gas', level: 'danger', message: 'Critical gas leak detected: 320 ppm', icon: Wind },
    { id: 6, date: '2025-10-19', time: '15:30:18', sensor: 'Fire', level: 'danger', message: 'Fire detected in Zone B', icon: Flame },
    { id: 7, date: '2025-10-19', time: '12:10:45', sensor: 'Gas', level: 'safe', message: 'Gas levels normalized', icon: Wind },
    { id: 8, date: '2025-10-19', time: '09:25:33', sensor: 'Temperature', level: 'safe', message: 'Temperature stable at 24°C', icon: Thermometer }
  ];

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.sensor.toLowerCase() === filter.toLowerCase());

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'danger': return 'text-red-500 bg-red-500/20 border-red-500/50';
      case 'warning': return 'text-orange-500 bg-orange-500/20 border-orange-500/50';
      case 'safe': return 'text-green-500 bg-green-500/20 border-green-500/50';
      default: return 'text-gray-500 bg-gray-500/20 border-gray-500/50';
    }
  };

  const alertStats = {
    total: alerts.length,
    danger: alerts.filter(a => a.level === 'danger').length,
    warning: alerts.filter(a => a.level === 'warning').length,
    safe: alerts.filter(a => a.level === 'safe').length
  };

  const handleExport = () => {
    // Mock export functionality
    alert('Alert report would be downloaded as CSV/PDF');
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="mb-2">Safety Alerts</h1>
            <p className="text-gray-400">Monitor and manage all safety warnings and alerts</p>
          </div>

          {/* Alert Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card className="bg-gray-800/50 border-gray-700 p-6">
              <AlertTriangle className="w-8 h-8 text-blue-500 mb-2" />
              <p className="text-gray-400 text-sm">Total Alerts</p>
              <p className="text-3xl text-blue-500">{alertStats.total}</p>
            </Card>
            <Card className="bg-gray-800/50 border-red-500/50 p-6">
              <AlertTriangle className="w-8 h-8 text-red-500 mb-2" />
              <p className="text-gray-400 text-sm">Critical</p>
              <p className="text-3xl text-red-500">{alertStats.danger}</p>
            </Card>
            <Card className="bg-gray-800/50 border-orange-500/50 p-6">
              <AlertTriangle className="w-8 h-8 text-orange-500 mb-2" />
              <p className="text-gray-400 text-sm">Warnings</p>
              <p className="text-3xl text-orange-500">{alertStats.warning}</p>
            </Card>
            <Card className="bg-gray-800/50 border-green-500/50 p-6">
              <AlertTriangle className="w-8 h-8 text-green-500 mb-2" />
              <p className="text-gray-400 text-sm">Safe</p>
              <p className="text-3xl text-green-500">{alertStats.safe}</p>
            </Card>
          </div>

          {/* Filters and Actions */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Filter className="w-5 h-5 text-gray-400" />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="bg-gray-800 border-gray-700">
                  <SelectValue placeholder="Filter by sensor" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Sensors</SelectItem>
                  <SelectItem value="gas">Gas</SelectItem>
                  <SelectItem value="fire">Fire</SelectItem>
                  <SelectItem value="temperature">Temperature</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={handleExport}
              className="bg-green-500 hover:bg-green-600 text-black"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Alerts Table */}
          <Card className="bg-gray-800/50 border-gray-700 p-6">
            <h3 className="mb-4">Alert History</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Sensor</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Message</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAlerts.map((alert) => (
                    <TableRow key={alert.id} className="border-gray-700">
                      <TableCell className="text-gray-400">{alert.date}</TableCell>
                      <TableCell className="text-gray-400">{alert.time}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <alert.icon className="w-4 h-4" />
                          {alert.sensor}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-3 py-1 rounded-full text-xs border ${getLevelColor(alert.level)}`}>
                          {alert.level.toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-400">{alert.message}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}

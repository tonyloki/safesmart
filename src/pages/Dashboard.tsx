import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import SensorCard from '../components/dashboard/SensorCard';
import PredictionWidget from '../components/dashboard/PredictionWidget';
import SensorChart from '../components/dashboard/SensorChart';
import { Flame, Wind, Thermometer } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Card } from '../components/ui/card';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock sensor data
  const sensorData = {
    gas: { value: 156, status: 'safe' as const, trend: 'stable' as const },
    temperature: { value: 28, status: 'safe' as const, trend: 'up' as const },
    fire: { value: 'OFF', status: 'safe' as const }
  };

  // Mock chart data
  const chartData = [
    { time: '00:00', gas: 120, temperature: 24 },
    { time: '04:00', gas: 135, temperature: 25 },
    { time: '08:00', gas: 150, temperature: 27 },
    { time: '12:00', gas: 165, temperature: 29 },
    { time: '16:00', gas: 156, temperature: 28 },
    { time: '20:00', gas: 140, temperature: 26 }
  ];

  // Mock alert history
  const alertHistory = [
    { id: 1, time: '2025-10-20 14:30', sensor: 'Temperature', level: 'Warning', message: 'Temperature above 30°C' },
    { id: 2, time: '2025-10-20 12:15', sensor: 'Gas', level: 'Safe', message: 'Gas levels normalized' },
    { id: 3, time: '2025-10-20 09:45', sensor: 'Fire', level: 'Safe', message: 'No fire detected' },
    { id: 4, time: '2025-10-19 18:20', sensor: 'Gas', level: 'Warning', message: 'Gas levels elevated' }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="mb-2">Dashboard</h1>
            <p className="text-gray-400">Real-time safety monitoring and analytics</p>
          </div>

          {/* Sensor Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <SensorCard
              title="Gas Sensor"
              value={sensorData.gas.value}
              unit="ppm"
              icon={Wind}
              status={sensorData.gas.status}
              trend={sensorData.gas.trend}
            />
            <SensorCard
              title="Temperature"
              value={sensorData.temperature.value}
              unit="°C"
              icon={Thermometer}
              status={sensorData.temperature.status}
              trend={sensorData.temperature.trend}
            />
            <SensorCard
              title="Fire Detector"
              value={sensorData.fire.value}
              unit=""
              icon={Flame}
              status={sensorData.fire.status}
            />
          </div>

          {/* Charts and Prediction */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <SensorChart
                title="Environmental Monitoring (Last 24 Hours)"
                data={chartData}
                lines={[
                  { key: 'gas', name: 'Gas (ppm)', color: '#10b981' },
                  { key: 'temperature', name: 'Temperature (°C)', color: '#f59e0b' }
                ]}
              />
            </div>
            <div>
              <PredictionWidget
                prediction="safe"
                confidence={94}
                factors={[
                  'Gas levels within normal range',
                  'Temperature stable',
                  'No fire detected'
                ]}
              />
            </div>
          </div>

          {/* Alert History */}
          <Card className="bg-gray-800/50 border-gray-700 p-6">
            <h3 className="mb-4">Recent Alerts</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead>Time</TableHead>
                    <TableHead>Sensor</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Message</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alertHistory.map((alert) => (
                    <TableRow key={alert.id} className="border-gray-700">
                      <TableCell className="text-gray-400">{alert.time}</TableCell>
                      <TableCell>{alert.sensor}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${
                          alert.level === 'Warning' 
                            ? 'bg-orange-500/20 text-orange-500' 
                            : 'bg-green-500/20 text-green-500'
                        }`}>
                          {alert.level}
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

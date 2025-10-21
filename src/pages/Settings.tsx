import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, Trash2, Upload, Save, Settings as SettingsIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export default function Settings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock sensors data
  const [sensors, setSensors] = useState([
    { id: 1, name: 'Gas Sensor Alpha', type: 'Gas', location: 'Zone A', status: 'active' },
    { id: 2, name: 'Temp Monitor 01', type: 'Temperature', location: 'Zone B', status: 'active' },
    { id: 3, name: 'Fire Detector X1', type: 'Fire', location: 'Zone C', status: 'active' },
    { id: 4, name: 'Gas Sensor Beta', type: 'Gas', location: 'Zone D', status: 'inactive' }
  ]);

  // Mock users data
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', role: 'Engineer', email: 'john@example.com', status: 'active' },
    { id: 2, name: 'Jane Smith', role: 'Supervisor', email: 'jane@example.com', status: 'active' },
    { id: 3, name: 'Mike Johnson', role: 'Technician', email: 'mike@example.com', status: 'active' }
  ]);

  const [thresholds, setThresholds] = useState({
    gasWarning: 200,
    gasCritical: 300,
    tempWarning: 35,
    tempCritical: 45,
    notifications: true,
    autoShutdown: false
  });

  const handleSaveThresholds = () => {
    alert('Thresholds saved successfully!');
  };

  const handleUploadModel = () => {
    alert('ML model file would be uploaded');
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="mb-2">Settings & Configuration</h1>
            <p className="text-gray-400">Manage sensors, users, and safety thresholds</p>
          </div>

          <Tabs defaultValue="sensors" className="space-y-6">
            <TabsList className="bg-gray-800 border border-gray-700">
              <TabsTrigger value="sensors" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Sensors
              </TabsTrigger>
              <TabsTrigger value="thresholds" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Thresholds
              </TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Users
              </TabsTrigger>
              <TabsTrigger value="ml" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                ML Model
              </TabsTrigger>
            </TabsList>

            {/* Sensors Tab */}
            <TabsContent value="sensors" className="space-y-4">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3>IoT Sensors Management</h3>
                  <Button className="bg-green-500 hover:bg-green-600 text-black">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Sensor
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-700">
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sensors.map((sensor) => (
                        <TableRow key={sensor.id} className="border-gray-700">
                          <TableCell>{sensor.name}</TableCell>
                          <TableCell>{sensor.type}</TableCell>
                          <TableCell className="text-gray-400">{sensor.location}</TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded text-xs ${
                              sensor.status === 'active' 
                                ? 'bg-green-500/20 text-green-500' 
                                : 'bg-gray-500/20 text-gray-500'
                            }`}>
                              {sensor.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </TabsContent>

            {/* Thresholds Tab */}
            <TabsContent value="thresholds" className="space-y-4">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="mb-6">Safety Thresholds</h3>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="gasWarning" className="text-gray-300">Gas Warning Level (ppm)</Label>
                      <Input
                        id="gasWarning"
                        type="number"
                        value={thresholds.gasWarning}
                        onChange={(e) => setThresholds({...thresholds, gasWarning: parseInt(e.target.value)})}
                        className="mt-2 bg-gray-900 border-gray-700"
                      />
                    </div>

                    <div>
                      <Label htmlFor="gasCritical" className="text-gray-300">Gas Critical Level (ppm)</Label>
                      <Input
                        id="gasCritical"
                        type="number"
                        value={thresholds.gasCritical}
                        onChange={(e) => setThresholds({...thresholds, gasCritical: parseInt(e.target.value)})}
                        className="mt-2 bg-gray-900 border-gray-700"
                      />
                    </div>

                    <div>
                      <Label htmlFor="tempWarning" className="text-gray-300">Temperature Warning (°C)</Label>
                      <Input
                        id="tempWarning"
                        type="number"
                        value={thresholds.tempWarning}
                        onChange={(e) => setThresholds({...thresholds, tempWarning: parseInt(e.target.value)})}
                        className="mt-2 bg-gray-900 border-gray-700"
                      />
                    </div>

                    <div>
                      <Label htmlFor="tempCritical" className="text-gray-300">Temperature Critical (°C)</Label>
                      <Input
                        id="tempCritical"
                        type="number"
                        value={thresholds.tempCritical}
                        onChange={(e) => setThresholds({...thresholds, tempCritical: parseInt(e.target.value)})}
                        className="mt-2 bg-gray-900 border-gray-700"
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-700 pt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Enable Notifications</Label>
                        <p className="text-sm text-gray-500">Send alerts when thresholds are exceeded</p>
                      </div>
                      <Switch
                        checked={thresholds.notifications}
                        onCheckedChange={(checked) => setThresholds({...thresholds, notifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Auto System Shutdown</Label>
                        <p className="text-sm text-gray-500">Automatically shutdown systems on critical alerts</p>
                      </div>
                      <Switch
                        checked={thresholds.autoShutdown}
                        onCheckedChange={(checked) => setThresholds({...thresholds, autoShutdown: checked})}
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleSaveThresholds}
                    className="bg-green-500 hover:bg-green-600 text-black w-full md:w-auto"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Thresholds
                  </Button>
                </div>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-4">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3>User Management</h3>
                  <Button className="bg-green-500 hover:bg-green-600 text-black">
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-700">
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id} className="border-gray-700">
                          <TableCell>{user.name}</TableCell>
                          <TableCell>{user.role}</TableCell>
                          <TableCell className="text-gray-400">{user.email}</TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded text-xs bg-green-500/20 text-green-500">
                              {user.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </TabsContent>

            {/* ML Model Tab */}
            <TabsContent value="ml" className="space-y-4">
              <Card className="bg-gray-800/50 border-gray-700 p-6">
                <h3 className="mb-6">Machine Learning Model</h3>

                <div className="space-y-6">
                  <div className="p-6 bg-gray-900 border border-gray-700 rounded-lg">
                    <div className="flex items-start gap-4">
                      <SettingsIcon className="w-8 h-8 text-green-500 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="mb-2">Current Model</h4>
                        <p className="text-gray-400 text-sm mb-2">danger_prediction_model.pkl</p>
                        <p className="text-gray-500 text-xs">
                          Uploaded: October 15, 2025<br />
                          Accuracy: 94.2%<br />
                          Version: 2.1.0
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                    <h4 className="mb-2">Upload New Model</h4>
                    <p className="text-gray-400 text-sm mb-4">
                      Upload a .pkl file containing your trained ML model
                    </p>
                    <Button 
                      onClick={handleUploadModel}
                      className="bg-green-500 hover:bg-green-600 text-black"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose File
                    </Button>
                  </div>

                  <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <p className="text-sm text-orange-500">
                      ⚠️ Warning: Uploading a new model will replace the current prediction model. 
                      Ensure the new model is properly trained and tested before deployment.
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

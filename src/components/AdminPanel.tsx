import { useState } from 'react';
import { LogOut, Users, Database, Inbox, Plus, Check, X, Trash2, Brain, Edit } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useNavigate } from 'react-router';

interface AdminPanelProps {
  user: { name: string; role: string };
  onLogout: () => void;
}

const pendingUsers = [
  {
    id: 1,
    name: 'Dr. Ahmed Benali',
    email: 'ahmed.benali@university.dz',
    institution: 'University of Algiers',
    purpose: 'Research on highway safety patterns in urban areas',
    submittedDate: '2025-04-10',
  },
  {
    id: 2,
    name: 'Prof. Sarah Meziane',
    email: 'sarah.meziane@research.dz',
    institution: 'Transport Research Institute',
    purpose: 'Analysis of weather impact on rural road accidents',
    submittedDate: '2025-04-09',
  },
];

const dataRequests = [
  {
    id: 1,
    researcher: 'Dr. Karim Hadj',
    email: 'karim.hadj@university.dz',
    request: 'Need 5-year dataset of highway accidents during night hours (8 PM - 6 AM)',
    date: '2025-04-11',
    status: 'pending',
  },
  {
    id: 2,
    researcher: 'Dr. Leila Amrani',
    email: 'leila.amrani@institute.dz',
    request: 'Request access to detailed vehicle type breakdown for Algiers region, 2023-2025',
    date: '2025-04-10',
    status: 'pending',
  },
];

const existingAccidents = [
  {
    id: 'ACC-2025-001',
    date: '2025-03-15',
    time: '14:30',
    wilaya: 'Algiers',
    location: 'Highway A1, Exit 12',
    severity: 'Moderate',
    deaths: 0,
    injuries: 2,
  },
  {
    id: 'ACC-2025-002',
    date: '2025-03-14',
    time: '08:15',
    wilaya: 'Oran',
    location: 'Boulevard de la Revolution',
    severity: 'Severe',
    deaths: 1,
    injuries: 3,
  },
];

export default function AdminPanel({ user, onLogout }: AdminPanelProps) {
  const navigate = useNavigate();
  const [users, setUsers] = useState(pendingUsers);
  const [requests, setRequests] = useState(dataRequests);
  const [accidents, setAccidents] = useState(existingAccidents);
  const [showAddAccident, setShowAddAccident] = useState(false);
  const [editingAccident, setEditingAccident] = useState<any>(null);
  const [newAccident, setNewAccident] = useState({
    date: '',
    time: '',
    wilaya: '',
    roadType: '',
    weather: '',
    vehicleType: '',
    severity: '',
    deaths: '',
    injuries: '',
    location: '',
  });

  const handleApproveUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleRejectUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleApproveRequest = (id: number) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)));
  };

  const handleRejectRequest = (id: number) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)));
  };

  const handleAddAccident = () => {
    const newId = `ACC-2025-${String(accidents.length + 1).padStart(3, '0')}`;
    setAccidents([
      ...accidents,
      {
        id: newId,
        ...newAccident,
        deaths: parseInt(newAccident.deaths) || 0,
        injuries: parseInt(newAccident.injuries) || 0,
      },
    ]);
    setShowAddAccident(false);
    setNewAccident({
      date: '',
      time: '',
      wilaya: '',
      roadType: '',
      weather: '',
      vehicleType: '',
      severity: '',
      deaths: '',
      injuries: '',
      location: '',
    });
  };

  const handleDeleteAccident = (id: string) => {
    setAccidents(accidents.filter(a => a.id !== id));
  };

  const handleEditAccident = (accident: any) => {
    setEditingAccident(accident);
    setNewAccident({
      date: accident.date,
      time: accident.time,
      wilaya: accident.wilaya,
      roadType: '',
      weather: '',
      vehicleType: '',
      severity: accident.severity,
      deaths: String(accident.deaths),
      injuries: String(accident.injuries),
      location: accident.location,
    });
    setShowAddAccident(true);
  };

  const handleUpdateAccident = () => {
    setAccidents(accidents.map(a =>
      a.id === editingAccident.id
        ? { ...a, ...newAccident, deaths: parseInt(newAccident.deaths) || 0, injuries: parseInt(newAccident.injuries) || 0 }
        : a
    ));
    setShowAddAccident(false);
    setEditingAccident(null);
    setNewAccident({
      date: '',
      time: '',
      wilaya: '',
      roadType: '',
      weather: '',
      vehicleType: '',
      severity: '',
      deaths: '',
      injuries: '',
      location: '',
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h2 className="font-semibold text-lg">Admin Panel</h2>
          <p className="text-sm opacity-80 mt-1">{user.name}</p>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
              <Users className="w-5 h-5" />
              <span>User Management</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
              <Database className="w-5 h-5" />
              <span>Incidents</span>
            </button>
            <button
              onClick={() => navigate('/ai-forecaster')}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Brain className="w-5 h-5" />
              <span>AI Forecaster</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
              <Inbox className="w-5 h-5" />
              <span>Data Requests</span>
              {requests.filter((r) => r.status === 'pending').length > 0 && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
                  {requests.filter((r) => r.status === 'pending').length}
                </span>
              )}
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="outline"
            onClick={onLogout}
            className="w-full bg-transparent border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto px-8 py-6">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold">Administration Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage users, incidents, and data access requests</p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList>
              <TabsTrigger value="users">
                <Users className="w-4 h-4 mr-2" />
                User Requests
                {users.length > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                    {users.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="incidents">
                <Database className="w-4 h-4 mr-2" />
                Incident Management
              </TabsTrigger>
              <TabsTrigger value="data-requests">
                <Inbox className="w-4 h-4 mr-2" />
                Data Requests
                {requests.filter((r) => r.status === 'pending').length > 0 && (
                  <span className="ml-2 bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
                    {requests.filter((r) => r.status === 'pending').length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            {/* User Management Tab */}
            <TabsContent value="users" className="space-y-4">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="font-semibold">Pending Researcher Applications</h3>
                </div>
                <div className="divide-y divide-border">
                  {users.length === 0 ? (
                    <div className="px-6 py-12 text-center text-muted-foreground">
                      No pending applications
                    </div>
                  ) : (
                    users.map((user) => (
                      <div key={user.id} className="px-6 py-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold">{user.name}</h4>
                              <span className="text-sm text-muted-foreground">{user.email}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              <span className="font-medium">Institution:</span> {user.institution}
                            </p>
                            <p className="text-sm mb-3">
                              <span className="font-medium">Research Purpose:</span> {user.purpose}
                            </p>
                            <p className="text-xs text-muted-foreground">Submitted: {user.submittedDate}</p>
                          </div>
                          <div className="flex gap-2 ml-4">
                            <Button size="sm" onClick={() => handleApproveUser(user.id)}>
                              <Check className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRejectUser(user.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <X className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Incident Management Tab */}
            <TabsContent value="incidents" className="space-y-4">
              <div className="flex justify-end">
                <Dialog open={showAddAccident} onOpenChange={setShowAddAccident}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingAccident(null)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add New Accident
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{editingAccident ? 'Edit Accident Record' : 'Add New Accident Record'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date">Date</Label>
                          <Input
                            id="date"
                            type="date"
                            value={newAccident.date}
                            onChange={(e) => setNewAccident({ ...newAccident, date: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="time">Time</Label>
                          <Input
                            id="time"
                            type="time"
                            value={newAccident.time}
                            onChange={(e) => setNewAccident({ ...newAccident, time: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="location">Location / Description</Label>
                        <Input
                          id="location"
                          type="text"
                          value={newAccident.location}
                          onChange={(e) => setNewAccident({ ...newAccident, location: e.target.value })}
                          className="mt-2"
                          placeholder="RN5, km 23, near Blida junction"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="wilaya">Wilaya</Label>
                          <Select
                            value={newAccident.wilaya}
                            onValueChange={(value) => setNewAccident({ ...newAccident, wilaya: value })}
                          >
                            <SelectTrigger id="wilaya" className="mt-2">
                              <SelectValue placeholder="Select wilaya" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Algiers">Algiers</SelectItem>
                              <SelectItem value="Oran">Oran</SelectItem>
                              <SelectItem value="Constantine">Constantine</SelectItem>
                              <SelectItem value="Blida">Blida</SelectItem>
                              <SelectItem value="Sétif">Sétif</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="roadType">Road Type</Label>
                          <Select
                            value={newAccident.roadType}
                            onValueChange={(value) => setNewAccident({ ...newAccident, roadType: value })}
                          >
                            <SelectTrigger id="roadType" className="mt-2">
                              <SelectValue placeholder="Select road type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Highway">Highway</SelectItem>
                              <SelectItem value="Urban">Urban</SelectItem>
                              <SelectItem value="Rural">Rural</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="weather">Weather Conditions</Label>
                          <Select
                            value={newAccident.weather}
                            onValueChange={(value) => setNewAccident({ ...newAccident, weather: value })}
                          >
                            <SelectTrigger id="weather" className="mt-2">
                              <SelectValue placeholder="Select weather" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Clear">Clear</SelectItem>
                              <SelectItem value="Rainy">Rainy</SelectItem>
                              <SelectItem value="Foggy">Foggy</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="vehicleType">Vehicle Type</Label>
                          <Select
                            value={newAccident.vehicleType}
                            onValueChange={(value) => setNewAccident({ ...newAccident, vehicleType: value })}
                          >
                            <SelectTrigger id="vehicleType" className="mt-2">
                              <SelectValue placeholder="Select vehicle" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Sedan">Sedan</SelectItem>
                              <SelectItem value="Truck">Truck</SelectItem>
                              <SelectItem value="Van">Van</SelectItem>
                              <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="severity">Severity</Label>
                          <Select
                            value={newAccident.severity}
                            onValueChange={(value) => setNewAccident({ ...newAccident, severity: value })}
                          >
                            <SelectTrigger id="severity" className="mt-2">
                              <SelectValue placeholder="Select severity" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Minor">Minor</SelectItem>
                              <SelectItem value="Moderate">Moderate</SelectItem>
                              <SelectItem value="Severe">Severe</SelectItem>
                              <SelectItem value="Critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="deaths">Deaths</Label>
                          <Input
                            id="deaths"
                            type="number"
                            min="0"
                            value={newAccident.deaths}
                            onChange={(e) => setNewAccident({ ...newAccident, deaths: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="injuries">Injuries</Label>
                          <Input
                            id="injuries"
                            type="number"
                            min="0"
                            value={newAccident.injuries}
                            onChange={(e) => setNewAccident({ ...newAccident, injuries: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button onClick={editingAccident ? handleUpdateAccident : handleAddAccident} className="flex-1">
                          {editingAccident ? 'Update Record' : 'Add Accident Record'}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setShowAddAccident(false);
                            setEditingAccident(null);
                          }}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="font-semibold">Accident Records ({accidents.length} total)</h3>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Date/Time</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Wilaya</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Casualties</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {accidents.map((accident) => (
                        <TableRow key={accident.id}>
                          <TableCell className="font-mono text-sm">{accident.id}</TableCell>
                          <TableCell className="text-sm">
                            {accident.date}<br />
                            <span className="text-muted-foreground">{accident.time}</span>
                          </TableCell>
                          <TableCell className="text-sm max-w-[200px]">{accident.location}</TableCell>
                          <TableCell>{accident.wilaya}</TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                                accident.severity === 'Critical'
                                  ? 'bg-destructive/10 text-destructive'
                                  : accident.severity === 'Severe'
                                  ? 'bg-orange-100 text-orange-700'
                                  : accident.severity === 'Moderate'
                                  ? 'bg-accent/20 text-accent'
                                  : 'bg-primary/10 text-primary'
                              }`}
                            >
                              {accident.severity}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <span className="text-destructive font-medium">{accident.deaths}D</span>
                              {' / '}
                              <span className="text-accent font-medium">{accident.injuries}I</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditAccident(accident)}
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteAccident(accident.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>

            {/* Data Requests Tab */}
            <TabsContent value="data-requests" className="space-y-4">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="font-semibold">Data Access Requests</h3>
                </div>
                <div className="divide-y divide-border">
                  {requests.map((request) => (
                    <div key={request.id} className="px-6 py-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold">{request.researcher}</h4>
                            <span className="text-sm text-muted-foreground">{request.email}</span>
                            <span
                              className={`text-xs px-2 py-1 rounded ${
                                request.status === 'approved'
                                  ? 'bg-green-100 text-green-700'
                                  : request.status === 'rejected'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              {request.status}
                            </span>
                          </div>
                          <p className="text-sm mb-3">{request.request}</p>
                          <p className="text-xs text-muted-foreground">Submitted: {request.date}</p>
                        </div>
                        {request.status === 'pending' && (
                          <div className="flex gap-2 ml-4">
                            <Button size="sm" onClick={() => handleApproveRequest(request.id)}>
                              <Check className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRejectRequest(request.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <X className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

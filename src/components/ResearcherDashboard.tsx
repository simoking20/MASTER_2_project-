import { useState } from 'react';
import { LogOut, Download, Filter, Database, FileText, Brain, FileJson } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useNavigate } from 'react-router';

interface ResearcherDashboardProps {
  user: { name: string; role: string };
  onLogout: () => void;
}

const accidentData = [
  {
    id: 'ACC-2025-001',
    date: '2025-03-15',
    time: '14:30',
    timestamp: '2025-03-15T14:30:00Z',
    wilaya: 'Algiers',
    roadType: 'Highway',
    weather: 'Clear',
    vehicleType: 'Sedan',
    severity: 'Moderate',
    deaths: 0,
    injuries: 2,
    latitude: 36.7538,
    longitude: 3.0588,
    location: 'Highway A1, Exit 12',
  },
  {
    id: 'ACC-2025-002',
    date: '2025-03-14',
    time: '08:15',
    timestamp: '2025-03-14T08:15:00Z',
    wilaya: 'Oran',
    roadType: 'Urban',
    weather: 'Rainy',
    vehicleType: 'Truck',
    severity: 'Severe',
    deaths: 1,
    injuries: 3,
    latitude: 35.6969,
    longitude: -0.6331,
    location: 'Boulevard de la Revolution',
  },
  {
    id: 'ACC-2025-003',
    date: '2025-03-14',
    time: '22:45',
    timestamp: '2025-03-14T22:45:00Z',
    wilaya: 'Constantine',
    roadType: 'Rural',
    weather: 'Clear',
    vehicleType: 'Motorcycle',
    severity: 'Critical',
    deaths: 2,
    injuries: 0,
    latitude: 36.3650,
    longitude: 6.6147,
    location: 'RN79, km 45',
  },
  {
    id: 'ACC-2025-004',
    date: '2025-03-13',
    time: '16:00',
    timestamp: '2025-03-13T16:00:00Z',
    wilaya: 'Blida',
    roadType: 'Highway',
    weather: 'Foggy',
    vehicleType: 'Van',
    severity: 'Moderate',
    deaths: 0,
    injuries: 4,
    latitude: 36.4707,
    longitude: 2.8277,
    location: 'Autoroute Est-Ouest, km 28',
  },
  {
    id: 'ACC-2025-005',
    date: '2025-03-13',
    time: '11:20',
    timestamp: '2025-03-13T11:20:00Z',
    wilaya: 'Sétif',
    roadType: 'Urban',
    weather: 'Clear',
    vehicleType: 'Sedan',
    severity: 'Minor',
    deaths: 0,
    injuries: 1,
    latitude: 36.1905,
    longitude: 5.4107,
    location: 'Avenue du 1er Novembre',
  },
];

export default function ResearcherDashboard({ user, onLogout }: ResearcherDashboardProps) {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    wilaya: 'all',
    roadType: 'all',
    weather: 'all',
    severity: 'all',
  });
  const [requestMessage, setRequestMessage] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const handleRequestData = () => {
    setRequestSubmitted(true);
    setTimeout(() => {
      setRequestSubmitted(false);
      setRequestMessage('');
    }, 3000);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Time', 'Timestamp', 'Wilaya', 'Location', 'Latitude', 'Longitude', 'Road Type', 'Weather', 'Vehicle Type', 'Severity', 'Deaths', 'Injuries'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(item => [
        item.id,
        item.date,
        item.time,
        item.timestamp,
        item.wilaya,
        `"${item.location}"`,
        item.latitude,
        item.longitude,
        item.roadType,
        item.weather,
        item.vehicleType,
        item.severity,
        item.deaths,
        item.injuries,
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `accident-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const jsonContent = JSON.stringify(filteredData, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `accident-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredData = accidentData.filter((item) => {
    if (filters.wilaya !== 'all' && item.wilaya !== filters.wilaya) return false;
    if (filters.roadType !== 'all' && item.roadType !== filters.roadType) return false;
    if (filters.weather !== 'all' && item.weather !== filters.weather) return false;
    if (filters.severity !== 'all' && item.severity !== filters.severity) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h2 className="font-semibold text-lg">Researcher Portal</h2>
          <p className="text-sm opacity-80 mt-1">{user.name}</p>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground">
              <Database className="w-5 h-5" />
              <span>Advanced Data</span>
            </button>
            <button
              onClick={() => navigate('/ai-forecaster')}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Brain className="w-5 h-5" />
              <span>AI Forecaster</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
              <FileText className="w-5 h-5" />
              <span>My Requests</span>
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
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold">Advanced Data Access</h1>
              <p className="text-muted-foreground mt-1">
                Granular accident records with extended filtering capabilities
              </p>
            </div>
            <div className="flex gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Request Data
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request Specific Dataset</DialogTitle>
                  </DialogHeader>
                  {requestSubmitted ? (
                    <div className="py-8 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                        <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="font-semibold">Request Submitted</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        An administrator will review your request
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Request access to non-public datasets or specific data exports for your research.
                      </p>
                      <div>
                        <Label htmlFor="dataRequest">Describe your data needs</Label>
                        <Textarea
                          id="dataRequest"
                          value={requestMessage}
                          onChange={(e) => setRequestMessage(e.target.value)}
                          className="mt-2 min-h-32"
                          placeholder="I need accident data for the past 5 years filtered by highway accidents during night hours..."
                        />
                      </div>
                      <Button onClick={handleRequestData} className="w-full">
                        Submit Request
                      </Button>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button>
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleExportCSV}>
                    <Download className="w-4 h-4 mr-2" />
                    Export as CSV
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleExportJSON}>
                    <FileJson className="w-4 h-4 mr-2" />
                    Export as JSON
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-semibold">Advanced Filters</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="wilaya">Wilaya</Label>
                <Select value={filters.wilaya} onValueChange={(value) => setFilters({ ...filters, wilaya: value })}>
                  <SelectTrigger id="wilaya" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Wilayas</SelectItem>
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
                <Select value={filters.roadType} onValueChange={(value) => setFilters({ ...filters, roadType: value })}>
                  <SelectTrigger id="roadType" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Highway">Highway</SelectItem>
                    <SelectItem value="Urban">Urban</SelectItem>
                    <SelectItem value="Rural">Rural</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="weather">Weather Conditions</Label>
                <Select value={filters.weather} onValueChange={(value) => setFilters({ ...filters, weather: value })}>
                  <SelectTrigger id="weather" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Conditions</SelectItem>
                    <SelectItem value="Clear">Clear</SelectItem>
                    <SelectItem value="Rainy">Rainy</SelectItem>
                    <SelectItem value="Foggy">Foggy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="severity">Severity</Label>
                <Select value={filters.severity} onValueChange={(value) => setFilters({ ...filters, severity: value })}>
                  <SelectTrigger id="severity" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="Minor">Minor</SelectItem>
                    <SelectItem value="Moderate">Moderate</SelectItem>
                    <SelectItem value="Severe">Severe</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h3 className="font-semibold">
                Accident Records ({filteredData.length} results)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Coordinates</TableHead>
                    <TableHead>Wilaya</TableHead>
                    <TableHead>Road Type</TableHead>
                    <TableHead>Weather</TableHead>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Casualties</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-sm">{item.id}</TableCell>
                      <TableCell className="text-sm">{item.timestamp}</TableCell>
                      <TableCell className="text-sm max-w-[150px] truncate" title={item.location}>
                        {item.location}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
                      </TableCell>
                      <TableCell>{item.wilaya}</TableCell>
                      <TableCell>{item.roadType}</TableCell>
                      <TableCell>{item.weather}</TableCell>
                      <TableCell>{item.vehicleType}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                            item.severity === 'Critical'
                              ? 'bg-destructive/10 text-destructive'
                              : item.severity === 'Severe'
                              ? 'bg-orange-100 text-orange-700'
                              : item.severity === 'Moderate'
                              ? 'bg-accent/20 text-accent'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          {item.severity}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <span className="text-destructive font-medium">{item.deaths}D</span>
                          {' / '}
                          <span className="text-accent font-medium">{item.injuries}I</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

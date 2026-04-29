import { Link } from 'react-router';
import { AlertTriangle, TrendingDown, MapPin, Users, Brain } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Button } from './ui/button';
import AlgeriaMap from './AlgeriaMap';

const yearlyData = [
  { year: '2020', accidents: 12453, deaths: 3842, injuries: 18234 },
  { year: '2021', accidents: 11234, deaths: 3456, injuries: 16789 },
  { year: '2022', accidents: 10876, deaths: 3201, injuries: 15432 },
  { year: '2023', accidents: 9987, deaths: 2987, injuries: 14234 },
  { year: '2024', accidents: 9234, deaths: 2754, injuries: 13102 },
  { year: '2025', accidents: 8567, deaths: 2498, injuries: 11876 },
];

const monthlyData = [
  { month: 'Jan', accidents: 687 },
  { month: 'Feb', accidents: 743 },
  { month: 'Mar', accidents: 812 },
  { month: 'Apr', accidents: 756 },
  { month: 'May', accidents: 689 },
  { month: 'Jun', accidents: 734 },
  { month: 'Jul', accidents: 798 },
  { month: 'Aug', accidents: 823 },
  { month: 'Sep', accidents: 712 },
  { month: 'Oct', accidents: 645 },
  { month: 'Nov', accidents: 698 },
  { month: 'Dec', accidents: 670 },
];

export default function PublicLanding() {
  const currentYearTotal = 8567;
  const currentYearDeaths = 2498;
  const reductionPercentage = 7.2;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-semibold">Algeria Road Safety</h1>
              <p className="text-sm opacity-90">National Traffic Data Portal</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link to="/ai-forecaster">
                <Brain className="w-4 h-4 mr-2" />
                AI Forecaster
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link to="/login">Sign In</Link>
            </Button>
            <Button asChild variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link to="/signup">Researcher Access</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Statistics Overview */}
      <section className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-foreground mb-2">2025 Traffic Statistics</h2>
          <p className="text-muted-foreground">Current year overview and safety trends</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Accidents</p>
                <p className="text-4xl font-semibold text-foreground">{currentYearTotal.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">{reductionPercentage}% from 2024</span>
                </div>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Fatalities</p>
                <p className="text-4xl font-semibold text-foreground">{currentYearDeaths.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600">9.3% reduction</span>
                </div>
              </div>
              <div className="bg-destructive/10 p-3 rounded-lg">
                <Users className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Most Affected Wilaya</p>
                <p className="text-4xl font-semibold text-foreground">Algiers</p>
                <div className="flex items-center gap-1 mt-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">1,234 incidents</span>
                </div>
              </div>
              <div className="bg-accent/10 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-4">Accident Heatmap by Wilaya</h3>
          <div className="bg-card border border-border rounded-lg p-6">
            <AlgeriaMap />
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Annual Trends (2020-2025)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.5rem',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="accidents" stroke="#1e3a8a" strokeWidth={2} name="Accidents" />
                <Line type="monotone" dataKey="deaths" stroke="#dc2626" strokeWidth={2} name="Deaths" />
                <Line type="monotone" dataKey="injuries" stroke="#3b82f6" strokeWidth={2} name="Injuries" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">2025 Monthly Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.5rem',
                  }}
                />
                <Bar dataKey="accidents" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted mt-12">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">About This Portal</h4>
              <p className="text-sm text-muted-foreground">
                Official traffic accident data portal providing transparency and insights for public safety awareness.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">For Researchers</h4>
              <p className="text-sm text-muted-foreground mb-2">
                Access detailed datasets and analytics tools.
              </p>
              <Button asChild variant="link" className="px-0">
                <Link to="/signup">Request Access</Link>
              </Button>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Data Source</h4>
              <p className="text-sm text-muted-foreground">
                Data compiled from National Gendarmerie and Police reports, updated monthly.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            © 2026 Algeria Road Safety Portal. For official use and public awareness.
          </div>
        </div>
      </footer>
    </div>
  );
}

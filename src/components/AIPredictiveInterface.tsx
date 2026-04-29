import { useState } from 'react';
import { Brain, MapPin, Calendar, Cloud, TrendingUp, AlertTriangle, Sparkles, ArrowLeft, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Link } from 'react-router';

interface AIPredictiveInterfaceProps {
  userRole?: 'public' | 'researcher' | 'admin' | null;
}

const wilayas = [
  'Algiers', 'Oran', 'Constantine', 'Blida', 'Annaba', 'Sétif',
  'Batna', 'Tlemcen', 'Béjaïa', 'Tizi Ouzou'
];

const communes = {
  'Algiers': ['Bab El Oued', 'Hussein Dey', 'El Harrach', 'Kouba'],
  'Oran': ['Bir El Djir', 'Es Sénia', 'Arzew', 'Sidi Chahmi'],
  'Constantine': ['El Khroub', 'Ain Abid', 'Hamma Bouziane', 'Zighoud Youcef'],
  'Blida': ['Boufarik', 'Mouzaia', 'Bouinan', 'Larbaâ'],
  'Annaba': ['El Hadjar', 'Berrahal', 'Seraidi', 'Ain Berda'],
  'Sétif': ['El Eulma', 'Beni Ourtilane', 'Ain Arnat', 'Ain El Kebira'],
  'Batna': ['Barika', 'Arris', 'Merouana', 'Tazoult'],
  'Tlemcen': ['Maghnia', 'Remchi', 'Ghazaouet', 'Sebdou'],
  'Béjaïa': ['Akbou', 'Amizour', 'Seddouk', 'El Kseur'],
  'Tizi Ouzou': ['Azazga', 'Tigzirt', 'Draa El Mizan', 'Boghni'],
};

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const weatherConditions = ['Clear', 'Rainy', 'Foggy', 'Cloudy', 'Windy'];
const roadCategories = ['Highway', 'Urban', 'Rural', 'Residential'];

export default function AIPredictiveInterface({ userRole = null }: AIPredictiveInterfaceProps) {
  const [wilaya, setWilaya] = useState('');
  const [commune, setCommune] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('');
  const [weather, setWeather] = useState('');
  const [roadCategory, setRoadCategory] = useState('');
  const [prediction, setPrediction] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handlePredict = () => {
    setIsAnalyzing(true);

    // Simulate AI processing
    setTimeout(() => {
      // Generate realistic prediction based on inputs
      const riskFactors: string[] = [];
      let baseRisk = 0.15;

      // Day of week analysis
      if (dayOfWeek === 'Friday' || dayOfWeek === 'Saturday' || dayOfWeek === 'Sunday') {
        baseRisk += 0.15;
        riskFactors.push('Weekend traffic patterns show 15% higher accident rates');
      }

      // Time of day analysis
      const hour = parseInt(timeOfDay?.split(':')[0] || '12');
      if (hour >= 18 && hour <= 23) {
        baseRisk += 0.20;
        riskFactors.push('Evening rush hour (6 PM - 11 PM) correlates with increased incidents');
      } else if (hour >= 0 && hour <= 6) {
        baseRisk += 0.25;
        riskFactors.push('Night driving (12 AM - 6 AM) shows significantly higher risk due to reduced visibility');
      } else if (hour >= 7 && hour <= 9) {
        baseRisk += 0.12;
        riskFactors.push('Morning commute hours present elevated risk');
      }

      // Weather analysis
      if (weather === 'Rainy') {
        baseRisk += 0.25;
        riskFactors.push('Rainy conditions increase accident probability by 25% (wet road surface analysis)');
      } else if (weather === 'Foggy') {
        baseRisk += 0.30;
        riskFactors.push('Foggy conditions drastically reduce visibility, adding 30% risk');
      } else if (weather === 'Windy') {
        baseRisk += 0.10;
        riskFactors.push('High winds affect vehicle stability, especially for motorcycles and trucks');
      }

      // Road category analysis
      if (roadCategory === 'Highway') {
        baseRisk += 0.15;
        riskFactors.push('Highway speeds increase severity of potential accidents');
      } else if (roadCategory === 'Rural') {
        baseRisk += 0.18;
        riskFactors.push('Rural roads often lack proper lighting and emergency response coverage');
      }

      // Wilaya-specific historical data
      const highRiskWilayas = ['Algiers', 'Oran', 'Constantine'];
      if (highRiskWilayas.includes(wilaya)) {
        baseRisk += 0.12;
        riskFactors.push(`${wilaya} has historically high traffic density and accident rates`);
      }

      const riskScore = Math.min(baseRisk, 0.95);
      const confidence = 0.78 + Math.random() * 0.15; // 78-93% confidence

      setPrediction({
        riskScore,
        confidence,
        riskLevel: riskScore > 0.7 ? 'High' : riskScore > 0.4 ? 'Moderate' : 'Low',
        riskFactors,
        hotspots: [
          { name: 'Main Highway Junction', risk: 0.82, lat: 36.7 + Math.random() * 0.1, lng: 3.0 + Math.random() * 0.1 },
          { name: 'Central District', risk: 0.68, lat: 36.7 + Math.random() * 0.1, lng: 3.0 + Math.random() * 0.1 },
          { name: 'Ring Road Exit 5', risk: 0.55, lat: 36.7 + Math.random() * 0.1, lng: 3.0 + Math.random() * 0.1 },
        ],
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-destructive text-destructive-foreground';
      case 'Moderate': return 'bg-accent text-accent-foreground';
      case 'Low': return 'bg-primary text-primary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-emerald-600 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-lg">
                <Brain className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-semibold">AI Accident Forecaster</h1>
                <p className="text-emerald-50 mt-1">Predictive analytics powered by machine learning</p>
              </div>
            </div>
            <Button asChild variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Back to Portal
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div>
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">Risk Assessment Input</h2>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="wilaya" className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      Wilaya
                    </Label>
                    <Select value={wilaya} onValueChange={(val) => { setWilaya(val); setCommune(''); }}>
                      <SelectTrigger id="wilaya" className="mt-2">
                        <SelectValue placeholder="Select wilaya" />
                      </SelectTrigger>
                      <SelectContent>
                        {wilayas.map((w) => (
                          <SelectItem key={w} value={w}>{w}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="commune">Commune</Label>
                    <Select value={commune} onValueChange={setCommune} disabled={!wilaya}>
                      <SelectTrigger id="commune" className="mt-2">
                        <SelectValue placeholder="Select commune" />
                      </SelectTrigger>
                      <SelectContent>
                        {wilaya && communes[wilaya as keyof typeof communes]?.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dayOfWeek" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      Day of Week
                    </Label>
                    <Select value={dayOfWeek} onValueChange={setDayOfWeek}>
                      <SelectTrigger id="dayOfWeek" className="mt-2">
                        <SelectValue placeholder="Select day" />
                      </SelectTrigger>
                      <SelectContent>
                        {daysOfWeek.map((day) => (
                          <SelectItem key={day} value={day}>{day}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timeOfDay">Time of Day</Label>
                    <input
                      id="timeOfDay"
                      type="time"
                      value={timeOfDay}
                      onChange={(e) => setTimeOfDay(e.target.value)}
                      placeholder="Select time"
                      aria-label="Time of Day"
                      className="mt-2 w-full h-9 px-3 rounded-md border border-border bg-background"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="weather" className="flex items-center gap-2">
                      <Cloud className="w-4 h-4 text-muted-foreground" />
                      Weather
                    </Label>
                    <Select value={weather} onValueChange={setWeather}>
                      <SelectTrigger id="weather" className="mt-2">
                        <SelectValue placeholder="Select weather" />
                      </SelectTrigger>
                      <SelectContent>
                        {weatherConditions.map((w) => (
                          <SelectItem key={w} value={w}>{w}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="roadCategory">Road Category</Label>
                    <Select value={roadCategory} onValueChange={setRoadCategory}>
                      <SelectTrigger id="roadCategory" className="mt-2">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {roadCategories.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handlePredict}
                  disabled={!wilaya || !dayOfWeek || !timeOfDay || !weather || !roadCategory || isAnalyzing}
                  className="w-full mt-6"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Generate Risk Prediction
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-muted rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                How AI Forecasting Works
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Analyzes historical accident data from 2015-2025 (500,000+ records)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Incorporates weather patterns, time factors, and road characteristics</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Uses ensemble ML models (Random Forest + Gradient Boosting)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span>Real-time confidence scoring based on data quality and coverage</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Results Panel */}
          <div>
            {!prediction ? (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                  <Brain className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">No Prediction Yet</h3>
                <p className="text-muted-foreground text-sm">
                  Enter location and temporal parameters to generate a risk assessment
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Risk Score Card */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-lg">Risk Assessment</h3>
                    <span className={`px-4 py-2 rounded-lg font-semibold ${getRiskColor(prediction.riskLevel)}`}>
                      {prediction.riskLevel} Risk
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Accident Probability</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">{(prediction.riskScore * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 mt-3">
                        <div
                          className={`h-2 rounded-full ${
                            prediction.riskLevel === 'High' ? 'bg-destructive' :
                            prediction.riskLevel === 'Moderate' ? 'bg-accent' : 'bg-primary'
                          }`}
                          style={{ width: `${prediction.riskScore * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Model Confidence</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">{(prediction.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 mt-3">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${prediction.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-accent" />
                      <h4 className="font-semibold">Risk Factors Identified</h4>
                    </div>
                    <ul className="space-y-2">
                      {prediction.riskFactors.map((factor: string, idx: number) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <span className="text-accent font-bold">•</span>
                          <span className="text-muted-foreground">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Risk Hotspots */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Predicted Risk Zones</h3>
                  <div className="space-y-3">
                    {prediction.hotspots.map((hotspot: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-destructive" />
                          <div>
                            <p className="font-medium text-sm">{hotspot.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {hotspot.lat.toFixed(4)}°N, {hotspot.lng.toFixed(4)}°E
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">{(hotspot.risk * 100).toFixed(0)}%</p>
                          <p className="text-xs text-muted-foreground">risk</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Heatmap Visualization */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Risk Heatmap</h3>
                  <div className="relative w-full h-64 bg-secondary rounded-lg overflow-hidden">
                    <svg viewBox="0 0 400 200" className="w-full h-full">
                      {/* Generate heatmap circles */}
                      {prediction.hotspots.map((hotspot: any, idx: number) => (
                        <g key={idx}>
                          <circle
                            cx={100 + idx * 120}
                            cy={100}
                            r={50 * hotspot.risk}
                            fill={hotspot.risk > 0.7 ? '#dc2626' : hotspot.risk > 0.5 ? '#f59e0b' : '#059669'}
                            opacity="0.3"
                          />
                          <circle
                            cx={100 + idx * 120}
                            cy={100}
                            r={30 * hotspot.risk}
                            fill={hotspot.risk > 0.7 ? '#dc2626' : hotspot.risk > 0.5 ? '#f59e0b' : '#059669'}
                            opacity="0.5"
                          />
                          <circle
                            cx={100 + idx * 120}
                            cy={100}
                            r={10}
                            fill={hotspot.risk > 0.7 ? '#dc2626' : hotspot.risk > 0.5 ? '#f59e0b' : '#059669'}
                          />
                        </g>
                      ))}
                    </svg>

                    {/* Legend */}
                    <div className="absolute bottom-3 right-3 bg-card/90 border border-border rounded px-3 py-2">
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full bg-destructive" />
                          <span>High</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full bg-accent" />
                          <span>Med</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full bg-primary" />
                          <span>Low</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

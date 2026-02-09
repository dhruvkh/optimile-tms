
import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { VehicleTrackingState } from './types';
import { generateMockTrackingState, determineActiveSource } from './utils';
import { SourceStatusCard } from './SourceStatusCard';
import { SIMConsentModal } from './SIMConsentModal';
import { AlertCircle, Activity, ShieldCheck, MapPin, RefreshCw, Layers } from 'lucide-react';

export const VehicleTrackingDashboard: React.FC = () => {
  const [data, setData] = useState<VehicleTrackingState | null>(null);
  const [isConsentModalOpen, setConsentModalOpen] = useState(false);
  const [simConsentGranted, setSimConsentGranted] = useState(true);

  // Initial Load
  useEffect(() => {
    const mock = generateMockTrackingState();
    setData(mock);
  }, []);

  // Simulation Loop
  useEffect(() => {
    if (!data) return;

    const interval = setInterval(() => {
      setData(prev => {
        if (!prev) return null;
        
        // Simulate dynamic updates
        const newSources = { ...prev.sources };
        
        // Randomly toggle GPS availability to demonstrate fallback
        // In a real app, this comes from socket/API
        if (Math.random() > 0.95) {
           newSources.GPS.status = newSources.GPS.status === 'Active' ? 'Inactive' : 'Active';
        }

        // Apply fallback logic
        const { source, reason } = determineActiveSource(newSources);
        
        // Update history if source changed
        let newFallbackEvents = prev.fallbackEvents;
        if (source !== prev.activeSource && source !== null && prev.activeSource !== null) {
            newFallbackEvents = [
                { time: new Date().toISOString(), from: prev.activeSource, to: source, reason },
                ...prev.fallbackEvents
            ].slice(0, 5); // Keep last 5
        }

        return {
          ...prev,
          sources: newSources,
          activeSource: source,
          fallbackEvents: newFallbackEvents
        };
      });
    }, 3000); // 3 second refresh for demo

    return () => clearInterval(interval);
  }, [data]);

  const handleSIMConsent = () => {
    setSimConsentGranted(true);
    if (data) {
      setData({
        ...data,
        sources: {
          ...data.sources,
          SIM: { ...data.sources.SIM, status: 'Active', consentGiven: true, consentExpiry: new Date(Date.now() + 90*24*60*60*1000).toISOString() }
        }
      });
    }
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            Tracking Monitor <span className="ml-3 text-lg font-normal text-gray-500">{data.plateNumber}</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1 flex items-center">
            <span className={`w-2 h-2 rounded-full mr-2 ${data.activeSource ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
            System Status: {data.activeSource ? 'Online' : 'Offline'} • Active Source: <strong className="ml-1 text-gray-900">{data.sources[data.activeSource || 'GPS']?.name || 'None'}</strong>
          </p>
        </div>
        
        <div className="flex space-x-2">
           <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" /> Refresh
           </Button>
           <Button size="sm">
              <MapPin className="h-4 w-4 mr-2" /> View Full Map
           </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Source Health */}
        <div className="lg:col-span-1 space-y-6">
           <Card title="Tracking Sources">
              <div className="space-y-4">
                 <SourceStatusCard 
                    source={data.sources.GPS} 
                    isActive={data.activeSource === 'GPS'} 
                 />
                 <SourceStatusCard 
                    source={data.sources.App} 
                    isActive={data.activeSource === 'App'} 
                 />
                 <SourceStatusCard 
                    source={data.sources.SIM} 
                    isActive={data.activeSource === 'SIM'} 
                    onRenewConsent={() => setConsentModalOpen(true)}
                 />
              </div>
           </Card>

           {/* Data Quality Widget */}
           <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white border-none">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold flex items-center"><Activity className="h-5 w-5 mr-2 text-blue-400" /> Data Quality</h3>
                 <span className={`text-sm font-bold px-2 py-0.5 rounded ${data.dataQuality.score > 80 ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                    {data.dataQuality.score}/100
                 </span>
              </div>
              <div className="space-y-3 text-sm">
                 <div className="flex justify-between">
                    <span className="text-slate-400">Signal Confidence</span>
                    <div className="flex space-x-1">
                       {[1,2,3,4,5].map(i => (
                          <div key={i} className={`w-2 h-4 rounded-sm ${i <= 4 ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                       ))}
                    </div>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-slate-400">Smoothing</span>
                    <span className="text-blue-300">{data.dataQuality.smoothingApplied ? 'Active (Kalman)' : 'Off'}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-slate-400">Jitter/Noise</span>
                    <span className="text-slate-200">Low (&lt;2m)</span>
                 </div>
              </div>
           </Card>
        </div>

        {/* Center/Right: Map & Events */}
        <div className="lg:col-span-2 space-y-6">
           {/* Simulated Map View */}
           <Card className="h-[400px] p-0 relative overflow-hidden flex flex-col border border-gray-300 shadow-sm">
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1.5 rounded shadow text-xs font-medium text-gray-700 flex items-center">
                 <Layers className="h-3 w-3 mr-1.5 text-primary" />
                 Multi-Source Fusion Enabled
              </div>
              
              {/* Abstract Map Background */}
              <div className="flex-1 bg-slate-100 relative">
                 <div className="absolute inset-0 opacity-20" 
                      style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                 </div>
                 
                 {/* Simulated Path */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path 
                       d="M100,300 Q250,100 400,200 T700,250" 
                       fill="none" 
                       stroke="#3b82f6" 
                       strokeWidth="4" 
                       strokeLinecap="round"
                       strokeDasharray="5,5" 
                    />
                    {/* Current Position Marker */}
                    <circle cx="700" cy="250" r="8" fill="#3b82f6" stroke="white" strokeWidth="2">
                       <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                       <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                    </circle>
                 </svg>

                 {/* Fallback Annotation on Map */}
                 <div className="absolute top-[180px] left-[380px] bg-white text-[10px] p-1 rounded shadow border border-red-200 text-red-600 flex items-center">
                    <AlertCircle className="h-3 w-3 mr-1" /> GPS Lost here
                 </div>
              </div>
           </Card>

           {/* Fallback History Log */}
           <Card title="Source Switching History">
              <div className="space-y-4">
                 {data.fallbackEvents.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No switching events recorded recently.</p>
                 ) : (
                    data.fallbackEvents.map((event, idx) => (
                       <div key={idx} className="flex items-start">
                          <div className="flex flex-col items-center mr-4">
                             <div className="w-2 h-2 rounded-full bg-gray-300 my-1"></div>
                             {idx !== data.fallbackEvents.length - 1 && <div className="w-0.5 h-full bg-gray-200"></div>}
                          </div>
                          <div className="pb-4">
                             <p className="text-xs text-gray-500 mb-0.5">{new Date(event.time).toLocaleTimeString()}</p>
                             <p className="text-sm font-medium text-gray-900">
                                Switched from <span className="font-bold">{event.from}</span> to <span className="font-bold text-primary">{event.to}</span>
                             </p>
                             <p className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mt-1 inline-block border border-gray-100">
                                Reason: {event.reason}
                             </p>
                          </div>
                       </div>
                    ))
                 )}
              </div>
           </Card>
        </div>
      </div>

      <SIMConsentModal 
        isOpen={isConsentModalOpen} 
        onClose={() => setConsentModalOpen(false)}
        onConsent={handleSIMConsent}
        simNumber="+91 98765 43210"
      />
    </div>
  );
};

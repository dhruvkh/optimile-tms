
import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { RefreshCw, Map as MapIcon, List, LayoutGrid, Filter, Search, Phone, AlertTriangle, Layers } from 'lucide-react';
import { StatsOverview } from '../components/operations/StatsOverview';
import { LiveMap } from '../components/operations/LiveMap';
import { TripsTable } from '../components/operations/TripsTable';
import { ExceptionPanel } from '../components/operations/ExceptionPanel';
import { DelayPrediction } from '../components/operations/DelayPrediction';
import { TripDetailsModal } from '../components/operations/ftl/TripDetailsModal';
import { useNavigate } from 'react-router-dom';

export const Operations: React.FC = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'split' | 'map' | 'table'>('split');
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  const handleTripSelect = (tripId: string) => {
    setSelectedTripId(tripId);
  };

  return (
    <div className="h-full flex flex-col bg-background overflow-hidden">
      
      {/* Top Bar */}
      <div className="px-6 py-3 bg-white border-b border-gray-200 flex justify-between items-center shadow-sm z-20 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-gray-900">Operations Control</h1>
          <div className="hidden md:flex bg-gray-100 rounded-md p-1">
             <button 
                onClick={() => setViewMode('split')}
                className={`px-3 py-1 text-xs font-medium rounded transition-all ${viewMode === 'split' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             >
                Split View
             </button>
             <button 
                onClick={() => setViewMode('map')}
                className={`px-3 py-1 text-xs font-medium rounded transition-all ${viewMode === 'map' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             >
                Map Only
             </button>
             <button 
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 text-xs font-medium rounded transition-all ${viewMode === 'table' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
             >
                Table Only
             </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
           <Button 
              size="sm" 
              className="bg-indigo-600 hover:bg-indigo-700" 
              onClick={() => navigate('/operations/ltl-consolidation')}
           >
              <Layers className="h-4 w-4 mr-2" /> LTL Consolidation
           </Button>
           <div className="hidden lg:flex items-center text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Live Data (30s)
           </div>
           <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" /> Filters
           </Button>
           <Button variant="danger" size="sm" className="bg-red-600 hover:bg-red-700 text-white">
              <AlertTriangle className="h-4 w-4 mr-2" /> SOS
           </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
         
         {/* Main Workspace */}
         <div className="flex-1 flex flex-col overflow-y-auto bg-gray-50 p-4 space-y-4">
            
            {/* Stats Row */}
            <StatsOverview />

            {/* Layout Container */}
            <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4">
               
               {/* Left/Top Area (Map) */}
               {(viewMode === 'split' || viewMode === 'map') && (
                   <div className={`flex-col flex ${viewMode === 'split' ? 'lg:w-2/3 h-[500px] lg:h-auto' : 'w-full h-full'}`}>
                       <LiveMap onVehicleSelect={handleTripSelect} />
                   </div>
               )}

               {/* Right/Bottom Area (Table/List) */}
               {(viewMode === 'split' || viewMode === 'table') && (
                   <div className={`flex-col flex ${viewMode === 'split' ? 'lg:w-1/3 h-[500px] lg:h-auto' : 'w-full h-full'}`}>
                       <TripsTable onTripSelect={handleTripSelect} />
                   </div>
               )}
            </div>
         </div>

         {/* Right Sidebar (Exceptions & AI) */}
         <div className="w-80 bg-white border-l border-gray-200 flex flex-col overflow-hidden hidden xl:flex">
             <div className="p-4 border-b border-gray-100 flex-shrink-0">
                 <DelayPrediction />
             </div>
             <div className="flex-1 overflow-hidden">
                 <ExceptionPanel />
             </div>
         </div>

      </div>

      {/* Trip Details Modal */}
      <TripDetailsModal 
        isOpen={!!selectedTripId}
        onClose={() => setSelectedTripId(null)}
        tripId={selectedTripId}
      />
    </div>
  );
};


import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Truck, Star, MapPin, CheckCircle, Clock, Wrench, ChevronDown } from 'lucide-react';

interface MatchedVehicle {
  id: string;
  plate: string;
  type: string;
  year: number;
  score: number;
  capacityUtil: number;
  distance: number;
  eta: string;
  driver: { name: string; rating: number; trips: number };
  maintenance: string;
  rate: number;
}

const MATCHES: MatchedVehicle[] = [
  {
    id: 'V1',
    plate: 'MH-01-AB-1234',
    type: '20 Ton Closed Body',
    year: 2022,
    score: 95,
    capacityUtil: 85,
    distance: 12,
    eta: '25 mins',
    driver: { name: 'Ramesh Kumar', rating: 4.8, trips: 245 },
    maintenance: '15 days ago',
    rate: 45000
  },
  {
    id: 'V2',
    plate: 'MH-04-CD-5678',
    type: '20 Ton Closed Body',
    year: 2020,
    score: 88,
    capacityUtil: 85,
    distance: 35,
    eta: '1 hr 10 mins',
    driver: { name: 'Suresh Singh', rating: 4.5, trips: 180 },
    maintenance: '45 days ago',
    rate: 44500
  },
  {
    id: 'V3',
    plate: 'MH-02-EF-9012',
    type: '20 Ton Closed Body',
    year: 2019,
    score: 72,
    capacityUtil: 85,
    distance: 5,
    eta: '10 mins',
    driver: { name: 'Vijay P', rating: 4.0, trips: 90 },
    maintenance: '2 days ago',
    rate: 46000
  }
];

export const VehicleMatcher: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(MATCHES[0].id);

  return (
    <div className="space-y-4">
       <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900">Best Vehicles for FTL Booking</h3>
          <span className="text-xs text-gray-500">Sorted by AI Match Score</span>
       </div>

       <div className="space-y-4">
          {MATCHES.map((vehicle, index) => (
             <div 
               key={vehicle.id} 
               onClick={() => setSelectedId(vehicle.id)}
               className={`border rounded-lg p-4 transition-all cursor-pointer relative overflow-hidden ${
                  selectedId === vehicle.id 
                    ? 'border-primary ring-1 ring-primary bg-blue-50/20 shadow-md' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
               }`}
             >
                {index === 0 && (
                   <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg shadow-sm">
                      🏆 BEST MATCH ({vehicle.score}/100)
                   </div>
                )}

                <div className="flex flex-col md:flex-row justify-between gap-4">
                   {/* Vehicle Info */}
                   <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                         <div className="p-2 bg-gray-100 rounded-lg">
                            <Truck className="h-6 w-6 text-gray-700" />
                         </div>
                         <div>
                            <h4 className="font-bold text-gray-900">{vehicle.plate}</h4>
                            <p className="text-xs text-gray-500">{vehicle.type} • {2024 - vehicle.year} yrs old</p>
                         </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mt-3">
                         <div className="flex items-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                            <span className="text-gray-500 text-xs w-20">Capacity:</span>
                            <span className="font-medium text-gray-900">{vehicle.capacityUtil}% Utilized</span>
                         </div>
                         <div className="flex items-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></div>
                            <span className="text-gray-500 text-xs w-20">Location:</span>
                            <span className="font-medium text-gray-900">{vehicle.distance} km ({vehicle.eta})</span>
                         </div>
                         <div className="flex items-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2"></div>
                            <span className="text-gray-500 text-xs w-20">Maintenance:</span>
                            <span className="font-medium text-gray-900">{vehicle.maintenance}</span>
                         </div>
                      </div>
                   </div>

                   {/* Driver & Rate */}
                   <div className="flex flex-col justify-between items-end min-w-[200px] border-l border-gray-100 pl-4">
                      <div className="text-right mb-2">
                         <p className="font-bold text-gray-900">{vehicle.driver.name}</p>
                         <div className="flex items-center justify-end text-xs text-gray-500">
                            <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                            {vehicle.driver.rating} • {vehicle.driver.trips} Trips
                         </div>
                      </div>
                      
                      <div className="text-right">
                         <p className="text-2xl font-bold text-primary">₹ {vehicle.rate.toLocaleString()}</p>
                         <div className="mt-2 flex gap-2 justify-end">
                            <Button size="sm" variant="outline" className="text-xs h-8">Details</Button>
                            {selectedId === vehicle.id && (
                               <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs h-8">
                                  <CheckCircle className="h-3 w-3 mr-1" /> Assign
                               </Button>
                            )}
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

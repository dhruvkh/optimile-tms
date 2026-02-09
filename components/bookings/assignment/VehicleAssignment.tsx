import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Search, Filter, Truck, MapPin, Phone, Star, CheckCircle, AlertTriangle, Calendar, Navigation, Info, ChevronDown } from 'lucide-react';

interface Vehicle {
  id: string;
  number: string;
  type: string;
  capacity: string;
  location: string;
  distance: number;
  status: 'Available' | 'Maintenance' | 'Assigned';
  driver: { name: string; rating: number; phone: string };
  features: string[];
  fuel: number;
  matchScore?: number;
}

const VEHICLES: Vehicle[] = [
  {
    id: '1', number: 'MH-01-1234', type: '20 Ton Closed Body', capacity: '20,000 KG',
    location: 'Mumbai, Maharashtra', distance: 15, status: 'Available',
    driver: { name: 'Ramesh Kumar', rating: 4.8, phone: '+91-98765-43210' },
    features: ['GPS', 'Temp Control'], fuel: 85, matchScore: 95
  },
  {
    id: '2', number: 'MH-02-5678', type: '20 Ton Open Body', capacity: '18,000 KG',
    location: 'Navi Mumbai', distance: 45, status: 'Available',
    driver: { name: 'Suresh Singh', rating: 4.2, phone: '+91-98765-43211' },
    features: ['GPS'], fuel: 60, matchScore: 75
  },
  {
    id: '3', number: 'MH-04-9012', type: '32 Ton Trailer', capacity: '30,000 KG',
    location: 'Thane', distance: 30, status: 'Maintenance',
    driver: { name: 'Vijay Patil', rating: 4.5, phone: '+91-98765-43212' },
    features: ['GPS', 'Hydraulic Lift'], fuel: 90, matchScore: 40
  },
];

const SUGGESTION = VEHICLES[0];

export const VehicleAssignment: React.FC = () => {
  const [selectedBooking, setSelectedBooking] = useState('BK-2024-1001');
  const [showAssignModal, setShowAssignModal] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Bar: Booking Selector */}
      <Card className="p-4 bg-white border border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="w-full md:w-1/2">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Assigning Vehicle For:</label>
                  <div className="relative">
                      <select 
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                        value={selectedBooking}
                        onChange={(e) => setSelectedBooking(e.target.value)}
                      >
                          <option value="BK-2024-1001">BK-2024-1001 • Acme Corp • Mumbai → Delhi</option>
                          <option value="BK-2024-1002">BK-2024-1002 • TechStart • Bangalore → Chennai</option>
                      </select>
                  </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center"><Calendar className="h-4 w-4 mr-1.5 text-gray-400" /> Feb 10, 09:00 AM</div>
                  <div className="flex items-center"><Truck className="h-4 w-4 mr-1.5 text-gray-400" /> 20 Ton Closed</div>
                  <div className="flex items-center font-bold text-gray-900">₹ 45,000</div>
              </div>
          </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: List */}
          <div className="lg:col-span-2 space-y-4">
              {/* Filters */}
              <div className="flex flex-wrap gap-2 items-center justify-between">
                  <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="bg-white"><Filter className="h-3 w-3 mr-1" /> Type</Button>
                      <Button variant="outline" size="sm" className="bg-white"><MapPin className="h-3 w-3 mr-1" /> Location</Button>
                      <Button variant="outline" size="sm" className="bg-white"><Calendar className="h-3 w-3 mr-1" /> Availability</Button>
                  </div>
                  <div className="w-full md:w-64">
                      <Input placeholder="Search vehicle or driver..." icon={<Search className="h-3 w-3" />} className="h-8 text-sm" />
                  </div>
              </div>

              {/* Vehicle Cards */}
              <div className="space-y-3">
                  {VEHICLES.map((vehicle) => (
                      <div key={vehicle.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow relative overflow-hidden">
                          {vehicle.matchScore && vehicle.matchScore > 80 && (
                              <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">
                                  {vehicle.matchScore}% MATCH
                              </div>
                          )}
                          
                          <div className="flex flex-col sm:flex-row justify-between gap-4">
                              <div className="flex items-start space-x-3">
                                  <div className={`p-3 rounded-lg ${vehicle.status === 'Available' ? 'bg-blue-50 text-primary' : 'bg-gray-100 text-gray-400'}`}>
                                      <Truck className="h-6 w-6" />
                                  </div>
                                  <div>
                                      <div className="flex items-center">
                                          <h4 className="text-lg font-bold text-gray-900 mr-2">{vehicle.number}</h4>
                                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                              vehicle.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                          }`}>
                                              {vehicle.status}
                                          </span>
                                      </div>
                                      <p className="text-sm text-gray-600">{vehicle.type} • {vehicle.capacity}</p>
                                      
                                      <div className="flex flex-wrap gap-2 mt-2">
                                          {vehicle.features.map(f => (
                                              <span key={f} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200">{f}</span>
                                          ))}
                                      </div>
                                  </div>
                              </div>

                              <div className="flex flex-col justify-between items-end min-w-[140px]">
                                  <div className="text-right">
                                      <div className="flex items-center justify-end text-sm font-medium text-gray-900">
                                          <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                                          {vehicle.location}
                                      </div>
                                      <p className="text-xs text-gray-500">{vehicle.distance} km from pickup</p>
                                  </div>
                                  
                                  <div className="mt-4 sm:mt-0 flex space-x-2">
                                      <Button variant="outline" size="sm">Details</Button>
                                      <Button size="sm" disabled={vehicle.status !== 'Available'} onClick={() => setShowAssignModal(true)}>Assign</Button>
                                  </div>
                              </div>
                          </div>
                          
                          {/* Driver Info Footer */}
                          <div className="mt-3 pt-3 border-t border-gray-50 flex justify-between items-center text-xs text-gray-500">
                              <div className="flex items-center">
                                  <span className="font-medium text-gray-900 mr-2">{vehicle.driver.name}</span>
                                  <span className="flex items-center bg-yellow-50 text-yellow-700 px-1 rounded border border-yellow-100">
                                      {vehicle.driver.rating} <Star className="h-2 w-2 ml-0.5 fill-current" />
                                  </span>
                              </div>
                              <div className="flex items-center text-gray-400">
                                  <Info className="h-3 w-3 mr-1" /> Last maintenance: 20 days ago
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Right Column: AI Suggestion */}
          <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-5 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                      <Truck className="h-24 w-24 text-primary" />
                  </div>
                  
                  <div className="flex items-center mb-4">
                      <div className="p-1.5 bg-indigo-100 rounded-lg mr-2">
                          <Star className="h-5 w-5 text-indigo-600 fill-current" />
                      </div>
                      <h3 className="font-bold text-indigo-900">AI Recommendation</h3>
                  </div>

                  <div className="bg-white/80 backdrop-blur rounded-lg p-4 border border-indigo-100 mb-4">
                      <div className="flex justify-between items-center mb-2">
                          <span className="text-lg font-bold text-gray-900">{SUGGESTION.number}</span>
                          <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              95% Match
                          </span>
                      </div>
                      <div className="space-y-2">
                          {[
                              '15 km from pickup location',
                              'Available at required time',
                              'Has temperature control',
                              'Driver experienced on route'
                          ].map((reason, i) => (
                              <div key={i} className="flex items-start text-xs text-gray-600">
                                  <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                  {reason}
                              </div>
                          ))}
                      </div>
                  </div>

                  <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Estimated Cost</span>
                          <span className="font-bold text-gray-900">₹ 32,000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Est. Margin</span>
                          <span className="font-bold text-green-600">₹ 13,000 (29%)</span>
                      </div>
                  </div>

                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700" onClick={() => setShowAssignModal(true)}>
                      Accept Recommendation
                  </Button>
              </div>

              {/* Map View Placeholder */}
              <div className="bg-gray-100 rounded-xl border border-gray-200 h-64 flex flex-col items-center justify-center text-gray-400 relative overflow-hidden group cursor-pointer">
                   <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] opacity-10 bg-cover bg-center"></div>
                   <MapPin className="h-8 w-8 mb-2" />
                   <span className="text-sm font-medium">View Vehicle Map</span>
                   <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="bg-white px-3 py-1 rounded-full shadow text-xs font-bold text-gray-900">Open Map</span>
                   </div>
              </div>
          </div>
      </div>

      {/* Assignment Modal */}
      {showAssignModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
              <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                  <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowAssignModal(false)}></div>
                  <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                  <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                      <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Confirm Vehicle Assignment</h3>
                          
                          <div className="bg-gray-50 rounded-lg p-4 mb-4 text-sm">
                              <div className="grid grid-cols-2 gap-y-2">
                                  <div className="text-gray-500">Booking ID:</div>
                                  <div className="font-medium">BK-2024-1001</div>
                                  <div className="text-gray-500">Vehicle:</div>
                                  <div className="font-medium text-primary">{SUGGESTION.number}</div>
                                  <div className="text-gray-500">Driver:</div>
                                  <div className="font-medium">{SUGGESTION.driver.name}</div>
                                  <div className="text-gray-500">Route:</div>
                                  <div className="font-medium">Mumbai → Delhi</div>
                              </div>
                          </div>

                          <div className="space-y-3 mb-4">
                              <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="rounded text-primary focus:ring-primary" defaultChecked />
                                  <span className="text-sm text-gray-700">Send notification to driver</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="rounded text-primary focus:ring-primary" defaultChecked />
                                  <span className="text-sm text-gray-700">Send confirmation to client</span>
                              </label>
                          </div>

                          <div className="space-y-1">
                              <label className="block text-sm font-medium text-gray-700">Driver Notes</label>
                              <textarea className="w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm p-2 border" rows={3} placeholder="Enter any specific instructions for the driver..."></textarea>
                          </div>
                      </div>
                      <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                          <Button onClick={() => {setShowAssignModal(false); alert('Assigned!');}} className="w-full sm:w-auto sm:ml-3">
                              Confirm Assignment
                          </Button>
                          <Button variant="outline" onClick={() => setShowAssignModal(false)} className="mt-3 w-full sm:mt-0 sm:w-auto">
                              Cancel
                          </Button>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

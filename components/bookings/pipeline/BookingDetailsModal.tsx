import React, { useState } from 'react';
import { X, MapPin, Calendar, Truck, IndianRupee, FileText, Activity, User, Edit2, AlertCircle, CheckCircle } from 'lucide-react';
import { BookingPipelineItem } from './BookingCard';
import { Button } from '../../ui/Button';

interface BookingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingPipelineItem | null;
}

export const BookingDetailsModal: React.FC<BookingDetailsModalProps> = ({ isOpen, onClose, booking }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !booking) return null;

  const renderOverview = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
       {/* Status Banner */}
       <div className={`p-4 rounded-lg flex items-center justify-between ${
           booking.status === 'Urgent' ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'
       }`}>
           <div className="flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span className="font-medium">Status: {booking.status}</span>
           </div>
           <span className="text-sm">Last updated: 2 hours ago</span>
       </div>

       {/* Route Info */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
             <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-gray-500" /> Origin
             </h4>
             <p className="text-sm font-medium">{booking.origin}</p>
             <p className="text-xs text-gray-500 mt-1">Warehouse A, Industrial Area, Phase 2</p>
             <div className="mt-2 text-xs text-gray-600">
                <span className="font-semibold">Contact:</span> Rajesh Kumar (+91 9876543210)
             </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
             <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-gray-500" /> Destination
             </h4>
             <p className="text-sm font-medium">{booking.destination}</p>
             <p className="text-xs text-gray-500 mt-1">Tech Park, Block C, Receiving Dock</p>
             <div className="mt-2 text-xs text-gray-600">
                <span className="font-semibold">Contact:</span> Amit Singh (+91 9876543211)
             </div>
          </div>
       </div>

       {/* Key Details */}
       <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
           <div>
              <p className="text-xs text-gray-500">Pickup Date</p>
              <p className="text-sm font-bold text-gray-900 flex items-center mt-1">
                 <Calendar className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                 {new Date(booking.pickupDate).toLocaleDateString()}
              </p>
           </div>
           <div>
              <p className="text-xs text-gray-500">Vehicle Type</p>
              <p className="text-sm font-bold text-gray-900 flex items-center mt-1">
                 <Truck className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                 {booking.vehicleType}
              </p>
           </div>
           <div>
              <p className="text-xs text-gray-500">Estimated Value</p>
              <p className="text-sm font-bold text-gray-900 flex items-center mt-1">
                 <IndianRupee className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                 {booking.value.toLocaleString()}
              </p>
           </div>
           <div>
              <p className="text-xs text-gray-500">Created By</p>
              <p className="text-sm font-bold text-gray-900 flex items-center mt-1">
                 <User className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                 Mike Johnson
              </p>
           </div>
       </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
       <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
          
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl w-full">
             
             {/* Header */}
             <div className="bg-white px-4 py-3 border-b border-gray-200 sm:px-6 flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center">
                   <h3 className="text-lg leading-6 font-medium text-gray-900 mr-3">
                      Booking Details <span className="text-primary font-bold">{booking.id}</span>
                   </h3>
                   <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase 
                      ${booking.priority === 'Urgent' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                      {booking.priority}
                   </span>
                </div>
                <div className="flex items-center space-x-2">
                   <Button variant="outline" size="sm">
                      <Edit2 className="h-3.5 w-3.5 mr-2" /> Edit
                   </Button>
                   <button onClick={onClose} className="text-gray-400 hover:text-gray-500 p-1">
                      <X className="h-6 w-6" />
                   </button>
                </div>
             </div>

             {/* Tabs */}
             <div className="border-b border-gray-200">
                <nav className="-mb-px flex px-6 space-x-8" aria-label="Tabs">
                   {['Overview', 'Route & Cargo', 'Documents', 'Activity Log'].map((tab) => {
                      const id = tab.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
                      const isActive = activeTab === id || (tab === 'Overview' && activeTab === 'overview');
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(id)}
                          className={`${isActive ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                        >
                          {tab}
                        </button>
                      );
                   })}
                </nav>
             </div>

             {/* Content */}
             <div className="px-4 py-5 sm:px-6 min-h-[400px]">
                {activeTab === 'overview' ? renderOverview() : (
                   <div className="flex items-center justify-center h-64 text-gray-400">
                      <p>Content for {activeTab} tab placeholder</p>
                   </div>
                )}
             </div>

             {/* Footer Actions */}
             <div className="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end space-x-3">
                {booking.status === 'Draft' && (
                    <Button variant="primary">Submit for Approval</Button>
                )}
                 {booking.status === 'Approved' && (
                    <Button variant="primary">Assign Vehicle</Button>
                )}
             </div>

          </div>
       </div>
    </div>
  );
};

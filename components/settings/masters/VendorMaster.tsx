
import React, { useState, useEffect } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Search, Plus, Download, MoreVertical, Truck, Star, Phone, LayoutGrid, List as ListIcon, Filter } from 'lucide-react';
import { Vendor } from './types';
import { VendorForm } from './VendorForm';

const MOCK_VENDORS: Vendor[] = [
  { 
    id: 'VEN-001', name: 'ABC Transport Services', type: 'Company', status: 'Active', 
    owner: { name: 'Ramesh Patel', phone: '+91-98765-99999', email: 'ramesh@abctransport.com', address: 'Mumbai' },
    fleet: { totalVehicles: 25, vehicleTypes: ['20 Ton', '32 Ton'], avgAge: 4 },
    rateAgreement: { basis: 'Per KM', rates: [{ vehicleType: '20 Ton', rate: 25 }], validUntil: '2024-12-31' },
    payment: { terms: 'Weekly', mode: 'Bank Transfer', bankDetails: { accountNumber: '', ifsc: '', beneficiary: '' } },
    performance: { rating: 4.5, totalTrips: 156, onTimePercent: 92 }
  },
  { 
    id: 'VEN-002', name: 'Singh Logistics', type: 'Individual', status: 'Active', 
    owner: { name: 'Gurpreet Singh', phone: '+91-98765-88888', email: 'singh@logistics.com', address: 'Delhi' },
    fleet: { totalVehicles: 5, vehicleTypes: ['10 Ton'], avgAge: 2 },
    rateAgreement: { basis: 'Per Trip', rates: [], validUntil: '2024-12-31' },
    payment: { terms: 'On Delivery', mode: 'Cash', bankDetails: { accountNumber: '', ifsc: '', beneficiary: '' } },
    performance: { rating: 4.8, totalTrips: 42, onTimePercent: 98 }
  },
  { 
    id: 'VEN-003', name: 'FastTrack Cargo', type: 'Company', status: 'Inactive', 
    owner: { name: 'Vijay Kumar', phone: '+91-98765-77777', email: 'vijay@fasttrack.com', address: 'Bangalore' },
    fleet: { totalVehicles: 12, vehicleTypes: ['Container'], avgAge: 6 },
    rateAgreement: { basis: 'Per KM', rates: [], validUntil: '2024-10-31' },
    payment: { terms: 'Monthly', mode: 'Cheque', bankDetails: { accountNumber: '', ifsc: '', beneficiary: '' } },
    performance: { rating: 3.5, totalTrips: 89, onTimePercent: 78 }
  },
];

export const VendorMaster: React.FC = () => {
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [vendors, setVendors] = useState<Vendor[]>(MOCK_VENDORS);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredVendors = vendors.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || v.type === filterType;
    const matchesStatus = filterStatus === 'All' || v.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleEdit = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setSelectedVendor(null);
    setIsFormOpen(true);
  };

  const handleSave = (vendor: Vendor) => {
    if (selectedVendor) {
      setVendors(prev => prev.map(v => v.id === vendor.id ? vendor : v));
    } else {
      setVendors(prev => [...prev, vendor]);
    }
    setIsFormOpen(false);
  };

  if (isFormOpen) {
    return <VendorForm initialData={selectedVendor} onSave={handleSave} onCancel={() => setIsFormOpen(false)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-lg font-bold text-gray-900">Vendor Master</h2>
            <p className="text-sm text-gray-500">Manage transporters, vehicle owners, and agencies.</p>
        </div>
        <div className="flex space-x-2">
            <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" /> Export
            </Button>
            <Button size="sm" onClick={handleAddNew}>
                <Plus className="h-4 w-4 mr-2" /> Add Vendor
            </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Main Content */}
        <div className="flex-1 space-y-4">
            {/* Search & View Controls */}
            <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex justify-between items-center">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search vendors..." 
                        className="w-full pl-9 pr-4 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center space-x-2 ml-4">
                    <div className="bg-gray-100 p-1 rounded-md flex">
                        <button 
                            onClick={() => setView('grid')}
                            className={`p-1.5 rounded transition-all ${view === 'grid' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </button>
                        <button 
                            onClick={() => setView('table')}
                            className={`p-1.5 rounded transition-all ${view === 'table' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <ListIcon className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* View - Grid */}
            {view === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredVendors.map((vendor) => (
                        <div key={vendor.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group flex flex-col">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-bold text-gray-900">{vendor.name}</h3>
                                    <div className="flex items-center text-xs text-gray-500 mt-1">
                                        <span className="font-mono bg-gray-100 px-1 rounded mr-2">{vendor.id}</span>
                                        <span>{vendor.type}</span>
                                    </div>
                                </div>
                                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                                    vendor.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                }`}>
                                    {vendor.status}
                                </span>
                            </div>
                            
                            <div className="space-y-2 mb-4 flex-1">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Fleet Size</span>
                                    <span className="font-medium">{vendor.fleet.totalVehicles} Vehicles</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Rating</span>
                                    <span className="font-medium flex items-center">
                                        {vendor.performance.rating} <Star className="h-3 w-3 text-yellow-400 ml-1 fill-current" />
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">On-Time</span>
                                    <span className={`font-medium ${vendor.performance.onTimePercent > 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                                        {vendor.performance.onTimePercent}%
                                    </span>
                                </div>
                                <div className="mt-2 pt-2 border-t border-gray-50">
                                    <p className="text-xs text-gray-400 mb-1">Rate Agreement</p>
                                    <p className="text-sm font-medium text-primary">
                                        {vendor.rateAgreement.rates.length > 0 
                                            ? `Rs ${vendor.rateAgreement.rates[0].rate}/${vendor.rateAgreement.basis === 'Per KM' ? 'KM' : 'Trip'} (${vendor.rateAgreement.rates[0].vehicleType})`
                                            : 'No Rates Defined'}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex space-x-2 pt-3 border-t border-gray-100">
                                <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleEdit(vendor)}>
                                    View Details
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 text-xs">
                                    Edit
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 text-xs">
                                    Contact
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* View - Table */}
            {view === 'table' && (
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vendor</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fleet</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredVendors.map((vendor) => (
                                    <tr key={vendor.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{vendor.name}</div>
                                            <div className="text-xs text-gray-500">{vendor.id}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{vendor.type}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{vendor.fleet.totalVehicles} Vehicles</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center text-sm">
                                                <span className="font-medium mr-2">{vendor.performance.rating}</span>
                                                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                vendor.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                                {vendor.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleEdit(vendor)} className="text-primary hover:text-indigo-900">Edit</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>

        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 space-y-4">
            <Card title="Filters">
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Type</label>
                        <select 
                            className="block w-full border-gray-300 rounded-md text-sm py-1.5"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <option value="All">All Types</option>
                            <option value="Company">Company</option>
                            <option value="Individual">Individual</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                        <select 
                            className="block w-full border-gray-300 rounded-md text-sm py-1.5"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Blacklisted">Blacklisted</option>
                        </select>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-center"
                        onClick={() => {
                            setFilterType('All');
                            setFilterStatus('All');
                            setSearchTerm('');
                        }}
                    >
                        Reset All
                    </Button>
                </div>
            </Card>
        </div>

      </div>
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { 
  Search, Plus, Filter, Download, MoreVertical, Phone, Mail, 
  Crown, AlertTriangle, CheckCircle, XCircle, FileText, CreditCard
} from 'lucide-react';
import { Client, INITIAL_CLIENT } from './types';
import { ClientForm } from './ClientForm';

// MOCK DATA GENERATOR
const generateMockClients = (): Client[] => {
  return [
    {
      id: 'CLI-001',
      name: 'Acme Corporation',
      tier: 'Premium',
      status: 'Active',
      contacts: {
        primary: { name: 'John Doe', email: 'john@acme.com', phone: '+91 98765 43210' },
        accounts: { name: 'Jane Fin', email: 'jane@acme.com', phone: '+91 98765 43211' },
        logistics: { name: 'Bob Ops', email: 'bob@acme.com', phone: '+91 98765 43212' },
      },
      financial: { creditLimit: 500000, outstanding: 452000, paymentTerms: 30, gstin: '29ABCDE1234F1Z5', pan: 'ABCDE1234F' },
      contracts: [{ id: 'CNT-001', name: 'Annual Contract 2024', validFrom: '2024-01-01', validTo: '2024-12-31', status: 'Active' }],
      preferences: { vehicleTypes: ['20 Ft Truck'], communicationChannel: 'Email', invoiceFormat: 'PDF', autoBooking: true },
      createdAt: '2023-01-15'
    },
    {
      id: 'CLI-002',
      name: 'TechStart Logistics',
      tier: 'Standard',
      status: 'Active',
      contacts: {
        primary: { name: 'Sarah Smith', email: 'sarah@techstart.com', phone: '+91 98765 43222' },
        accounts: { name: '', email: '', phone: '' },
        logistics: { name: '', email: '', phone: '' },
      },
      financial: { creditLimit: 200000, outstanding: 12500, paymentTerms: 15, gstin: '27FGHIJ5678K1Z2', pan: 'FGHIJ5678K' },
      contracts: [],
      preferences: { vehicleTypes: ['LCV'], communicationChannel: 'WhatsApp', invoiceFormat: 'PDF', autoBooking: false },
      createdAt: '2023-05-20'
    },
    {
      id: 'CLI-003',
      name: 'Global Foods Inc',
      tier: 'Premium',
      status: 'On Hold',
      contacts: {
        primary: { name: 'Mike Ross', email: 'mike@globalfoods.com', phone: '+91 98765 43233' },
        accounts: { name: '', email: '', phone: '' },
        logistics: { name: '', email: '', phone: '' },
      },
      financial: { creditLimit: 1000000, outstanding: 980000, paymentTerms: 45, gstin: '07KLMNO9012P1Z8', pan: 'KLMNO9012P' },
      contracts: [{ id: 'CNT-002', name: 'Cold Chain Agreement', validFrom: '2023-06-01', validTo: '2024-05-31', status: 'Active' }],
      preferences: { vehicleTypes: ['Refrigerated'], communicationChannel: 'Email', invoiceFormat: 'Excel', autoBooking: false },
      createdAt: '2022-11-10'
    },
    {
      id: 'CLI-004',
      name: 'BuildRight Construction',
      tier: 'Basic',
      status: 'Inactive',
      contacts: {
        primary: { name: 'David Lee', email: 'david@buildright.com', phone: '+91 98765 43244' },
        accounts: { name: '', email: '', phone: '' },
        logistics: { name: '', email: '', phone: '' },
      },
      financial: { creditLimit: 50000, outstanding: 0, paymentTerms: 0, gstin: '', pan: '' },
      contracts: [],
      preferences: { vehicleTypes: ['Flatbed'], communicationChannel: 'SMS', invoiceFormat: 'PDF', autoBooking: false },
      createdAt: '2024-01-05'
    }
  ];
};

export const ClientMaster: React.FC = () => {
  const [view, setView] = useState<'list' | 'form'>('list');
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterOutstanding, setFilterOutstanding] = useState<string>('All');

  useEffect(() => {
    setClients(generateMockClients());
  }, []);

  // Filter Logic
  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = filterTier === 'All' || c.tier === filterTier;
    const matchesStatus = filterStatus === 'All' || c.status === filterStatus;
    
    let matchesOutstanding = true;
    if (filterOutstanding === '> 80% Limit') {
      matchesOutstanding = (c.financial.outstanding / c.financial.creditLimit) > 0.8;
    } else if (filterOutstanding === 'Zero') {
      matchesOutstanding = c.financial.outstanding === 0;
    }

    return matchesSearch && matchesTier && matchesStatus && matchesOutstanding;
  });

  const handleEdit = (client: Client) => {
    setSelectedClient(client);
    setView('form');
  };

  const handleAddNew = () => {
    setSelectedClient(null);
    setView('form');
  };

  const handleSave = (client: Client) => {
    if (selectedClient) {
      setClients(prev => prev.map(c => c.id === client.id ? client : c));
    } else {
      setClients(prev => [...prev, client]);
    }
    setView('list');
  };

  const calculateUtilization = (client: Client) => {
    return (client.financial.outstanding / client.financial.creditLimit) * 100;
  };

  if (view === 'form') {
    return (
      <ClientForm 
        initialData={selectedClient} 
        onSave={handleSave} 
        onCancel={() => setView('list')} 
      />
    );
  }

  return (
    <div className="flex flex-col h-full gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0">
        <div>
            <h2 className="text-lg font-bold text-gray-900">Client Master</h2>
            <p className="text-sm text-gray-500">Manage {clients.length} client profiles</p>
        </div>
        <div className="flex space-x-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search clients..." 
                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Button onClick={handleAddNew} className="whitespace-nowrap">
                <Plus className="h-4 w-4 mr-2" /> Add Client
            </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Main Table Area */}
        <div className="flex-1 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col shadow-sm">
            <div className="overflow-x-auto flex-1">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Info</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tier</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credit Utilization</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredClients.map((client) => {
                            const util = calculateUtilization(client);
                            return (
                                <tr key={client.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <div className="text-sm font-bold text-gray-900">{client.name}</div>
                                            <div className="text-xs text-gray-500">{client.id}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {client.tier === 'Premium' ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                                                <Crown className="w-3 h-3 mr-1" /> Premium
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                                                {client.tier}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{client.contacts.primary.name}</div>
                                        <div className="text-xs text-gray-500 flex flex-col space-y-0.5 mt-0.5">
                                            <span className="flex items-center"><Phone className="h-3 w-3 mr-1" /> {client.contacts.primary.phone}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap w-48">
                                        <div className="text-xs mb-1 flex justify-between">
                                            <span>₹ {client.financial.outstanding.toLocaleString()}</span>
                                            <span className="text-gray-400">/ {client.financial.creditLimit.toLocaleString()}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                                            <div 
                                                className={`h-1.5 rounded-full ${util > 90 ? 'bg-red-500' : util > 75 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                                                style={{ width: `${Math.min(util, 100)}%` }}
                                            ></div>
                                        </div>
                                        {util > 80 && (
                                            <p className="text-[10px] text-red-600 mt-1 flex items-center">
                                                <AlertTriangle className="h-3 w-3 mr-1" /> High Utilization
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            client.status === 'Active' ? 'bg-green-100 text-green-800' : 
                                            client.status === 'On Hold' ? 'bg-red-100 text-red-800' : 
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {client.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button size="sm" variant="outline" className="h-7 text-xs px-2" onClick={() => handleEdit(client)}>Edit</Button>
                                            <Button size="sm" variant="outline" className="h-7 text-xs px-2"><MoreVertical className="h-3 w-3" /></Button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className="p-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500 flex justify-between items-center">
                <span>Showing {filteredClients.length} of {clients.length} clients</span>
                <div className="flex gap-1">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="outline" size="sm" disabled>Next</Button>
                </div>
            </div>
        </div>

        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-4">
            <Card title="Filters" className="h-auto">
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Tier</label>
                        <select 
                            className="block w-full border-gray-300 rounded-md text-xs py-1.5 focus:ring-primary focus:border-primary border"
                            value={filterTier}
                            onChange={(e) => setFilterTier(e.target.value)}
                        >
                            <option value="All">All Tiers</option>
                            <option value="Premium">Premium</option>
                            <option value="Standard">Standard</option>
                            <option value="Basic">Basic</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                        <select 
                            className="block w-full border-gray-300 rounded-md text-xs py-1.5 focus:ring-primary focus:border-primary border"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="On Hold">On Hold</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Outstanding Amount</label>
                        <select 
                            className="block w-full border-gray-300 rounded-md text-xs py-1.5 focus:ring-primary focus:border-primary border"
                            value={filterOutstanding}
                            onChange={(e) => setFilterOutstanding(e.target.value)}
                        >
                            <option value="All">Any Amount</option>
                            <option value="&gt; 80% Limit">Critical (&gt; 80% Limit)</option>
                            <option value="Zero">Zero Outstanding</option>
                        </select>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-center text-xs"
                        onClick={() => {
                            setFilterTier('All');
                            setFilterStatus('All');
                            setFilterOutstanding('All');
                            setSearchTerm('');
                        }}
                    >
                        Reset All
                    </Button>
                </div>
            </Card>

            <Card className="bg-blue-50 border-blue-100">
                <div className="flex items-start">
                    <FileText className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                    <div>
                        <h4 className="text-sm font-bold text-blue-900">Contract Expiry</h4>
                        <p className="text-xs text-blue-700 mt-1">2 contracts expiring this month. Review Global Foods Inc.</p>
                    </div>
                </div>
            </Card>
        </div>

      </div>
    </div>
  );
};

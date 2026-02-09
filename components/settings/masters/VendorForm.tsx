
import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Vendor, INITIAL_VENDOR, VendorRate } from './types';
import { 
  User, Truck, IndianRupee, Save, Plus, Trash2, Building 
} from 'lucide-react';

interface VendorFormProps {
  initialData?: Vendor | null;
  onSave: (vendor: Vendor) => void;
  onCancel: () => void;
}

export const VendorForm: React.FC<VendorFormProps> = ({ initialData, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'fleet' | 'finance'>('profile');
  const [formData, setFormData] = useState<Vendor>(initialData || {
    ...INITIAL_VENDOR,
    id: `VEN-${Math.floor(Math.random() * 10000)}`
  });

  const handleSave = () => {
    // Basic validation
    if (!formData.name || !formData.owner.name || !formData.owner.phone) {
      alert('Please fill in required fields (Name, Owner Name, Phone)');
      return;
    }
    onSave(formData);
  };

  const updateOwner = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, owner: { ...prev.owner, [field]: value } }));
  };

  const updateFleet = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, fleet: { ...prev.fleet, [field]: value } }));
  };

  const updatePayment = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, payment: { ...prev.payment, [field]: value } }));
  };

  const updateBank = (field: string, value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      payment: { 
        ...prev.payment, 
        bankDetails: { ...prev.payment.bankDetails, [field]: value } 
      } 
    }));
  };

  const addRate = () => {
    setFormData(prev => ({
      ...prev,
      rateAgreement: {
        ...prev.rateAgreement,
        rates: [...prev.rateAgreement.rates, { vehicleType: '20 Ton', rate: 0 }]
      }
    }));
  };

  const updateRate = (index: number, field: keyof VendorRate, value: any) => {
    const newRates = [...formData.rateAgreement.rates];
    newRates[index] = { ...newRates[index], [field]: value };
    setFormData(prev => ({
      ...prev,
      rateAgreement: { ...prev.rateAgreement, rates: newRates }
    }));
  };

  const removeRate = (index: number) => {
    const newRates = [...formData.rateAgreement.rates];
    newRates.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      rateAgreement: { ...prev.rateAgreement, rates: newRates }
    }));
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
        activeTab === id 
          ? 'border-primary text-primary bg-primary/5' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Icon className="h-4 w-4 mr-2" />
      {label}
    </button>
  );

  return (
    <Card className="h-full flex flex-col p-0 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            {initialData ? 'Edit Vendor' : 'Onboard New Vendor'}
          </h2>
          <p className="text-sm text-gray-500">ID: {formData.id}</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            <Save className="h-4 w-4 mr-2" /> Save Vendor
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <TabButton id="profile" label="Profile & Contact" icon={User} />
        <TabButton id="fleet" label="Fleet & Rates" icon={Truck} />
        <TabButton id="finance" label="Financials" icon={IndianRupee} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Vendor Name" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select 
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm py-2 px-3 border"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                >
                  <option value="Company">Company</option>
                  <option value="Individual">Individual</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select 
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm py-2 px-3 border"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Blacklisted">Blacklisted</option>
                </select>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center">
                <User className="h-4 w-4 mr-2" /> Owner / Primary Contact
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Contact Person Name" 
                  value={formData.owner.name}
                  onChange={(e) => updateOwner('name', e.target.value)}
                />
                <Input 
                  label="Phone Number" 
                  value={formData.owner.phone}
                  onChange={(e) => updateOwner('phone', e.target.value)}
                />
                <Input 
                  label="Email" 
                  type="email"
                  value={formData.owner.email}
                  onChange={(e) => updateOwner('email', e.target.value)}
                />
                <div className="md:col-span-2">
                  <Input 
                    label="Address" 
                    value={formData.owner.address}
                    onChange={(e) => updateOwner('address', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FLEET TAB */}
        {activeTab === 'fleet' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-4">Fleet Capacity</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input 
                  label="Total Vehicles" 
                  type="number"
                  value={formData.fleet.totalVehicles}
                  onChange={(e) => updateFleet('totalVehicles', Number(e.target.value))}
                />
                <Input 
                  label="Average Fleet Age (Years)" 
                  type="number"
                  value={formData.fleet.avgAge}
                  onChange={(e) => updateFleet('avgAge', Number(e.target.value))}
                />
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Types Available</label>
                <div className="flex flex-wrap gap-2">
                  {['20 Ton', '32 Ton', 'Container', 'Trailer', 'LCV', 'Tanker'].map(v => (
                    <label key={v} className="flex items-center space-x-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-md cursor-pointer hover:bg-gray-100">
                      <input 
                        type="checkbox" 
                        checked={formData.fleet.vehicleTypes.includes(v)}
                        onChange={(e) => {
                          const types = e.target.checked 
                            ? [...formData.fleet.vehicleTypes, v]
                            : formData.fleet.vehicleTypes.filter(t => t !== v);
                          updateFleet('vehicleTypes', types);
                        }}
                        className="rounded text-primary focus:ring-primary h-4 w-4"
                      />
                      <span className="text-sm text-gray-700">{v}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-gray-900">Rate Agreement</h4>
                <div className="flex items-center space-x-2">
                  <select 
                    className="text-xs border-gray-300 rounded-md"
                    value={formData.rateAgreement.basis}
                    onChange={(e) => setFormData(prev => ({...prev, rateAgreement: {...prev.rateAgreement, basis: e.target.value as any}}))}
                  >
                    <option value="Per KM">Per KM</option>
                    <option value="Per Trip">Per Trip</option>
                  </select>
                  <Input 
                    type="date" 
                    className="text-xs w-32"
                    value={formData.rateAgreement.validUntil}
                    onChange={(e) => setFormData(prev => ({...prev, rateAgreement: {...prev.rateAgreement, validUntil: e.target.value}}))}
                  />
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                {formData.rateAgreement.rates.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">No rates defined.</p>
                ) : (
                  <div className="space-y-3">
                    {formData.rateAgreement.rates.map((rate, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <select 
                          className="flex-1 text-sm border-gray-300 rounded-md py-1.5"
                          value={rate.vehicleType}
                          onChange={(e) => updateRate(index, 'vehicleType', e.target.value)}
                        >
                          <option>20 Ton</option>
                          <option>32 Ton</option>
                          <option>Container</option>
                          <option>LCV</option>
                        </select>
                        <div className="w-32 relative">
                          <span className="absolute left-2 top-1.5 text-gray-500 text-sm">₹</span>
                          <input 
                            type="number"
                            className="w-full pl-6 text-sm border-gray-300 rounded-md py-1.5"
                            value={rate.rate}
                            onChange={(e) => updateRate(index, 'rate', Number(e.target.value))}
                          />
                        </div>
                        <span className="text-sm text-gray-500 w-16">/ {formData.rateAgreement.basis === 'Per KM' ? 'KM' : 'Trip'}</span>
                        <button onClick={() => removeRate(index)} className="text-red-500 hover:text-red-700 p-1">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <Button size="sm" variant="outline" className="w-full mt-3 border-dashed" onClick={addRate}>
                  <Plus className="h-4 w-4 mr-1" /> Add Rate
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* FINANCIALS TAB */}
        {activeTab === 'finance' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label>
                <select 
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm py-2 px-3 border"
                  value={formData.payment.terms}
                  onChange={(e) => updatePayment('terms', e.target.value)}
                >
                  <option>Weekly</option>
                  <option>Bi-weekly</option>
                  <option>Monthly</option>
                  <option>On Delivery</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Mode</label>
                <select 
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm py-2 px-3 border"
                  value={formData.payment.mode}
                  onChange={(e) => updatePayment('mode', e.target.value)}
                >
                  <option>Bank Transfer</option>
                  <option>Cheque</option>
                  <option>Cash</option>
                </select>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center">
                <Building className="h-4 w-4 mr-2" /> Bank Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Beneficiary Name" 
                  value={formData.payment.bankDetails.beneficiary}
                  onChange={(e) => updateBank('beneficiary', e.target.value)}
                />
                <Input 
                  label="Account Number" 
                  type="password"
                  value={formData.payment.bankDetails.accountNumber}
                  onChange={(e) => updateBank('accountNumber', e.target.value)}
                />
                <Input 
                  label="IFSC Code" 
                  value={formData.payment.bankDetails.ifsc}
                  onChange={(e) => updateBank('ifsc', e.target.value.toUpperCase())}
                  placeholder="HDFC0001234"
                />
                <div className="flex items-center mt-6">
                  {formData.payment.bankDetails.ifsc.length === 11 ? (
                    <span className="text-green-600 text-sm flex items-center bg-green-50 px-2 py-1 rounded">
                      Valid Format
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">Enter 11-digit IFSC</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </Card>
  );
};

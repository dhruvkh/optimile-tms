
import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Client, INITIAL_CLIENT } from './types';
import { 
  User, CreditCard, FileText, Settings, Building2, 
  Save, X, Check, AlertTriangle, Plus, Trash2 
} from 'lucide-react';

interface ClientFormProps {
  initialData?: Client | null;
  onSave: (client: Client) => void;
  onCancel: () => void;
}

export const ClientForm: React.FC<ClientFormProps> = ({ initialData, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'contacts' | 'financial' | 'contracts' | 'prefs'>('basic');
  const [formData, setFormData] = useState<Client>(initialData || {
    ...INITIAL_CLIENT,
    id: `CLI-${Math.floor(Math.random() * 10000)}` // Mock Auto-ID
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name) newErrors.name = 'Client Name is required';
    
    // Basic GSTIN Regex (15 chars)
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (formData.financial.gstin && !gstinRegex.test(formData.financial.gstin)) {
      newErrors.gstin = 'Invalid GSTIN format';
    }

    if (!formData.contacts.primary.name) newErrors.primaryContact = 'Primary Contact Name is required';
    if (!formData.contacts.primary.phone) newErrors.primaryPhone = 'Primary Phone is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      onSave(formData);
    } else {
      alert('Please fix validation errors');
    }
  };

  const updateFinancial = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, financial: { ...prev.financial, [field]: value } }));
  };

  const updateContact = (type: 'primary' | 'accounts' | 'logistics', field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      contacts: {
        ...prev.contacts,
        [type]: { ...prev.contacts[type], [field]: value }
      }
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
            {initialData ? 'Edit Client' : 'Add New Client'}
          </h2>
          <p className="text-sm text-gray-500">ID: {formData.id}</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            <Save className="h-4 w-4 mr-2" /> Save Client
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        <TabButton id="basic" label="Basic Info" icon={Building2} />
        <TabButton id="contacts" label="Contacts" icon={User} />
        <TabButton id="financial" label="Financials" icon={CreditCard} />
        <TabButton id="contracts" label="Contracts" icon={FileText} />
        <TabButton id="prefs" label="Preferences" icon={Settings} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* BASIC INFO */}
        {activeTab === 'basic' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Client Name" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                error={errors.name}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tier</label>
                <select 
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm py-2 px-3 border"
                  value={formData.tier}
                  onChange={(e) => setFormData({...formData, tier: e.target.value as any})}
                >
                  <option value="Basic">Basic</option>
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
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
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold text-gray-900 mb-4">Tax Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="GSTIN" 
                  value={formData.financial.gstin}
                  onChange={(e) => updateFinancial('gstin', e.target.value.toUpperCase())}
                  placeholder="29AAAAA0000A1Z5"
                  error={errors.gstin}
                />
                <Input 
                  label="PAN" 
                  value={formData.financial.pan}
                  onChange={(e) => updateFinancial('pan', e.target.value.toUpperCase())}
                  placeholder="AAAAA0000A"
                />
              </div>
            </div>
          </div>
        )}

        {/* CONTACTS */}
        {activeTab === 'contacts' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            {['primary', 'accounts', 'logistics'].map((type) => (
              <div key={type} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <h4 className="text-sm font-bold text-gray-900 mb-3 capitalize flex items-center">
                  {type === 'primary' && <User className="h-4 w-4 mr-2" />}
                  {type === 'accounts' && <CreditCard className="h-4 w-4 mr-2" />}
                  {type === 'logistics' && <Building2 className="h-4 w-4 mr-2" />}
                  {type} Contact {type === 'primary' && <span className="text-red-500">*</span>}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input 
                    label="Name" 
                    placeholder="Full Name"
                    value={formData.contacts[type as keyof typeof formData.contacts].name}
                    onChange={(e) => updateContact(type as any, 'name', e.target.value)}
                    error={type === 'primary' ? errors.primaryContact : undefined}
                  />
                  <Input 
                    label="Email" 
                    type="email"
                    placeholder="email@company.com"
                    value={formData.contacts[type as keyof typeof formData.contacts].email}
                    onChange={(e) => updateContact(type as any, 'email', e.target.value)}
                  />
                  <Input 
                    label="Phone" 
                    placeholder="+91..."
                    value={formData.contacts[type as keyof typeof formData.contacts].phone}
                    onChange={(e) => updateContact(type as any, 'phone', e.target.value)}
                    error={type === 'primary' ? errors.primaryPhone : undefined}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FINANCIALS */}
        {activeTab === 'financial' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Credit Health</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Current Outstanding: <strong>₹ {formData.financial.outstanding.toLocaleString()}</strong></p>
                    <div className="w-full bg-blue-200 rounded-full h-2.5 mt-2">
                      <div 
                        className={`h-2.5 rounded-full ${
                          (formData.financial.outstanding / formData.financial.creditLimit) > 0.8 ? 'bg-red-500' : 'bg-blue-600'
                        }`} 
                        style={{ width: `${Math.min(((formData.financial.outstanding / formData.financial.creditLimit) * 100), 100)}%` }}
                      ></div>
                    </div>
                    <p className="mt-1 text-xs">{((formData.financial.outstanding / formData.financial.creditLimit) * 100).toFixed(1)}% of limit utilized</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Credit Limit (₹)" 
                type="number"
                value={formData.financial.creditLimit}
                onChange={(e) => updateFinancial('creditLimit', Number(e.target.value))}
              />
              <Input 
                label="Payment Terms (Days)" 
                type="number"
                value={formData.financial.paymentTerms}
                onChange={(e) => updateFinancial('paymentTerms', Number(e.target.value))}
              />
              <Input 
                label="Current Outstanding (Opening Balance)" 
                type="number"
                value={formData.financial.outstanding}
                onChange={(e) => updateFinancial('outstanding', Number(e.target.value))}
                disabled={!!initialData} // Disable editing outstanding directly if updating existing
              />
            </div>
          </div>
        )}

        {/* CONTRACTS */}
        {activeTab === 'contracts' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-gray-900">Active Contracts</h4>
              <Button size="sm" variant="outline"><Plus className="h-4 w-4 mr-1" /> Add Contract</Button>
            </div>
            
            {formData.contracts.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg text-gray-500">
                No active contracts found.
              </div>
            ) : (
              <div className="space-y-2">
                {formData.contracts.map((contract) => (
                  <div key={contract.id} className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-900">{contract.name}</p>
                      <p className="text-xs text-gray-500">{contract.validFrom} to {contract.validTo}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      contract.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {contract.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PREFERENCES */}
        {activeTab === 'prefs' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Vehicle Types</label>
              <div className="grid grid-cols-2 gap-3">
                {['20 Ft Closed', '32 Ft Multi-Axle', 'Container 20ft', 'Container 40ft', 'LCV'].map(v => (
                  <label key={v} className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      className="rounded text-primary focus:ring-primary"
                      checked={formData.preferences.vehicleTypes.includes(v)}
                      onChange={(e) => {
                        const types = e.target.checked 
                          ? [...formData.preferences.vehicleTypes, v]
                          : formData.preferences.vehicleTypes.filter(t => t !== v);
                        setFormData(prev => ({...prev, preferences: {...prev.preferences, vehicleTypes: types}}));
                      }}
                    />
                    <span className="text-sm text-gray-700">{v}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-100 pt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Communication Channel</label>
                <select 
                  className="block w-full border-gray-300 rounded-md text-sm py-2 px-3 border"
                  value={formData.preferences.communicationChannel}
                  onChange={(e) => setFormData(prev => ({...prev, preferences: {...prev.preferences, communicationChannel: e.target.value as any}}))}
                >
                  <option>Email</option>
                  <option>SMS</option>
                  <option>WhatsApp</option>
                </select>
              </div>
              
              <div className="flex items-center pt-6">
                <label className="flex items-center space-x-3">
                  <input 
                    type="checkbox" 
                    className="rounded text-primary focus:ring-primary h-4 w-4"
                    checked={formData.preferences.autoBooking}
                    onChange={(e) => setFormData(prev => ({...prev, preferences: {...prev.preferences, autoBooking: e.target.checked}}))}
                  />
                  <span className="text-sm font-medium text-gray-700">Allow Auto-Booking (API)</span>
                </label>
              </div>
            </div>
          </div>
        )}

      </div>
    </Card>
  );
};

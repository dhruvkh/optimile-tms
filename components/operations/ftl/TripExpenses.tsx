
import React, { useState, useEffect } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { TripExpense, EXPENSE_CATEGORIES, ExpenseCategory } from './types';
import { 
  Plus, Check, X, Camera, MapPin, Upload, FileText, Filter, 
  Download, ArrowLeft, Loader2, Image as ImageIcon, Trash2
} from 'lucide-react';

// MOCK DATA
const INITIAL_EXPENSES: TripExpense[] = [
  {
    id: 'EXP-001', tripId: 'TR-2024-1001', category: 'FUEL', description: 'Diesel refuel at HP Pump',
    amount: 4800, quantity: 50, rate: 96, date: '2024-02-10', time: '14:30',
    location: { name: 'HP Pump', address: 'Vadodara, Gujarat' },
    status: 'Approved', submittedBy: { name: 'Ramesh K', role: 'Driver', time: '2024-02-10 14:35' },
    receiptUrl: 'https://images.unsplash.com/photo-1626245969230-ae0593b4a2d3?auto=format&fit=crop&w=100&q=80'
  },
  {
    id: 'EXP-002', tripId: 'TR-2024-1001', category: 'TOLL', description: 'Vadodara Toll Plaza',
    amount: 450, date: '2024-02-10', time: '15:15',
    location: { name: 'NH-48', address: 'Vadodara' },
    status: 'Approved', submittedBy: { name: 'System', role: 'Fastag', time: '2024-02-10 15:15' }
  },
  {
    id: 'EXP-003', tripId: 'TR-2024-1001', category: 'LOADING', description: 'Labour charges for loading',
    amount: 800, date: '2024-02-10', time: '09:00',
    status: 'Pending', submittedBy: { name: 'Ramesh K', role: 'Driver', time: '2024-02-10 09:30' },
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=100&q=80'
  }
];

export const TripExpenses: React.FC<{ tripId: string }> = ({ tripId }) => {
  const [view, setView] = useState<'list' | 'add'>('list');
  const [expenses, setExpenses] = useState<TripExpense[]>(INITIAL_EXPENSES);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Approved'>('All');

  // Add Expense State
  const [newExpense, setNewExpense] = useState<Partial<TripExpense>>({
    category: 'FUEL',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().substring(0, 5),
    amount: 0
  });
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // Stats
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const approvedAmount = expenses.filter(e => e.status === 'Approved').reduce((sum, e) => sum + e.amount, 0);
  const pendingAmount = expenses.filter(e => e.status === 'Pending').reduce((sum, e) => sum + e.amount, 0);

  const handleApprove = (id: string) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, status: 'Approved' } : e));
  };

  const handleReject = (id: string) => {
    const reason = prompt("Reason for rejection:");
    if (reason) {
      setExpenses(prev => prev.map(e => e.id === id ? { ...e, status: 'Rejected', rejectionReason: reason } : e));
    }
  };

  const simulateLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setNewExpense(prev => ({
        ...prev,
        location: { name: 'Detected Location', address: 'NH-48, Near Surat' }
      }));
      setIsLocating(false);
    }, 1500);
  };

  const handleSubmitExpense = () => {
    if (!newExpense.amount || !newExpense.category) {
      alert("Please enter amount and category");
      return;
    }

    const expense: TripExpense = {
      id: `EXP-${Date.now()}`,
      tripId,
      category: newExpense.category as ExpenseCategory,
      description: newExpense.description || EXPENSE_CATEGORIES[newExpense.category as ExpenseCategory].name,
      amount: Number(newExpense.amount),
      quantity: newExpense.quantity ? Number(newExpense.quantity) : undefined,
      rate: newExpense.rate ? Number(newExpense.rate) : undefined,
      date: newExpense.date || '',
      time: newExpense.time || '',
      location: newExpense.location,
      status: 'Pending',
      submittedBy: { name: 'Current User', role: 'Ops', time: new Date().toLocaleString() },
      receiptUrl: receiptImage || undefined
    };

    setExpenses([expense, ...expenses]);
    setView('list');
    setNewExpense({ category: 'FUEL', date: new Date().toISOString().split('T')[0], amount: 0 });
    setReceiptImage(null);
  };

  const filteredExpenses = filter === 'All' ? expenses : expenses.filter(e => e.status === filter);

  // --- ADD EXPENSE VIEW (Driver App Style) ---
  if (view === 'add') {
    return (
      <div className="bg-gray-50 min-h-[500px] flex flex-col">
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center shadow-sm">
          <button onClick={() => setView('list')} className="mr-3 text-gray-600">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h3 className="font-bold text-gray-900">Add Trip Expense</h3>
        </div>

        <div className="p-4 space-y-6 flex-1 overflow-y-auto">
          {/* 1. Category Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Expense Category</label>
            <div className="grid grid-cols-4 gap-2">
              {Object.values(EXPENSE_CATEGORIES).map((cat) => (
                <button
                  key={cat.code}
                  onClick={() => setNewExpense({ ...newExpense, category: cat.code })}
                  className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                    newExpense.category === cat.code
                      ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-2xl mb-1">{cat.icon}</span>
                  <span className="text-[10px] font-medium text-center leading-tight">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Amount & Details */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Amount (₹)</label>
              <input
                type="number"
                className="block w-full text-2xl font-bold border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                value={newExpense.amount || ''}
                onChange={(e) => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
              />
            </div>

            {newExpense.category === 'FUEL' && (
              <div className="grid grid-cols-2 gap-4 bg-blue-50 p-3 rounded-md">
                <div>
                  <label className="block text-xs font-medium text-blue-800 mb-1">Quantity (L)</label>
                  <input
                    type="number"
                    className="block w-full text-sm border-blue-200 rounded focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Litres"
                    value={newExpense.quantity || ''}
                    onChange={(e) => setNewExpense({ ...newExpense, quantity: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-blue-800 mb-1">Rate (₹/L)</label>
                  <input
                    type="number"
                    className="block w-full text-sm border-blue-200 rounded focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Price"
                    value={newExpense.rate || ''}
                    onChange={(e) => setNewExpense({ ...newExpense, rate: Number(e.target.value) })}
                  />
                </div>
                <div className="col-span-2 text-[10px] text-blue-600 flex items-center">
                   <div className="w-4 h-4 rounded-full bg-blue-200 flex items-center justify-center mr-1 text-blue-800 font-bold">i</div>
                   Amount should equal Quantity × Rate
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                rows={2}
                className="block w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Details (e.g. Pump Name, Item Name)"
                value={newExpense.description || ''}
                onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Date"
                type="date"
                value={newExpense.date}
                onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
              />
              <Input
                label="Time"
                type="time"
                value={newExpense.time}
                onChange={(e) => setNewExpense({ ...newExpense, time: e.target.value })}
              />
            </div>

            {/* Location */}
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
               {newExpense.location ? (
                  <div className="flex items-center justify-between bg-green-50 p-2 rounded border border-green-100 text-sm">
                     <div className="flex items-center text-green-800">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="truncate max-w-[200px]">{newExpense.location.name}</span>
                     </div>
                     <button onClick={simulateLocation} className="text-xs text-green-600 hover:underline">Refresh</button>
                  </div>
               ) : (
                  <button 
                    onClick={simulateLocation} 
                    className="w-full flex items-center justify-center py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
                    disabled={isLocating}
                  >
                     {isLocating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <MapPin className="h-4 w-4 mr-2" />}
                     {isLocating ? "Detecting GPS..." : "Auto-Detect Location"}
                  </button>
               )}
            </div>
          </div>

          {/* 3. Receipt Upload */}
          <div className="space-y-2">
             <label className="text-xs font-bold text-gray-500 uppercase">Receipt Evidence</label>
             {receiptImage ? (
                <div className="relative rounded-lg overflow-hidden border border-gray-200 h-48 bg-black">
                   <img src={receiptImage} alt="Receipt" className="w-full h-full object-contain" />
                   <button 
                     onClick={() => setReceiptImage(null)}
                     className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full shadow hover:bg-red-700"
                   >
                      <X className="h-4 w-4" />
                   </button>
                </div>
             ) : (
                <div className="grid grid-cols-2 gap-4">
                   <button 
                     onClick={() => setReceiptImage('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80')}
                     className="flex flex-col items-center justify-center p-6 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 active:bg-gray-100"
                   >
                      <Camera className="h-8 w-8 text-blue-600 mb-2" />
                      <span className="text-sm font-medium text-gray-700">Take Photo</span>
                   </button>
                   <button 
                     onClick={() => setReceiptImage('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80')}
                     className="flex flex-col items-center justify-center p-6 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 active:bg-gray-100"
                   >
                      <Upload className="h-8 w-8 text-purple-600 mb-2" />
                      <span className="text-sm font-medium text-gray-700">Upload File</span>
                   </button>
                </div>
             )}
          </div>
        </div>

        <div className="p-4 bg-white border-t border-gray-200">
           <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setView('list')}>Cancel</Button>
              <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleSubmitExpense}>Submit Expense</Button>
           </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW ---
  return (
    <div className="flex flex-col h-full bg-gray-50">
      
      {/* 1. Summary Cards */}
      <div className="grid grid-cols-3 gap-4 p-4 pb-0">
         <Card className="p-3 border-l-4 border-l-blue-500">
            <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
            <p className="text-lg font-bold text-gray-900">₹{totalAmount.toLocaleString()}</p>
         </Card>
         <Card className="p-3 border-l-4 border-l-green-500">
            <p className="text-xs text-gray-500 uppercase font-bold">Approved</p>
            <p className="text-lg font-bold text-green-700">₹{approvedAmount.toLocaleString()}</p>
         </Card>
         <Card className="p-3 border-l-4 border-l-yellow-500">
            <p className="text-xs text-gray-500 uppercase font-bold">Pending</p>
            <p className="text-lg font-bold text-yellow-700">₹{pendingAmount.toLocaleString()}</p>
         </Card>
      </div>

      {/* 2. Controls */}
      <div className="px-4 py-4 flex justify-between items-center">
         <div className="flex bg-white rounded-md shadow-sm border border-gray-200 p-1">
            {['All', 'Pending', 'Approved'].map(f => (
               <button
                 key={f}
                 onClick={() => setFilter(f as any)}
                 className={`px-3 py-1 text-xs font-medium rounded ${
                    filter === f ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'
                 }`}
               >
                  {f}
               </button>
            ))}
         </div>
         <div className="flex gap-2">
            <Button size="sm" variant="outline"><Download className="h-4 w-4" /></Button>
            <Button size="sm" onClick={() => setView('add')}>
               <Plus className="h-4 w-4 mr-1" /> Add Expense
            </Button>
         </div>
      </div>

      {/* 3. Expense List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3 custom-scrollbar">
         {filteredExpenses.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
               <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
               <p>No expenses found</p>
            </div>
         ) : (
            filteredExpenses.map(expense => {
               const catDef = EXPENSE_CATEGORIES[expense.category];
               return (
                  <div key={expense.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow relative group">
                     {/* Status Badge */}
                     <div className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        expense.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-100' :
                        expense.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                        'bg-yellow-50 text-yellow-700 border-yellow-100'
                     }`}>
                        {expense.status}
                     </div>

                     <div className="flex items-start">
                        <div className="h-10 w-10 bg-gray-50 rounded-full flex items-center justify-center text-xl mr-3 border border-gray-100">
                           {catDef.icon}
                        </div>
                        <div className="flex-1">
                           <div className="flex justify-between pr-20">
                              <h4 className="text-sm font-bold text-gray-900">{catDef.name}</h4>
                           </div>
                           <p className="text-xs text-gray-600 mt-0.5">{expense.description}</p>
                           
                           <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                              <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {expense.location?.name || 'Unknown'}</span>
                              <span>{expense.date} • {expense.time}</span>
                              {expense.quantity && <span>{expense.quantity}L @ ₹{expense.rate}/L</span>}
                           </div>

                           {/* Receipt Preview (if available) */}
                           {expense.receiptUrl && (
                              <div className="mt-2">
                                 <a href="#" className="text-xs text-blue-600 hover:underline flex items-center">
                                    <ImageIcon className="h-3 w-3 mr-1" /> View Receipt
                                 </a>
                              </div>
                           )}
                        </div>
                        <div className="text-right flex flex-col justify-between h-full">
                           <span className="text-lg font-bold text-gray-900">₹{expense.amount.toLocaleString()}</span>
                        </div>
                     </div>

                     {/* Action Buttons for Pending */}
                     {expense.status === 'Pending' && (
                        <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end gap-2">
                           <Button size="sm" variant="outline" className="h-7 text-xs text-red-600 hover:bg-red-50 border-red-200" onClick={() => handleReject(expense.id)}>
                              Reject
                           </Button>
                           <Button size="sm" className="h-7 text-xs bg-green-600 hover:bg-green-700" onClick={() => handleApprove(expense.id)}>
                              Approve
                           </Button>
                        </div>
                     )}
                  </div>
               );
            })
         )}
      </div>
    </div>
  );
};

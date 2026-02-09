
import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { RiskBadge } from './RiskBadge';
import { ApprovalDetailModal } from './ApprovalDetailModal';
import { ApprovalRequest } from './types';
import { generateMockApprovals } from './utils';
import { Search, Filter, Clock, AlertOctagon, CheckCircle, ArrowRight } from 'lucide-react';

export const HOApprovalQueue: React.FC = () => {
  const [approvals, setApprovals] = useState<ApprovalRequest[]>([]);
  const [selectedIndent, setSelectedIndent] = useState<ApprovalRequest | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Load mock data
    setApprovals(generateMockApprovals());
  }, []);

  const handleApprove = (id: string, comment: string) => {
    setApprovals(prev => prev.filter(a => a.id !== id)); // Remove from queue for demo
    alert(`Indent ${id} Approved. Notification sent to Regional Manager.`);
  };

  const handleReject = (id: string, reason: string) => {
    setApprovals(prev => prev.filter(a => a.id !== id));
    alert(`Indent ${id} Rejected. Reason logged.`);
  };

  const filteredApprovals = filter === 'All' 
    ? approvals 
    : approvals.filter(a => a.riskData.overallRisk === filter);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Zero-Trust Approval Queue</h1>
          <p className="text-sm text-gray-500 mt-1">Pending Head Office Approvals</p>
        </div>
        <div className="flex items-center space-x-4 text-sm">
           <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
              <Clock className="h-4 w-4 mr-2" />
              <span className="font-bold">Avg Wait: 45m</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card className="border-l-4 border-l-red-500 bg-red-50/50">
            <p className="text-xs text-red-600 font-bold uppercase">Critical Risk</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{approvals.filter(a => a.riskData.overallRisk === 'Critical').length}</h3>
         </Card>
         <Card className="border-l-4 border-l-orange-500 bg-orange-50/50">
            <p className="text-xs text-orange-600 font-bold uppercase">High Risk</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{approvals.filter(a => a.riskData.overallRisk === 'High').length}</h3>
         </Card>
         <Card className="border-l-4 border-l-yellow-500 bg-yellow-50/50">
            <p className="text-xs text-yellow-600 font-bold uppercase">Medium Risk</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{approvals.filter(a => a.riskData.overallRisk === 'Medium').length}</h3>
         </Card>
         <Card className="border-l-4 border-l-blue-500 bg-blue-50/50">
            <p className="text-xs text-blue-600 font-bold uppercase">Total Pending</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{approvals.length}</h3>
         </Card>
      </div>

      {/* Queue List */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
         {/* Toolbar */}
         <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row justify-between gap-4">
            <div className="relative w-full md:w-96">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
               <input type="text" placeholder="Search Indent ID, Client..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary focus:border-primary" />
            </div>
            <div className="flex space-x-2">
               {['All', 'Critical', 'High', 'Medium'].map(f => (
                  <button 
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${filter === f ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                     {f}
                  </button>
               ))}
            </div>
         </div>

         {/* Items */}
         <div className="divide-y divide-gray-100">
            {filteredApprovals.length === 0 ? (
               <div className="p-12 text-center text-gray-500">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500 opacity-50" />
                  <p className="text-lg font-medium">All Caught Up!</p>
                  <p className="text-sm">No pending approvals in this category.</p>
               </div>
            ) : (
               filteredApprovals.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
                     <div className="flex flex-col md:flex-row justify-between gap-4">
                        {/* Left: Info */}
                        <div className="flex-1">
                           <div className="flex items-center space-x-3 mb-2">
                              <RiskBadge level={item.riskData.overallRisk} score={item.riskData.riskScore} size="sm" />
                              <span className="text-sm font-bold text-gray-900">{item.id}</span>
                              <span className="text-xs text-gray-500">• {item.bookingId}</span>
                           </div>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                              <div>
                                 <p className="text-xs text-gray-500">Client</p>
                                 <p className="font-medium text-gray-900">{item.client}</p>
                              </div>
                              <div>
                                 <p className="text-xs text-gray-500">Route</p>
                                 <p className="font-medium text-gray-900">{item.route.origin} → {item.route.destination}</p>
                              </div>
                              <div>
                                 <p className="text-xs text-gray-500">Value</p>
                                 <p className="font-medium text-gray-900">₹{item.value.toLocaleString()}</p>
                              </div>
                              <div>
                                 <p className="text-xs text-gray-500">Submitted By</p>
                                 <p className="font-medium text-gray-900">{item.submittedBy.name}</p>
                              </div>
                           </div>
                           
                           {/* Flagged Issues */}
                           {item.riskData.flaggedIssues.length > 0 && (
                              <div className="bg-red-50 border border-red-100 rounded p-2 inline-block">
                                 <p className="text-xs font-bold text-red-700 flex items-center mb-1">
                                    <AlertOctagon className="h-3 w-3 mr-1" /> Key Risks:
                                 </p>
                                 <ul className="list-disc pl-4 text-xs text-red-600 space-y-0.5">
                                    {item.riskData.flaggedIssues.slice(0, 2).map((issue, i) => (
                                       <li key={i}>{issue}</li>
                                    ))}
                                    {item.riskData.flaggedIssues.length > 2 && <li>+{item.riskData.flaggedIssues.length - 2} more...</li>}
                                 </ul>
                              </div>
                           )}
                        </div>

                        {/* Right: Actions */}
                        <div className="flex flex-col justify-center items-end space-y-2 min-w-[140px]">
                           <span className="text-xs text-gray-400">
                              Wait Time: {Math.round((Date.now() - new Date(item.submittedAt).getTime()) / 60000)}m
                           </span>
                           <Button onClick={() => setSelectedIndent(item)} className="w-full">
                              Review <ArrowRight className="h-4 w-4 ml-2" />
                           </Button>
                        </div>
                     </div>
                  </div>
               ))
            )}
         </div>
      </div>

      <ApprovalDetailModal 
         indent={selectedIndent} 
         isOpen={!!selectedIndent} 
         onClose={() => setSelectedIndent(null)}
         onApprove={handleApprove}
         onReject={handleReject}
      />
    </div>
  );
};

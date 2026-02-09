import React, { useState, useEffect } from 'react';
import { BookingPipelineItem } from './BookingCard';
import { PipelineColumn } from './PipelineColumn';
import { PipelineFilters } from './PipelineFilters';
import { BookingDetailsModal } from './BookingDetailsModal';
import { Button } from '../../ui/Button';
import { RefreshCw, Download, Layers } from 'lucide-react';

interface PipelineBoardProps {
  mode: 'FTL' | 'LTL';
}

// --- MOCK DATA GENERATOR ---
const generateMockData = (): BookingPipelineItem[] => {
  const statuses = ['Draft', 'Pending Verification', 'Approved', 'Vehicle Assigned', 'In-Transit', 'Completed', 'Cancelled'];
  const priorities = ['Normal', 'High', 'Urgent'];
  const clients = ['Acme Corp', 'TechStart', 'Global Foods', 'BuildRight', 'ElectroWorld'];
  
  return Array.from({ length: 40 }).map((_, i) => { // Increased count to ensure enough data for both modes
    const isLTL = Math.random() > 0.6; // 40% LTL
    const vehicleType = isLTL 
        ? ['LTL - General', 'PTL - 5T', 'LTL - Express'][Math.floor(Math.random() * 3)]
        : ['FTL - 20T', 'FTL - 32T', 'Container 20ft', 'Container 40ft'][Math.floor(Math.random() * 4)];

    return {
      id: `BK-2024-${1000 + i}`,
      clientName: clients[Math.floor(Math.random() * clients.length)],
      isPremium: Math.random() > 0.7,
      origin: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'][Math.floor(Math.random() * 5)],
      destination: ['Kolkata', 'Hyderabad', 'Ahmedabad', 'Jaipur', 'Lucknow'][Math.floor(Math.random() * 5)],
      value: isLTL ? Math.floor(Math.random() * 15000) + 2000 : Math.floor(Math.random() * 50000) + 20000,
      vehicleType: vehicleType,
      bookingType: isLTL ? 'LTL' : 'FTL',
      pickupDate: new Date(Date.now() + Math.random() * 86400000 * 5).toISOString(),
      status: statuses[Math.floor(Math.random() * 7)],
      priority: priorities[Math.floor(Math.random() * 3)] as any,
      createdAt: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString(),
      tags: Math.random() > 0.5 ? ['Fragile'] : [],
      slaBreach: Math.random() > 0.9,
      slaWarning: Math.random() > 0.8
    };
  });
};

const COLUMNS = [
  { id: 'Draft', title: 'Draft', color: 'gray' },
  { id: 'Pending Verification', title: 'Pending Verification', color: 'yellow' },
  { id: 'Approved', title: 'Approved', color: 'green' },
  { id: 'Vehicle Assigned', title: 'Vehicle Assigned', color: 'blue' },
  { id: 'In-Transit', title: 'In-Transit', color: 'purple' },
  { id: 'Completed', title: 'Completed', color: 'teal' },
  { id: 'Cancelled', title: 'Cancelled', color: 'red' },
];

export const PipelineBoard: React.FC<PipelineBoardProps> = ({ mode }) => {
  const [items, setItems] = useState<BookingPipelineItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [filters, setFilters] = useState({ search: '', clients: [], priority: [] as string[] });
  const [modalItem, setModalItem] = useState<BookingPipelineItem | null>(null);

  useEffect(() => {
    setItems(generateMockData());
  }, []);

  const handleSelectItem = (id: string, multi: boolean) => {
    if (multi) {
      setSelectedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    } else {
      setSelectedItems([id]);
    }
  };

  const handleDropItem = (itemId: string, newStatus: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        // Here you would typically add validation (e.g. can't move Draft -> In-Transit)
        return { ...item, status: newStatus };
      }
      return item;
    }));
  };

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  // Filter Logic
  const filteredItems = items.filter(item => {
    // 1. Filter by Mode (FTL / LTL)
    if (item.bookingType !== mode) return false;

    // 2. Filter by Search
    const matchesSearch = !filters.search || 
        item.id.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.clientName.toLowerCase().includes(filters.search.toLowerCase());
    
    // 3. Filter by Priority
    const matchesPriority = filters.priority.length === 0 || filters.priority.includes(item.priority);
    
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      
      {/* Filters Bar */}
      <PipelineFilters 
        filters={filters} 
        onFilterChange={handleFilterChange} 
        activeCount={filteredItems.length}
      />

      {/* Bulk Actions Bar (Conditional) */}
      {selectedItems.length > 0 && (
          <div className="bg-primary text-white px-4 py-2 flex items-center justify-between animate-in slide-in-from-top-2 duration-200">
             <span className="text-sm font-medium">{selectedItems.length} items selected</span>
             <div className="flex space-x-2">
                 <button className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-sm transition-colors">Approve Selected</button>
                 <button className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-sm transition-colors">Change Priority</button>
                 <button className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-sm transition-colors" onClick={() => setSelectedItems([])}>Cancel</button>
             </div>
          </div>
      )}

      {/* Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-4 bg-slate-50">
        <div className="flex space-x-4 h-full min-w-max">
           {COLUMNS.map(col => (
             <PipelineColumn 
                key={col.id}
                id={col.id}
                title={col.title}
                color={col.color}
                items={filteredItems.filter(i => i.status === col.id)}
                selectedItems={selectedItems}
                onSelectItem={handleSelectItem}
                onDropItem={(itemId) => handleDropItem(itemId, col.id)}
                onCardClick={(item) => setModalItem(item)}
             />
           ))}
        </div>
      </div>

      {/* Details Modal */}
      <BookingDetailsModal 
        isOpen={!!modalItem}
        onClose={() => setModalItem(null)}
        booking={modalItem}
      />
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  X, MapPin, Camera, Navigation, AlertTriangle, CheckCircle, 
  ChevronRight, Upload, Clock, Loader2 
} from 'lucide-react';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { TripStatusCode, TRIP_STATUS_FLOW } from './types';

interface StatusUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStatus: TripStatusCode;
  onUpdate: (newStatus: TripStatusCode, data: any) => void;
  tripId: string;
}

export const StatusUpdateModal: React.FC<StatusUpdateModalProps> = ({ 
  isOpen, onClose, currentStatus, onUpdate, tripId 
}) => {
  const currentDef = TRIP_STATUS_FLOW[currentStatus];
  // Determine next possible status (taking the first allowed one for simplicity in this MVP)
  const nextStatusCode = currentDef.allowedNext[0];
  const nextDef = nextStatusCode ? TRIP_STATUS_FLOW[nextStatusCode] : null;

  const [step, setStep] = useState<'verify' | 'data' | 'confirm'>('verify');
  const [gpsState, setGpsState] = useState<'idle' | 'detecting' | 'locked'>('idle');
  const [photos, setPhotos] = useState<string[]>([]);
  const [location, setLocation] = useState<string>('');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [delayReason, setDelayReason] = useState('');

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setStep('verify');
      setGpsState('idle');
      setPhotos([]);
      setFormData({});
      setDelayReason('');
    }
  }, [isOpen]);

  if (!isOpen || !nextDef) return null;

  const startGpsDetection = () => {
    setGpsState('detecting');
    // Simulate GPS fetch
    setTimeout(() => {
      setGpsState('locked');
      setLocation('Andheri East, Mumbai, MH (Accuracy: 5m)');
    }, 1500);
  };

  const handlePhotoUpload = () => {
    // Simulate photo upload
    const mockPhotoUrl = `https://source.unsplash.com/random/400x300?truck&sig=${Math.random()}`;
    setPhotos([...photos, mockPhotoUrl]);
  };

  const handleNext = () => {
    if (step === 'verify') {
      // If validation passes (mocked)
      if (nextDef.requiredFields.includes('gpsLocation') && gpsState !== 'locked') {
        alert("GPS Location is required for this step.");
        return;
      }
      setStep('data');
    } else if (step === 'data') {
      if (nextDef.requiredFields.includes('photos') && photos.length === 0) {
        alert("At least one photo is required.");
        return;
      }
      setStep('confirm');
    }
  };

  const handleConfirm = () => {
    const updateData = {
      timestamp: new Date().toISOString(),
      location,
      photos,
      ...formData,
      delayReason
    };
    onUpdate(nextStatusCode, updateData);
    onClose();
  };

  const isLastStep = !nextDef.allowedNext || nextDef.allowedNext.length === 0;

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
        
        <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md w-full">
          
          {/* Header */}
          <div className={`${nextDef.color} px-6 py-4 flex justify-between items-center text-white`}>
            <div>
              <p className="text-xs opacity-90 uppercase font-bold tracking-wider">Update Trip Status</p>
              <h3 className="text-lg font-bold flex items-center mt-1">
                {currentDef.name} <ChevronRight className="h-5 w-5 mx-2" /> {nextDef.name}
              </h3>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white p-1">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-1 w-full bg-gray-100 flex">
            <div className={`h-full ${nextDef.color.replace('bg-', 'bg-')}`} style={{ width: step === 'verify' ? '33%' : step === 'data' ? '66%' : '100%' }}></div>
          </div>

          <div className="p-6 min-h-[350px] flex flex-col">
            
            {/* STEP 1: VERIFICATION (GPS) */}
            {step === 'verify' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                <div className="text-center">
                  <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                    <MapPin className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">Location Verification</h4>
                  <p className="text-sm text-gray-500 mt-1">Please confirm your current location to proceed.</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  {gpsState === 'idle' && (
                    <Button onClick={startGpsDetection} className="w-full" variant="secondary">
                      <Navigation className="h-4 w-4 mr-2" /> Detect My Location
                    </Button>
                  )}
                  {gpsState === 'detecting' && (
                    <div className="text-center py-2 text-primary flex items-center justify-center">
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Acquiring Satellite Lock...
                    </div>
                  )}
                  {gpsState === 'locked' && (
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Current Location</p>
                      <p className="font-bold text-gray-900 text-sm">{location}</p>
                      <div className="mt-2 flex justify-center text-xs text-green-600 font-medium items-center">
                        <CheckCircle className="h-3 w-3 mr-1" /> GPS Verified (Accuracy: 5m)
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-yellow-50 p-3 rounded border border-yellow-100 flex items-start">
                   <Clock className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                   <div>
                      <p className="text-xs font-bold text-yellow-800">Schedule Check</p>
                      <p className="text-xs text-yellow-700">You are 15 minutes behind schedule. Please provide a reason in the next step.</p>
                   </div>
                </div>
              </div>
            )}

            {/* STEP 2: DATA COLLECTION (Photos/Forms) */}
            {step === 'data' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-8">
                
                {/* Specific Fields based on Status */}
                {nextStatusCode === 'DISPATCHED' && (
                   <div className="grid grid-cols-2 gap-4">
                      <Input label="Odometer Reading" type="number" placeholder="Km" onChange={e => setFormData({...formData, odometer: e.target.value})} />
                      <Input label="Fuel Level (%)" type="number" placeholder="%" onChange={e => setFormData({...formData, fuelLevel: e.target.value})} />
                   </div>
                )}

                {nextStatusCode === 'LOADING_COMPLETED' && (
                   <Input label="Seal Number" placeholder="Enter Seal #" onChange={e => setFormData({...formData, sealNumber: e.target.value})} />
                )}

                {/* Photo Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Evidence Photos (Required)</label>
                  <div className="grid grid-cols-3 gap-3">
                    {photos.map((url, idx) => (
                      <div key={idx} className="aspect-square rounded-lg bg-gray-100 overflow-hidden relative border border-gray-300">
                        <img src={url} alt="Proof" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <button 
                      onClick={handlePhotoUpload}
                      className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:bg-gray-50 hover:border-primary transition-colors"
                    >
                      <Camera className="h-6 w-6 text-gray-400 mb-1" />
                      <span className="text-[10px] text-gray-500">Add Photo</span>
                    </button>
                  </div>
                </div>

                {/* Delay Reason if needed */}
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Remarks / Delay Reason</label>
                   <textarea 
                      className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-primary focus:border-primary"
                      rows={2}
                      placeholder="Any issues encountered?"
                      value={delayReason}
                      onChange={e => setDelayReason(e.target.value)}
                   ></textarea>
                </div>
              </div>
            )}

            {/* STEP 3: CONFIRMATION */}
            {step === 'confirm' && (
              <div className="space-y-6 text-center animate-in fade-in slide-in-from-right-8">
                 <div className="mx-auto w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-3">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-gray-900">Ready to Update?</h4>
                    <p className="text-sm text-gray-500 mt-2">
                       You are about to change the status to <span className="font-bold text-gray-800">{nextDef.name}</span>.
                       Notifications will be sent to the client automatically.
                    </p>
                 </div>

                 <div className="bg-gray-50 p-4 rounded text-left text-sm space-y-2">
                    <div className="flex justify-between">
                       <span className="text-gray-500">Location</span>
                       <span className="font-medium text-gray-900 truncate max-w-[150px]">{location}</span>
                    </div>
                    <div className="flex justify-between">
                       <span className="text-gray-500">Photos</span>
                       <span className="font-medium text-gray-900">{photos.length} Attached</span>
                    </div>
                    {Object.entries(formData).map(([key, val]) => (
                       <div key={key} className="flex justify-between">
                          <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="font-medium text-gray-900">{val}</span>
                       </div>
                    ))}
                 </div>
              </div>
            )}

          </div>

          {/* Footer Actions */}
          <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-t border-gray-100">
             {step !== 'verify' && (
                <button 
                  onClick={() => setStep(step === 'confirm' ? 'data' : 'verify')}
                  className="text-gray-500 text-sm font-medium hover:text-gray-800"
                >
                   Back
                </button>
             )}
             <div className="ml-auto">
                {step === 'confirm' ? (
                   <Button onClick={handleConfirm} className={`${nextDef.color.replace('bg-', 'bg-')} border-none hover:opacity-90 w-32`}>
                      Confirm
                   </Button>
                ) : (
                   <Button onClick={handleNext} className="w-32">
                      Next Step
                   </Button>
                )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

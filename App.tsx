
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Bookings } from './pages/Bookings';
import { Operations } from './pages/Operations';
import { ControlTower } from './components/operations/control-tower/ControlTower';
import { LTLOperations } from './pages/LTLOperations';
import { HOApprovalQueue } from './components/approvals/HOApprovalQueue';
import { Fleet } from './pages/Fleet';
import { AddVehicleWizard } from './components/fleet/wizard/AddVehicleWizard';
import { Drivers } from './pages/Drivers';
import { AddDriverWizard } from './components/drivers/wizard/AddDriverWizard';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { GeneralSettings } from './components/settings/GeneralSettings';
import { ClientMaster } from './components/settings/masters/ClientMaster';
import { VendorMaster } from './components/settings/masters/VendorMaster';
import { RouteMaster } from './components/settings/masters/RouteMaster';
import { LocationMaster } from './components/settings/masters/LocationMaster';
import { RateMaster } from './components/settings/masters/RateMaster';
import { Tracking } from './pages/Tracking';
import { FinanceTools } from './pages/FinanceTools';
import { AccessDenied } from './pages/AccessDenied';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/access-denied" element={<AccessDenied />} />
        
        {/* Main Application Routes wrapped in ProtectedRoute */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* Role specific routes */}
            <Route element={<ProtectedRoute requiredPermissions={['bookings']} />}>
              <Route path="bookings" element={<Bookings />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['approvals']} />}>
              <Route path="approvals" element={<HOApprovalQueue />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['operations', 'regional-operations', 'loading-bay', 'vehicle-checkin']} />}>
              <Route path="operations" element={<Operations />} />
              <Route path="operations/control-tower" element={<ControlTower />} />
              <Route path="operations/ltl-consolidation" element={<LTLOperations />} />
              <Route path="tracking" element={<Tracking />} />
            </Route>

            {/* Finance Route */}
            <Route element={<ProtectedRoute requiredPermissions={['operations', 'regional-operations']} />}>
               <Route path="finance/calculator" element={<FinanceTools />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['vehicles', 'vehicle-checkin']} />}>
              {/* Fleet Module Routes */}
              <Route path="fleet" element={<Navigate to="/fleet/vehicles" replace />} />
              <Route path="fleet/vehicles" element={<Fleet />} />
              <Route path="fleet/vehicles/new" element={<AddVehicleWizard />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['drivers']} />}>
              {/* Drivers Module Routes */}
              <Route path="drivers" element={<Drivers />} />
              <Route path="drivers/new" element={<AddDriverWizard />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['reports', 'regional-reports']} />}>
              <Route path="reports" element={<Reports />} />
            </Route>

            <Route element={<ProtectedRoute requiredPermissions={['system-config']} />}>
              <Route path="settings" element={<Settings />}>
                <Route index element={<Navigate to="general" replace />} />
                <Route path="general" element={<GeneralSettings />} />
                <Route path="clients" element={<ClientMaster />} />
                <Route path="vendors" element={<VendorMaster />} />
                <Route path="routes" element={<RouteMaster />} />
                <Route path="locations" element={<LocationMaster />} />
                <Route path="rates" element={<RateMaster />} />
              </Route>
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;

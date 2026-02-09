
import React from 'react';
import { NavLink, Outlet, Navigate, useLocation } from 'react-router-dom';
import { Settings as SettingsIcon, Users, Truck, MapPin, Map, IndianRupee, LayoutGrid } from 'lucide-react';

export const Settings: React.FC = () => {
  const location = useLocation();

  // Redirect to general settings if at root /settings
  if (location.pathname === '/settings') {
    return <Navigate to="/settings/general" replace />;
  }

  const NAV_ITEMS = [
    { label: 'General', path: '/settings/general', icon: SettingsIcon },
    { label: 'Client Master', path: '/settings/clients', icon: Users },
    { label: 'Vendor Master', path: '/settings/vendors', icon: Truck },
    { label: 'Route Master', path: '/settings/routes', icon: Map },
    { label: 'Location Master', path: '/settings/locations', icon: MapPin },
    { label: 'Rate Templates', path: '/settings/rates', icon: IndianRupee },
  ];

  return (
    <div className="flex flex-col md:flex-row h-full gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden sticky top-0 shadow-sm">
                <div className="p-4 bg-gray-50 border-b border-gray-200">
                    <h3 className="font-bold text-gray-900 flex items-center">
                        <LayoutGrid className="h-4 w-4 mr-2" /> Settings Menu
                    </h3>
                </div>
                <nav className="p-2 space-y-1">
                    {NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                                ${isActive 
                                    ? 'bg-primary text-white' 
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                            `}
                        >
                            <item.icon className="mr-3 h-4 w-4" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0 bg-white rounded-lg border border-gray-200 p-6 overflow-hidden flex flex-col shadow-sm">
            <div className="flex-1 overflow-y-auto custom-scrollbar -mr-2 pr-2">
                <Outlet />
            </div>
        </div>
    </div>
  );
};

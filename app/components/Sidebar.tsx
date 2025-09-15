// Sidebar component for the application

import React from 'react';
import { Link } from 'react-router';

interface SidebarProps {
  activeSection: 'dashboard' | 'archives' | 'settings' | 'admin';
}

export function Sidebar({ activeSection }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', href: '/' },
    { id: 'archives', name: 'My Archives', href: '/archives' },
    { id: 'settings', name: 'Settings', href: '/settings' },
  ];

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex flex-col flex-grow border-r border-gray-200 pt-5 bg-white overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h2 className="text-lg font-bold text-indigo-600">Arsip</h2>
        </div>
        <div className="mt-5 flex-grow flex flex-col">
          <nav className="flex-1 px-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className={`${
                  item.id === activeSection
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
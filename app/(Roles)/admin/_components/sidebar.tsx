'use client';
import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Briefcase,
  Package,
  LogOut,
  ChevronDown
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Sidebar() {
  const pathname = usePathname();
  const [cylindersOpen, setCylindersOpen] = useState(false);

  const cylindersIsActive = pathname.startsWith('/admin/cylinders');
  const shouldOpenCylinders = cylindersIsActive || cylindersOpen;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, link: '/admin/dashboard' },
    { name: 'Sales', icon: ShoppingCart, link: '/admin/sales' },
    { name: 'Customers', icon: Users, link: '/admin/customers' },
    { name: 'Employees', icon: Briefcase, link: '/admin/employees' },
  ];

  const logout = () => {
    localStorage.removeItem('role');
    window.location.href = '/';
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white rounded-r-3xl p-6 flex flex-col shadow-2xl">

      <h1 className="text-xl font-bold text-center mb-10">Admin Panel</h1>

      <nav className="flex-1 space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.link;

          return (
            <Link
              key={item.name}
              href={item.link}
              className={`px-4 py-3 rounded-xl flex items-center gap-3 transition ${
                isActive
                  ? 'bg-white text-teal-600 shadow-lg'
                  : 'hover:bg-white/15'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}

        {/* Cylinders */}
        <div>
          <button
            onClick={() => setCylindersOpen(!shouldOpenCylinders)}
            className={`w-full px-4 py-3 rounded-xl flex items-center justify-between transition ${
              cylindersIsActive
                ? 'bg-white text-teal-600'
                : 'hover:bg-white/15'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5" />
              Cylinders
            </div>
            <ChevronDown className={`w-4 h-4 transition ${shouldOpenCylinders ? 'rotate-180' : ''}`} />
          </button>

          {shouldOpenCylinders && (
            <div className="ml-6 mt-2 space-y-2 text-sm">
              <Link
                href="/admin/cylinders/empty"
                className={`block px-3 py-2 rounded hover:bg-white/15 ${
                  pathname === '/admin/cylinders/empty' ? 'bg-white/20' : ''
                }`}
              >
                Empty
              </Link>

              <Link
                href="/admin/cylinders/filled"
                className={`block px-3 py-2 rounded hover:bg-white/15 ${
                  pathname === '/admin/cylinders/filled' ? 'bg-white/20' : ''
                }`}
              >
                Filled
              </Link>
            </div>
          )}
        </div>

      </nav>

      <button onClick={() => logout()} className="mt-6 bg-red-500 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600">
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </div>
  );
}

export default Sidebar;

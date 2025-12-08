"use client";

import { useState, useRef, useEffect, memo } from "react";
import { LogOut, Phone, ChevronDown } from "lucide-react";

interface User {
  id: string;
  username: string;
  phoneNumber: string;
  isAdmin: boolean;
  joinedDate: string;
}

interface HeaderProps {
  user: User | null;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  onSignOut: () => void;
  onOpenLoginDrawer?: () => void;
}

const Header = memo(function Header({
  user,
  isAdmin,
  onToggleAdmin,
  onSignOut,
  onOpenLoginDrawer,
}: HeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    setIsDropdownOpen(false);
    onSignOut();
  };

  const handleLogin = () => {
    if (onOpenLoginDrawer) {
      onOpenLoginDrawer();
    }
    setIsDropdownOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>

        <div className="flex items-center space-x-4">
          {/* Admin Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Admin View</span>
            <button
              onClick={onToggleAdmin}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isAdmin ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAdmin ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user?.username || "Guest User"}
                </p>
                {user?.phoneNumber && (
                  <p className="text-xs text-gray-500">{user.phoneNumber}</p>
                )}
              </div>
              <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.username || "Guest User"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user?.phoneNumber || "Not logged in"}
                  </p>
                </div>

                {!user && (
                  <button
                    onClick={handleLogin}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-3" />
                    Login with Phone
                  </button>
                )}

                {user && (
                  <button
                    onClick={handleSignOut}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign Out
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
});

export default Header;

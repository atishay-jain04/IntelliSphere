'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface NavbarProps {
  onNavigate?: (view: string) => void;
  currentView?: string;
  pathsCount?: number;
  onAuthClick?: () => void;
}

export default function Navbar({ onNavigate, currentView = 'home', pathsCount = 0, onAuthClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate?.('home')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-xl">IS</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  IntelliSphere
                </h1>
              </div>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => onNavigate?.('home')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currentView === 'home'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate?.('home')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                currentView === 'home'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              My Paths
              {pathsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {pathsCount}
                </span>
              )}
            </button>
            <button
              disabled
              title="Coming soon"
              className="px-4 py-2 rounded-lg font-medium text-gray-400 cursor-not-allowed transition-colors"
            >
              Progress
            </button>
            <button
              disabled
              title="Coming soon"
              className="px-4 py-2 rounded-lg font-medium text-gray-400 cursor-not-allowed transition-colors"
            >
              About
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-gray-600">Hi, {user.name}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors font-medium">
                  Help
                </button>
                <button
                  onClick={onAuthClick}
                  className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-md hover:shadow-lg"
                >
                  Sign In
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg font-medium text-left transition-colors ${
                  currentView === 'home'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors text-left flex items-center justify-between ${
                  currentView === 'home'
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>My Paths</span>
                {pathsCount > 0 && (
                  <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                    {pathsCount}
                  </span>
                )}
              </button>
              <button
                disabled
                title="Coming soon"
                className="px-4 py-2 rounded-lg font-medium text-gray-400 cursor-not-allowed transition-colors text-left"
              >
                Progress
              </button>
              <button
                disabled
                title="Coming soon"
                className="px-4 py-2 rounded-lg font-medium text-gray-400 cursor-not-allowed transition-colors text-left"
              >
                About
              </button>
              {user ? (
                <>
                  <div className="px-4 py-2 text-sm text-gray-600">
                    Signed in as {user.name}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button className="px-4 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors text-left">
                    Help
                  </button>
                  <button
                    onClick={() => {
                      onAuthClick?.();
                      setIsMenuOpen(false);
                    }}
                    className="mx-4 mt-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium text-center"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

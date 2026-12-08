import React from 'react';
import { Home, Compass, Plus, User, ShoppingBag } from 'lucide-react';
import { TabKey } from '../types';

interface NavbarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: { key: TabKey; label: string; mobileLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
  { key: 'explore', label: 'Explore', mobileLabel: 'Explore', icon: Compass },
  { key: 'list', label: 'List Clothes', mobileLabel: 'List', icon: Plus },
  { key: 'profile', label: 'Profile', mobileLabel: 'Profile', icon: User },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  bagCount,
  onOpenBag,
}) => {
  return (
    <>
      <header className="sticky top-0 z-30 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#29251F]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#29251F] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
          >
            WEARORA
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectTab(item.key)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#29251F]'
                      : 'text-[#5E564B] hover:text-[#29251F]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#B18A55]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#29251F] text-[#F5F0E8] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#3A342C] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              <span className="tabular-nums text-[#E2C9A3]">({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#29251F]/10 px-2 py-1.5 flex items-center justify-around"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectTab(item.key)}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[44px] px-2 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive ? 'text-[#29251F]' : 'text-[#5E564B]'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-[#B18A55]' : 'text-[#5E564B]'}`} />
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

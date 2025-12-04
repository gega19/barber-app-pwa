'use client';

interface AppointmentTabsProps {
  activeTab: number;
  onTabChange: (index: number) => void;
}

export function AppointmentTabs({ activeTab, onTabChange }: AppointmentTabsProps) {
  const tabs = ['Todas', 'Próximas', 'Completadas'];

  return (
    <div className="px-4 pb-2">
      <div className="bg-background-card border-2 border-primary-gold/30 rounded-lg p-1 flex">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            onClick={() => onTabChange(index)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === index
                ? 'bg-primary-gold text-text-dark'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}


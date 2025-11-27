import { Users, Clock, Settings } from 'lucide-react';

type SidebarProps = {
  activeSection: 'atendimento' | 'historico' | 'configuracoes';
  onSectionChange: (section: 'atendimento' | 'historico' | 'configuracoes') => void;
};

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const sections = [
    { id: 'atendimento' as const, icon: Users, label: 'Atendimento' },
    { id: 'historico' as const, icon: Clock, label: 'Histórico' },
    { id: 'configuracoes' as const, icon: Settings, label: 'Configurações' },
  ];

  return (
    <div className="w-16 bg-[#333333] flex flex-col items-center py-4 gap-2">
      {sections.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        
        return (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-colors ${
              isActive 
                ? 'bg-[#1e1e1e] text-white' 
                : 'text-[#858585] hover:bg-[#2a2a2a] hover:text-white'
            }`}
            title={section.label}
          >
            <Icon size={24} />
          </button>
        );
      })}
    </div>
  );
}

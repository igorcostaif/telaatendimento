import { Video, Clock, MessageSquare } from 'lucide-react';
import type { Person } from '../App';

type PersonListProps = {
  persons: Person[];
  onStartCall: (person: Person) => void;
  onStartChat: (person: Person) => void;
};

export function PersonList({ persons, onStartCall, onStartChat }: PersonListProps) {
  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      <div className="px-6 py-4 border-b border-[#333333]">
        <h1 className="text-xl">Fila de Atendimento</h1>
        <p className="text-sm text-[#858585] mt-1">{persons.length} pessoas aguardando</p>
      </div>
      
      <div className="flex-1 overflow-auto">
        <div className="p-4 space-y-2">
          {persons.map((person) => (
            <div
              key={person.id}
              className="bg-[#252526] rounded-lg p-4 hover:bg-[#2a2a2b] transition-colors border border-[#333333]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <h3 className="mb-1">{person.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-[#858585]">
                    <Clock size={14} />
                    <span>Aguardando há {person.waitTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onStartChat(person)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg transition-colors"
                    title="Conversar no chat"
                  >
                    <MessageSquare size={18} />
                    <span>Chat</span>
                  </button>
                  
                  <button
                    onClick={() => onStartCall(person)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] rounded-lg transition-colors"
                  >
                    <Video size={18} />
                    <span>Iniciar chamada</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

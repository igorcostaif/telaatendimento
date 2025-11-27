import { X, User, Calendar, AlertCircle, Pill, Syringe, Stethoscope } from 'lucide-react';
import type { Person } from '../App';

type MedicalRecordProps = {
  person: Person;
  onClose: () => void;
};

export function MedicalRecord({ person, onClose }: MedicalRecordProps) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#252526] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-[#333333]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#333333] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-xl">Prontuário - {person.name}</h2>
              <p className="text-sm text-[#858585]">Data de nascimento: {person.medicalRecord.birthDate}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Informações Básicas */}
            <div className="col-span-2 bg-[#1e1e1e] rounded-lg p-5 border border-[#333333]">
              <div className="flex items-center gap-2 mb-4">
                <User size={20} className="text-blue-400" />
                <h3 className="text-lg">Informações Básicas</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#858585]">Nome Completo</label>
                  <p className="mt-1">{person.name}</p>
                </div>
                <div>
                  <label className="text-sm text-[#858585]">Data de Nascimento</label>
                  <p className="mt-1">{person.medicalRecord.birthDate}</p>
                </div>
              </div>
            </div>

            {/* Alergias */}
            <div className="bg-[#1e1e1e] rounded-lg p-5 border border-[#333333]">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={20} className="text-red-400" />
                <h3 className="text-lg">Alergias</h3>
              </div>
              {person.medicalRecord.allergies.length > 0 ? (
                <ul className="space-y-2">
                  {person.medicalRecord.allergies.map((allergy, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-red-400 rounded-full" />
                      {allergy}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#858585]">Nenhuma alergia registrada</p>
              )}
            </div>

            {/* Medicamentos */}
            <div className="bg-[#1e1e1e] rounded-lg p-5 border border-[#333333]">
              <div className="flex items-center gap-2 mb-4">
                <Pill size={20} className="text-green-400" />
                <h3 className="text-lg">Medicamentos em Uso</h3>
              </div>
              {person.medicalRecord.medications.length > 0 ? (
                <ul className="space-y-2">
                  {person.medicalRecord.medications.map((medication, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                      {medication}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#858585]">Nenhum medicamento em uso</p>
              )}
            </div>

            {/* Vacinas */}
            <div className="col-span-2 bg-[#1e1e1e] rounded-lg p-5 border border-[#333333]">
              <div className="flex items-center gap-2 mb-4">
                <Syringe size={20} className="text-purple-400" />
                <h3 className="text-lg">Histórico de Vacinas</h3>
              </div>
              <div className="space-y-3">
                {person.medicalRecord.vaccines.map((vaccine, index) => (
                  <div key={index} className="flex items-center justify-between bg-[#252526] p-3 rounded border border-[#333333]">
                    <span className="text-sm">{vaccine.name}</span>
                    <div className="flex items-center gap-2 text-sm text-[#858585]">
                      <Calendar size={14} />
                      {vaccine.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Histórico de Consultas */}
            <div className="col-span-2 bg-[#1e1e1e] rounded-lg p-5 border border-[#333333]">
              <div className="flex items-center gap-2 mb-4">
                <Stethoscope size={20} className="text-cyan-400" />
                <h3 className="text-lg">Histórico de Consultas</h3>
              </div>
              <div className="space-y-4">
                {person.medicalRecord.consultations.map((consultation, index) => (
                  <div key={index} className="bg-[#252526] p-4 rounded border border-[#333333]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-[#858585]">{consultation.date}</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs text-[#858585]">Diagnóstico</label>
                        <p className="text-sm mt-1">{consultation.diagnosis}</p>
                      </div>
                      <div>
                        <label className="text-xs text-[#858585]">Prescrição</label>
                        <p className="text-sm mt-1">{consultation.prescription}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#333333] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg transition-colors"
          >
            Fechar
          </button>
          <button
            className="px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] rounded-lg transition-colors"
          >
            Editar Prontuário
          </button>
        </div>
      </div>
    </div>
  );
}

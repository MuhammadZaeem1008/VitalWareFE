import { useState } from 'react';

interface Experience {
  id: string;
  position: string;
  hospital: string;
  duration: string;
}

interface EditExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  experiences: Experience[];
  onSave: (experiences: Experience[]) => void;
}

const EditExperienceModal = ({ isOpen, onClose, experiences, onSave }: EditExperienceModalProps) => {
  const [experienceList, setExperienceList] = useState(experiences);

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      position: '',
      hospital: '',
      duration: '',
    };
    setExperienceList([...experienceList, newExp]);
  };

  const removeExperience = (id: string) => {
    setExperienceList(experienceList.filter(exp => exp.id !== id));
  };

  const handleChange = (id: string, field: keyof Experience, value: string) => {
    setExperienceList(experienceList.map(exp =>
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const handleSave = () => {
    onSave(experienceList);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Edit Experience</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          {experienceList.map((exp) => (
            <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-700">Experience Entry</span>
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-600 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Position
                  </label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => handleChange(exp.id, 'position', e.target.value)}
                    placeholder="e.g. Senior Registrar"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hospital/Institution
                  </label>
                  <input
                    type="text"
                    value={exp.hospital}
                    onChange={(e) => handleChange(exp.id, 'hospital', e.target.value)}
                    placeholder="e.g. Jinnah Hospital, Lahore"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => handleChange(exp.id, 'duration', e.target.value)}
                    placeholder="e.g. 2018 - Present"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={addExperience}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors font-medium"
          >
            + Add Experience
          </button>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditExperienceModal;

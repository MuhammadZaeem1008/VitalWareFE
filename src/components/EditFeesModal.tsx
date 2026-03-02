import { useState } from 'react';

interface Fee {
  id: string;
  type: string;
  amount: number;
}

interface EditFeesModalProps {
  isOpen: boolean;
  onClose: () => void;
  fees: Fee[];
  onSave: (fees: Fee[]) => void;
}

const EditFeesModal = ({ isOpen, onClose, fees, onSave }: EditFeesModalProps) => {
  const [feeList, setFeeList] = useState(fees);

  const handleFeeChange = (id: string, field: 'type' | 'amount', value: string | number) => {
    setFeeList(feeList.map(fee => 
      fee.id === id ? { ...fee, [field]: value } : fee
    ));
  };

  const handleSave = () => {
    onSave(feeList);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Edit Fees</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-5">
          {feeList.map((fee) => (
            <div key={fee.id} className="border border-gray-200 rounded-lg p-4">
              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consultation Type
                </label>
                <input
                  type="text"
                  value={fee.type}
                  onChange={(e) => handleFeeChange(fee.id, 'type', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (PKR)
                </label>
                <input
                  type="number"
                  value={fee.amount}
                  onChange={(e) => handleFeeChange(fee.id, 'amount', parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          ))}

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

export default EditFeesModal;

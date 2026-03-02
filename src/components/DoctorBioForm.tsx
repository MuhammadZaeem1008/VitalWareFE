import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../redux/store';
import type { RootState } from '../redux/rootReducer';
import { updateDoctorBio } from '../redux/users/action';

type Experience = { position?: string; hospital?: string; duration?: string };
type Education = { degree?: string; institution?: string; year?: string };
type Fee = { type?: string; amount?: number | string };

const emptyExp = (): Experience => ({ position: '', hospital: '', duration: '' });
const emptyEdu = (): Education => ({ degree: '', institution: '', year: '' });
const emptyFee = (): Fee => ({ type: '', amount: '' });

const DoctorBioForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const doctorBio = useSelector((s: RootState) => s.users.doctorBio);
  const loading = useSelector((s: RootState) => s.users.loading);

  const [about, setAbout] = useState('');
  const [experiences, setExperiences] = useState<Experience[]>([emptyExp()]);
  const [education, setEducation] = useState<Education[]>([emptyEdu()]);
  const [fees, setFees] = useState<Fee[]>([emptyFee()]);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!doctorBio) return;
    setAbout(doctorBio.about || '');
    setExperiences((doctorBio.experience && Array.isArray(doctorBio.experience) && doctorBio.experience.length) ? doctorBio.experience : [emptyExp()]);
    setEducation((doctorBio.education && Array.isArray(doctorBio.education) && doctorBio.education.length) ? doctorBio.education : [emptyEdu()]);
    setFees((doctorBio.fees && Array.isArray(doctorBio.fees) && doctorBio.fees.length) ? doctorBio.fees : [emptyFee()]);
  }, [doctorBio]);

  const handleExpChange = (idx: number, field: keyof Experience, value: string) => {
    setExperiences((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p)));
  };
  const addExperience = () => setExperiences((s) => [...s, emptyExp()]);
  const removeExperience = (idx: number) => setExperiences((s) => s.filter((_, i) => i !== idx));

  const handleEduChange = (idx: number, field: keyof Education, value: string) => {
    setEducation((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p)));
  };
  const addEducation = () => setEducation((s) => [...s, emptyEdu()]);
  const removeEducation = (idx: number) => setEducation((s) => s.filter((_, i) => i !== idx));

  const handleFeeChange = (idx: number, field: keyof Fee, value: string) => {
    setFees((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: field === 'amount' ? (value === '' ? '' : Number(value)) : value } : p)));
  };
  const addFee = () => setFees((s) => [...s, emptyFee()]);
  const removeFee = (idx: number) => setFees((s) => s.filter((_, i) => i !== idx));

  const handleSave = async () => {
    setStatus(null);
    try {
      // sanitize fees amounts to numbers when possible
      const sanitizedFees = fees.map((f) => ({ ...f, amount: f.amount === '' ? 0 : Number(f.amount || 0) }));

      await dispatch(updateDoctorBio({ about, experience: experiences, education, fees: sanitizedFees }) as any);
      setStatus('Saved successfully');
    } catch (err: any) {
      setStatus(err?.message || 'Save failed');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Doctor Bio</h2>

      <label className="block text-sm font-medium text-gray-700">About</label>
      <textarea
        value={about}
        onChange={(e) => setAbout(e.target.value)}
        className="w-full mt-1 p-2 border rounded-md text-sm"
        rows={4}
      />

      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-md font-semibold">Experience</h3>
          <button type="button" onClick={addExperience} className="text-sm text-blue-600">+ Add</button>
        </div>
        <div className="space-y-3">
          {experiences.map((exp, idx) => (
            <div key={idx} className="grid grid-cols-3 gap-3 items-end">
              <input value={exp.position || ''} onChange={(e) => handleExpChange(idx, 'position', e.target.value)} placeholder="Position" className="p-2 border rounded" />
              <input value={exp.hospital || ''} onChange={(e) => handleExpChange(idx, 'hospital', e.target.value)} placeholder="Hospital" className="p-2 border rounded" />
              <div className="flex gap-2">
                <input value={exp.duration || ''} onChange={(e) => handleExpChange(idx, 'duration', e.target.value)} placeholder="Duration" className="p-2 border rounded flex-1" />
                <button type="button" onClick={() => removeExperience(idx)} className="text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-md font-semibold">Education</h3>
          <button type="button" onClick={addEducation} className="text-sm text-blue-600">+ Add</button>
        </div>
        <div className="space-y-3">
          {education.map((edu, idx) => (
            <div key={idx} className="grid grid-cols-3 gap-3 items-end">
              <input value={edu.degree || ''} onChange={(e) => handleEduChange(idx, 'degree', e.target.value)} placeholder="Degree" className="p-2 border rounded" />
              <input value={edu.institution || ''} onChange={(e) => handleEduChange(idx, 'institution', e.target.value)} placeholder="Institution" className="p-2 border rounded" />
              <div className="flex gap-2">
                <input value={edu.year || ''} onChange={(e) => handleEduChange(idx, 'year', e.target.value)} placeholder="Year" className="p-2 border rounded flex-1" />
                <button type="button" onClick={() => removeEducation(idx)} className="text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-md font-semibold">Fees</h3>
          <button type="button" onClick={addFee} className="text-sm text-blue-600">+ Add</button>
        </div>
        <div className="space-y-3">
          {fees.map((f, idx) => (
            <div key={idx} className="grid grid-cols-3 gap-3 items-end">
              <input value={f.type || ''} onChange={(e) => handleFeeChange(idx, 'type', e.target.value)} placeholder="Type (e.g., Video Consultation)" className="p-2 border rounded" />
              <input value={String(f.amount || '')} onChange={(e) => handleFeeChange(idx, 'amount', e.target.value)} placeholder="Amount" className="p-2 border rounded" />
              <div className="flex items-center">
                <button type="button" onClick={() => removeFee(idx)} className="text-sm text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
        {status && <span className="text-sm text-gray-700">{status}</span>}
      </div>
    </div>
  );
};

export default DoctorBioForm;

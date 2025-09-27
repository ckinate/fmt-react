import { Plus, X } from "lucide-react";


// Qualifications Component
interface QualificationsFieldProps {
  qualifications: string[];
  onChange: (qualifications: string[]) => void;
}

const QualificationsField = ({ qualifications, onChange }: QualificationsFieldProps) => {

     const addQualification = () => {
    onChange([...qualifications, '']);
  };

  const updateQualification = (index: number, value: string) => {
    const newQualifications = [...qualifications];
    newQualifications[index] = value;
    onChange(newQualifications);
  };

  const removeQualification = (index: number) => {
    const newQualifications = qualifications.filter((_, i) => i !== index);
    onChange(newQualifications);
  };
  return (
     <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Qualifications *</label>
      {qualifications.map((qualification, index) => (
        <div key={index} className="flex gap-2 mb-2">
          <input
            type="text"
            value={qualification}
            onChange={(e) => updateQualification(index, e.target.value)}
            placeholder="Enter qualification"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
          {index > 0 && (
            <button
              type="button"
              onClick={() => removeQualification(index)}
              className="px-3 py-3 text-red-500 hover:text-red-700"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={addQualification}
        className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
      >
        <Plus className="w-4 h-4" />
        Add Another Qualification
      </button>
    </div>
  )
}

export default QualificationsField
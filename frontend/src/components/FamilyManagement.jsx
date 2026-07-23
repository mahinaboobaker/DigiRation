import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  Edit3, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  User, 
  Hash, 
  Calendar, 
  HeartHandshake
} from 'lucide-react';

const FamilyManagement = ({ user }) => {
  const [members, setMembers] = useState([
    { id: '1', name: user?.name || 'Anjali Menon', age: 42, gender: 'Female', relationship: 'Head of Family', aadhaar: 'XXXX-XXXX-8821', isHead: true },
    { id: '2', name: 'Ramesh Menon', age: 45, gender: 'Male', relationship: 'Spouse', aadhaar: 'XXXX-XXXX-4192', isHead: false },
    { id: '3', name: 'Aditya Menon', age: 16, gender: 'Male', relationship: 'Son', aadhaar: 'XXXX-XXXX-9021', isHead: false },
    { id: '4', name: 'Kavya Menon', age: 12, gender: 'Female', relationship: 'Daughter', aadhaar: 'XXXX-XXXX-3310', isHead: false }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    relationship: 'Son',
    aadhaar: ''
  });

  const handleOpenAdd = () => {
    setFormData({ name: '', age: '', gender: 'Male', relationship: 'Son', aadhaar: '' });
    setEditingMember(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (member) => {
    setFormData({
      name: member.name,
      age: member.age,
      gender: member.gender,
      relationship: member.relationship,
      aadhaar: member.aadhaar
    });
    setEditingMember(member);
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to remove this family member from the Digital Ration Card?')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.aadhaar) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingMember) {
      setMembers(members.map(m => m.id === editingMember.id ? { ...m, ...formData } : m));
    } else {
      const newMember = {
        id: Date.now().toString(),
        ...formData,
        isHead: false
      };
      setMembers([...members, newMember]);
    }

    setShowAddModal(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Family Members Management</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage registered beneficiaries under Digital Ration Card <span className="font-bold text-emerald-600 dark:text-emerald-400">{user?.rationCardNo || 'KL-PDS-2026-9482'}</span>
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-lg shadow-emerald-700/30 transition-all text-sm w-full md:w-auto justify-center"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Family Member</span>
        </button>
      </div>

      {/* Members Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {members.map((member) => (
          <div 
            key={member.id}
            className={`bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border transition-all duration-200 relative overflow-hidden ${
              member.isHead 
                ? 'border-amber-400 dark:border-amber-500 ring-2 ring-amber-400/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-emerald-500/50'
            }`}
          >
            {member.isHead && (
              <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                Head of Family
              </div>
            )}

            <div className="flex items-start space-x-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white shadow-md ${
                member.gender === 'Female' 
                  ? 'bg-gradient-to-tr from-rose-600 to-pink-500' 
                  : 'bg-gradient-to-tr from-blue-600 to-teal-500'
              }`}>
                {member.name[0]}
              </div>

              <div className="flex-1 space-y-1">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  {member.name}
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </h3>
                
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {member.relationship} • {member.age} yrs • {member.gender}
                </p>

                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  Aadhaar: <span className="font-bold text-slate-700 dark:text-slate-300">{member.aadhaar}</span>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <button
                onClick={() => handleOpenEdit(member)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-500" />
                <span>Edit</span>
              </button>

              {!member.isHead && (
                <button
                  onClick={() => handleDelete(member.id)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-700 animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-600" />
                {editingMember ? 'Edit Family Member' : 'Add New Beneficiary'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Menon"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">Age</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 24"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">Relationship to Head</label>
                <select
                  value={formData.relationship}
                  onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="Head of Family">Head of Family</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Son">Son</option>
                  <option value="Daughter">Daughter</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">Aadhaar Number (12 Digits)</label>
                <input
                  type="text"
                  required
                  placeholder="XXXX-XXXX-1234"
                  value={formData.aadhaar}
                  onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-lg shadow-emerald-700/30 text-sm"
                >
                  {editingMember ? 'Save Changes' : 'Add Beneficiary'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default FamilyManagement;

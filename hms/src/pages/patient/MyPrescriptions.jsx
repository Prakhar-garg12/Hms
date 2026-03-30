import { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import { getMyPrescriptions } from '../../services/api';

const MyPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMyPrescriptions();
        setPrescriptions(res.data.data || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading) return <LoadingSpinner size="lg" text="Loading prescriptions..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">My Prescriptions</h1>
      <p className="text-slate-500 mb-6">View your medical prescriptions</p>

      {prescriptions.length === 0 ? (
        <div className="card text-center py-16"><div className="text-5xl mb-4">💊</div><p className="text-slate-500">No prescriptions yet.</p></div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {prescriptions.map(p => (
            <div key={p._id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold font-display text-slate-800">{p.diagnosis}</h3>
                  <p className="text-sm text-blue-600">{p.doctorId?.userId?.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">📅 {new Date(p.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="badge-blue">Rx</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 mb-3">
                <p className="text-xs font-medium text-slate-500 mb-2">Medicines ({p.medicines?.length})</p>
                {p.medicines?.map((m, i) => (
                  <div key={i} className="text-sm text-slate-700">• {m.name} — {m.dose}, {m.frequency}</div>
                ))}
              </div>
              <button onClick={() => setSelected(p)} className="btn-secondary w-full text-sm">View Full Prescription</button>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Prescription Details">
        {selected && (
          <div>
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-100">
              <div>
                <p className="text-sm text-slate-500">Prescribed by</p>
                <p className="font-semibold font-display text-slate-800">{selected.doctorId?.userId?.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Date</p>
                <p className="font-medium text-slate-700">{new Date(selected.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">Diagnosis</p>
            <p className="font-semibold text-lg text-slate-800 mb-4">{selected.diagnosis}</p>
            <div className="mb-4">
              <p className="text-sm font-medium text-slate-500 mb-3">Medicines</p>
              <div className="space-y-3">
                {selected.medicines?.map((m, i) => (
                  <div key={i} className="bg-blue-50 rounded-xl p-4">
                    <p className="font-semibold text-slate-800">{m.name}</p>
                    <div className="grid grid-cols-3 gap-2 mt-2 text-xs text-slate-500">
                      <span>💊 {m.dose}</span><span>🕐 {m.frequency}</span><span>📅 {m.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {selected.notes && (
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-sm font-medium text-amber-700 mb-1">Doctor's Notes</p>
                <p className="text-sm text-amber-800">{selected.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
export default MyPrescriptions;

import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { uploadReport, getMyReports } from '../../services/api';

const UploadReports = () => {
  const { showToast } = useApp();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMyReports();
        setReports(res.data.data || []);
      } catch { showToast('Failed to load reports', 'error'); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleUpload = async (files) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', file.name);
        const res = await uploadReport(formData);
        setReports(prev => [res.data.data, ...prev]);
      }
      showToast(`${files.length} file(s) uploaded!`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <LoadingSpinner size="lg" text="Loading reports..." />;

  return (
    <div>
      <h1 className="text-3xl font-bold font-display text-slate-900 mb-2">Upload Reports</h1>
      <p className="text-slate-500 mb-6">Upload and manage your medical reports</p>

      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleUpload(e.dataTransfer.files); }}
        className={`border-2 border-dashed rounded-2xl p-12 text-center mb-8 transition-colors ${dragging ? 'border-blue-400 bg-blue-50' : 'border-slate-300 bg-white hover:border-blue-300'}`}>
        <div className="text-5xl mb-4">{uploading ? '⏳' : '📁'}</div>
        <p className="font-semibold text-slate-700 mb-1">{uploading ? 'Uploading...' : 'Drag & drop files here'}</p>
        <p className="text-sm text-slate-400 mb-4">Supports PDF, JPG, PNG</p>
        {!uploading && (
          <label className="btn-primary cursor-pointer">
            Browse Files
            <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={e => handleUpload(e.target.files)} className="hidden" />
          </label>
        )}
      </div>

      <h2 className="text-lg font-semibold font-display text-slate-800 mb-4">My Reports ({reports.length})</h2>
      <div className="space-y-3">
        {reports.map(r => (
          <div key={r._id} className="card flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">📄</div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-800 truncate">{r.name}</p>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                <span>{r.type}</span><span>•</span>
                <span>{new Date(r.createdAt).toLocaleDateString()}</span><span>•</span>
                <span>{r.size}</span>
              </div>
            </div>
            <a href={r.fileUrl} target="_blank" rel="noreferrer" className="text-blue-600 text-sm font-medium hover:underline">View</a>
          </div>
        ))}
        {reports.length === 0 && <div className="card text-center py-10 text-slate-400">No reports uploaded yet.</div>}
      </div>
    </div>
  );
};
export default UploadReports;

import React, { useState } from 'react';
import { FileText, Upload, File, X, Eye, Download, Search, Plus } from 'lucide-react';
import { format } from 'date-fns';

interface UserReport {
  id: string;
  name: string;
  type: 'PDF' | 'Image' | 'X-Ray';
  date: Date;
  size: string;
}

export const ReportsView = () => {
  const [reports, setReports] = useState<UserReport[]>([
    { id: '1', name: 'Blood_Test_Results.pdf', type: 'PDF', date: new Date(2026, 1, 15), size: '1.2 MB' },
    { id: '2', name: 'Foot_XRay_Left.jpg', type: 'X-Ray', date: new Date(2026, 1, 10), size: '4.5 MB' },
    { id: '3', name: 'Prescription_Feb.pdf', type: 'PDF', date: new Date(2026, 1, 5), size: '0.8 MB' },
  ]);

  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newReport: UserReport = {
        id: Math.random().toString(36).substr(2, 9),
        name: files[0].name,
        type: files[0].type.includes('pdf') ? 'PDF' : 'Image',
        date: new Date(),
        size: `${(files[0].size / (1024 * 1024)).toFixed(1)} MB`
      };
      setReports([newReport, ...reports]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-12 gap-8">
        {/* Upload Section */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm h-full">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
                <Upload className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Upload Reports</h2>
            </div>

            <div 
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); /* Handle drop */ }}
              className={`relative border-2 border-dashed rounded-[2rem] p-8 text-center transition-all ${
                isDragging ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                onChange={handleFileUpload}
              />
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Plus className="w-8 h-8 text-indigo-600" />
              </div>
              <p className="text-sm font-bold text-slate-900 mb-1">Click or drag to upload</p>
              <p className="text-xs text-slate-400">Support for PDF, JPG, PNG (Max 10MB)</p>
            </div>

            <div className="mt-8 space-y-4">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quick Tips</h3>
              <div className="flex gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
                <FileText className="w-4 h-4 text-amber-600 shrink-0" />
                <p className="text-[10px] text-amber-700 leading-relaxed font-medium">
                  Ensure documents are clear and readable for the AI assistant to analyze them accurately.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Medical Records</h2>
                  <p className="text-xs text-slate-400 font-medium">Access your history of reports and X-rays</p>
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search files..."
                  className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="space-y-3">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      report.type === 'PDF' ? 'bg-rose-50 text-rose-600' : 
                      report.type === 'X-Ray' ? 'bg-indigo-50 text-indigo-600' : 
                      'bg-emerald-50 text-emerald-600'
                    }`}>
                      <File className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{report.name}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{report.type}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-[10px] font-bold text-slate-400">{format(report.date, 'MMM dd, yyyy')}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-[10px] font-bold text-slate-400">{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-indigo-600 transition-all">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-indigo-600 transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-rose-600 transition-all">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

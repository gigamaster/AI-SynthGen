import React from 'react';
import { DatasetEntry, OutputFormat } from '../types';
import { Download, FileJson, FileSpreadsheet, Copy } from 'lucide-react';

interface PreviewTableProps {
  data: DatasetEntry[];
  format: OutputFormat;
}

export const PreviewTable: React.FC<PreviewTableProps> = ({ data, format }) => {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <FileSpreadsheet className="w-10 h-10 text-slate-300" />
        </div>
        <p className="text-lg font-medium text-slate-500">No data generated yet</p>
        <p className="text-sm">Configure your parameters and click Generate.</p>
      </div>
    );
  }

  const handleDownloadJSON = () => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `dataset_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCSV = () => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(","),
      ...data.map(row => headers.map(fieldName => {
        const value = row[fieldName] || "";
        // Escape quotes and wrap in quotes
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `dataset_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Dynamic headers based on data content
  const headers = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      {/* Toolbar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Preview</h2>
          <p className="text-sm text-slate-500">{data.length} rows available</p>
        </div>
        <div className="flex gap-2">
           <button
            onClick={handleDownloadJSON}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors text-sm font-medium"
          >
            <FileJson className="w-4 h-4 text-orange-500" />
            JSON
          </button>
          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors text-sm font-medium"
          >
            <FileSpreadsheet className="w-4 h-4 text-green-600" />
            CSV
          </button>
        </div>
      </div>

      {/* Table Area */}
      <div className="flex-1 overflow-auto p-6">
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider w-16">
                    #
                  </th>
                  {headers.map(header => (
                    <th key={header} className="px-4 py-3 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((row, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-xs text-slate-400 font-mono">
                      {index + 1}
                    </td>
                    {headers.map(header => (
                      <td key={`${index}-${header}`} className="px-4 py-3 text-sm text-slate-700 align-top max-w-xs truncate" title={String(row[header])}>
                        {String(row[header])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { AlertCircle, AlertTriangle, Download, CheckCircle } from 'lucide-react';

interface LivePreviewPanelProps {
  terraformCode: string;
  errors: string[];
  warnings: string[];
}

export const LivePreviewPanel: React.FC<LivePreviewPanelProps> = ({ terraformCode, errors, warnings }) => {
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([terraformCode], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "main.tf";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <aside className="w-[400px] bg-gray-900 text-gray-100 flex flex-col shadow-xl z-20">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-white">Live Preview</h2>
          <p className="text-xs text-gray-400">main.tf generated code</p>
        </div>
        <button 
          onClick={handleDownload}
          disabled={!terraformCode}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white px-3 py-1.5 rounded text-sm font-semibold transition-colors"
        >
          <Download size={16} />
          <span>Export</span>
        </button>
      </div>
      
      <div className="flex-1 overflow-auto bg-gray-900 p-4">
        {terraformCode ? (
          <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
            {terraformCode}
          </pre>
        ) : (
          <div className="text-xs text-gray-500 italic">Drag nodes to generate code...</div>
        )}
      </div>

      {(errors.length > 0 || warnings.length > 0) && (
        <div className="p-4 bg-white border-t border-gray-200 max-h-64 overflow-auto">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Validation</h3>
          
          {errors.map((err, idx) => (
            <div key={idx} className="flex items-start text-xs text-red-600 mb-2">
              <AlertCircle size={14} className="mr-1 mt-0.5 flex-shrink-0" />
              <span>{err}</span>
            </div>
          ))}
          
          {warnings.map((warn, idx) => (
            <div key={idx} className="flex items-start text-xs text-yellow-600 mb-2">
              <AlertCircle size={14} className="mr-1 mt-0.5 flex-shrink-0" />
              <span>{warn}</span>
            </div>
          ))}
        </div>
      )}
      
      {errors.length === 0 && warnings.length === 0 && terraformCode && (
        <div className="p-3 bg-green-50 border-t border-green-200 flex items-center text-green-700 text-xs">
          <CheckCircle size={14} className="mr-2" />
          Infrastructure is valid and secure.
        </div>
      )}
    </aside>
  );
};

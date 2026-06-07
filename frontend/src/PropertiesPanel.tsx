import React from 'react';
import type { Node } from '@xyflow/react';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (id: string, data: any) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ selectedNode, onUpdateNode }) => {
  if (!selectedNode) {
    return (
      <aside className="w-64 bg-gray-50 border-l border-gray-200 flex flex-col p-4 shadow-sm z-10 relative">
        <div className="text-gray-400 text-sm text-center mt-10">Select a node to edit properties</div>
      </aside>
    );
  }

  const { id, type, data } = selectedNode;
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateNode(id, { ...data, name: e.target.value });
  };

  const handlePropertyChange = (key: string, value: string) => {
    onUpdateNode(id, {
      ...data,
      properties: { ...data.properties, [key]: value }
    });
  };

  return (
    <aside className="w-64 bg-white border-l border-gray-200 flex flex-col p-4 shadow-sm z-10 relative overflow-y-auto">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Properties</h2>
      
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 mb-1">Resource Type</label>
        <div className="text-sm font-mono text-gray-700 bg-gray-100 p-2 rounded">{type}</div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 mb-1">Resource Name</label>
        <input 
          type="text" 
          value={data.name} 
          onChange={handleNameChange}
          className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      {type === 'aws_instance' && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">Instance Type</label>
          <select 
            value={data.properties?.instance_type || ''} 
            onChange={(e) => handlePropertyChange('instance_type', e.target.value)}
            className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="t2.micro">t2.micro (Free Tier)</option>
            <option value="t3.medium">t3.medium</option>
            <option value="m5.large">m5.large</option>
          </select>
        </div>
      )}

      {type === 'google_compute_instance' && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">Machine Type</label>
          <select 
            value={data.properties?.machine_type || ''} 
            onChange={(e) => handlePropertyChange('machine_type', e.target.value)}
            className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="e2-micro">e2-micro (Free Tier)</option>
            <option value="e2-medium">e2-medium</option>
            <option value="n1-standard-1">n1-standard-1</option>
          </select>
        </div>
      )}

      {type === 'aws_db_instance' && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">Engine Version</label>
          <select 
            value={data.properties?.engine_version || ''} 
            onChange={(e) => handlePropertyChange('engine_version', e.target.value)}
            className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="15.3">PostgreSQL 15.3</option>
            <option value="14.7">PostgreSQL 14.7</option>
            <option value="8.0">MySQL 8.0</option>
          </select>
        </div>
      )}

      {type === 'google_sql_database_instance' && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 mb-1">Database Version</label>
          <select 
            value={data.properties?.database_version || ''} 
            onChange={(e) => handlePropertyChange('database_version', e.target.value)}
            className="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="POSTGRES_15">PostgreSQL 15</option>
            <option value="POSTGRES_14">PostgreSQL 14</option>
            <option value="MYSQL_8_0">MySQL 8.0</option>
          </select>
        </div>
      )}
      
      {/* Dynamic properties (read-only for hackathon simplicity, unless mapped above) */}
      <div className="mt-4 border-t border-gray-200 pt-4">
        <label className="block text-xs font-semibold text-gray-500 mb-2">Raw Properties JSON</label>
        <pre className="text-[10px] text-gray-600 bg-gray-50 p-2 rounded overflow-x-auto">
          {JSON.stringify(data.properties, null, 2)}
        </pre>
      </div>
    </aside>
  );
};

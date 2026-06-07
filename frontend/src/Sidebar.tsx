import { useState } from 'react';
import { Server, Shield, Database, Cloud, Zap, Network } from 'lucide-react';

export const Sidebar = () => {
  const [provider, setProvider] = useState<'aws' | 'gcp'>('aws');

  const onDragStart = (event: React.DragEvent, nodeType: string, defaultName: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/name', defaultName);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-4 shadow-sm z-10 relative overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800">FormForge</h2>
        <p className="text-sm text-gray-500">Drag & Drop Resources</p>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
        <button
          className={`flex-1 py-1 text-sm font-semibold rounded-md transition-colors ${provider === 'aws' ? 'bg-white shadow-sm text-orange-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setProvider('aws')}
        >
          AWS
        </button>
        <button
          className={`flex-1 py-1 text-sm font-semibold rounded-md transition-colors ${provider === 'gcp' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setProvider('gcp')}
        >
          GCP
        </button>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Networking & Security</div>
        {provider === 'aws' ? (
          <>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'aws_vpc', 'main_vpc')} draggable>
              <Cloud className="text-blue-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">VPC</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'aws_subnet', 'main_subnet')} draggable>
              <Network className="text-blue-400 mr-3" size={20} />
              <span className="text-sm text-gray-700">Subnet</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-red-300 transition-colors" onDragStart={(e) => onDragStart(e, 'aws_security_group', 'allow_web')} draggable>
              <Shield className="text-red-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">Security Group</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'google_compute_network', 'main_vpc')} draggable>
              <Cloud className="text-blue-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">VPC Network</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'google_compute_subnetwork', 'main_subnet')} draggable>
              <Network className="text-blue-400 mr-3" size={20} />
              <span className="text-sm text-gray-700">Subnet</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-red-300 transition-colors" onDragStart={(e) => onDragStart(e, 'google_compute_firewall', 'allow_web')} draggable>
              <Shield className="text-red-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">Firewall Rule</span>
            </div>
          </>
        )}

        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-5">Compute & Serverless</div>
        {provider === 'aws' ? (
          <>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-orange-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'aws_instance', 'web_server')} draggable>
              <Server className="text-orange-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">EC2 Instance</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-orange-300 transition-colors" onDragStart={(e) => onDragStart(e, 'aws_lambda_function', 'api_handler')} draggable>
              <Zap className="text-orange-400 mr-3" size={20} />
              <span className="text-sm text-gray-700">Lambda Function</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors mb-2" onDragStart={(e) => onDragStart(e, 'google_compute_instance', 'vm_instance')} draggable>
              <Server className="text-blue-500 mr-3" size={20} />
              <span className="text-sm text-gray-700">Compute Engine</span>
            </div>
            <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors" onDragStart={(e) => onDragStart(e, 'google_cloud_run_service', 'api_service')} draggable>
              <Zap className="text-blue-400 mr-3" size={20} />
              <span className="text-sm text-gray-700">Cloud Run</span>
            </div>
          </>
        )}

        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-5">Database</div>
        {provider === 'aws' ? (
          <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-indigo-300 transition-colors" onDragStart={(e) => onDragStart(e, 'aws_db_instance', 'main_db')} draggable>
            <Database className="text-indigo-500 mr-3" size={20} />
            <span className="text-sm text-gray-700">RDS Database</span>
          </div>
        ) : (
          <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-indigo-300 transition-colors" onDragStart={(e) => onDragStart(e, 'google_sql_database_instance', 'main_db')} draggable>
            <Database className="text-indigo-500 mr-3" size={20} />
            <span className="text-sm text-gray-700">Cloud SQL</span>
          </div>
        )}

        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-5">Storage</div>
        {provider === 'aws' ? (
          <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-green-300 transition-colors" onDragStart={(e) => onDragStart(e, 'aws_s3_bucket', 'my_bucket')} draggable>
            <Database className="text-green-500 mr-3" size={20} />
            <span className="text-sm text-gray-700">S3 Bucket</span>
          </div>
        ) : (
          <div className="flex items-center p-3 border border-gray-200 rounded cursor-grab hover:bg-gray-50 hover:border-blue-300 transition-colors" onDragStart={(e) => onDragStart(e, 'google_storage_bucket', 'my_bucket')} draggable>
            <Database className="text-blue-400 mr-3" size={20} />
            <span className="text-sm text-gray-700">Cloud Storage</span>
          </div>
        )}
      </div>
    </aside>
  );
};

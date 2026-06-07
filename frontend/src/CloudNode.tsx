import React from 'react';
import type { ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Server, Shield, Database, Cloud, Zap, Network } from 'lucide-react';

const iconMap: Record<string, ReactNode> = {
  aws_instance: <Server size={20} className="text-orange-500" />,
  aws_s3_bucket: <Database size={20} className="text-green-500" />,
  aws_security_group: <Shield size={20} className="text-red-500" />,
  aws_vpc: <Cloud size={20} className="text-blue-500" />,
  aws_subnet: <Network size={20} className="text-blue-400" />,
  aws_lambda_function: <Zap size={20} className="text-orange-400" />,
  aws_db_instance: <Database size={20} className="text-indigo-500" />,
  google_compute_instance: <Server size={20} className="text-blue-500" />,
  google_storage_bucket: <Database size={20} className="text-blue-400" />,
  google_compute_network: <Cloud size={20} className="text-blue-600" />,
  google_compute_subnetwork: <Network size={20} className="text-blue-400" />,
  google_compute_firewall: <Shield size={20} className="text-red-500" />,
  google_cloud_run_service: <Zap size={20} className="text-blue-400" />,
  google_sql_database_instance: <Database size={20} className="text-indigo-500" />,
};

const titleMap: Record<string, string> = {
  aws_instance: "EC2 Instance",
  aws_s3_bucket: "S3 Bucket",
  aws_security_group: "Security Group",
  aws_vpc: "VPC",
  aws_subnet: "Subnet",
  aws_lambda_function: "Lambda Function",
  aws_db_instance: "RDS Database",
  google_compute_instance: "Compute Engine",
  google_storage_bucket: "Cloud Storage",
  google_compute_network: "VPC Network",
  google_compute_subnetwork: "Subnet",
  google_compute_firewall: "Firewall Rule",
  google_cloud_run_service: "Cloud Run",
  google_sql_database_instance: "Cloud SQL",
};

export const CloudNode = ({ data, type }: any) => {
  const isInvalid = data.isInvalid;

  return (
    <div className={`bg-white p-3 rounded-lg border-2 min-w-[150px] transition-colors ${isInvalid ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-blue-400" />
      <div className="flex items-center space-x-2">
        {iconMap[type] || <Cloud size={20} />}
        <div className="font-semibold text-sm text-gray-700">{data.name || titleMap[type]}</div>
      </div>
      <div className="text-xs text-gray-400 mt-1">{titleMap[type]}</div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-blue-400" />
    </div>
  );
};

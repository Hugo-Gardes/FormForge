import React, { useCallback, useRef, useState, useEffect } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
} from '@xyflow/react';
import type { Connection, Edge, Node } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CloudNode } from './CloudNode';
import ButtonEdge from './ButtonEdge';
import axios from 'axios';

const nodeTypes = {
  aws_instance: CloudNode,
  aws_s3_bucket: CloudNode,
  aws_security_group: CloudNode,
  aws_vpc: CloudNode,
  aws_subnet: CloudNode,
  aws_lambda_function: CloudNode,
  aws_db_instance: CloudNode,
  google_compute_instance: CloudNode,
  google_storage_bucket: CloudNode,
  google_compute_network: CloudNode,
  google_compute_subnetwork: CloudNode,
  google_compute_firewall: CloudNode,
  google_cloud_run_service: CloudNode,
  google_sql_database_instance: CloudNode,
};

const edgeTypes = {
  buttonedge: ButtonEdge,
};

let id = 0;
const getId = () => `dndnode_${id++}`;

interface NodeEditorProps {
  onGraphChange: (nodes: Node[], edges: Edge[]) => void;
  onNodesSync?: (nodes: Node[]) => void;
  onNodeSelect?: (id: string | null) => void;
  errors?: {node_id: string, message: string}[];
}

export const NodeEditor: React.FC<NodeEditorProps> = ({ 
  onGraphChange, 
  onNodesSync, 
  onNodeSelect, 
  errors = [] 
}) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  useEffect(() => {
    const errorNodeIds = new Set(errors.map(e => e.node_id));
    setNodes(nds => nds.map(n => ({
      ...n,
      data: { ...n.data, isInvalid: errorNodeIds.has(n.id) }
    })));
  }, [errors, setNodes]);

  useEffect(() => {
    const handleUpdateNode = (e: any) => {
      const { id, data } = e.detail;
      setNodes((nds) => nds.map((n) => (n.id === id ? { ...n, data } : n)));
    };
    document.addEventListener('update-node', handleUpdateNode);
    return () => document.removeEventListener('update-node', handleUpdateNode);
  }, [setNodes]);

  useEffect(() => {
    onGraphChange(nodes, edges);
    if (onNodesSync) onNodesSync(nodes);
  }, [nodes, edges, onGraphChange, onNodesSync]);

  const onSelectionChange = useCallback(({ nodes }: { nodes: Node[] }) => {
    if (onNodeSelect) {
      onNodeSelect(nodes.length > 0 ? nodes[0].id : null);
    }
  }, [onNodeSelect]);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow');
      const name = event.dataTransfer.getData('application/name');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { name: `${name}_${id}`, properties: {} },
      };

      if (type === 'aws_instance') {
        newNode.data.properties = { instance_type: 't2.micro', ami: 'ami-0c55b159cbfafe1f0' };
      } else if (type === 'aws_security_group') {
        newNode.data.properties = {
          ingress: [{ from_port: 22, to_port: 22, protocol: 'tcp', cidr_blocks: ['0.0.0.0/0'] }]
        };
      } else if (type === 'aws_subnet') {
        newNode.data.properties = { cidr_block: '10.0.1.0/24' };
      } else if (type === 'aws_db_instance') {
        newNode.data.properties = { engine: 'postgres', engine_version: '15.3', instance_class: 'db.t3.micro' };
      } else if (type === 'google_compute_instance') {
        newNode.data.properties = { machine_type: 'e2-micro', image: 'debian-11' };
      } else if (type === 'google_compute_subnetwork') {
        newNode.data.properties = { ip_cidr_range: '10.0.1.0/24', region: 'us-central1' };
      } else if (type === 'google_compute_firewall') {
        newNode.data.properties = {
          allow: [{ protocol: 'tcp', ports: ['22', '80'] }],
          source_ranges: ['0.0.0.0/0']
        };
      } else if (type === 'google_sql_database_instance') {
        newNode.data.properties = { database_version: 'POSTGRES_15', tier: 'db-f1-micro' };
      }

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  return (
    <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={{ type: 'buttonedge' }}
        deleteKeyCode={['Backspace', 'Delete']}
        fitView
      >
        <Controls />
        <Background color="#aaa" gap={16} />
      </ReactFlow>
    </div>
  );
};

export const NodeEditorWrapper: React.FC<NodeEditorProps> = (props) => (
  <NodeEditor {...props} />
);

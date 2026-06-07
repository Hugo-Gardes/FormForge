import React, { useState, useCallback, useRef } from 'react';
import { Sidebar } from './Sidebar';
import { NodeEditorWrapper } from './NodeEditor';
import { LivePreviewPanel } from './LivePreviewPanel';
import { PropertiesPanel } from './PropertiesPanel';
import { ReactFlowProvider } from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import axios from 'axios';

function App() {
  const [terraformCode, setTerraformCode] = useState('');
  const [errors, setErrors] = useState<{node_id: string, message: string}[]>([]);
  const [warnings, setWarnings] = useState<{node_id: string, message: string}[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodesCopy, setNodesCopy] = useState<Node[]>([]);
  const timeoutRef = useRef<number | null>(null);

  const handleGraphChange = useCallback((nodes: Node[], edges: Edge[]) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(async () => {
      try {
        const payload = {
          nodes: nodes.map(n => ({
            id: n.id,
            type: n.type,
            data: n.data
          })),
          edges: edges.map(e => ({
            id: e.id,
            source: e.source,
            target: e.target,
            sourceHandle: e.sourceHandle,
            targetHandle: e.targetHandle
          }))
        };

        const response = await axios.post('http://localhost:8000/api/generate', payload);
        setTerraformCode(response.data.terraform_code);
        setErrors(response.data.errors);
        setWarnings(response.data.warnings);
      } catch (err) {
        console.error("Failed to generate Terraform", err);
      }
    }, 500);
  }, []);

  const handleUpdateNode = useCallback((id: string, data: any) => {
  }, []);

  const selectedNode = nodesCopy.find(n => n.id === selectedNodeId) || null;

  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-screen bg-gray-100 overflow-hidden font-sans">
        <Sidebar />
        <main className="flex-1 relative h-full flex">
          <div className="flex-1 h-full">
            <NodeEditorWrapper 
              onGraphChange={handleGraphChange} 
              onNodesSync={setNodesCopy}
              onNodeSelect={setSelectedNodeId}
              errors={errors}
            />
          </div>
          <PropertiesPanel 
            selectedNode={selectedNode} 
            onUpdateNode={(id, data) => {
              document.dispatchEvent(new CustomEvent('update-node', { detail: { id, data } }));
            }} 
          />
        </main>
        <LivePreviewPanel 
          terraformCode={terraformCode} 
          errors={errors.map(e => e.message)} 
          warnings={warnings.map(w => w.message)} 
        />
      </div>
    </ReactFlowProvider>
  );
}

export default App;

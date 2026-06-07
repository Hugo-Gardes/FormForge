from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

class NodeData(BaseModel):
    name: str = "default_name"
    properties: Dict[str, Any] = Field(default_factory=dict)

class Node(BaseModel):
    id: str
    type: str
    data: NodeData

class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None

class GraphData(BaseModel):
    nodes: List[Node] = []
    edges: List[Edge] = []

class ValidationIssue(BaseModel):
    node_id: str
    message: str

class GenerationResponse(BaseModel):
    terraform_code: str
    warnings: List[ValidationIssue] = []
    errors: List[ValidationIssue] = []

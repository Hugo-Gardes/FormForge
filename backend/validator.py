from models import GraphData, ValidationIssue
from typing import List, Tuple

def validate_graph(graph: GraphData) -> Tuple[List[ValidationIssue], List[ValidationIssue]]:
    errors = []
    warnings = []
    
    linked_node_ids = set()
    for edge in graph.edges:
        linked_node_ids.add(edge.source)
        linked_node_ids.add(edge.target)

    for node in graph.nodes:
        if node.type == "aws_security_group":
            ingress = node.data.properties.get("ingress", [])
            has_critical_port_open = False
            
            if isinstance(ingress, list):
                for rule in ingress:
                    from_port = str(rule.get("from_port", ""))
                    cidr = rule.get("cidr_blocks", [])
                    if "0.0.0.0/0" in cidr and from_port in ["22", "80"]:
                        has_critical_port_open = True
            
            if has_critical_port_open:
                errors.append(ValidationIssue(
                    node_id=node.id, 
                    message=f"Critical Security Alert: Security Group '{node.data.name}' allows inbound traffic from 0.0.0.0/0 on port 22/80."
                ))
            
            if node.id not in linked_node_ids:
                warnings.append(ValidationIssue(
                    node_id=node.id,
                    message=f"Unused Resource: Security Group '{node.data.name}' is not attached to any instance."
                ))
                
        if node.type == "aws_s3_bucket":
            warnings.append(ValidationIssue(
                node_id=node.id,
                message=f"Best Practice: S3 Bucket '{node.data.name}' lacks explicit server-side encryption."
            ))
            
        if node.type == "aws_instance":
            if not node.data.properties.get("instance_type"):
                errors.append(ValidationIssue(
                    node_id=node.id,
                    message=f"Missing Configuration: EC2 Instance '{node.data.name}' is missing an 'instance_type'."
                ))
                
    return errors, warnings

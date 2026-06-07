from models import GraphData, Node, Edge

def generate_terraform(graph: GraphData) -> str:
    tf_lines = []
    
    has_aws = any(n.type.startswith("aws_") for n in graph.nodes)
    has_gcp = any(n.type.startswith("google_") for n in graph.nodes)
    
    if has_aws:
        tf_lines.append('provider "aws" {')
        tf_lines.append('  region = "us-east-1"')
        tf_lines.append('}')
        tf_lines.append('')
        
    if has_gcp:
        tf_lines.append('provider "google" {')
        tf_lines.append('  project = "my-gcp-project"')
        tf_lines.append('  region  = "us-central1"')
        tf_lines.append('}')
        tf_lines.append('')
    
    resource_refs = {}
    for node in graph.nodes:
        safe_name = node.data.name.replace("-", "_").replace(" ", "_")
        resource_refs[node.id] = f"{node.type}.{safe_name}"

    for node in graph.nodes:
        safe_name = node.data.name.replace("-", "_").replace(" ", "_")
        
        tf_lines.append(f'resource "{node.type}" "{safe_name}" {{')
        
        for key, value in node.data.properties.items():
            if isinstance(value, str):
                tf_lines.append(f'  {key} = "{value}"')
            elif isinstance(value, list):
                if len(value) > 0 and isinstance(value[0], dict):
                    for block in value:
                        tf_lines.append(f'  {key} {{')
                        for b_key, b_val in block.items():
                            if isinstance(b_val, list):
                                b_list_str = '", "'.join(str(i) for i in b_val)
                                tf_lines.append(f'    {b_key} = ["{b_list_str}"]')
                            else:
                                if isinstance(b_val, str):
                                    tf_lines.append(f'    {b_key} = "{b_val}"')
                                else:
                                    tf_lines.append(f'    {b_key} = {b_val}')
                        tf_lines.append('  }')
                else:
                    list_str = '", "'.join(str(i) for i in value)
                    tf_lines.append(f'  {key} = ["{list_str}"]')
            else:
                tf_lines.append(f'  {key} = {value}')
                
        for edge in graph.edges:
            other_node_id = None
            if edge.source == node.id:
                other_node_id = edge.target
            elif edge.target == node.id:
                other_node_id = edge.source

            if not other_node_id:
                continue

            other_node = next((n for n in graph.nodes if n.id == other_node_id), None)
            if not other_node:
                continue

            other_ref = resource_refs.get(other_node.id)
            
            if node.type == "aws_subnet" and other_node.type == "aws_vpc":
                tf_lines.append(f'  vpc_id = {other_ref}.id')
            elif node.type == "aws_security_group" and other_node.type == "aws_vpc":
                tf_lines.append(f'  vpc_id = {other_ref}.id')
            elif node.type == "aws_instance":
                if other_node.type == "aws_subnet":
                    tf_lines.append(f'  subnet_id = {other_ref}.id')
                elif other_node.type == "aws_security_group":
                    tf_lines.append(f'  vpc_security_group_ids = [{other_ref}.id]')
            elif node.type == "aws_db_instance" and other_node.type == "aws_security_group":
                tf_lines.append(f'  vpc_security_group_ids = [{other_ref}.id]')

            if node.type == "google_compute_subnetwork" and other_node.type == "google_compute_network":
                tf_lines.append(f'  network = {other_ref}.id')
            elif node.type == "google_compute_firewall" and other_node.type == "google_compute_network":
                tf_lines.append(f'  network = {other_ref}.id')

        if node.type in ["google_compute_subnetwork", "google_compute_firewall"]:
            has_network = any(line.strip().startswith("network =") for line in tf_lines)
            if not has_network:
                any_vpc = next((n for n in graph.nodes if n.type == "google_compute_network"), None)
                if any_vpc:
                    tf_lines.append(f'  network = {resource_refs[any_vpc.id]}.id')
                elif node.type == "google_compute_firewall":
                    tf_lines.append('  network = "default"')

        if node.type == "google_compute_instance":
            connected_subnets = [
                resource_refs[n.id] for e in graph.edges 
                for n in graph.nodes 
                if (e.source == node.id and e.target == n.id) or (e.target == node.id and e.source == n.id)
                if n.type == "google_compute_subnetwork"
            ]
            connected_networks = [
                resource_refs[n.id] for e in graph.edges 
                for n in graph.nodes 
                if (e.source == node.id and e.target == n.id) or (e.target == node.id and e.source == n.id)
                if n.type == "google_compute_network"
            ]
            
            if not connected_subnets:
                any_subnet = next((n for n in graph.nodes if n.type == "google_compute_subnetwork"), None)
                if any_subnet:
                    connected_subnets = [resource_refs[any_subnet.id]]
            
            tf_lines.append('  network_interface {')
            if connected_subnets:
                tf_lines.append(f'    subnetwork = {connected_subnets[0]}.id')
            elif connected_networks:
                tf_lines.append(f'    network = {connected_networks[0]}.id')
            else:
                tf_lines.append('    network = "default"')
            tf_lines.append('    access_config {}')
            tf_lines.append('  }')
            
            tf_lines.append('  boot_disk {')
            tf_lines.append('    initialize_params {')
            tf_lines.append(f'      image = "{node.data.properties.get("image", "debian-11")}"')
            tf_lines.append('    }')
            tf_lines.append('  }')
            
            tf_lines = [line for line in tf_lines if not line.startswith('  image =')]
            
        if node.type == "google_compute_network" and "auto_create_subnetworks" not in node.data.properties:
            tf_lines.append('  auto_create_subnetworks = false')

        tf_lines.append('}')
        tf_lines.append('')
        
    return "\n".join(tf_lines)

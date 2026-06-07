from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import GraphData, GenerationResponse
from generator import generate_terraform
from validator import validate_graph

app = FastAPI(
    title="FormForge Backend API",
    description="Backend for FormForge Visual IaC platform, generating and validating Terraform code.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/generate", response_model=GenerationResponse)
async def generate_and_validate(graph: GraphData):
    errors, warnings = validate_graph(graph)
    
    tf_code = generate_terraform(graph)
    
    return GenerationResponse(
        terraform_code=tf_code,
        warnings=warnings,
        errors=errors
    )

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

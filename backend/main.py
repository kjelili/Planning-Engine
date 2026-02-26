"""
Planning Probability Engine - FastAPI Backend
Main application entry point
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

app = FastAPI(
    title="Planning Probability Engine API",
    description="AI-powered planning approval prediction API",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class SiteLocation(BaseModel):
    latitude: float
    longitude: float
    address: Optional[str] = None

class ProposalParameters(BaseModel):
    development_type: str  # "extension", "new_build", "change_of_use"
    height: float  # meters
    storeys: int
    footprint_increase: float  # percentage
    conservation_area: bool = False
    listed_status: bool = False

class PredictionRequest(BaseModel):
    site: SiteLocation
    proposal: ProposalParameters

class ExplainabilityFactor(BaseModel):
    factor: str
    impact: float  # percentage impact
    description: str
    type: str  # "positive" or "negative"

class PrecedentCase(BaseModel):
    case_id: str
    address: str
    development_type: str
    outcome: str  # "approved" or "refused"
    approval_date: Optional[str] = None
    similarity_score: float
    officer_reasoning: Optional[str] = None
    appeal_outcome: Optional[str] = None

class PredictionResponse(BaseModel):
    approval_probability: float
    confidence: float
    explainability_factors: List[ExplainabilityFactor]
    risk_flags: List[str]
    precedents: List[PrecedentCase]
    based_on_cases: int
    policy_conflicts: List[str]

class ScenarioComparison(BaseModel):
    scenario_name: str
    parameters: ProposalParameters
    approval_probability: float
    key_factors: List[str]

# Mock data generator (will be replaced with real ML model)
def generate_mock_prediction(request: PredictionRequest) -> PredictionResponse:
    """Generate mock prediction with realistic explainability factors"""
    
    # Base probability calculation (simplified)
    base_prob = 0.5
    
    # Adjust based on development type
    if request.proposal.development_type == "extension":
        base_prob += 0.15
    elif request.proposal.development_type == "new_build":
        base_prob -= 0.1
    
    # Adjust based on height/storeys
    if request.proposal.storeys <= 2:
        base_prob += 0.1
    elif request.proposal.storeys >= 4:
        base_prob -= 0.15
    
    # Adjust based on conservation area
    if request.proposal.conservation_area:
        base_prob -= 0.2
    
    # Adjust based on footprint increase
    if request.proposal.footprint_increase > 50:
        base_prob -= 0.1
    
    # Clamp between 0 and 1
    approval_prob = max(0.1, min(0.95, base_prob))
    
    # Generate explainability factors
    factors = []
    
    if request.proposal.storeys <= 2:
        factors.append(ExplainabilityFactor(
            factor="Low-rise development",
            impact=12.0,
            description="Similar 2-storey developments approved nearby",
            type="positive"
        ))
    
    if request.proposal.conservation_area:
        factors.append(ExplainabilityFactor(
            factor="Conservation Area",
            impact=-18.0,
            description="Conservation Area context requires careful design consideration",
            type="negative"
        ))
    
    if request.proposal.development_type == "extension":
        factors.append(ExplainabilityFactor(
            factor="Extension type",
            impact=8.0,
            description="Rear extensions generally have higher approval rates",
            type="positive"
        ))
    
    if request.proposal.footprint_increase > 50:
        factors.append(ExplainabilityFactor(
            factor="Large footprint increase",
            impact=-10.0,
            description="Significant footprint increases may trigger overdevelopment concerns",
            type="negative"
        ))
    
    # Risk flags
    risk_flags = []
    if approval_prob < 0.4:
        risk_flags.append("High risk of refusal - consider design modifications")
    if request.proposal.conservation_area and request.proposal.storeys > 2:
        risk_flags.append("Multi-storey development in conservation area requires heritage assessment")
    if request.proposal.footprint_increase > 75:
        risk_flags.append("Very large footprint increase may impact neighbour amenity")
    
    # Policy conflicts
    policy_conflicts = []
    if request.proposal.storeys > 3:
        policy_conflicts.append("Local Plan Policy DM12 - Height restrictions")
    if request.proposal.conservation_area:
        policy_conflicts.append("Conservation Area guidelines - Design compatibility")
    
    # Mock precedents
    precedents = [
        PrecedentCase(
            case_id="APP-2023-001",
            address="123 Nearby Street",
            development_type=request.proposal.development_type,
            outcome="approved",
            approval_date="2023-06-15",
            similarity_score=0.85,
            officer_reasoning="Proposal is consistent with local character and policy"
        ),
        PrecedentCase(
            case_id="APP-2023-045",
            address="456 Similar Road",
            development_type=request.proposal.development_type,
            outcome="refused",
            approval_date="2023-08-20",
            similarity_score=0.72,
            officer_reasoning="Overdevelopment concerns and impact on neighbour amenity"
        )
    ]
    
    return PredictionResponse(
        approval_probability=round(approval_prob * 100, 1),
        confidence=85.0,
        explainability_factors=factors,
        risk_flags=risk_flags,
        precedents=precedents,
        based_on_cases=214,
        policy_conflicts=policy_conflicts
    )

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Planning Probability Engine API",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/api/predict", response_model=PredictionResponse)
async def predict_approval(request: PredictionRequest):
    """
    Predict planning approval probability for a given site and proposal
    """
    try:
        # Validate inputs
        if request.proposal.height < 0 or request.proposal.height > 100:
            raise HTTPException(status_code=400, detail="Height must be between 0 and 100 meters")
        
        if request.proposal.storeys < 1 or request.proposal.storeys > 10:
            raise HTTPException(status_code=400, detail="Storeys must be between 1 and 10")
        
        if request.proposal.footprint_increase < 0 or request.proposal.footprint_increase > 200:
            raise HTTPException(status_code=400, detail="Footprint increase must be between 0 and 200%")
        
        # Generate prediction (mock for now)
        prediction = generate_mock_prediction(request)
        
        return prediction
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.post("/api/scenario")
async def compare_scenarios(
    site: SiteLocation,
    scenarios: List[ProposalParameters]
):
    """
    Compare multiple scenarios for the same site
    """
    try:
        comparisons = []
        
        for i, scenario in enumerate(scenarios):
            request = PredictionRequest(site=site, proposal=scenario)
            prediction = generate_mock_prediction(request)
            
            key_factors = [
                f.factor for f in prediction.explainability_factors[:3]
            ]
            
            comparisons.append(ScenarioComparison(
                scenario_name=f"Option {chr(65 + i)}",  # A, B, C, etc.
                parameters=scenario,
                approval_probability=prediction.approval_probability,
                key_factors=key_factors
            ))
        
        return {"comparisons": comparisons}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Scenario comparison error: {str(e)}")

@app.get("/api/precedents")
async def get_precedents(
    latitude: float,
    longitude: float,
    development_type: str,
    radius_meters: int = 500
):
    """
    Get comparable precedent cases near a location
    """
    try:
        # Mock precedents (will be replaced with database query)
        precedents = [
            PrecedentCase(
                case_id="APP-2023-001",
                address="123 Nearby Street",
                development_type=development_type,
                outcome="approved",
                approval_date="2023-06-15",
                similarity_score=0.92,
                officer_reasoning="Proposal is consistent with local character",
                appeal_outcome=None
            ),
            PrecedentCase(
                case_id="APP-2023-045",
                address="456 Similar Road",
                development_type=development_type,
                outcome="refused",
                approval_date="2023-08-20",
                similarity_score=0.78,
                officer_reasoning="Overdevelopment concerns",
                appeal_outcome="Appeal dismissed"
            ),
            PrecedentCase(
                case_id="APP-2022-089",
                address="789 Close Avenue",
                development_type=development_type,
                outcome="approved",
                approval_date="2022-11-10",
                similarity_score=0.85,
                officer_reasoning="Design respects local context",
                appeal_outcome=None
            )
        ]
        
        return {"precedents": precedents, "radius_meters": radius_meters}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Precedent lookup error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

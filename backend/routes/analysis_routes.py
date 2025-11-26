from fastapi import APIRouter
from vertex_ai_client import generate_recommendations

router = APIRouter()

@router.get("/run")
def run_analysis():
    # In a real app, this would fetch from Snowflake and then call Vertex
    # For demo, we mock the input data structure
    mock_data = {
        "total_credits": 1500,
        "warehouses": {"COMPUTE_WH": 1200, "ETL_WH": 300},
        "query_count": 50000
    }
    result = generate_recommendations(mock_data)
    return result

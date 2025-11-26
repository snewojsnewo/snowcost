import vertexai
from vertexai.generative_models import GenerativeModel, Part
import json
import os

def init_vertex():
    # Initialize Vertex AI
    vertexai.init(project=os.getenv("GCP_PROJECT"), location=os.getenv("GCP_LOCATION"))

def generate_recommendations(cost_summary: dict) -> dict:
    """
    Feeds cost summary into Gemini 3.5 Pro to generate actionable insights.
    """
    init_vertex()
    model = GenerativeModel("gemini-3.5-pro")
    
    prompt = f"""
    You are a Snowflake Optimization Expert. Analyze this cost summary:
    {json.dumps(cost_summary, indent=2)}

    Identify:
    1. Top cost drivers
    2. Warehouse inefficiencies (idle time vs active time)
    3. Dynamic table waste
    4. Optimization recommendations
    5. Forecast for next month

    Return JSON matching this schema:
    {{
      "recommendations": [{{ "category": "...", "severity": "...", "description": "...", "savings": "..." }}],
      "forecast": {{ "next_month_cost": 123.45 }}
    }}
    """
    
    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        return json.loads(response.text)
    except Exception as e:
        print(f"Vertex AI Error: {e}")
        return {"error": str(e), "recommendations": []}

from fastapi import APIRouter, UploadFile, File
import pandas as pd
import io

router = APIRouter()

@router.post("/query_history")
async def upload_query_history(file: UploadFile = File(...)):
    content = await file.read()
    df = pd.read_csv(io.BytesIO(content))
    return {"status": "success", "rows_processed": len(df)}

@router.post("/warehouse_history")
async def upload_warehouse_history(file: UploadFile = File(...)):
    content = await file.read()
    # Process warehouse logic here
    return {"status": "success", "message": "Warehouse data received"}

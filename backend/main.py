from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
from dotenv import load_dotenv
import logging

# Import custom modules
from detection import detect_defects
from llm_service import generate_report

# Load environment variables
load_dotenv()

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="BharatNexus API",
    description="AI-powered construction inspection system",
    version="1.0.0"
)

# CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok", "message": "BharatNexus API is running"}

@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    """
    Analyze uploaded construction site image
    - Detects defects/issues
    - Generates compliance report using LLM
    """
    try:
        # Validate file type
        if not image.content_type or not image.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Uploaded file must be an image")
        
        # Read image file
        file_content = await image.read()
        
        # Validate image
        try:
            img = Image.open(io.BytesIO(file_content))
            img.verify()  # Verify it's a valid image
        except Exception as e:
            logger.error(f"Invalid image: {str(e)}")
            raise HTTPException(status_code=400, detail="Invalid image file")
        
        # Detect defects (mock detection)
        detected_issue = detect_defects()
        logger.info(f"Detected issue: {detected_issue}")
        
        # Generate compliance report using LLM
        report = await generate_report(detected_issue)
        logger.info(f"Generated report: {report}")
        
        return report
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error analyzing image: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error during image analysis")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

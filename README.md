# BharatNexus - AI Construction Inspection System

A full-stack web application for AI-powered construction site image analysis and compliance reporting against Indian Standards.

## Features

- 📸 **Image Upload**: Upload construction site images
- 🤖 **Defect Detection**: AI-powered detection of construction defects
- 📋 **Compliance Analysis**: LLM-based analysis against Indian Standards
- 🎨 **Modern UI**: Clean, responsive design with real-time feedback
- 🚀 **Production Ready**: Containerized, deployment-ready architecture

## Tech Stack

**Frontend:**
- Next.js 16 with TypeScript
- Tailwind CSS for styling
- React 18 with modern hooks

**Backend:**
- FastAPI (Python)
- Google Generative AI (Gemini) for LLM
- PIL for image processing
- CORS middleware for frontend integration

**Deployment:**
- Frontend: Vercel
- Backend: Render
- Containerized with Docker

## Local Development

### Prerequisites

- Node.js 18+
- Python 3.9+
- pip
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   ```bash
   cp .env .env.local
   # Edit .env.local and add your GEMINI_API_KEY
   ```

5. Run backend:
   ```bash
   uvicorn main:app --reload
   ```

   Backend will be available at `http://localhost:8000`
   API docs available at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

   Frontend will be available at `http://localhost:3000`

### Using Docker Compose (Optional)

```bash
docker-compose up
```

This will start both backend and frontend services.

## API Endpoints

### POST `/analyze`

Analyzes a construction site image and returns compliance report.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Parameter: `image` (file)

**Response:**
```json
{
  "issue": "Crack in concrete beam",
  "risk": "High",
  "violation": "IS 456",
  "recommendation": "Immediate repair required"
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "BharatNexus API is running"
}
```

## Project Structure

```
bharatnexus/
├── frontend/                 # Next.js application
│   ├── app/                 # Next.js app directory
│   │   ├── page.tsx         # Main page
│   │   ├── layout.tsx       # Root layout
│   │   └── globals.css      # Global styles
│   ├── components/          # Reusable components
│   │   ├── ImageUpload.tsx
│   │   ├── AnalyzeButton.tsx
│   │   └── ReportCard.tsx
│   ├── lib/                 # Utilities
│   ├── package.json
│   └── tsconfig.json
├── backend/                 # FastAPI application
│   ├── main.py             # FastAPI app
│   ├── detection.py        # Defect detection logic
│   ├── llm_service.py      # LLM integration
│   ├── requirements.txt
│   ├── .env
│   └── Dockerfile
├── docker-compose.yml       # Local development
└── .gitignore
```

## Environment Variables

### Backend (.env)
```
GEMINI_API_KEY=your_api_key_here
```

### Frontend (.env.local)
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

## Deployment

### Backend (Render)

1. Push repository to GitHub
2. Connect to Render dashboard
3. Create new Web Service from GitHub
4. Set runtime to Python 3.11
5. Set build command: `pip install -r requirements.txt`
6. Set start command: `uvicorn main:app --host 0.0.0.0 --port 8000`
7. Add environment variable: `GEMINI_API_KEY`

### Frontend (Vercel)

1. Import project from GitHub
2. Set environment variable: `NEXT_PUBLIC_BACKEND_URL=<your-render-backend-url>`
3. Deploy

## Features & Workflow

1. **Upload Image**: User uploads a construction site image
2. **Preview**: Image preview displayed in real-time
3. **Analyze**: Click "Analyze" button to start detection
4. **Processing**: Loading state shows "Analyzing..."
5. **Results**: Compliance report displayed with:
   - Detected issue
   - Risk level (color-coded: Red=High, Yellow=Medium, Green=Low)
   - Indian Standard violation code
   - Recommended action

## Risk Levels & Color Coding

- 🔴 **High Risk** (Red): Immediate action required
- 🟡 **Medium Risk** (Yellow): Plan corrective measures
- 🟢 **Low Risk** (Green): Monitor and schedule inspection

## Limitations & Future Enhancements

- Current defect detection is mock/predefined pool (for MVP)
- Future: Integrate real YOLO or computer vision model
- Future: Image bounding box visualization
- Future: Report history and persistence
- Future: User authentication and role-based access
- Future: Batch image processing
- Future: Integration with construction management systems

## Error Handling

- Invalid image format: User-friendly error message
- Image size exceeds 5MB: Validation at frontend
- API failures: Graceful error handling with fallback
- Missing API key: Falls back to mock responses

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or contributions, please create an issue or submit a pull request.

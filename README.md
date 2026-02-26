# Planning Probability Engine (PPE)

An AI-powered decision-support platform that predicts the likelihood of planning approval for proposed developments by analyzing historical planning outcomes, local policies, and contextual constraints.

## Features

- 🗺️ Map-based site selection with Mapbox
- 📊 Approval probability prediction with explainability
- 🔍 Precedent case comparison (approved/refused)
- ⚠️ Risk flagging and policy conflict detection
- 🔄 Scenario testing ("what-if" comparisons)
- 💡 Pre-application strategy recommendations

## Tech Stack

- **Frontend**: React + Mapbox GL JS
- **Backend**: FastAPI (Python)
- **AI/ML**: XGBoost/LightGBM for probability prediction
- **Database**: PostGIS (spatial data)
- **Vector Search**: FAISS/Chroma for precedent similarity

## Project Structure

```
Planning Engine/
├── backend/          # FastAPI backend
├── frontend/         # React frontend
├── docs/            # Documentation
└── README.md
```

## Getting Started

See [SETUP.md](SETUP.md) for detailed setup instructions.

### Quick Start

**Backend:**
```bash
cd backend
pip install -r requirements-minimal.txt
python -m uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
# Create .env file with REACT_APP_MAPBOX_TOKEN=your_token
npm start
```

## Documentation

- **[SETUP.md](SETUP.md)** - Complete setup and installation guide
- **[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)** - Step-by-step development process
- **[docs/BUILD_VERIFICATION.md](docs/BUILD_VERIFICATION.md)** - Build verification and testing

## Features Implemented

✅ Map-based site selection with Mapbox  
✅ Proposal parameter input (type, height, storeys, footprint)  
✅ Approval probability prediction with explainability  
✅ Risk flagging and policy conflict detection  
✅ Precedent case comparison (approved/refused)  
✅ Scenario testing ("what-if" comparisons)  
✅ Modern, sleek UI/UX with dark theme  
✅ Responsive design for all screen sizes  

## Current Status

The application is **fully built** with all core features implemented. The backend uses mock data for predictions, which can be replaced with real ML models in production.

**Ready for:**
- Local development and testing
- Integration with real ML models
- Database integration for precedent cases
- Production deployment

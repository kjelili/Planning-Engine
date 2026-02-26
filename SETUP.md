# Setup Instructions

## Prerequisites

- Python 3.8+ (tested with Python 3.13)
- Node.js 16+ and npm
- Mapbox access token (free tier available at https://mapbox.com)

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements-minimal.txt
```

For full ML capabilities (optional, for future use):
```bash
pip install -r requirements.txt
```

3. Start the backend server:
```bash
# Windows
start.bat

# Linux/Mac
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install npm dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```
REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here
```

Get your free Mapbox token at: https://account.mapbox.com/access-tokens/

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Testing the Application

1. Start the backend server first (port 8000)
2. Start the frontend server (port 3000)
3. Open http://localhost:3000 in your browser
4. Click on the map to select a site
5. Fill in the proposal parameters
6. Click "Get Prediction" to see the results
7. Use "Scenario Testing" to compare different options

## Troubleshooting

### Backend Issues
- Ensure Python 3.8+ is installed
- Check that port 8000 is not in use
- Verify all dependencies are installed

### Frontend Issues
- Ensure Node.js 16+ is installed
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check that port 3000 is not in use
- Verify Mapbox token is set in `.env` file

### Map Not Loading
- Verify Mapbox token is correct
- Check browser console for errors
- Ensure token has proper permissions

## Project Structure

```
Planning Engine/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Full dependencies
│   └── requirements-minimal.txt  # Minimal dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   └── package.json         # npm dependencies
├── docs/
│   └── DEVELOPMENT.md       # Development process
└── README.md                # Project overview
```

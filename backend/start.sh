#!/bin/bash
echo "Starting Planning Probability Engine Backend..."
echo ""
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Quickstart: CORS Configuration for Login & Signup

## Overview
This guide explains how to implement the permanent CORS fix for login and signup endpoints in the FastAPI backend.

## Prerequisites
- FastAPI application running on port 8000
- Frontend applications running on ports 3000 and 3001
- Access to backend/main.py file

## Steps to Apply CORS Fix

1. **Open backend/main.py file**
2. **Import CORSMiddleware**:
   ```python
   from fastapi.middleware.cors import CORSMiddleware
   ```

3. **Add CORS middleware configuration immediately after app initialization**:
   ```python
   app = FastAPI()

   # Add CORS middleware
   app.add_middleware(
       CORSMiddleware,
       allow_origins=[
           "http://localhost:3000",
           "http://localhost:3001",
           "http://127.0.0.1:3000",
           "http://127.0.0.1:3001"
       ],
       allow_credentials=True,
       allow_methods=["*"],
       allow_headers=["*"],
   )
   ```

4. **Ensure this is placed before any router inclusion**

5. **Restart the backend server**

## Verification
- Start backend server
- Make login/signup requests from frontend
- Confirm no CORS errors appear in browser console
- Check OPTIONS preflight requests return proper CORS headers
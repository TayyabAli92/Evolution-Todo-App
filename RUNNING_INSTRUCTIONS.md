# Running the Todo App

Follow these steps to run the Todo application locally:

## Prerequisites

- Python 3.10+
- Node.js 18+
- pip (Python package manager)
- npm or yarn (Node.js package manager)

## Step 1: Set up the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment (recommended):
   ```bash
   # On Windows
   python -m venv .venv
   .venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Make sure your `.env` file has the correct configuration:
   ```
   DATABASE_URL='postgresql://neondb_owner:npg_oI3Angr5sOMZ@ep-delicate-haze-ah8dij3i-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
   BETTER_AUTH_SECRET="Am8Ycg@FL-7zcK&M(#B%Ta1dP>t4.H{^"
   BETTER_AUTH_BASE_URL=http://localhost:8000
   BETTER_AUTH_PUBLIC_URL=http://localhost:8000
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   BACKEND_API_URL=http://localhost:8000
   ```

5. Start the backend server:
   ```bash
   # On Windows
   python -m uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload

   # Alternative on Windows
   python start_server.py

   # Or using the batch script
   run_backend.bat
   ```

## Step 2: Set up the Frontend

1. Open a new terminal/command prompt and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Make sure your `.env.local` file has the correct configuration:
   ```
   BACKEND_API_URL=http://localhost:8000
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## Step 3: Access the Application

- Backend API: http://localhost:8000
- Frontend App: http://localhost:3000
- Backend Health Check: http://localhost:8000/health

## Troubleshooting

### Common Issues:

1. **CORS Error**: Make sure both servers are running and the backend allows the frontend origin.
2. **Connection Refused**: Verify that the backend is running on port 8000.
3. **Database Connection**: Ensure your DATABASE_URL in the .env file is correct.

### Quick Start (Windows):
Run the `start_dev.bat` script to start both servers simultaneously:
```bash
start_dev.bat
```

### Environment Variables:

Make sure these environment variables are set in your `.env` file:

- `DATABASE_URL`: Your database connection string
- `BETTER_AUTH_SECRET`: Secret for authentication
- `BACKEND_API_URL`: URL where the backend is accessible (usually http://localhost:8000)
- `NEXT_PUBLIC_API_BASE_URL`: URL for frontend to reach backend

## Docker Option (Alternative)

If you prefer using Docker:

1. Make sure Docker and Docker Compose are installed
2. Run the entire stack:
   ```bash
   docker-compose up --build
   ```

This will start all services (backend, frontend, database) automatically.
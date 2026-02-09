# Setup Guide: Hackathon Todo API

## Prerequisites

Before starting the setup, ensure you have the following:

- Python 3.10+ installed
- pip package manager
- Git (for version control)
- Neon PostgreSQL account with database created
- Access to the internet for installing packages

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd hackathon-todo
cd backend
```

### 2. Create Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

1. Copy the environment template:
```bash
cp .env.example .env
```

2. Update the `.env` file with your specific configurations:
   - Update `DATABASE_URL` with your Neon PostgreSQL connection string
   - Generate and set a strong `SECRET_KEY` for production environments
   - Adjust `ACCESS_TOKEN_EXPIRE_MINUTES` if needed

Example `.env` file:
```
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database?sslmode=require

# JWT Configuration
SECRET_KEY=your-super-secret-and-long-random-string-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 5. Database Setup

The application will automatically create all required database tables on startup. Ensure your Neon PostgreSQL database is accessible with the credentials provided in the `.env` file.

### 6. Running the Application

#### Development Mode

```bash
# Start the development server with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The application will be available at:
- API Root: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- Health Check: http://localhost:8000/health

#### Production Mode

```bash
# Run with multiple workers (recommended for production)
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

### 7. Verify Installation

1. Check that the server is running by visiting http://localhost:8000
2. Verify database connection by checking the console output for "Database tables created successfully!"
3. Test the health endpoint at http://localhost:8000/health

## Environment Variables Table

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| DATABASE_URL | Neon PostgreSQL connection string with SSL enabled | Yes | - |
| SECRET_KEY | JWT signing secret key | Yes | - |
| ALGORITHM | JWT algorithm (HS256 recommended) | No | HS256 |
| ACCESS_TOKEN_EXPIRE_MINUTES | JWT token expiration time | No | 30 |

## Troubleshooting

### Common Issues

#### Issue: Cannot connect to database
**Symptoms**: `connection to server at "..." failed`
**Solution**:
1. Verify your Neon database URL is correct in `.env`
2. Check that your IP is whitelisted in the Neon dashboard
3. Ensure SSL mode is properly configured in the connection string

#### Issue: Module not found
**Symptoms**: `ModuleNotFoundError: No module named 'fastapi'`
**Solution**: Run `pip install -r requirements.txt` to install all dependencies

#### Issue: Authentication not working
**Symptoms**: `401 Unauthorized` errors
**Solution**:
1. Ensure the JWT token is sent in the Authorization header as `Bearer <token>`
2. Verify that the SECRET_KEY in `.env` matches the one used to generate the token
3. Check that the token hasn't expired (default 30 minutes)

#### Issue: Tables not created
**Symptoms**: `relation "users" does not exist`
**Solution**:
1. Restart the application to trigger table creation
2. Verify Neon database permissions
3. Check that the database connection string is correct

## Production Deployment Tips

1. **Generate a Strong Secret Key**:
```python
import secrets
print(secrets.token_hex(32))
```

2. **Update CORS Settings**:
In `app/main.py`, replace `allow_origins=["*"]` with your production domains:
```python
allow_origins=["https://yourdomain.com", "https://www.yourdomain.com"]
```

3. **Disable Echo Mode**:
In `app/database/database.py`, set `echo=False` for production to avoid exposing sensitive information.

4. **Use Production Server**:
For production deployments, use multiple workers:
```bash
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

5. **Enable HTTPS**:
Use a reverse proxy (like Nginx) with SSL certificates to encrypt traffic.
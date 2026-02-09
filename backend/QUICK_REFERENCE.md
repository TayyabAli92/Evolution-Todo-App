# Quick Reference: Hackathon Todo API

## Quick Start (3 Steps)

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Update .env with your Neon database credentials
   ```

3. **Start the application**:
   ```bash
   uvicorn app.main:app --reload
   ```

## Common Commands

### Development
```bash
# Start with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# View logs
uvicorn app.main:app --reload --log-level debug

# Run on different port
uvicorn app.main:app --reload --port 3000
```

### Production
```bash
# Generate secret key
python -c "import secrets; print(secrets.token_hex(32))"

# Run with multiple workers
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4

# Run with process manager
pm2 start "uvicorn app.main:app --host 0.0.0.0 --port 8000"
```

### Testing
```bash
# Run the test suite
python test_api.py

# Test with cURL
curl -X GET "http://localhost:8000/health"
```

## API Quick Examples (cURL)

### Authentication
```bash
# Register new user
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "securepassword123"}'

# Login to get token
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "securepassword123"}'

# Get current user info
curl -X GET "http://localhost:8000/auth/me" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Task Management
```bash
# Create a task
curl -X POST "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Sample task", "description": "A sample task", "priority": "High"}'

# Get all tasks
curl -X GET "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Update a task
curl -X PUT "http://localhost:8000/tasks/1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated task", "completed": true}'

# Toggle task completion
curl -X PATCH "http://localhost:8000/tasks/1/toggle" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Delete a task
curl -X DELETE "http://localhost:8000/tasks/1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| DATABASE_URL | Neon PostgreSQL connection | `postgresql://user:pass@host:port/db?sslmode=require` |
| SECRET_KEY | JWT signing key | `your-very-long-secret-key-here` |
| ALGORITHM | JWT algorithm | `HS256` |
| ACCESS_TOKEN_EXPIRE_MINUTES | Token expiration time | `30` |

## Troubleshooting Quick Tips

### Common Issues

**Issue**: Cannot connect to database
- Check Neon database URL in `.env`
- Verify SSL mode is enabled in connection string
- Ensure IP is whitelisted in Neon dashboard

**Issue**: 401 Unauthorized errors
- Verify JWT token format: `Authorization: Bearer <token>`
- Check if token has expired (default 30 minutes)
- Ensure SECRET_KEY matches in `.env` and token generation

**Issue**: Module not found errors
- Run `pip install -r requirements.txt`
- Check virtual environment is activated

**Issue**: Tables not created
- Restart application to trigger `init_db()` call
- Verify database permissions
- Check connection string validity

### Quick Fixes

**Reset environment**:
```bash
rm .env
cp .env.example .env
# Update with new credentials
```

**Clear cache**:
```bash
rm -rf __pycache__/
find . -type d -name "__pycache__" -delete
```

**Check dependencies**:
```bash
pip list | grep -E "fastapi|uvicorn|sqlmodel|pydantic"
```

## Essential Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/signup` | Register new user |
| POST | `/auth/login` | Authenticate user |
| GET | `/auth/me` | Get current user |
| POST | `/tasks/` | Create task |
| GET | `/tasks/` | Get all tasks |
| GET | `/tasks/{id}` | Get specific task |
| PUT | `/tasks/{id}` | Update task |
| PATCH | `/tasks/{id}/toggle` | Toggle completion |
| DELETE | `/tasks/{id}` | Delete task |
| GET | `/health` | Health check |
| GET | `/` | API info |

## Security Quick Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens with expiration
- ✅ User isolation enforced
- ✅ Input validation with Pydantic
- ✅ SQL injection prevention with SQLModel
- ✅ SSL connection to Neon database
- ✅ Secrets in environment variables
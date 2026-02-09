# Database Migrations Strategy

## Overview
This document describes the database migration strategy for the Hackathon Todo application using SQLModel and Alembic.

## Migration Commands

### Initial Setup
```bash
# Install alembic if not already installed
pip install alembic

# Initialize alembic in the project (run once)
alembic init alembic
```

### Generating Migrations
```bash
# Generate a new migration based on model changes
alembic revision --autogenerate -m "Description of changes"

# Generate an empty migration
alembic revision -m "Description of changes"
```

### Applying Migrations
```bash
# Apply all pending migrations
alembic upgrade head

# Apply specific number of migrations
alembic upgrade +1

# Downgrade migrations
alembic downgrade -1
alembic downgrade base  # Revert all migrations
```

## Configuration
The `alembic.ini` file should be configured to point to your database URL. In production, ensure that the database URL is properly configured via environment variables.

## Environment Configuration
Update your `alembic/env.py` file to include your SQLModel metadata:

```python
from backend.src.models import SQLModel
target_metadata = SQLModel.metadata
```

## Best Practices
- Always backup your database before running migrations in production
- Test migrations on a copy of production data before applying
- Keep migration files under version control
- Use descriptive names for migration files
- Review auto-generated migrations before applying them
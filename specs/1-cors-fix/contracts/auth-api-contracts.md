# API Contracts: Authentication Endpoints

## Overview
API contracts for authentication endpoints that require CORS configuration.

## Endpoints

### POST /api/v1/auth/login
**Purpose**: Authenticate user credentials and return authentication token

**Request**:
- Method: POST
- Path: /api/v1/auth/login
- Headers:
  - Content-Type: application/json
  - Origin: http://localhost:3000 (or other allowed origins)
- Body:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response**:
- Status: 200 OK
- Headers:
  - Access-Control-Allow-Origin: [origin that made the request]
  - Access-Control-Allow-Credentials: true
- Body:
```json
{
  "access_token": "string",
  "token_type": "bearer"
}
```

**CORS Requirements**:
- Must allow credentials
- Must allow requests from specified development origins
- Must handle preflight OPTIONS requests

### POST /api/v1/auth/register
**Purpose**: Register a new user account

**Request**:
- Method: POST
- Path: /api/v1/auth/register
- Headers:
  - Content-Type: application/json
  - Origin: http://localhost:3000 (or other allowed origins)
- Body:
```json
{
  "email": "string",
  "password": "string",
  "username": "string"
}
```

**Response**:
- Status: 200 OK or 201 Created
- Headers:
  - Access-Control-Allow-Origin: [origin that made the request]
  - Access-Control-Allow-Credentials: true
- Body:
```json
{
  "id": "string",
  "email": "string",
  "username": "string"
}
```

**CORS Requirements**:
- Must allow credentials
- Must allow requests from specified development origins
- Must handle preflight OPTIONS requests

### OPTIONS /api/v1/auth/login and /api/v1/auth/register
**Purpose**: Preflight request to check if cross-origin request is allowed

**Request**:
- Method: OPTIONS
- Headers:
  - Access-Control-Request-Method: POST
  - Access-Control-Request-Headers: content-type
  - Origin: http://localhost:3000 (or other allowed origins)

**Response**:
- Status: 200 OK
- Headers:
  - Access-Control-Allow-Origin: [origin that made the request]
  - Access-Control-Allow-Methods: POST, OPTIONS
  - Access-Control-Allow-Headers: content-type, authorization
  - Access-Control-Allow-Credentials: true
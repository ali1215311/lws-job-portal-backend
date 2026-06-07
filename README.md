# LWS Job Portal Backend

## Setup

1. Create PostgreSQL database
2. Run database/schema.sql
3. Create .env

DATABASE_URL=

PORT=5000

4. Install dependencies

pnpm install

5. Start server

pnpm dev

## Authentication

The API uses JWT (JSON Web Token) based authentication.

Upon successful registration or login, the server returns an access token that must be included in protected requests.

Header format:

Authorization: Bearer <token>

## Register User

Creates a new account for either a job seeker or a company user.

### Endpoint

```http
POST /api/auth/register
```

### Request Body

```json
{
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "job_seeker"
}
```

### Validation Rules

| Field    | Rules                                       |
| -------- | ------------------------------------------- |
| email    | Required, must be a valid email address     |
| password | Required, minimum 6 characters              |
| role     | Required, must be `job_seeker` or `company` |

### Successful Response

**Status Code:** `201 Created`

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "9c0d2e2c-f8cb-4b0f-95f5-9c9f6e6b6f41",
      "email": "john@example.com",
      "role": "job_seeker"
    },
    "token": "jwt_token_here"
  }
}
```

### Error Responses

#### Validation Error

**Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Required fields are missing",
  "errors": {
    "email": "Email is required"
  }
}
```

#### Invalid Email Format

**Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Invalid email format"
}
```

#### Invalid Role

**Status Code:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Role must be either 'job_seeker' or 'company'"
}
```

#### Duplicate Email

**Status Code:** `409 Conflict`

```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

### Registration Flow

```text
Validate Request
       ↓
Normalize Email
       ↓
Hash Password
       ↓
Create User
       ↓
Generate JWT
       ↓
Return User + Token
```

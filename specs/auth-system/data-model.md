# Data Model: Evolution Todo App Auth System

## Entity: User

### Attributes
- **id**
  - Type: UUID
  - Constraints: Primary Key, Auto-generated
  - Default: gen_random_uuid()
  - Description: Unique identifier for each user

- **email**
  - Type: String(255)
  - Constraints: Unique, Indexed, Not Null
  - Validation: Must be valid email format
  - Description: User's email address for login

- **hashed_password**
  - Type: String(255)
  - Constraints: Not Null
  - Encryption: bcrypt-hashed
  - Description: Securely hashed user password

- **is_active**
  - Type: Boolean
  - Default: True
  - Description: Indicates if user account is active/enabled

- **created_at**
  - Type: DateTime
  - Default: Current timestamp
  - Description: Timestamp of when user account was created

### Relationships
- No direct relationships defined in this entity
- Will be referenced by other entities requiring user ownership

### Validation Rules
1. **Email Format**: Must conform to RFC 5322 email standards
2. **Email Uniqueness**: No two users may have the same email address
3. **Password Security**: Raw password must be hashed using bcrypt before storage
4. **Account Status**: New accounts are active by default

### Indexes
- Primary Index: id (UUID)
- Unique Index: email
- Additional Index: created_at (for sorting/filtering)

## Entity: Authentication Session (Conceptual)

### Attributes
- **session_id**
  - Type: UUID
  - Constraints: Primary Key
  - Description: Unique identifier for authentication session

- **user_id**
  - Type: UUID
  - Constraints: Foreign Key to User.id
  - Description: Reference to authenticated user

- **expires_at**
  - Type: DateTime
  - Description: Expiration timestamp for session

- **created_at**
  - Type: DateTime
  - Default: Current timestamp
  - Description: Session creation timestamp

### Notes
- Actual session management may be handled by JWT tokens instead of database sessions
- This is conceptual and may not require a physical table depending on authentication approach
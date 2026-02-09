# Data Model for Authentication System

## User Entity
- **id**: int (Primary Key, Auto-generated)
- **username**: str (Unique, Max length: 100, Required)
- **email**: str (Unique, Max length: 255, Required)
- **password_hash**: str (Max length: 255, Required)
- **first_name**: str (Optional, Max length: 50)
- **last_name**: str (Optional, Max length: 50)
- **is_active**: bool (Default: True)
- **created_at**: datetime (Default: current timestamp)
- **updated_at**: datetime (Default: current timestamp)
- **role**: UserRole (Default: user)

## Relationships
- User → Todo (one-to-many)
- User → TodoItem (one-to-many)
- User → Category (one-to-many)

## Validation Rules
- Username: Must be unique, 1-100 characters
- Email: Must be unique, valid email format, 1-255 characters
- Password: Minimum 8 characters, maximum 128 characters
- First/Last name: Optional, maximum 50 characters each

## Token Models
- **AccessToken**: JWT with 30-minute expiry
- **RefreshToken**: JWT with 7-day expiry
- Both contain user identification claims (sub, user_id, email)

## State Transitions
- User Registration → Active (default)
- User Deactivation → Inactive
- Token Generation → Valid → Expired
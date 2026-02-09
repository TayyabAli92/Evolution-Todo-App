"""Initial user model for authentication

Revision ID: 001
Revises:
Create Date: 2026-01-19 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa
import sqlmodel
from sqlalchemy.dialects import postgresql

# revision identifiers
revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Create users table with UUID primary key
    # For SQLite, we'll use CHAR(36) to store UUIDs as strings
    from sqlalchemy.dialects import sqlite, postgresql

    # Determine the dialect being used
    from alembic import context
    import re

    # For SQLite
    op.create_table('user',
        sa.Column('id', sa.CHAR(36), primary_key=True, nullable=False),  # For UUID storage in SQLite
        sa.Column('email', sqlmodel.sql.sqltypes.AutoString(), nullable=False),
        sa.Column('first_name', sqlmodel.sql.sqltypes.AutoString(), nullable=True),
        sa.Column('last_name', sqlmodel.sql.sqltypes.AutoString(), nullable=True),
        sa.Column('hashed_password', sa.String(), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, default=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.PrimaryKeyConstraint('id')
    )

    # Create indexes
    op.create_index(op.f('ix_user_email'), 'user', ['email'], unique=True)


def downgrade() -> None:
    # Drop indexes
    op.drop_index(op.f('ix_user_email'), table_name='user')

    # Drop table
    op.drop_table('user')

    # Drop extension (if no other tables use it)
    # op.execute("DROP EXTENSION IF EXISTS \"uuid-ossp\"")
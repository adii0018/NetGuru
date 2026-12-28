"""Domain service layer separating business logic from FastAPI routes.

Structured so JSON data loaders can be replaced by Supabase PostgreSQL repositories
in future phases without modifying endpoint contracts.
"""

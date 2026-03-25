import asyncio
import sys
import os

# Add the current directory to sys.path so we can import from 'app'
sys.path.append(os.getcwd())

from app.database import engine, Base
# Import models to ensure they are registered with Base.metadata
from app.models import db_models

async def create_tables():
    print("Creating database tables...")
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("Tables created successfully!")
    except Exception as e:
        print(f"Error creating tables: {e}")
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(create_tables())

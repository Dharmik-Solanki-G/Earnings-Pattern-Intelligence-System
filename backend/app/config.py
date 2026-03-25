from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    nvidia_api_key: str = ""
    nvidia_base_url: str = "https://integrate.api.nvidia.com/v1"
    nvidia_llm_model: str = "nvidia/llama-3.1-nemotron-ultra-253b-v1"
    nvidia_embed_model: str = "nvidia/nv-embedqa-e5-v5"
    
    news_api_key: str = ""
    
    database_url: str = "postgresql+asyncpg://epsilon:epsilon_pass@localhost:5432/epsilon_db"
    redis_url: str = "redis://localhost:6379/0"
    redis_ttl_seconds: int = 3600
    
    cors_origins: list[str] = ["http://localhost:5173"]
    log_level: str = "INFO"
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()

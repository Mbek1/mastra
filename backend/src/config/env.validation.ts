type EnvironmentValues = Record<string, unknown>;

const ALLOWED_NODE_ENVS = new Set(["development", "test", "production"]);

export function validateEnvironment(
  config: EnvironmentValues,
): EnvironmentValues {
  const errors: string[] = [];

  const mongoUri =
    typeof config.MONGODB_URI === "string" ? config.MONGODB_URI.trim() : "";
  if (
    !mongoUri.startsWith("mongodb://") &&
    !mongoUri.startsWith("mongodb+srv://")
  ) {
    errors.push("MONGODB_URI must be a valid MongoDB connection URI");
  }

  const nodeEnv =
    typeof config.NODE_ENV === "string" ? config.NODE_ENV : "development";
  if (!ALLOWED_NODE_ENVS.has(nodeEnv)) {
    errors.push("NODE_ENV must be development, test, or production");
  }

  const port = Number(config.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push("PORT must be an integer between 1 and 65535");
  }

  const maxPoolSize = Number(config.MONGODB_MAX_POOL_SIZE ?? 10);
  if (
    !Number.isInteger(maxPoolSize) ||
    maxPoolSize < 1 ||
    maxPoolSize > 100
  ) {
    errors.push("MONGODB_MAX_POOL_SIZE must be an integer between 1 and 100");
  }

  const databaseName =
    typeof config.MONGODB_DB_NAME === "string" &&
    config.MONGODB_DB_NAME.trim().length > 0
      ? config.MONGODB_DB_NAME.trim()
      : "mastra";

  const corsOrigins =
    typeof config.CORS_ORIGINS === "string" && config.CORS_ORIGINS.trim()
      ? config.CORS_ORIGINS
      : "http://localhost:5173";

  if (errors.length > 0) {
    throw new Error("Environment validation failed: " + errors.join("; "));
  }

  return {
    ...config,
    NODE_ENV: nodeEnv,
    PORT: port,
    MONGODB_URI: mongoUri,
    MONGODB_DB_NAME: databaseName,
    MONGODB_MAX_POOL_SIZE: maxPoolSize,
    CORS_ORIGINS: corsOrigins,
  };
}
import dotenv from "dotenv";
dotenv.config();

type EnvType = {
  PORT: string;
  DB_URI: string;
};

const envVarsFn = (): EnvType => {
  const requiredEnVars: string[] = ["PORT", "DB_URI"];

  requiredEnVars.forEach((key: string) => {
    if (!process.env[key]) {
      throw new Error(`Missing required env variable: ${key}`);
    }
  });
  return {
    PORT: process.env.PORT as string,
    DB_URI: process.env.DB_URI as string,
  };
};

export const envVars = envVarsFn();

import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnVars = ["PORT", "DB_URI"];
    requiredEnVars.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`Missing required env variable: ${key}`);
        }
    });
    return {
        PORT: process.env.PORT,
        DB_URI: process.env.DB_URI,
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map
import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnVars = ["PORT"];
    requiredEnVars.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`Missing required env variable: ${key}`);
        }
    });
    return {
        PORT: process.env.PORT,
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map
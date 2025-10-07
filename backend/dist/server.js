import app from "./app.js";
import { envVars } from "./config/env.js";
let server;
const bootstrapt = async () => {
    server = app.listen(envVars.PORT, () => {
        console.log(`Example app listening on port ${envVars.PORT}`);
    });
};
bootstrapt();
//# sourceMappingURL=server.js.map
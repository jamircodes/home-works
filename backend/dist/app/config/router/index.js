import { Router } from "express";
const router = Router();
const routeList = [
//   {
//     path: "/user",
//     route: "UserRoute",
//   },
];
routeList.forEach((route) => {
    router.use(route.path, route.route);
});
export default router;
//# sourceMappingURL=index.js.map
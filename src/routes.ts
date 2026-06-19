import { Router } from "express";
import { accessControlMiddleware } from "./middlewares/access-control-middleware";
import ok from "./routes/ok";
import bomdia from "./routes/bom-dia";
import quiz from "./routes/quiz/";
import user from "./routes/user/";
import task from "./routes/task";
import location from "./routes/location";

const apiRouter = Router();

apiRouter.use(accessControlMiddleware);
apiRouter.use(ok);
apiRouter.use(bomdia);
apiRouter.use("/quiz", quiz);
apiRouter.use("/user", user);
apiRouter.use("/task", task);
apiRouter.use("/location", location);

export default apiRouter;

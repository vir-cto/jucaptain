import { setGlobalOptions } from "firebase-functions/v2";

setGlobalOptions({
  region: "asia-south1",
  cpu: 0.25,
  memory: "256MiB",
  maxInstances: 2,
});
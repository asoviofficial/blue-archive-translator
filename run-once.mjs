import { runOnce } from "./worker.js";

const result = await runOnce(process.env);
console.log(JSON.stringify(result));
if (result.error) process.exit(1);

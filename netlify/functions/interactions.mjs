// Netlify Functions用エントリポイント(アプリコマンドのInteractions Endpoint)。
// 環境変数: DISCORD_PUBLIC_KEY / DISCORD_TOKEN
// Discord Developer Portal の Interactions Endpoint URL に
// https://<site>.netlify.app/.netlify/functions/interactions を設定する。
import worker from "../../worker.js";

export default async (request, context) => {
  return worker.fetch(request, process.env, context);
};

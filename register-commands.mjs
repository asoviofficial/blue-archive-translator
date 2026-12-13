// アプリコマンドを登録する(1回だけ実行)。
// 使い方: DISCORD_TOKEN=xxx DISCORD_APP_ID=yyy node register-commands.mjs
// DISCORD_APP_ID は Developer Portal の General Information にある Application ID。
const token = process.env.DISCORD_TOKEN;
const appId = process.env.DISCORD_APP_ID;
if (!token || !appId) {
  console.error("DISCORD_TOKEN と DISCORD_APP_ID を環境変数で渡してください");
  process.exit(1);
}

const commands = [
  {
    name: "translate",
    description: "Blue Archive公式投稿・フォーラム記事リンクを日本語に翻訳",
    type: 1,
    options: [
      {
        name: "url",
        description: "投稿リンク",
        type: 3,
        required: true,
      },
    ],
  },
  {
    name: "日本語に翻訳",
    type: 3, // メッセージ右クリック(長押し)メニュー
  },
];

const resp = await fetch(`https://discord.com/api/v10/applications/${appId}/commands`, {
  method: "PUT",
  headers: {
    Authorization: `Bot ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(commands),
});
console.log(resp.status, await resp.text());
if (!resp.ok) process.exit(1);

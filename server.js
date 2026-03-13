const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 3000 });

wss.on('connection', (ws) => {
  console.log('client connected');

  ws.on('message', (message) => {
    // 受け取ったメッセージを全クライアントにブロードキャスト
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    }
  });

  ws.on('close', () => {
    console.log('client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:3000');


const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const SECRET = "supersecretkey"; // 本番は環境変数
let users = {}; // 本番はDB

// アカウント作成
app.post('/signup', async (req, res) => {
  const { username, password } = req.body;

  if (users[username]) {
    return res.status(400).json({ error: "そのユーザー名は既に使われています" });
  }

  const hashed = await bcrypt.hash(password, 10);
  users[username] = hashed;

  res.json({ message: "アカウント作成完了" });
});

// ログイン
app.post('/signin', async (req, res) => {
  const { username, password } = req.body;

  if (!users[username]) {
    return res.status(400).json({ error: "ユーザーが存在しません" });
  }

  const match = await bcrypt.compare(password, users[username]);
  if (!match) {
    return res.status(400).json({ error: "パスワードが違います" });
  }

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });

  res.json({ message: "ログイン成功", token });
});

// 認証が必要なページ
app.get('/protected', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "トークンが必要です" });

  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, SECRET);
    res.json({ message: "アクセス成功", user: decoded.username });
  } catch {
    res.status(401).json({ error: "無効なトークン" });
  }
});

app.listen(3000, () => console.log("server started"));

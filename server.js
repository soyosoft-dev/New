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

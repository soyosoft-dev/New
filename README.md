<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <title>シンプルチャット</title>
  <style>
    #messages { border: 1px solid #ccc; height: 200px; overflow-y: auto; padding: 4px; }
  </style>
</head>
<body>
  <h1>チャット</h1>
  <div id="messages"></div>
  <input id="name" placeholder="名前" />
  <input id="msg" placeholder="メッセージ" />
  <button id="send">送信</button>

  <script>
    const ws = new WebSocket('ws://localhost:3000');

    const messagesDiv = document.getElementById('messages');
    const nameInput   = document.getElementById('name');
    const msgInput    = document.getElementById('msg');
    const sendBtn     = document.getElementById('send');

    ws.addEventListener('message', (event) => {
      const data = JSON.parse(event.data);
      const p = document.createElement('p');
      p.textContent = `${data.name}: ${data.message}`;
      messagesDiv.appendChild(p);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    });

    sendBtn.addEventListener('click', () => {
      const payload = {
        name: nameInput.value || '名無し',
        message: msgInput.value
      };
      ws.send(JSON.stringify(payload));
      msgInput.value = '';
    });
  </script>
</body>
</html>

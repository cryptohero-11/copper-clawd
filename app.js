(function () {
  'use strict';

  const TERMINAL_LINES = [
    '> npm run copperclawd',
    '> Copper Clawd v1.0.0 · Moving & Talking to You',
    '[OK] WebSocket connected',
    '[INFO] Listening on 0.0.0.0:3000',
    '> git log -1 --oneline',
    'a1b2c3d feat: add assistant mode',
    '> node --version',
    'v20.10.0',
    '> curl -s https://api.status.dev/ok',
    '{"status":"ok"}',
    '> npx copperclawd --help',
    'Usage: copperclawd [options]',
    '  --talk    Start talking to the user',
    '> sysctl -n kernel.version',
    '5.15.0-91-generic',
    '> docker ps',
    'CONTAINER   IMAGE    STATUS',
    'clawd-1     clawd    Up 2 hours',
    '> kubectl get pods',
    'NAME         READY   STATUS',
    'copperclawd  1/1     Running',
    '> ping -c 1 localhost',
    '1 packets transmitted, 1 received, 0% packet loss',
    '> ls -la /opt/copperclawd',
    'total 42',
    'drwxr-x  5 root clawd 4096 Jan 28 10:00 .',
    '-rw-r--r--  1 root clawd  128 assistant.conf',
    '> tail -f /var/log/copperclawd.log',
    '[2025-01-28T10:00:00Z] Ready. Speaking to user.',
    '> export COPPER_CLAWD_MODE=assistant',
    '> echo $COPPER_CLAWD_MODE',
    'assistant',
    '> rustc --version',
    'rustc 1.75.0',
    '> python3 -c "print(\"Hello from Copper Clawd\")"',
    'Hello from Copper Clawd',
  ];

  const terminalOutput = document.getElementById('terminalOutput');
  const speechText = document.getElementById('speechText');
  const messagesEl = document.getElementById('messages');
  const chatForm = document.getElementById('chatForm');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const dollWrap = document.querySelector('.doll-wrap');

  let chatHistory = [];
  let terminalIndex = 0;

  function getApiBase() {
    return window.location.origin;
  }

  function rotateTerminal() {
    const line = TERMINAL_LINES[terminalIndex % TERMINAL_LINES.length];
    terminalIndex += 1;
    const span = document.createElement('span');
    span.textContent = line + '\n';
    span.style.opacity = '0';
    terminalOutput.appendChild(span);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    requestAnimationFrame(function () {
      span.style.transition = 'opacity 0.2s';
      span.style.opacity = '1';
    });
    const maxLines = 14;
    while (terminalOutput.children.length > maxLines) {
      terminalOutput.removeChild(terminalOutput.firstChild);
    }
  }

  setInterval(rotateTerminal, 2200);
  rotateTerminal();

  function setSpeech(text) {
    speechText.textContent = text;
    if (dollWrap) dollWrap.classList.add('talking');
    setTimeout(function () {
      if (dollWrap) dollWrap.classList.remove('talking');
    }, 2000);
  }

  function addMessage(role, content) {
    const div = document.createElement('div');
    div.className = 'msg ' + role;
    div.textContent = content;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function sendMessage() {
    const text = (userInput.value || '').trim();
    if (!text) return;

    userInput.value = '';
    sendBtn.disabled = true;
    addMessage('user', text);
    chatHistory.push({ role: 'user', content: text });

    try {
      const res = await fetch(getApiBase() + '/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: chatHistory })
      });
      const data = await res.json();
      const reply = data.reply || "I couldn't reply right now.";
      chatHistory.push({ role: 'assistant', content: reply });
      addMessage('assistant', reply);
      setSpeech(reply);
    } catch (_) {
      const fallback = "Connection error. Make sure the server is running or check the deployed URL.";
      addMessage('assistant', fallback);
      setSpeech(fallback);
    } finally {
      sendBtn.disabled = false;
      userInput.focus();
    }
  }

  chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    sendMessage();
  });

  userInput.focus();
})();

/* Semi-Clone assistant — simple free FAQ chatbot, no API key needed */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '#sc-chat-btn{position:fixed;right:18px;bottom:18px;z-index:9999;border:none;cursor:pointer;' +
    'background:linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b);color:#fff;font-weight:700;' +
    'padding:14px 20px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.35);font-size:15px}' +
    '#sc-chat-box{position:fixed;right:18px;bottom:78px;z-index:9999;width:min(340px,92vw);height:460px;' +
    'max-height:75vh;display:none;flex-direction:column;background:#14101f;color:#f5f0ff;border:2px solid #7c3aed;' +
    'border-radius:18px;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.5);font-family:system-ui,sans-serif}' +
    '#sc-chat-head{background:linear-gradient(90deg,#7c3aed,#ec4899);padding:12px 16px;font-weight:800}' +
    '#sc-chat-head small{display:block;font-weight:400;opacity:.9}' +
    '#sc-chat-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.45}' +
    '.sc-msg{max-width:85%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-break:break-word}' +
    '.sc-bot{background:#2a2140;align-self:flex-start}.sc-user{background:#7c3aed;align-self:flex-end}' +
    '.sc-msg a{color:#fbbf24}' +
    '#sc-chat-quick{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}' +
    '#sc-chat-quick button{background:#2a2140;color:#f5f0ff;border:1px solid #7c3aed;border-radius:999px;' +
    'padding:5px 10px;font-size:12px;cursor:pointer}' +
    '#sc-chat-form{display:flex;gap:6px;padding:10px;border-top:1px solid #2a2140}' +
    '#sc-chat-input{flex:1;background:#2a2140;border:1px solid #7c3aed;border-radius:10px;color:#fff;padding:9px}' +
    '#sc-chat-send{background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;border:none;border-radius:10px;' +
    'padding:0 16px;font-weight:700;cursor:pointer}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.id = 'sc-chat-btn';
  btn.textContent = '💬 Ask Semi-Clone';
  document.body.appendChild(btn);

  var box = document.createElement('div');
  box.id = 'sc-chat-box';
  box.innerHTML =
    '<div id="sc-chat-head">🤖 Semi-Clone Assistant<small>Ask about AI tools, prompts & free guides</small></div>' +
    '<div id="sc-chat-msgs"></div>' +
    '<div id="sc-chat-quick"></div>' +
    '<form id="sc-chat-form"><input id="sc-chat-input" placeholder="Type your question..." autocomplete="off">' +
    '<button id="sc-chat-send" type="submit">Send</button></form>';
  document.body.appendChild(box);

  var msgs = box.querySelector('#sc-chat-msgs');
  var input = box.querySelector('#sc-chat-input');

  function add(text, who) {
    var d = document.createElement('div');
    d.className = 'sc-msg ' + who;
    d.innerHTML = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  var answers = [
    [/free|pdf|download|ebook/i, '🎁 You can get our free "50 AI Prompts That Actually Work" PDF — just enter your email in the signup box on the <a href="index.html">homepage</a>. More free guides are on the <a href="https://semiclone82.blogspot.com/" target="_blank" rel="noopener">Semi-Clone blog</a>.'],
    [/job|interview|resume|cv|career/i, '💼 Start with <a href="ai-tools-for-job-seekers.html">7 Free AI Tools for Job Seekers</a> — it shows exactly how to use each one for resumes and interview practice.'],
    [/night|shift|sleep/i, '🌙 We made this for you: <a href="chatgpt-prompts-night-shift-workers.html">10 ChatGPT Prompts for Night-Shift Workers</a>.'],
    [/business|freelanc|shop|sell|marketing/i, '🚀 Try <a href="chatgpt-prompts-small-business-freelancers.html">12 ChatGPT Prompts for Small Business Owners & Freelancers</a>.'],
    [/prompt|chatgpt|gemini|claude|ai tool/i, '✨ Our most popular guides are on the <a href="index.html">homepage</a> and the <a href="https://semiclone82.blogspot.com/" target="_blank" rel="noopener">blog</a> — prompts for jobs, students, business and more. The <a href="tools.html">Tools page</a> has free tools you can use right here.'],
    [/shirt|merch|design|buy|store|shop/i, '👕 Our funny original designs are on <a href="https://www.teepublic.com/user/semiclone82" target="_blank" rel="noopener">TeePublic</a> and <a href="https://semi-clone.myspreadshop.com/" target="_blank" rel="noopener">Spreadshirt</a>.'],
    [/reward|offer|earn|points/i, '🎁 Visit the <a href="rewards.html">Rewards page</a> — complete sponsor offers to earn points and support Semi-Clone. Offers vary by country and device.'],
    [/story|wattpad|medium|read|poem/i, '📚 Our author Md Rasel Mia writes stories too! Read "If You Never Speak, How Shall I Tell?" on <a href="https://www.wattpad.com/story/421932415" target="_blank" rel="noopener">Wattpad</a> (Bengali original <a href="https://www.wattpad.com/story/421932206" target="_blank" rel="noopener">here</a>).'],
    [/contact|email|hello|hi\b|hey/i, '👋 Hello! You can reach us at <a href="mailto:semiclone82@gmail.com">semiclone82@gmail.com</a> or via the <a href="contact.html">Contact page</a>. Ask me about free PDFs, job prompts, night-shift tips or our T-shirt designs!'],
    [/who|about|owner/i, 'ℹ️ Semi-Clone shares practical tech tips, AI tools and online safety guides. More on the <a href="about.html">About page</a>.']
  ];

  function reply(q) {
    for (var i = 0; i < answers.length; i++) {
      if (answers[i][0].test(q)) return answers[i][1];
    }
    return '🤔 I am a simple assistant, so I may not know that yet. Try asking about: free PDF, job prompts, night shift, business, T-shirts, rewards or our story. For anything else, email <a href="mailto:semiclone82@gmail.com">semiclone82@gmail.com</a>.';
  }

  var greeted = false;
  btn.addEventListener('click', function () {
    var open = box.style.display === 'flex';
    box.style.display = open ? 'none' : 'flex';
    if (!open && !greeted) {
      greeted = true;
      add('👋 Hi! I am the Semi-Clone assistant. Ask me about free AI prompts, job guides, night-shift tips, T-shirts or our story!', 'sc-bot');
    }
    if (!open) input.focus();
  });

  var quick = ['🎁 Free PDF', '💼 Job prompts', '🌙 Night shift', '👕 T-shirts', '📚 Story'];
  var qwrap = box.querySelector('#sc-chat-quick');
  quick.forEach(function (label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', function () {
      add(label, 'sc-user');
      setTimeout(function () { add(reply(label), 'sc-bot'); }, 350);
    });
    qwrap.appendChild(b);
  });

  box.querySelector('#sc-chat-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    add(q.replace(/</g, '&lt;'), 'sc-user');
    input.value = '';
    setTimeout(function () { add(reply(q), 'sc-bot'); }, 350);
  });
})();

const chats = [
  {
    id: 1,
    name: "أحمد",
    avatar: "أ",
    status: "متصل الآن",
    time: "الآن",
    messages: [
      { text: "أهلًا! كيف حالك؟", mine: false, time: "13:20" },
      { text: "الحمد لله، تمام 👍", mine: true, time: "13:21" },
      { text: "ممتاز! هل جربت رِسان؟", mine: false, time: "13:22" },
      { text: "أكيد، التطبيق رهيب 😎", mine: true, time: "13:23" }
    ]
  },
  {
    id: 2,
    name: "محمد",
    avatar: "م",
    status: "متصل منذ قليل",
    time: "12:45",
    messages: [
      { text: "السلام عليكم", mine: false, time: "12:40" },
      { text: "وعليكم السلام ورحمة الله", mine: true, time: "12:45" }
    ]
  },
  {
    id: 3,
    name: "مجموعة الأصدقاء",
    avatar: "👥",
    status: "5 أعضاء",
    time: "أمس",
    messages: [
      { text: "شباب، وينكم؟", mine: false, time: "21:10" },
      { text: "موجودين 😂", mine: true, time: "21:12" }
    ]
  },
  {
    id: 4,
    name: "سارة",
    avatar: "س",
    status: "متصلة الآن",
    time: "أمس",
    messages: [
      { text: "شفت التصميم الجديد؟", mine: false, time: "18:30" }
    ]
  }
];

let currentChat = chats[0];

const chatList = document.getElementById("chatList");
const messages = document.getElementById("messages");
const headerName = document.getElementById("headerName");
const headerAvatar = document.getElementById("headerAvatar");
const headerStatus = document.getElementById("headerStatus");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const searchInput = document.getElementById("searchInput");
const themeButton = document.getElementById("themeButton");

function renderChats(filter = "") {
  chatList.innerHTML = "";

  chats
    .filter(chat => chat.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(chat => {
      const lastMessage = chat.messages[chat.messages.length - 1];
      const item = document.createElement("div");

      item.className =
        "chat-item " + (chat.id === currentChat.id ? "active" : "");

      item.innerHTML = `
        <div class="chat-avatar">${escapeHTML(chat.avatar)}</div>
        <div class="chat-content">
          <strong>${escapeHTML(chat.name)}</strong>
          <p>${escapeHTML(lastMessage.text)}</p>
        </div>
        <span class="chat-time">${escapeHTML(chat.time)}</span>
      `;

      item.onclick = () => {
        currentChat = chat;
        renderChats(searchInput.value);
        renderMessages();
      };

      chatList.appendChild(item);
    });
}

function renderMessages() {
  headerName.textContent = currentChat.name;
  headerAvatar.textContent = currentChat.avatar;
  headerStatus.textContent = currentChat.status;
  messages.innerHTML = "";

  currentChat.messages.forEach(message => {
    const bubble = document.createElement("div");
    bubble.className = "message " + (message.mine ? "mine" : "");

    bubble.innerHTML = `
      <div>${escapeHTML(message.text)}</div>
      <div class="message-time">
        ${escapeHTML(message.time)}
        ${message.mine ? " ✓✓" : ""}
      </div>
    `;

    messages.appendChild(bubble);
  });

  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const now = new Date();
  const time = now.toLocaleTimeString("ar-SA", {
    hour: "2-digit",
    minute: "2-digit"
  });

  currentChat.messages.push({
    text,
    mine: true,
    time
  });

  currentChat.time = time;
  messageInput.value = "";

  renderMessages();
  renderChats(searchInput.value);

  setTimeout(() => {
    currentChat.messages.push({
      text: "وصلت رسالتك 👍",
      mine: false,
      time
    });

    renderMessages();
  }, 900);
}

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

searchInput.addEventListener("input", event => {
  renderChats(event.target.value);
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");

  themeButton.textContent = dark
    ? "☀ الوضع الفاتح"
    : "☾ الوضع الداكن";

  localStorage.setItem("risanTheme", dark ? "dark" : "light");
});

if (localStorage.getItem("risanTheme") === "dark") {
  document.body.classList.add("dark");
  themeButton.textContent = "☀ الوضع الفاتح";
}

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

renderChats();
renderMessages();

const person = (prompt("Enter your name", "Guest") || "Guest").trim().slice(0, 40);
const chatServerUrl = window.CHAT_SERVER_URL || `${window.location.protocol}//${window.location.hostname}:3000/chat`;
const socket = io(chatServerUrl, { query: { name: person } });

const msgerForm = get(".msger-inputarea");
const msgerInput = get(".msger-input");
const msgerChat = get(".msger-chat");

const BOT_IMG = "https://image.flaticon.com/icons/svg/327/327779.svg";
const PERSON_IMG = "https://image.flaticon.com/icons/svg/145/145867.svg";

msgerForm.addEventListener("submit", event => {
  event.preventDefault();
  const msgText = msgerInput.value.trim();
  if (!msgText) return;

  socket.emit("message", msgText);
  appendMessage(person, PERSON_IMG, "right", msgText);
  msgerInput.value = "";
});

socket.on("message", payload => {
  if (!payload || typeof payload !== "object") return;
  const values = Object.values(payload);
  if (values.length < 2) return;
  appendMessage(String(values[0]), BOT_IMG, "left", String(values[1]));
});

socket.on("connect_error", error => {
  console.error("Chat connection failed:", error.message);
});

function appendMessage(name, img, side, text) {
  const message = document.createElement("div");
  message.className = `msg ${side}-msg`;

  const avatar = document.createElement("div");
  avatar.className = "msg-img";
  avatar.style.backgroundImage = `url("${img}")`;

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";

  const info = document.createElement("div");
  info.className = "msg-info";

  const messageName = document.createElement("div");
  messageName.className = "msg-info-name";
  messageName.textContent = name;

  const time = document.createElement("div");
  time.className = "msg-info-time";
  time.textContent = formatDate(new Date());

  const messageText = document.createElement("div");
  messageText.className = "msg-text";
  messageText.textContent = text;

  info.append(messageName, time);
  bubble.append(info, messageText);
  message.append(avatar, bubble);
  msgerChat.appendChild(message);
  msgerChat.scrollTop = msgerChat.scrollHeight;
}

function get(selector, root = document) {
  return root.querySelector(selector);
}

function formatDate(date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

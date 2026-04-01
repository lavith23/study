const socket = io();
const form = document.getElementById('chat-form');
const input = document.getElementById('message-input');
const messages = document.getElementById('messages');

function addMessage(message) {
  const element = document.createElement('div');
  element.classList.add('chat-message');
  element.innerHTML = `<strong>${message.author}</strong> <span>${message.time}</span><p>${message.text}</p>`;
  messages.appendChild(element);
  messages.scrollTop = messages.scrollHeight;
}

socket.on('message', (message) => {
  addMessage(message);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  socket.emit('message', { text, author: currentUser });
  input.value = '';
});

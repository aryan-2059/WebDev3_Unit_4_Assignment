const EventEmitter = require('events');

const appEmitter = new EventEmitter();

appEmitter.on('userRegistered', (user) => {
  console.log(`[event] User registered: ${user.username} (${user.email})`);
});

appEmitter.on('userLoggedIn', (user) => {
  console.log(`[event] User logged in: ${user.username}`);
});

appEmitter.on('noteCreated', (note) => {
  console.log(`[event] Note created: "${note.title}" by ${note.owner}`);
});

module.exports = appEmitter;

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const session = require('express-session');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const users = {
  alice: {
    username: 'alice',
    password: 'alice123',
    displayName: 'Alice',
    school: 'Hill High School',
    bio: 'Math lover and study group leader.',
    friends: ['bob', 'charlie'],
  },
  bob: {
    username: 'bob',
    password: 'bob123',
    displayName: 'Bob',
    school: 'Riverdale Academy',
    bio: 'Science explorer who loves coding.',
    friends: ['alice'],
  },
  charlie: {
    username: 'charlie',
    password: 'charlie123',
    displayName: 'Charlie',
    school: 'Sunrise Prep',
    bio: 'Always ready for group study.',
    friends: ['alice'],
  },
};

const voiceRoom = new Set();

function getAvailableStudents(currentUsername) {
  return Object.values(users).filter((user) => user.username !== currentUsername);
}

function requireLogin(req, res, next) {
  if (req.session.user) return next();
  return res.redirect('/login');
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: 'student-hub-session-secret',
    resave: false,
    saveUninitialized: false,
  })
);
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('login', { title: 'Login', error: null });
});

app.post('/login', (req, res) => {
  const username = req.body.username && req.body.username.toLowerCase();
  const password = req.body.password;

  if (!username || !password) {
    return res.render('login', { title: 'Login', error: 'Enter both username and password.' });
  }

  const user = users[username];
  if (!user || user.password !== password) {
    return res.render('login', {
      title: 'Login',
      error: 'Invalid login. Try alice/alice123, bob/bob123, or charlie/charlie123.',
    });
  }

  req.session.user = user;
  res.redirect('/');
});

app.post('/register', (req, res) => {
  const username = req.body.username && req.body.username.toLowerCase();
  const displayName = req.body.displayName || req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.render('login', { title: 'Login', error: 'Provide a username and password to register.' });
  }

  if (users[username]) {
    return res.render('login', { title: 'Login', error: 'Username already exists. Choose another.' });
  }

  users[username] = {
    username,
    password,
    displayName,
    school: req.body.school || 'New Student',
    bio: req.body.bio || 'Ready to learn with friends.',
    friends: [],
  };

  req.session.user = users[username];
  res.redirect('/');
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

app.get('/study', (req, res) => {
  res.render('study', { title: 'Study' });
});

app.get('/chat', requireLogin, (req, res) => {
  res.render('chat', { title: 'Live Connect' });
});

app.get('/voice', requireLogin, (req, res) => {
  res.render('voice', { title: 'Voice Call' });
});

app.get('/board', requireLogin, (req, res) => {
  res.render('board', { title: 'Live Board' });
});

app.get('/friends', requireLogin, (req, res) => {
  const current = users[req.session.user.username];
  const friends = current.friends.map((username) => users[username]).filter(Boolean);
  const available = getAvailableStudents(current.username).filter((user) => !current.friends.includes(user.username));
  res.render('friends', { title: 'Friends', friends, available });
});

app.post('/friends/add', requireLogin, (req, res) => {
  const current = users[req.session.user.username];
  const friendUsername = req.body.friend && req.body.friend.toLowerCase();

  if (friendUsername && users[friendUsername] && friendUsername !== current.username) {
    if (!current.friends.includes(friendUsername)) {
      current.friends.push(friendUsername);
    }
    if (!users[friendUsername].friends.includes(current.username)) {
      users[friendUsername].friends.push(current.username);
    }
  }
  res.redirect('/friends');
});

app.post('/profile', requireLogin, (req, res) => {
  const current = users[req.session.user.username];
  const { displayName, school, bio } = req.body;
  if (displayName) current.displayName = displayName;
  if (school) current.school = school;
  if (bio) current.bio = bio;
  req.session.user = current;
  res.redirect('/profile');
});

app.get('/profile', requireLogin, (req, res) => {
  const current = users[req.session.user.username];
  res.render('profile', { title: 'Profile', profile: current });
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('message', (payload) => {
    if (!payload || typeof payload.text !== 'string') return;
    const trimmed = payload.text.trim();
    if (!trimmed) return;

    const message = {
      author: payload.author || 'Student',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    io.emit('message', message);
  });

  socket.on('board-draw', (data) => {
    socket.broadcast.emit('board-draw', data);
  });

  socket.on('board-clear', () => {
    socket.broadcast.emit('board-clear');
  });

  socket.on('voice-join', () => {
    const existing = Array.from(voiceRoom);
    socket.emit('voice-users', existing);
    existing.forEach((peerId) => {
      io.to(peerId).emit('voice-user-joined', socket.id);
    });
    voiceRoom.add(socket.id);
  });

  socket.on('voice-offer', ({ offer, to }) => {
    io.to(to).emit('voice-offer', { offer, from: socket.id });
  });

  socket.on('voice-answer', ({ answer, to }) => {
    io.to(to).emit('voice-answer', { answer, from: socket.id });
  });

  socket.on('voice-candidate', ({ candidate, to }) => {
    io.to(to).emit('voice-candidate', { candidate, from: socket.id });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    voiceRoom.delete(socket.id);
    io.emit('voice-user-left', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Student Hub running on http://localhost:${PORT}`);
});

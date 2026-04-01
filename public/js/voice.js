const socket = io();
const statusElement = document.getElementById('status');
const muteButton = document.getElementById('mute-toggle');
let localStream;
const peers = {};

async function setupMedia() {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    statusElement.textContent = 'Microphone ready. Joining voice room...';
    socket.emit('voice-join');
  } catch (err) {
    statusElement.textContent = 'Microphone access denied. Refresh and allow microphone permission.';
    console.error(err);
  }
}

function createPeerConnection(peerId, isInitiator) {
  if (peers[peerId]) return peers[peerId];

  const pc = new RTCPeerConnection();
  peers[peerId] = pc;

  localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

  pc.onicecandidate = (event) => {
    if (!event.candidate) return;
    socket.emit('voice-candidate', { candidate: event.candidate, to: peerId });
  };

  pc.ontrack = (event) => {
    const audio = document.createElement('audio');
    audio.srcObject = event.streams[0];
    audio.autoplay = true;
    audio.style.display = 'none';
    document.body.appendChild(audio);
  };

  if (isInitiator) {
    pc.onnegotiationneeded = async () => {
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('voice-offer', { offer, to: peerId });
      } catch (error) {
        console.error('Offer failed', error);
      }
    };
  }

  return pc;
}

socket.on('voice-users', (existingPeers) => {
  statusElement.textContent = 'Connected. Preparing your voice call...';
  existingPeers.forEach((peerId) => {
    const pc = createPeerConnection(peerId, true);
    if (pc.iceConnectionState === 'new') {
      // negotiation will be triggered automatically
    }
  });
});

socket.on('voice-user-joined', (peerId) => {
  statusElement.textContent = 'A new participant joined the voice room.';
  createPeerConnection(peerId, true);
});

socket.on('voice-offer', async ({ offer, from }) => {
  statusElement.textContent = 'Receiving call request...';
  const pc = createPeerConnection(from, false);
  await pc.setRemoteDescription(offer);
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  socket.emit('voice-answer', { answer, to: from });
});

socket.on('voice-answer', async ({ answer, from }) => {
  const pc = peers[from];
  if (!pc) return;
  await pc.setRemoteDescription(answer);
});

socket.on('voice-candidate', async ({ candidate, from }) => {
  const pc = peers[from];
  if (!pc) return;
  await pc.addIceCandidate(candidate);
});

socket.on('voice-user-left', (peerId) => {
  if (peers[peerId]) {
    peers[peerId].close();
    delete peers[peerId];
  }
  statusElement.textContent = 'Someone left the voice room.';
});

muteButton.addEventListener('click', () => {
  if (!localStream) return;
  localStream.getAudioTracks().forEach((track) => {
    track.enabled = !track.enabled;
  });
  muteButton.textContent = localStream.getAudioTracks()[0].enabled ? 'Mute' : 'Unmute';
});

setupMedia();

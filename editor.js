// The editor git runs during an interactive rebase (GIT_SEQUENCE_EDITOR, GIT_EDITOR): hands the file to edit
// to the extension over the socket in SCGP_EDITOR_SOCKET, and exits once the extension answers, like `code --wait`.
// The answer is 'ok' to go on, anything else to make git stop.
const net = require('net');
const path = require('path');

const file = path.resolve(process.argv[2]);
const socket = net.connect(process.env.SCGP_EDITOR_SOCKET, () => socket.end(file));
let answer = '';
socket.on('data', data => answer += data);
socket.on('close', () => process.exit(answer === 'ok' ? 0 : 1));
socket.on('error', () => process.exit(1));

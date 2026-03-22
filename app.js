// Remplace par l'IP de ton WLED
const WLED_IP = "192.168.1.13";

function sendCommand(url) {
  fetch(`http://${WLED_IP}/${url}`)
    .then(response => response.ok ? console.log("Command sent") : console.error("Erreur"))
    .catch(err => console.error("Impossible de contacter WLED", err));
}

function togglePower() {
  sendCommand("win&T=2"); // T=2 toggle power
}

function setPreset(num) {
  sendCommand(`preset?p=${num}`);
}

function setColor(color) {
  // Exemple pour rouge/vert/bleu
  // On envoie un JSON via /json
  fetch(`http://${WLED_IP}/json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ "on": true, "seg": [{"col":[colorToRGB(color)]}] })
  }).catch(err => console.error(err));
}

// Convertit un hex en tableau RGB
function colorToRGB(hex) {
  let bigint = parseInt(hex.replace("#",""),16);
  let r = (bigint >> 16) & 255;
  let g = (bigint >> 8) & 255;
  let b = bigint & 255;
  return [r,g,b];
}
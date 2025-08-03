function showBand() {
  const color = document.getElementById("colorInput").value.trim();
  const output = document.getElementById("output");

  if (!color) {
    output.innerHTML = "<p>Please enter a color!</p>";
    return;
  }

  // Colorful bead letters
  const letters = ['F', 'R', 'I', 'E', 'N', 'D'];
  const beadColors = ['#ff6666', '#ffcc66', '#99cc33', '#66cccc', '#9966cc', '#ff99cc'];

  let beads = '';
  letters.forEach((letter, i) => {
    beads += `
      <rect x="${100 + i * 35}" y="45" width="30" height="30" rx="5" ry="5" fill="${beadColors[i]}" stroke="#222" />
      <text x="${115 + i * 35}" y="65" text-anchor="middle" font-family="Arial" font-size="16" fill="#fff">${letter}</text>
    `;
  });

  const svg = `
    <svg width="400" height="120" xmlns="http://www.w3.org/2000/svg">
      <!-- Left thread -->
      <path d="M10,60 Q20,50 30,60 Q40,70 50,60" stroke="${color}" stroke-width="4" fill="none" />
      <path d="M10,65 Q20,55 30,65 Q40,75 50,65" stroke="${color}" stroke-width="4" fill="none" />

      <!-- Right thread -->
      <path d="M350,60 Q360,50 370,60 Q380,70 390,60" stroke="${color}" stroke-width="4" fill="none" />
      <path d="M350,65 Q360,55 370,65 Q380,75 390,65" stroke="${color}" stroke-width="4" fill="none" />

      <!-- Main band background -->
      <rect x="50" y="40" width="300" height="40" rx="20" ry="20" fill="${color}" />

      <!-- Beads -->
      ${beads}
    </svg>

    <div class="text-message">🧡 Happy Friendship Day! 🧡</div>
  `;

  output.innerHTML = svg;
}

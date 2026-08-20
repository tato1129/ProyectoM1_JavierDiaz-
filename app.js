

// Estado de la Aplicación
const state = {
  size: 6,
  format: 'hex',
  colors: [], // Objetos: { hex, hsl, rgba, locked }
  savedPalettes: JSON.parse(localStorage.getItem('colorCraft_palettes')) || []
};

// Elementos del DOM
const paletteGrid = document.getElementById('palette-grid');
const generateBtn = document.getElementById('generate-btn');
const saveBtn = document.getElementById('save-btn');
const sizeSelect = document.getElementById('size-select');
const formatSelect = document.getElementById('format-select');
const savedContainer = document.getElementById('saved-container');
const toast = document.getElementById('toast');

// Conversiones y Generación de Colores
function getRandomRgb() {
  return {
    r: Math.floor(Math.random() * 256),
    g: Math.floor(Math.random() * 256),
    b: Math.floor(Math.random() * 256)
  };
}

function rgbToHex({ r, g, b }) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function rgbToHsl({ r, g, b }) {
  let rNorm = r / 255, gNorm = g / 255, bNorm = b / 255;
  let max = Math.max(rNorm, gNorm, bNorm), min = Math.min(rNorm, gNorm, bNorm);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
      case gNorm: h = (bNorm - rNorm) / d + 2; break;
      case bNorm: h = (rNorm - gNorm) / d + 4; break;
    }
    h /= 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function generateColorObject() {
  const rgb = getRandomRgb();
  return {
    hex: rgbToHex(rgb),
    hsl: rgbToHsl(rgb),
    rgba: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`,
    locked: false
  };
}

// Lógica de Estado
function updatePalette() {
  const currentLength = state.colors.length;
  const targetSize = state.size;

  if (currentLength < targetSize) {
    for (let i = currentLength; i < targetSize; i++) {
      state.colors.push(generateColorObject());
    }
  } else if (currentLength > targetSize) {
    state.colors = state.colors.slice(0, targetSize);
  }

  state.colors = state.colors.map(color => color.locked ? color : generateColorObject());
  renderPalette();
}

function formatColorCode(colorObj) {
  return colorObj[state.format];
}

// Renderizado de UI
function renderPalette() {
  paletteGrid.className = `palette-grid grid-${state.size}`;
  paletteGrid.innerHTML = '';

  state.colors.forEach((color, index) => {
    const card = document.createElement('article');
    card.className = 'color-card';
    card.style.backgroundColor = color.hex;
    card.tabIndex = 0;
    card.setAttribute('aria-label', `Color ${formatColorCode(color)}. Haz clic para copiar.`);

    card.innerHTML = `
      <div class="card-actions">
        <button class="lock-btn" aria-label="${color.locked ? 'Desbloquear' : 'Bloquear'} color">
          ${color.locked ? '🔒' : '🔓'}
        </button>
      </div>
      <div class="color-info">
        <span class="color-code">${formatColorCode(color)}</span>
      </div>
    `;

    // Evento de Bloqueo
    const lockBtn = card.querySelector('.lock-btn');
    lockBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.colors[index].locked = !state.colors[index].locked;
      renderPalette();
    });

    // Evento Copiar
    card.addEventListener('click', () => {
      const codeToCopy = formatColorCode(color);
      navigator.clipboard.writeText(codeToCopy).then(() => {
        showToast(`¡Copiado ${codeToCopy} al portapapeles!`);
      });
    });

    paletteGrid.appendChild(card);
  });
}

function renderSavedPalettes() {
  savedContainer.innerHTML = '';
  if (state.savedPalettes.length === 0) {
    savedContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No hay paletas guardadas.</p>';
    return;
  }

  state.savedPalettes.forEach((palette, pIndex) => {
    const row = document.createElement('div');
    row.className = 'saved-palette-row';
    row.title = 'Haz clic para cargar esta paleta';

    palette.forEach(color => {
      const swatch = document.createElement('div');
      swatch.className = 'saved-swatch';
      swatch.style.backgroundColor = color.hex;
      row.appendChild(swatch);
    });

    row.addEventListener('click', () => {
      state.size = palette.length;
      sizeSelect.value = state.size;
      state.colors = JSON.parse(JSON.stringify(palette));
      renderPalette();
      showToast('Paleta cargada con éxito.');
    });

    savedContainer.appendChild(row);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

// Listeners de Eventos
generateBtn.addEventListener('click', updatePalette);

sizeSelect.addEventListener('change', (e) => {
  state.size = parseInt(e.target.value, 10);
  updatePalette();
});

formatSelect.addEventListener('change', (e) => {
  state.format = e.target.value;
  renderPalette();
});

saveBtn.addEventListener('click', () => {
  state.savedPalettes.unshift(JSON.parse(JSON.stringify(state.colors)));
  if (state.savedPalettes.length > 5) state.savedPalettes.pop(); // Máximo 5 guardadas
  localStorage.setItem('colorCraft_palettes', JSON.stringify(state.savedPalettes));
  renderSavedPalettes();
  showToast('Paleta guardada en localStorage');
});

// Atajo de teclado: Barra espaciadora
document.body.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && e.target.tagName !== 'SELECT' && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
    updatePalette();
  }
});

// Inicialización
updatePalette();
renderSavedPalettes();
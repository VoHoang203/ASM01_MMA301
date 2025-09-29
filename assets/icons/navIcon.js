export const profileInactiveXml = `
<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
  <circle cx="14" cy="14" r="14" fill="#9CA3AF"/>
  <circle cx="14" cy="14" r="13.5" stroke="#fafafa" fill="none"/>
  <path fill="#fff" d="M19.005 15.902a9.472 9.472 0 0 0-9.916 0A1.942 1.942 0 0 0 8.205 17.539V20.32h11.688v-2.779a1.942 1.942 0 0 0-.888-1.639z"/>
  <circle cx="14" cy="10.5" r="3.409" fill="#fff"/>
</svg>`;

export const profileActiveXml = `
<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
  <circle cx="14" cy="14" r="14" fill="#185ece"/>
  <circle cx="14" cy="14" r="13.5" stroke="#fafafa" fill="none"/>
  <path fill="#fff" d="M19.005 15.902a9.472 9.472 0 0 0-9.916 0A1.942 1.942 0 0 0 8.205 17.539V20.32h11.688v-2.779a1.942 1.942 0 0 0-.888-1.639z"/>
  <circle cx="14" cy="10.5" r="3.409" fill="#fff"/>
</svg>`;

export const cameraActiveXml = `
<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
  <!-- Nền tròn xanh + viền trắng -->
  <circle cx="14" cy="14" r="14" fill="#185ECE"/>
  <circle cx="14" cy="14" r="13.5" fill="none" stroke="#FAFAFA"/>

  <!-- Icon camera: thân có viền, ống kính có viền -->
  <g transform="translate(6 7)">
    <!-- Thân máy -->
    <rect x="1.2" y="4.0" rx="2.2" ry="2.2" width="13.6" height="9.2" fill="#FFFFFF" stroke="#FAFAFA" stroke-width="1.2"/>
    <!-- Gù máy (viewfinder) -->
    <path d="M4.4 4.0c.5-1.2 1.2-2.0 2.1-2.0h2.9c.9 0 1.6.8 2.1 2.0H4.4Z" fill="#FFFFFF" stroke="#FAFAFA" stroke-width="1.2"/>
    <!-- Ống kính -->
    <circle cx="8" cy="8.6" r="2.6" fill="#FFFFFF" stroke="#185ECE" stroke-width="1.2"/>
    <circle cx="7.2" cy="7.9" r="0.7" fill="#185ECE" opacity=".35"/>
  </g>
</svg>`;
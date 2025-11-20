export const TECH_LOGOS = {
  Flutter: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  Firebase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Cloud Functions': 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/googlecloud.svg',
  'Google Maps': 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Maps_Logo_2020.svg',
  Socket: 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/socket-dot-io.svg',
  Mapbox: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Mapbox_Logo_2019.svg',
  Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  Material: 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/mui.svg',
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  Vite: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
  WebSockets: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Websockets_logo.svg'
}

export const FALLBACK_LOGO = 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/code.svg'

export const SKILL_LOGOS = {
  Flutter: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  Arduino: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg',
  'Raspberry Pi': 'https://upload.wikimedia.org/wikipedia/en/c/cb/Raspberry_Pi_Logo.svg',
  'NVIDIA Jetson': 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg',
  'Artificial Intelligence': 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/createreactapp.svg',
  Java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  PHP: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
  Laravel: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg',
  Firebase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Google Maps Platform': FALLBACK_LOGO,
  'Socket.IO': FALLBACK_LOGO,
  Mapbox: FALLBACK_LOGO,
  Vite: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
  WebSockets: FALLBACK_LOGO,
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg',
  'Framer Motion': 'https://cdn.jsdelivr.net/npm/simple-icons@9.10.0/icons/framer.svg',
  'Three.js & R3F': FALLBACK_LOGO,
  Zustand: FALLBACK_LOGO
}

export function getLogoSrc(label) {
  return TECH_LOGOS[label] || SKILL_LOGOS[label] || FALLBACK_LOGO
}

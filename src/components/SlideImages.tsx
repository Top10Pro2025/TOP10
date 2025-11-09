import React from 'react';

// Hack 1: Miedo Escénico -> Un corazón con un pulso que se estabiliza.
export const Hack1Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 50 L 25 50 L 30 40 L 35 60 L 40 45 L 45 55 L 50 50 L 90 50" />
    <path d="M50 85 L 50 30 C 50 15, 30 15, 30 30" />
    <path d="M50 85 L 50 30 C 50 15, 70 15, 70 30" />
  </svg>
);

// Hack 2: Postura -> Una figura estilizada y erguida.
export const Hack2Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="20" r="10" />
    <path d="M50 30 V 90" />
    <path d="M30 90 H 70" />
    <path d="M30 50 Q 50 45, 70 50" />
    <path d="M30 70 Q 50 65, 70 70" />
  </svg>
);

// Hack 3: Mirada -> Un ojo tachado, para no mirar al piso.
export const Hack3Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 50 Q 50 80, 90 50 Q 50 20, 10 50 Z" />
    <circle cx="50" cy="50" r="15" />
    <path d="M20 80 L 80 20" />
    <path d="M20 20 L 80 80" />
  </svg>
);

// Hack 4: Respiración -> Un ícono de pulmones con flechas de flujo.
export const Hack4Image: React.FC = () => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 20 C 20 20, 15 40, 25 55 L 45 80 H 55 L 75 55 C 85 40, 80 20, 65 20 Z" />
        <path d="M50 20 V 40" />
        <path d="M40 30 L 50 40 L 60 30" />
        <path d="M40 85 L 30 95" />
        <path d="M50 85 L 50 95" />
        <path d="M60 85 L 70 95" />
    </svg>
);

// Hack 5: Voz -> Ondas de sonido limpias y dinámicas.
export const Hack5Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M30 50 C 30 25, 45 25, 50 50 S 65 75, 70 50" />
    <path d="M15 50 C 15 15, 40 15, 50 50 S 70 85, 85 50" />
  </svg>
);

// Hack 6: Estructura -> Tres bloques geométricos apilados.
export const Hack6Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 25 L 80 25" />
    <rect x="20" y="35" width="60" height="30" />
    <path d="M20 75 L 50 90 L 80 75 Z" />
  </svg>
);

// Hack 7: Storytelling -> Un camino o arco narrativo.
export const Hack7Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <mask id="story-mask">
        <rect x="0" y="0" width="100" height="100" fill="white" />
        <circle cx="10" cy="80" r="5" fill="black"/>
        <circle cx="50" cy="35" r="5" fill="black"/>
        <circle cx="90" cy="80" r="5" fill="black"/>
      </mask>
    </defs>
    <path d="M10 80 C 30 20, 70 20, 90 80" mask="url(#story-mask)" />
    <circle cx="10" cy="80" r="5" fill="none"/>
    <circle cx="50" cy="35" r="5" fill="none"/>
    <circle cx="90" cy="80" r="5" fill="none"/>
  </svg>
);

// Hack 8: Diapositivas -> Un recuadro simple con un elemento central.
export const Hack8Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="10" y="20" width="80" height="60" rx="5" />
    <circle cx="50" cy="50" r="15" />
  </svg>
);

// Hack 9: Práctica -> Un cronómetro estilizado.
export const Hack9Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="55" r="35" />
    <path d="M50 10 V 20" />
    <path d="M40 15 H 60" />
    <path d="M50 55 L 50 32" />
    <path d="M50 55 L 70 65" />
  </svg>
);

// Hack 10: Autenticidad -> Una silueta con un corazón.
export const Hack10Image: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="30" r="15"/>
    <path d="M25 85 C 25 60, 40 50, 50 50 C 60 50, 75 60, 75 85 Z"/>
    <path d="M50 63C45 57 40 60 40 65C40 70 50 77 50 77C50 77 60 70 60 65C60 60 55 57 50 63Z" />
  </svg>
);

// Closing slide image -> Un cohete despegando.
export const ClosingImage: React.FC = () => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 50 L 50 15 L 30 50 L 30 85 H 70 Z" />
        <path d="M50 50 V 85" />
        <path d="M30 65 H 70" />
        <path d="M20 85 H 80" />
        <path d="M40 95 L 30 85" />
        <path d="M60 95 L 70 85" />
        <path d="M50 95 L 50 85" />
    </svg>
);
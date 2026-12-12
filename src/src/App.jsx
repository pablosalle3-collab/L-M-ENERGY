import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  ShoppingBag, Menu, X, ChevronDown, ChevronRight, ArrowRight,
  Sparkles, ShieldCheck, Truck, Leaf, Zap, Brain, Clock, Copy,
  Plus, Minus, Trash2, Star, Mail, Building2,
  PauseCircle, SkipForward, Lock, CreditCard, QrCode, Download,
  AlertCircle, CheckCircle2, HelpCircle, Image as ImageIcon,
  Award, Eye, ChevronLeft, RefreshCw
} from 'lucide-react';

// ============================================================================
// 1. REGISTRO FIJO DE ASSETS OFICIALES (URLS DIRECTAS PERMANENTES)
// ============================================================================
const DEFAULT_ASSETS = {
  heroEditorial: 'https://i.ibb.co/ymmmJBwB/image.png',
  focusUnidad: 'https://i.ibb.co/v6082rK1/image.png',
  focusPack6: 'https://i.ibb.co/fV8LW5sn/image.png',
  focusPack12: 'https://i.ibb.co/m5mFYbMy/image.png',
  clubLum: 'https://i.ibb.co/4R7bNPRt/image.png',
  lumDeNuit: 'https://i.ibb.co/KzQZysM9/image.png',
  logoDarkGreen: 'https://i.ibb.co/4Z40cDGS/image.png',
  logoBrandGreen: 'https://i.ibb.co/4Z7S62xP/image.png',
  logoWhite: 'https://i.ibb.co/RkMRYcrk/Logo-LUM-ENERGY-Blanco-Sin-Fondo.png',
};

// ============================================================================
// 2. CATÁLOGO OFICIAL DE PRODUCTOS Y CONTENIDOS DE MARCA
// ============================================================================
const PRODUCTS = [
  {
    id: 'focus-unidad',
    slug: 'focus-unidad',
    name: 'FOCUS · Unidad',
    shortName: 'FOCUS Unidad',
    category: 'individual',
    price: 3.95,
    unitPrice: 3.95,
    compareUnitPrice: null,
    savingsText: null,
    savingsAmount: 0,
    units: 1,
    isSubscription: false,
    badge: 'Pruébalo',
    featured: false,
    imageKey: 'focusUnidad',
    galleryKeys: ['focusUnidad', 'heroEditorial'],
    description: 'Una botella fría de 355 ml para descubrir tu nuevo estándar de foco mental limpio. Sabor cítrico ligero a naranja y limón con un toque vivo de jengibre.',
    highlights: [
      '~100 mg de cafeína natural + L-teanina',
      'Complejo de vitaminas B + ginseng y jengibre',
      '0% azúcar añadido · 0% taurina · 0% edulcorantes artificiales',
      'Sabor cítrico limpio, nada empalagoso'
    ]
  },
  {
    id: 'starter-pack-6',
    slug: 'starter-pack-6',
    name: 'D2C · Starter Pack (6 uds.)',
    shortName: 'Starter Pack 6 uds.',
    category: 'packs',
    price: 23.70,
    unitPrice: 3.95,
    compareUnitPrice: null,
    savingsText: null,
    savingsAmount: 0,
    units: 6,
    isSubscription: false,
    badge: 'Prueba sin fricción',
    featured: false,
    imageKey: 'focusPack6',
    galleryKeys: ['focusPack6', 'heroEditorial', 'focusUnidad'],
    description: 'Tu primera semana de productividad consciente sin compromiso. Seis botellas de FOCUS (355 ml) listas para tus bloques de estudio, oficina o entrenamiento.',
    highlights: [
      '6 botellas FOCUS de 355 ml (3,95 €/ud.)',
      'Formato ideal para validar la sinergia sin crash',
      'Envío rápido 24/48 h en España peninsular',
      'Formulación Clean Label 100% natural'
    ]
  },
  {
    id: 'pack-deep-work-12',
    slug: 'pack-deep-work-12',
    name: 'D2C · Pack Deep Work (12 uds.)',
    shortName: 'Pack Deep Work 12 uds.',
    category: 'packs',
    price: 45.00,
    unitPrice: 3.75,
    compareUnitPrice: 3.95,
    savingsText: 'Ahorras 2,40 €',
    savingsAmount: 2.40,
    units: 12,
    isSubscription: false,
    badge: 'Ideal para tu rutina',
    featured: false,
    imageKey: 'focusPack12',
    galleryKeys: ['focusPack12', 'heroEditorial', 'focusUnidad'],
    description: 'Diseñado para sostener tus semanas de alto rendimiento. Doce botellas de FOCUS para tener siempre frío tu ritual de claridad mental y energía estable.',
    highlights: [
      '12 botellas FOCUS de 355 ml (3,75 €/ud. frente a 3,95 €)',
      'Ahorro directo de 2,40 € por pack',
      'Envío gratuito 24/48 h incluido',
      'Sustituto limpio del tercer café de la tarde'
    ]
  },
  {
    id: 'club-lum-12',
    slug: 'club-lum',
    name: 'Suscripción Club LÜM (12 uds./mes)',
    shortName: 'Club LÜM 12 uds./mes',
    category: 'suscripcion',
    price: 42.00,
    unitPrice: 3.50,
    compareUnitPrice: 3.95,
    savingsText: 'Ahorras 5,40 € cada mes',
    savingsAmount: 5.40,
    units: 12,
    isSubscription: true,
    badge: 'Mejor precio · Más elegido',
    featured: true,
    imageKey: 'clubLum',
    galleryKeys: ['clubLum', 'heroEditorial', 'focusUnidad'],
    description: 'La experiencia completa LÜM Energy: 12 botellas de FOCUS cada mes al precio más bajo garantizado, flexibilidad absoluta en 1 clic y acceso privado a la comunidad.',
    highlights: [
      'Precio más bajo garantizado: 3,50 €/ud. (ahorras 5,40 €/mes)',
      'Pausar o saltar envío en 1 clic desde tu panel',
      'Cancelas cuando quieras, cero permanencia',
      'Acceso al Protocolo LÜM Deep Work y comunidad privada',
      'Envío automático cada mes en 24/48 h'
    ]
  }
];

const SAMPLE_REVIEWS = [
  {
    id: 1,
    name: 'Clara M.',
    role: 'Product Manager · Madrid',
    rating: 5,
    context: 'Deep Work',
    quote: 'He sustituido el segundo y tercer café de la oficina por FOCUS. Entro en estado de flujo toda la tarde y llego a la noche sin taquicardia ni bajón.',
    tag: 'Ejemplo ilustrativo editable'
  },
  {
    id: 2,
    name: 'Marcos G.',
    role: 'Atleta de CrossFit y opositor · Barcelona',
    rating: 5,
    context: 'Pre-entreno y estudio',
    quote: 'Lo tomo 25 minutos antes del WOD o de estudiar temas densos. Sabe súper fresco a cítricos naturales, nada que ver con el sabor químico de las latas.',
    tag: 'Ejemplo ilustrativo editable'
  },
  {
    id: 3,
    name: 'Sofía R.',
    role: 'Consultora estratégica · Valencia',
    rating: 5,
    context: 'Club LÜM',
    quote: 'Estoy en el Club LÜM desde el primer mes. Me encanta poder saltar el envío en un clic si viajo, y a 3,50 € me sale más barato que el matcha de especialidad.',
    tag: 'Ejemplo ilustrativo editable'
  },
  {
    id: 4,
    name: 'Diego T.',
    role: 'Fundador tech · Bilbao',
    rating: 5,
    context: 'Oficina',
    quote: 'Por fin una bebida funcional cuya etiqueta puedes leer de principio a fin sin buscar ingredientes raros. Foco limpio y cero nerviosismo.',
    tag: 'Ejemplo ilustrativo editable'
  }
];

const FAQ_ITEMS = [
  {
    q: '¿Por qué FOCUS no produce el típico "crash" de las bebidas energéticas?',
    a: 'Las energéticas tradicionales combinan altas dosis de azúcar, taurina y estimulantes sintéticos que disparan la glucosa y el cortisol de golpe. FOCUS combina ~100 mg de cafeína natural con L-teanina (aminoácido presente en el té verde), una sinergia que modula la respuesta nerviosa y ofrece un apoyo al foco sostenido sin picos ni bajones bruscos.'
  },
  {
    q: '¿Cuánta cafeína contiene cada botella de 355 ml?',
    a: 'Cada botella contiene aproximadamente 100 mg de cafeína natural (~28 mg/100 ml), una dosis equivalente a un café expreso bien equilibrado y deliberadamente calibrada por debajo del umbral de 32 mg/100 ml. Contiene cafeína: no recomendado para menores de 18 años, embarazadas ni personas sensibles a la cafeína.'
  },
  {
    q: '¿Cuánto tarda el envío y cuánto cuesta?',
    a: 'Preparamos tu pedido en España peninsular con entrega urgente en 24/48 h laborables. El envío es gratuito en pedidos a partir de 40 € (incluidos Pack Deep Work y Club LÜM) y en pedidos de demostración durante el lanzamiento.'
  },
  {
    q: '¿Tengo permanencia en la suscripción Club LÜM?',
    a: 'Ninguna. Puedes pausar, saltar tu próximo envío en 1 clic o cancelar en cualquier momento sin penalizaciones ni llamadas incómodas.'
  },
  {
    q: '¿Cuándo estará disponible LÜM de Nuit?',
    a: 'LÜM de Nuit es nuestra próxima referencia nocturna y de recuperación sin cafeína (magnesio, ashwagandha y L-teanina). Déjanos tu email en el bloque del 10% para recibir acceso anticipado exclusivo antes del lanzamiento público.'
  }
];

const SCIENCE_INGREDIENTS = [
  {
    name: 'Cafeína Natural',
    dose: '~100 mg / botella (~28 mg/100 ml)',
    origin: 'Extracción botánica limpia',
    role: 'Apoyo a la alerta mental y al rendimiento físico sin estimulantes sintéticos.',
    icon: Zap
  },
  {
    name: 'L-Teanina',
    dose: 'Sinergia equilibrada',
    origin: 'Aminoácido del té verde',
    role: 'Promueve una atención serena, suaviza el nerviosismo de la cafeína y evita el crash.',
    icon: Brain
  },
  {
    name: 'Complejo de Vitaminas B',
    dose: 'Vitaminas clave del grupo B',
    origin: 'Micronutrientes esenciales',
    role: 'Contribuyen al metabolismo energético normal y ayudan a disminuir el cansancio y la fatiga.',
    icon: Sparkles
  },
  {
    name: 'Extracto de Ginseng',
    dose: 'Extracto estandarizado',
    origin: 'Raíz adaptógena tradicional',
    role: 'Respalda la vitalidad sostenida en jornadas exigentes de trabajo o estudio.',
    icon: Leaf
  },
  {
    name: 'Jengibre Concentrado',
    dose: 'Calibrado sin amargor',
    origin: 'Rizoma natural',
    role: 'Aporta una nota viva, limpia y refrescante que redondea el perfil sensorial.',
    icon: Sparkles
  },
  {
    name: 'Cítricos Naturales',
    dose: 'Naranja y limón',
    origin: 'Aceites esenciales y aroma natural',
    role: 'Sabor ligero y vibrante, 0% azúcar añadido y 0% edulcorantes artificiales.',
    icon: Award
  }
];

// ============================================================================
// 3. GENERADOR REAL DE CÓDIGO QR (ISO/IEC 18004 · NIVEL H · PURO JAVASCRIPT)
// ============================================================================
const QR_VERSIONS_H = [
  { v: 2, size: 25, dataCap: 16, blocks: [[16, 28]], align: [6, 18] },
  { v: 3, size: 29, dataCap: 26, blocks: [[13, 22], [13, 22]], align: [6, 22] },
  { v: 4, size: 33, dataCap: 36, blocks: [[9, 16], [9, 16], [9, 16], [9, 16]], align: [6, 26] },
  { v: 5, size: 37, dataCap: 46, blocks: [[11, 22], [11, 22], [12, 22], [12, 22]], align: [6, 30] },
  { v: 6, size: 41, dataCap: 60, blocks: [[15, 28], [15, 28], [15, 28], [15, 28]], align: [6, 34] },
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsComputeRemainder(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    for (let j = 0; j < ecCount - 1; j++) res[j] = res[j + 1];
    res[ecCount - 1] = 0;
    for (let j = 0; j < ecCount; j++) {
      res[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return Array.from(res);
}

function generateQrMatrix(text) {
  const encoder = new TextEncoder();
  let bytes = Array.from(encoder.encode(text || 'https://lumenergy.es'));
  if (bytes.length > 58) bytes = bytes.slice(0, 58);

  const spec = QR_VERSIONS_H.find(s => bytes.length + 2 <= s.dataCap) || QR_VERSIONS_H[QR_VERSIONS_H.length - 1];
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  bytes.forEach(b => pushBits(b, 8));
  const totalDataBits = spec.dataCap * 8;
  pushBits(0, Math.min(4, totalDataBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCodewords.push(b);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < spec.dataCap) {
    dataCodewords.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (const [dLen, ecLen] of spec.blocks) {
    const slice = dataCodewords.slice(offset, offset + dLen);
    offset += dLen;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeRemainder(slice, ecLen));
  }

  const finalBytes = [];
  const maxD = Math.max(...dataBlocks.map(b => b.length));
  for (let i = 0; i < maxD; i++) {
    for (const blk of dataBlocks) if (i < blk.length) finalBytes.push(blk[i]);
  }
  const maxE = Math.max(...ecBlocks.map(b => b.length));
  for (let i = 0; i < maxE; i++) {
    for (const blk of ecBlocks) if (i < blk.length) finalBytes.push(blk[i]);
  }

  const N = spec.size;
  const mat = Array.from({ length: N }, () => new Array(N).fill(null));
  const isFunc = Array.from({ length: N }, () => new Array(N).fill(false));

  const setFunc = (r, c, val) => {
    if (r >= 0 && r < N && c >= 0 && c < N) {
      mat[r][c] = val;
      isFunc[r][c] = true;
    }
  };

  const placeFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunc(r0 + dr, c0 + dc, inOuter && (border || inner));
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, N - 7);
  placeFinder(N - 7, 0);

  const ar = spec.align[spec.align.length - 1];
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const val = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      setFunc(ar + dr, ar + dc, val);
    }
  }

  for (let i = 8; i < N - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  setFunc(N - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) isFunc[8][i] = true;
    if (!isFunc[i][8]) isFunc[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][N - 1 - i] = true;
    isFunc[N - 1 - i][8] = true;
  }

  const streamBits = [];
  finalBytes.forEach(b => {
    for (let i = 7; i >= 0; i--) streamBits.push((b >>> i) & 1);
  });

  let bitIdx = 0;
  let upward = true;
  for (let right = N - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < N; vert++) {
      const r = upward ? N - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          const rawBit = bitIdx < streamBits.length ? streamBits[bitIdx++] : 0;
          const masked = ((r + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
          mat[r][c] = Boolean(masked);
        }
      }
    }
    upward = !upward;
  }

  const fmt = 0x1689;
  const fBit = (idx) => Boolean((fmt >>> idx) & 1);

  for (let i = 0; i <= 5; i++) mat[8][i] = fBit(14 - i);
  mat[8][7] = fBit(8);
  mat[8][8] = fBit(7);
  mat[7][8] = fBit(6);
  for (let i = 0; i <= 5; i++) mat[5 - i][8] = fBit(5 - i);

  for (let i = 0; i <= 7; i++) mat[8][N - 1 - i] = fBit(i);
  for (let i = 0; i <= 6; i++) mat[N - 1 - i][8] = fBit(14 - i);

  return mat;
}

// ============================================================================
// 4. UTILIDADES (FORMATO MONEDA, LUHN, CÓDIGOS ÚNICOS, STORAGE SEGURO)
// ============================================================================
function formatEuro(num) {
  return num.toFixed(2).replace('.', ',') + ' €';
}

function luhnCheck(rawCard) {
  const digits = rawCard.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits[i], 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function detectCardBrand(rawCard) {
  const digits = rawCard.replace(/\D/g, '');
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  return null;
}

function generateDiscountCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `LUM10-${suffix}`;
}

function generateOrderNumber() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `LUM-${num}`;
}

function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  } catch (err) {
    console.warn('No se pudo copiar al portapapeles:', err);
  }
}

function readLocalJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// ============================================================================
// 5. COMPONENTES DE ANIMACIÓN, FIRMA BOTÁNICA Y UTILIDADES VISUALES
// ============================================================================
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`lum-reveal ${visible ? 'lum-reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function CountUp({ target, prefix = '', suffix = '', duration = 1200 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (target === 0) {
      setVal(0);
      return;
    }
    let startTs = null;
    let raf;
    const step = (ts) => {
      if (!startTs) startTs = ts;
      const p = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

function UmlautMotif({ className = '', light = false }) {
  const fill = light ? '#FFF6E5' : '#1B4D36';
  return (
    <span className={`inline-flex items-center gap-1.5 align-middle ${className}`} aria-hidden="true">
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: fill }} />
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: fill }} />
    </span>
  );
}

function BotanicalCorner({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flip ? 'scale-x-[-1]' : ''} ${className}`}
    >
      <path d="M12 206C48 158 98 118 176 74" stroke="#1B4D36" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="64" cy="144" rx="26" ry="10" transform="rotate(-38 64 144)" fill="#EE8E5E" opacity="0.28" />
      <ellipse cx="108" cy="112" rx="22" ry="9" transform="rotate(-24 108 112)" fill="#F4C430" opacity="0.35" />
      <ellipse cx="92" cy="148" rx="20" ry="8" transform="rotate(14 92 148)" fill="#7E918B" opacity="0.32" />
      <ellipse cx="144" cy="96" rx="18" ry="7" transform="rotate(-48 144 96)" fill="#F2992E" opacity="0.32" />
      <circle cx="164" cy="64" r="14" fill="#FFF6E5" opacity="0.7" />
      <circle cx="164" cy="64" r="5" fill="#F2992E" opacity="0.65" />
    </svg>
  );
}

function SocialIcon({ name, className = 'w-5 h-5' }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (name === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function BrandImg({ assetKey, assets = DEFAULT_ASSETS, alt, className = '', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false);
  const src = assets[assetKey] || DEFAULT_ASSETS[assetKey];

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-4 bg-[#FFF6E5]/80 border border-dashed border-[#1B4D36]/30 text-[#1B4D36] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-6 h-6 mb-1.5 opacity-70" />
        <span className="text-[11px] font-semibold leading-tight max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

// ============================================================================
// 6. TARJETAS DE PRODUCTO Y TEASER NO CLICABLE DE LÜM DE NUIT
// ============================================================================
function ProductCard({ product, assets, onAddToCart, onOpenProduct }) {
  const [qty, setQty] = useState(1);

  return (
    <article
      className={`group relative rounded-[22px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
        product.featured
          ? 'p-[2px] lum-gradient-bg shadow-[0_20px_45px_-18px_rgba(238,142,94,0.45)]'
          : 'bg-white border border-[#1B4D36]/12 shadow-[0_14px_34px_-16px_rgba(27,77,54,0.14)]'
      }`}
    >
      <div className={`rounded-[20px] flex flex-col h-full justify-between p-5 sm:p-6 ${product.featured ? 'bg-[#FFFDF8]' : 'bg-white'}`}>
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`text-[11px] font-bold tracking-wide px-3 py-1 rounded-full ${
                product.featured
                  ? 'lum-gradient-bg text-[#1B4D36]'
                  : 'bg-[#EBF4EE] text-[#1B4D36]'
              }`}
            >
              {product.badge}
            </span>
            {product.savingsText && (
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#FDE7CF] text-[#1B4D36]">
                {product.savingsText}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product.slug)}
            className="w-full relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#1B4D36]/8 mb-4 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#1B4D36]"
            aria-label={`Ver ficha de ${product.name}`}
          >
            <div className="absolute inset-6 rounded-full lum-gradient-bg opacity-15 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
            <BrandImg
              assetKey={product.imageKey}
              assets={assets}
              alt={product.name}
              className="relative z-10 w-full h-full object-contain p-2.5 transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          <button
            type="button"
            onClick={() => onOpenProduct(product.slug)}
            className="text-left block w-full group/title"
          >
            <h3 className="font-serif text-xl font-semibold text-[#1B4D36] group-hover/title:underline decoration-[#EE8E5E] underline-offset-4 leading-snug">
              {product.name}
            </h3>
          </button>

          <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
            <span className="font-serif text-2xl sm:text-[26px] font-bold text-[#18221D]">
              {formatEuro(product.price)}
              {product.isSubscription && <span className="text-sm font-sans font-semibold text-[#4D5C54]">/mes</span>}
            </span>
          </div>

          <div className="mt-0.5 flex items-center gap-2 text-xs font-semibold text-[#1B4D36]">
            <span>{formatEuro(product.unitPrice).replace(' €', ' €/ud.')}</span>
            {product.compareUnitPrice && (
              <span className="line-through text-[#4D5C54]/70 font-normal">
                {formatEuro(product.compareUnitPrice).replace(' €', ' €/ud.')}
              </span>
            )}
          </div>

          {product.isSubscription ? (
            <ul className="mt-4 space-y-2 text-xs text-[#4D5C54]">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[#1B4D36] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs sm:text-sm text-[#4D5C54] leading-relaxed line-clamp-3">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-[#1B4D36]/10 flex items-center gap-2.5">
          <div className="inline-flex items-center rounded-full border border-[#1B4D36]/25 bg-[#FFF6E5]/60 px-1 py-1">
            <button
              type="button"
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white transition"
              aria-label="Reducir cantidad"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 text-center text-xs font-bold text-[#18221D]">{qty}</span>
            <button
              type="button"
              onClick={() => setQty(q => Math.min(20, q + 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white transition"
              aria-label="Aumentar cantidad"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => onAddToCart(product, qty, e)}
            className="flex-1 lum-btn-primary py-2.5 px-4 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Añadir al carrito</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function LumDeNuitCard({ assets }) {
  return (
    <div
      className="relative rounded-[24px] overflow-hidden bg-white border border-[#1B4D36]/15 shadow-[0_18px_40px_-20px_rgba(27,77,54,0.18)] max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 cursor-default select-none"
      aria-label="Próximamente: LÜM de Nuit, actualmente no disponible para compra"
    >
      <div className="md:col-span-5 relative min-h-[360px] sm:min-h-[410px] bg-[#0D2630] overflow-hidden pointer-events-none flex items-center justify-center">
        <BrandImg
          assetKey="lumDeNuit"
          assets={assets}
          alt="Botella LÜM de Nuit — Próximamente disponible"
          className="w-full h-full object-contain p-3"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(18, 52, 54, 0.37)' }}
        />
        <div className="absolute inset-0 lum-nuit-shimmer pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <div className="px-5 py-3 rounded-2xl backdrop-blur-[3px] border border-[#FFF6E5]/30" style={{ backgroundColor: 'rgba(20, 56, 54, 0.42)' }}>
            <span className="font-serif italic text-xl sm:text-2xl text-[#FFF6E5] tracking-wide drop-shadow">
              Próximamente disponible…
            </span>
          </div>
        </div>
      </div>

      <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-center bg-[#FFF6E5]/65">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1B4D36] mb-3">
          <UmlautMotif />
          <span>Próximamente · Edición Nocturna</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">
          LÜM de Nuit
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#4D5C54] leading-relaxed">
          Referencia nocturna y de recuperación <strong>sin cafeína</strong>, formulada con{' '}
          <strong className="text-[#18221D]">magnesio, ashwagandha y L-teanina</strong>. Diseñada para cerrar el ciclo del <em>High Performer</em>: rendimiento diurno con FOCUS, calma y descanso profundo al caer el día.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {['0% cafeína', '0% azúcar', 'Magnesio + Ashwagandha + L-Teanina', '355 ml'].map((chip) => (
            <span key={chip} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#EBF4EE] text-[#1B4D36]">
              {chip}
            </span>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#4D5C54]/90 italic">
          Deja tu email en nuestro bloque del −10% para recibir acceso anticipado en el lanzamiento.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 7. BLOQUE DE CAPTACIÓN DEL 10%
// ============================================================================
function DiscountCaptureBlock({
  variant = 'section',
  assets,
  onRegisterDiscount,
  onShowToast
}) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }
    if (!consent) {
      setError('Acepta la política de privacidad para enviarte tu código.');
      return;
    }
    setSubmitting(true);
    try {
      const code = await onRegisterDiscount(trimmed, true);
      setResult({ email: trimmed, code });
      setEmail('');
      onShowToast(`Código ${code} generado para ${trimmed}`);
    } catch {
      setError('No hemos podido generar el código ahora. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyCode = () => {
    if (!result) return;
    copyToClipboard(result.code);
    onShowToast(`Código ${result.code} copiado al portapapeles`);
  };

  if (variant === 'footer') {
    return (
      <div className="bg-white/10 rounded-2xl p-4 border border-[#FFF6E5]/20">
        <p className="font-serif text-base font-semibold text-[#FFF6E5]">
          −10% en tu primera compra + acceso a LÜM de Nuit
        </p>
        {result ? (
          <div className="mt-3 p-3 rounded-xl bg-[#FFF6E5] text-[#18221D] flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold text-[#4D5C54]">Tu código personal:</p>
              <p className="font-mono font-bold text-sm text-[#1B4D36]">{result.code}</p>
            </div>
            <button type="button" onClick={copyCode} className="px-3 py-1.5 rounded-full lum-gradient-bg text-[#1B4D36] text-xs font-bold flex items-center gap-1">
              <Copy className="w-3.5 h-3.5" /> Copiar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                aria-label="Tu correo electrónico para recibir el 10% de descuento"
                className="flex-1 min-w-0 rounded-full px-3.5 py-2 text-xs bg-[#FFF6E5] text-[#18221D] placeholder:text-[#4D5C54]/70 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
              />
              <button
                type="submit"
                disabled={submitting}
                className="lum-btn-primary px-4 py-2 text-xs font-bold shrink-0"
              >
                {submitting ? '...' : '−10%'}
              </button>
            </div>
            <label className="flex items-start gap-2 text-[11px] text-[#FFF6E5]/85 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#F4C430]"
              />
              <span>Acepto recibir mi código y novedades (RGPD).</span>
            </label>
            {error && <p className="text-[11px] text-[#F4C430] font-semibold">{error}</p>}
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[#1B4D36] text-[#FFF6E5] p-6 sm:p-10 md:p-12 shadow-[0_24px_60px_-20px_rgba(27,77,54,0.45)]">
      <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full lum-gradient-bg opacity-25 blur-3xl pointer-events-none" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F4C430] mb-3">
            <UmlautMotif light />
            <span>Bienvenida LÜM</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white">
            Deja tu email y recibe −10% + acceso anticipado a LÜM de Nuit
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#FFF6E5]/85 max-w-xl leading-relaxed">
            Te generamos al instante un código único de un solo uso para tu primer pedido de FOCUS y te avisamos antes que a nadie cuando llegue nuestra edición nocturna.
          </p>
        </div>

        <div className="lg:col-span-5">
          {result ? (
            <div className="rounded-2xl bg-[#FFF6E5] text-[#18221D] p-5 shadow-xl space-y-3">
              <div className="flex items-center gap-3">
                <BrandImg assetKey="logoBrandGreen" assets={assets} alt="Logo LÜM Energy" className="w-11 h-11 object-contain" />
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B4D36]">Generado para {result.email}</span>
                  <h4 className="font-serif text-lg font-bold text-[#18221D]">¡Tu −10% está listo!</h4>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#1B4D36]/20 flex items-center justify-between gap-3">
                <span className="font-mono text-lg font-extrabold text-[#1B4D36] tracking-wider">{result.code}</span>
                <button type="button" onClick={copyCode} className="lum-btn-primary px-4 py-2 text-xs font-bold flex items-center gap-1.5">
                  <Copy className="w-3.5 h-3.5" /> Copiar
                </button>
              </div>
              <p className="text-[11px] text-[#4D5C54]">
                Aplícalo en el checkout en el campo «Código promocional». Válido para tu primera compra (1 solo uso).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white/10 backdrop-blur-sm border border-[#FFF6E5]/20 p-5 space-y-3.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Escribe tu mejor email…"
                aria-label="Correo electrónico para recibir 10% de descuento"
                className="w-full rounded-full px-4 py-3 text-sm bg-[#FFF6E5] text-[#18221D] placeholder:text-[#4D5C54]/70 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
              />
              <label className="flex items-start gap-2.5 text-xs text-[#FFF6E5]/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#F4C430]"
                />
                <span>Acepto la política de privacidad (RGPD) y recibir mi código de descuento único y novedades de LÜM Energy.</span>
              </label>
              {error && <p className="text-xs font-semibold text-[#F4C430]">{error}</p>}
              <button type="submit" disabled={submitting} className="w-full lum-btn-primary py-3 px-6 text-sm font-extrabold">
                {submitting ? 'Generando tu código…' : 'Quiero mi −10% ahora'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. PÁGINA DE INICIO (11 SECCIONES)
// ============================================================================
function HomePage({
  assets,
  onNavigate,
  onAddToCart,
  onRegisterDiscount,
  onShowToast
}) {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden lum-gradient-bg">
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ transform: `translateY(${Math.min(scrollY * 0.14, 70)}px)` }}
        >
          <BrandImg
            assetKey="heroEditorial"
            assets={assets}
            loading="eager"
            alt="Botella LÜM Energy FOCUS rodeada de flores naranjas, margaritas y rodajas de naranja y limón"
            className="w-full h-full object-cover object-center scale-105 opacity-35 md:opacity-30 mix-blend-multiply"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(125deg, rgba(238,142,94,0.84) 0%, rgba(242,153,46,0.72) 48%, rgba(244,196,48,0.78) 100%)'
            }}
          />
        </div>

        <BotanicalCorner className="absolute -bottom-8 -left-10 w-56 sm:w-72 opacity-80" />
        <BotanicalCorner flip className="absolute -top-6 -right-10 w-52 sm:w-64 opacity-70" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FFF6E5]/92 backdrop-blur-md border border-[#1B4D36]/15 shadow-sm mb-5">
                <BrandImg
                  assetKey="logoBrandGreen"
                  assets={assets}
                  loading="eager"
                  alt="Sello circular LÜM ENERGY"
                  className="w-7 h-7 object-contain"
                />
                <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#1B4D36]">
                  LÜM ENERGY · FOCUS
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-semibold text-[#18221D] leading-[1.06] tracking-tight">
                Foco sostenido.{' '}
                <span className="text-[#1B4D36] block sm:inline">0% crash.</span>{' '}
                <span className="italic font-normal text-[#FFF6E5] drop-shadow-[0_2px_12px_rgba(27,77,54,0.28)]">
                  100% natural.
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#18221D]/90 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                La primera bebida nootrópica <strong>Clean Label</strong> de España. Agua mineral con cafeína natural, L-teanina, complejo B, ginseng, jengibre y cítricos frescos.
              </p>

              <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
                {['355 ml', 'L-Teanina + Cafeína natural + Vit. B', '0% azúcar', '0% taurina'].map((chip) => (
                  <span
                    key={chip}
                    className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#FFF6E5]/88 text-[#1B4D36] border border-[#1B4D36]/15 shadow-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/tienda')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1B4D36] hover:bg-[#143B29] text-[#FFF6E5] font-bold text-sm sm:text-base shadow-[0_18px_36px_-12px_rgba(27,77,54,0.6)] transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <span>Comprar FOCUS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/ciencia')}
                  className="w-full sm:w-auto px-7 py-4 rounded-full border-2 border-[#1B4D36] bg-[#FFF6E5]/80 hover:bg-[#FFF6E5] text-[#1B4D36] font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5"
                >
                  Descubre la ciencia
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center">
              <div className="relative w-full max-w-[440px] sm:max-w-[500px] mx-auto">
                <div className="absolute -inset-6 rounded-full bg-[#FFF6E5]/55 blur-3xl animate-pulse" />

                <div className="relative lum-float rounded-[32px] p-2.5 bg-[#FFF6E5]/45 backdrop-blur-md border border-[#FFF6E5]/70 shadow-[0_32px_70px_-20px_rgba(27,77,54,0.42)]">
                  <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden">
                    <BrandImg
                      assetKey="heroEditorial"
                      assets={assets}
                      loading="eager"
                      alt="LÜM Energy FOCUS 355 ml rodeada de flores y cítricos frescos"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1B4D36]/80 via-[#1B4D36]/30 to-transparent" />

                    <div className="absolute top-3.5 right-3.5 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1B4D36]/85 backdrop-blur-sm p-1.5 border border-[#FFF6E5]/50 shadow-lg flex items-center justify-center">
                      <BrandImg
                        assetKey="logoWhite"
                        assets={assets}
                        loading="eager"
                        alt="Logo LÜM Energy Blanco"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-[#FFF6E5]">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#F4C430]">Clean Label · España</p>
                        <p className="font-serif text-xl sm:text-2xl font-semibold leading-none mt-1">FOCUS · 355 ml</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#FFF6E5] text-[#1B4D36] text-xs font-extrabold shadow">
                        Desde 3,50 €/ud.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDA DE 4 BENEFICIOS */}
      <section className="bg-[#FFF6E5] border-y border-[#1B4D36]/10 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: Brain, title: 'Foco sin nervios', desc: 'L-teanina + cafeína natural en equilibrio.' },
            { icon: ShieldCheck, title: 'Sin crash', desc: 'Energía estable sin picos ni bajones de azúcar.' },
            { icon: Leaf, title: '100% natural', desc: '0% azúcar añadido, 0% taurina, 0% artificial.' },
            { icon: Truck, title: 'Envío 24/48 h', desc: 'Entrega rápida directa a tu puerta en España.' }
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 70} className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border border-[#1B4D36]/10 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#EBF4EE] text-[#1B4D36] flex items-center justify-center shrink-0">
                <b.icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#1B4D36]">{b.title}</h2>
                <p className="text-xs text-[#4D5C54] mt-0.5 leading-relaxed">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. EL PROBLEMA + COMPARATIVA */}
      <section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <BotanicalCorner flip className="absolute -right-12 top-10 w-56 opacity-45" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-3">
              <UmlautMotif />
              <span>El problema real</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#18221D] leading-tight">
              Tu tercer café de las 16:00 te está robando productividad
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4D5C54] leading-relaxed">
              O te pasas de cafeína y acabas nervioso, o recurres a latas llenas de azúcar, taurina y edulcorantes que te pasan factura dos horas después. Rendir bien no debería costarte el bienestar.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-10 overflow-x-auto">
            <div className="min-w-[640px] rounded-[24px] overflow-hidden border border-[#1B4D36]/15 shadow-[0_20px_50px_-24px_rgba(27,77,54,0.18)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFF6E5]">
                    <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#4D5C54]">Criterio</th>
                    <th className="p-4 sm:p-5 text-sm font-serif font-bold text-[#1B4D36] bg-[#FDE7CF]/90 border-x border-[#1B4D36]/15">
                      LÜM Energy FOCUS
                    </th>
                    <th className="p-4 sm:p-5 text-xs font-bold text-[#4D5C54]">Energética tradicional</th>
                    <th className="p-4 sm:p-5 text-xs font-bold text-[#4D5C54]">Café de la tarde</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B4D36]/10 text-sm">
                  {[
                    ['Azúcar añadido', '0% azúcar añadido', 'Alto (hasta 50 g/lata)', 'Variable / con siropes'],
                    ['Taurina y químicos', '0% taurina · Clean Label', 'Taurina y sintéticos', 'Sin taurina'],
                    ['Edulcorantes artificiales', '0% sucralosa / aspartamo', 'Frecuentes en versiones Zero', 'No (si es solo)'],
                    ['Sensación y "crash"', 'Foco sereno, 0% crash', 'Pico brusco y bajón', 'Nerviosismo y acidez'],
                    ['Sinergia cognitiva', 'Cafeína natural + L-teanina + Vit. B', 'Solo estimulación agresiva', 'Solo cafeína sin modular']
                  ].map(([crit, lum, ener, caf]) => (
                    <tr key={crit} className="bg-white">
                      <td className="p-4 sm:p-5 font-semibold text-[#18221D]">{crit}</td>
                      <td className="p-4 sm:p-5 font-bold text-[#1B4D36] bg-[#FFF6E5]/60 border-x border-[#1B4D36]/15">
                        <span className="inline-flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1B4D36] shrink-0" />
                          {lum}
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-[#4D5C54]">{ener}</td>
                      <td className="p-4 sm:p-5 text-[#4D5C54]">{caf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA LA SINERGIA */}
      <section className="bg-[#FDE7CF] py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-3">
              <UmlautMotif />
              <span>Ciencia sin pedantería</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B4D36]">
              Cómo funciona nuestra sinergia
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5C54]">
              Cada ingrediente tiene una razón precisa dentro de los 355 ml de FOCUS.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {[
              {
                step: '01',
                title: 'Cafeína natural (~100 mg)',
                subtitle: 'Activación limpia',
                text: 'Aporta el impulso inicial de claridad y vigilia, calibrada por debajo de 32 mg/100 ml (~28 mg/100 ml) para una experiencia equilibrada.'
              },
              {
                step: '02',
                title: 'L-Teanina botánica',
                subtitle: 'El modulador del foco',
                text: 'Trabaja en equipo con la cafeína para suavizar la agitación nerviosa, prolongar el foco sostenido y evitar el temido bajón posterior.'
              },
              {
                step: '03',
                title: 'Vitaminas B + Ginseng y Jengibre',
                subtitle: 'Soporte metabólico',
                text: 'Apoyan el metabolismo energético normal y redondean una bebida fresca, cítrica y 100% libre de ingredientes artificiales.'
              }
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 100} className="bg-[#FFF6E5] rounded-[24px] p-7 border border-[#1B4D36]/12 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-4xl font-bold text-[#EE8E5E]">{s.step}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBF4EE] text-[#1B4D36]">
                      {s.subtitle}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">{s.title}</h3>
                  <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">{s.text}</p>
                </div>
                <div className="mt-6 h-1.5 w-full rounded-full bg-[#1B4D36]/10 overflow-hidden">
                  <div className="h-full lum-gradient-bg rounded-full" style={{ width: `${(idx + 1) * 33.3}%` }} />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/ciencia')}
              className="px-7 py-3.5 rounded-full border-2 border-[#1B4D36] text-[#1B4D36] hover:bg-[#1B4D36] hover:text-[#FFF6E5] font-bold text-sm transition inline-flex items-center gap-2"
            >
              <span>Ver toda la ciencia e ingredientes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. TIENDA DESTACADA */}
      <section className="bg-[#FFF6E5] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
                <UmlautMotif />
                <span>Tienda oficial D2C</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B4D36]">
                Elige tu formato FOCUS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tienda')}
              className="text-sm font-bold text-[#1B4D36] inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              Ver catálogo completo <ChevronRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                assets={assets}
                onAddToCart={onAddToCart}
                onOpenProduct={(slug) => onNavigate(`/producto/${slug}`)}
              />
            ))}
          </div>

          <div className="mt-16">
            <Reveal className="text-center mb-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36]">
                Próximamente: LÜM de Nuit
              </h3>
            </Reveal>
            <LumDeNuitCard assets={assets} />
          </div>
        </div>
      </section>

      {/* 6. TABLA COMPARATIVA DE FORMATOS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
              <UmlautMotif />
              <span>Compara y ahorra</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18221D]">
              Encuentra el formato ideal para tu ritmo
            </h2>
          </Reveal>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse rounded-[24px] overflow-hidden border border-[#1B4D36]/15 shadow-sm">
              <thead>
                <tr className="bg-[#FFF6E5] text-left text-xs uppercase tracking-wider text-[#4D5C54]">
                  <th className="p-4 sm:p-5">Formato</th>
                  <th className="p-4 sm:p-5">Precio</th>
                  <th className="p-4 sm:p-5">Precio por unidad</th>
                  <th className="p-4 sm:p-5">Ahorro</th>
                  <th className="p-4 sm:p-5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1B4D36]/10">
                {PRODUCTS.map((p) => (
                  <tr
                    key={p.id}
                    className={
                      p.featured
                        ? 'bg-[#FFF6E5]/95 ring-2 ring-inset ring-[#EE8E5E]'
                        : 'bg-white hover:bg-[#FFF6E5]/30 transition'
                    }
                  >
                    <td className="p-4 sm:p-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF6E5] border border-[#1B4D36]/10 shrink-0">
                          <BrandImg assetKey={p.imageKey} assets={assets} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          {p.featured && (
                            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full lum-gradient-bg text-[#1B4D36] mb-1">
                              Más elegido · Mejor precio
                            </span>
                          )}
                          <p className="font-serif font-semibold text-base text-[#1B4D36]">{p.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 font-serif text-lg font-bold text-[#18221D]">
                      {formatEuro(p.price)}{p.isSubscription ? '/mes' : ''}
                    </td>
                    <td className="p-4 sm:p-5 text-sm font-bold text-[#1B4D36]">
                      {formatEuro(p.unitPrice).replace(' €', ' €/ud.')}
                      {p.compareUnitPrice && (
                        <span className="ml-2 text-xs line-through font-normal text-[#4D5C54]/70">
                          {formatEuro(p.compareUnitPrice)}
                        </span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5">
                      {p.savingsText ? (
                        <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FDE7CF] text-[#1B4D36]">
                          {p.savingsText}
                        </span>
                      ) : (
                        <span className="text-xs text-[#4D5C54]">Precio estándar</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-right">
                      <button
                        type="button"
                        onClick={(e) => onAddToCart(p, 1, e)}
                        className="lum-btn-primary px-5 py-2.5 text-xs font-bold"
                      >
                        {p.isSubscription ? 'Unirme al Club' : 'Añadir'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. MOMENTOS DE USO */}
      <section className="bg-[#FFF6E5] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
              <UmlautMotif />
              <span>Rituales diarios</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1B4D36]">
              Un aliado para cada bloque de rendimiento
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Deep Work',
                badge: 'Oficina & Coworking',
                desc: 'Bloques de 3 horas de concentración sin distracciones ni picos de ansiedad en la tarde.',
                imgKey: 'clubLum',
                pos: 'object-center'
              },
              {
                title: 'Estudio',
                badge: 'Oposiciones & Universidad',
                desc: 'Claridad mental sostenida para memorizar, sintetizar y rendir mejor sin abusar del café.',
                imgKey: 'focusPack12',
                pos: 'object-center'
              },
              {
                title: 'Pre-entreno limpio',
                badge: 'CrossFit & Running',
                desc: 'Ligero en el estómago, sin azúcar añadido ni taurina, ideal 20-30 minutos antes de entrenar.',
                imgKey: 'heroEditorial',
                pos: 'object-center'
              }
            ].map((m, idx) => (
              <Reveal key={m.title} delay={idx * 90} className="group rounded-[24px] overflow-hidden bg-white border border-[#1B4D36]/12 shadow-sm flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative bg-[#FDE7CF]">
                  <BrandImg
                    assetKey={m.imgKey}
                    assets={assets}
                    alt={`Momento de uso: ${m.title}`}
                    className={`w-full h-full object-cover ${m.pos} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <span className="absolute top-4 left-4 text-[11px] font-bold px-3 py-1 rounded-full bg-[#FFF6E5]/95 text-[#1B4D36]">
                    {m.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">{m.title}</h3>
                  <p className="mt-2 text-sm text-[#4D5C54] leading-relaxed">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CIFRAS ANIMADAS */}
      <section className="bg-[#1B4D36] text-[#FFF6E5] py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { num: 0, suffix: '%', label: 'Azúcar añadido' },
            { num: 0, suffix: '%', label: 'Taurina y sintéticos' },
            { num: 100, prefix: '~', suffix: ' mg', label: 'Cafeína natural / botella' },
            { num: 355, suffix: ' ml', label: 'Formato ligero Clean Label' }
          ].map((st) => (
            <div key={st.label} className="p-4">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-[#F4C430]">
                <CountUp target={st.num} prefix={st.prefix || ''} suffix={st.suffix} />
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#FFF6E5]/85">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. RESEÑAS EN CARRUSEL */}
      <section className="bg-[#FDE7CF]/70 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
                <UmlautMotif />
                <span>Comunidad High Performer</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18221D]">
                Lo que dicen quienes cambian el ritual
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length)}
                className="w-10 h-10 rounded-full border border-[#1B4D36]/30 bg-white flex items-center justify-center text-[#1B4D36] hover:bg-[#1B4D36] hover:text-white transition"
                aria-label="Testimonio anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % SAMPLE_REVIEWS.length)}
                className="w-10 h-10 rounded-full border border-[#1B4D36]/30 bg-white flex items-center justify-center text-[#1B4D36] hover:bg-[#1B4D36] hover:text-white transition"
                aria-label="Siguiente testimonio"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-[#1B4D36]/12 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
              <div className="flex items-center gap-1 text-[#F2992E]">
                {Array.from({ length: SAMPLE_REVIEWS[reviewIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#EBF4EE] text-[#1B4D36]">
                {SAMPLE_REVIEWS[reviewIdx].tag}
              </span>
            </div>
            <blockquote className="font-serif text-xl sm:text-2xl text-[#18221D] leading-relaxed">
              “{SAMPLE_REVIEWS[reviewIdx].quote}”
            </blockquote>
            <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-bold text-sm text-[#1B4D36]">{SAMPLE_REVIEWS[reviewIdx].name}</p>
                <p className="text-xs text-[#4D5C54]">{SAMPLE_REVIEWS[reviewIdx].role}</p>
              </div>
              <div className="flex gap-1.5">
                {SAMPLE_REVIEWS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReviewIdx(i)}
                    aria-label={`Ver reseña ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${i === reviewIdx ? 'w-7 bg-[#1B4D36]' : 'w-2 bg-[#1B4D36]/25'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. BLOQUE CAPTACIÓN 10% */}
      <section className="bg-[#FFF6E5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DiscountCaptureBlock
            assets={assets}
            onRegisterDiscount={onRegisterDiscount}
            onShowToast={onShowToast}
          />
        </div>
      </section>

      {/* 11. MINI FAQ Y CTA FINAL */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">Preguntas frecuentes</h2>
            <p className="mt-2 text-sm text-[#4D5C54]">Resolvemos las dudas clave en segundos.</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.slice(0, 4).map((item, idx) => (
              <div key={item.q} className="rounded-2xl border border-[#1B4D36]/15 bg-[#FFF6E5]/55 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#18221D]"
                  aria-expanded={openFaq === idx}
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[#1B4D36] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-[#4D5C54] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[24px] lum-gradient-bg p-8 sm:p-12 text-center shadow-lg">
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18221D]">
              Pasa a la energía mental limpia hoy
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#18221D]/85 max-w-xl mx-auto">
              Foco sostenido · 0% crash · 100% natural. Envío en 24/48 h a toda España peninsular.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/tienda')}
                className="px-8 py-4 rounded-full bg-[#1B4D36] text-[#FFF6E5] font-bold text-sm hover:bg-[#143B29] transition"
              >
                Comprar FOCUS ahora
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/club')}
                className="px-7 py-4 rounded-full bg-[#FFF6E5] text-[#1B4D36] font-bold text-sm hover:bg-white transition"
              >
                Descubrir Club LÜM (3,50 €/ud.)
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 9. PÁGINA TIENDA (/tienda)
// ============================================================================
function ShopPage({ assets, onNavigate, onAddToCart, onRegisterDiscount, onShowToast }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (filter !== 'all') list = list.filter((p) => p.category === filter);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'unit-asc') list.sort((a, b) => a.unitPrice - b.unitPrice);
    return list;
  }, [filter, sort]);

  return (
    <div className="bg-[#FFF6E5] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
            <UmlautMotif />
            <span>Tienda LÜM Energy</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B4D36]">
            FOCUS · Clean Label 355 ml
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4D5C54]">
            Elige desde una botella de prueba hasta la suscripción mensual Club LÜM con el mejor precio por unidad (3,50 €/ud.).
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1B4D36]/12">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todos los formatos' },
              { id: 'individual', label: 'Unidad' },
              { id: 'packs', label: 'Packs D2C' },
              { id: 'suscripcion', label: 'Club LÜM' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                  filter === f.id
                    ? 'bg-[#1B4D36] text-[#FFF6E5]'
                    : 'bg-white text-[#1B4D36] border border-[#1B4D36]/20 hover:bg-[#EBF4EE]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="text-xs font-semibold text-[#4D5C54]">Ordenar:</label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full bg-white border border-[#1B4D36]/20 px-4 py-2 text-xs font-bold text-[#1B4D36] focus:outline-none focus:ring-2 focus:ring-[#1B4D36]"
            >
              <option value="featured">Recomendados</option>
              <option value="unit-asc">Mejor precio por unidad</option>
              <option value="price-asc">Precio total: menor a mayor</option>
              <option value="price-desc">Precio total: mayor a menor</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              assets={assets}
              onAddToCart={onAddToCart}
              onOpenProduct={(slug) => onNavigate(`/producto/${slug}`)}
            />
          ))}
        </div>

        <section className="mt-20 pt-14 border-t border-[#1B4D36]/12">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">
              Próximamente: LÜM de Nuit
            </h2>
          </div>
          <LumDeNuitCard assets={assets} />
        </section>

        <div className="mt-20">
          <DiscountCaptureBlock
            assets={assets}
            onRegisterDiscount={onRegisterDiscount}
            onShowToast={onShowToast}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. FICHA DE PRODUCTO (/producto/:slug)
// ============================================================================
function ProductDetailPage({ slug, assets, onNavigate, onAddToCart }) {
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState('ingredientes');

  useEffect(() => {
    setActiveImgIdx(0);
    setQty(1);
  }, [slug]);

  const upsells = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#FFF6E5] min-h-screen py-8 sm:py-14 pb-28 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Ruta de navegación" className="text-xs text-[#4D5C54] mb-6 flex items-center gap-2">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#1B4D36]">Inicio</button>
          <span>/</span>
          <button type="button" onClick={() => onNavigate('/tienda')} className="hover:text-[#1B4D36]">Tienda</button>
          <span>/</span>
          <span className="font-bold text-[#1B4D36]">{product.shortName}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setZoomed(!zoomed)}
              className="relative aspect-square rounded-[24px] overflow-hidden bg-white border border-[#1B4D36]/12 shadow-sm cursor-zoom-in flex items-center justify-center"
              title="Haz clic para acercar o alejar"
            >
              <BrandImg
                assetKey={product.galleryKeys[activeImgIdx]}
                assets={assets}
                alt={product.name}
                className={`w-full h-full transition-transform duration-500 ${
                  product.galleryKeys[activeImgIdx] === 'heroEditorial' ? 'object-cover' : 'object-contain p-4'
                } ${zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'}`}
              />
              <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[#FFF6E5]/90 text-[#1B4D36] text-[11px] font-bold flex items-center gap-1.5 shadow">
                <Eye className="w-3.5 h-3.5" /> {zoomed ? 'Alejar' : 'Ampliar'}
              </span>
            </div>

            <div className="flex gap-3">
              {product.galleryKeys.map((gk, idx) => (
                <button
                  key={`${gk}-${idx}`}
                  type="button"
                  onClick={() => { setActiveImgIdx(idx); setZoomed(false); }}
                  className={`w-20 h-20 rounded-2xl overflow-hidden bg-white border-2 transition ${
                    activeImgIdx === idx ? 'border-[#1B4D36] shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <BrandImg
                    assetKey={gk}
                    assets={assets}
                    alt={`${product.name} vista ${idx + 1}`}
                    className={`w-full h-full ${gk === 'heroEditorial' ? 'object-cover' : 'object-contain p-1'}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-[24px] p-6 sm:p-9 border border-[#1B4D36]/12 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full lum-gradient-bg text-[#1B4D36]">
                {product.badge}
              </span>
              {product.savingsText && (
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#FDE7CF] text-[#1B4D36]">
                  {product.savingsText}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">{product.name}</h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[#18221D]">
                {formatEuro(product.price)}{product.isSubscription ? '/mes' : ''}
              </span>
              <span className="text-xs text-[#4D5C54]">IVA reducido 10% incluido</span>
            </div>

            <div className="mt-1 flex items-center gap-2 text-sm font-bold text-[#1B4D36]">
              <span>{formatEuro(product.unitPrice).replace(' €', ' €/ud.')}</span>
              {product.compareUnitPrice && (
                <span className="line-through text-[#4D5C54]/70 font-normal">
                  {formatEuro(product.compareUnitPrice).replace(' €', ' €/ud.')}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#4D5C54] leading-relaxed">{product.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['0% azúcar', '0% taurina', '100% natural', '355 ml'].map((b) => (
                <span key={b} className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#EBF4EE] text-[#1B4D36] inline-flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5" /> {b}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#18221D]">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Leaf className="w-4 h-4 text-[#1B4D36] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#1B4D36]/25 bg-[#FFF6E5] px-1.5 py-1.5">
                <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white" aria-label="Menos">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center font-bold text-sm">{qty}</span>
                <button type="button" onClick={() => setQty(q => Math.min(20, q + 1))} className="w-8 h-8 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white" aria-label="Más">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={(e) => onAddToCart(product, qty, e)}
                className="flex-1 lum-btn-primary py-3.5 px-6 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Añadir al carrito · {formatEuro(product.price * qty)}</span>
              </button>
            </div>

            <div className="mt-5 p-3.5 rounded-2xl bg-[#FFF6E5] border border-[#1B4D36]/15 flex items-start gap-2.5 text-xs text-[#4D5C54]">
              <AlertCircle className="w-4 h-4 text-[#1B4D36] shrink-0 mt-0.5" />
              <p>
                Contiene cafeína (~100 mg/botella). No recomendado para menores de 18 años, embarazadas ni personas sensibles a la cafeína.
              </p>
            </div>

            <div className="mt-6 divide-y divide-[#1B4D36]/12 border-t border-[#1B4D36]/12">
              {[
                {
                  id: 'ingredientes',
                  title: 'Ingredientes Clean Label',
                  content: 'Agua mineral infusionada con botánicos seleccionados, aceites esenciales y aromas naturales de cítricos (naranja/limón), cafeína natural (~28 mg/100 ml), L-teanina, complejo de vitaminas B, extracto de ginseng, jengibre concentrado. 0% azúcar añadido, 0% taurina, 0% edulcorantes artificiales.'
                },
                {
                  id: 'como-tomarlo',
                  title: 'Cómo tomarlo',
                  content: 'Sírvelo bien frío (4–6 °C). Tómalo 15–25 minutos antes de iniciar tu bloque de Deep Work, sesión de estudio o entrenamiento funcional. Recomendamos no superar 2 botellas al día.'
                },
                {
                  id: 'envios',
                  title: 'Envíos 24/48 h y devoluciones',
                  content: 'Despachamos en 24/48 h laborables en España peninsular con seguimiento. En el Club LÜM puedes pausar o saltar tu envío en 1 clic sin compromiso.'
                },
                {
                  id: 'faq',
                  title: 'Preguntas frecuentes',
                  content: '¿Produce nerviosismo? La L-teanina equilibra la cafeína natural para ofrecer una concentración serena y sostenida sin crash.'
                }
              ].map((acc) => (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAcc(openAcc === acc.id ? '' : acc.id)}
                    className="w-full py-4 flex items-center justify-between text-sm font-bold text-[#1B4D36]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openAcc === acc.id ? 'rotate-180' : ''}`} />
                  </button>
                  {openAcc === acc.id && (
                    <p className="pb-4 text-xs sm:text-sm text-[#4D5C54] leading-relaxed">{acc.content}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36] mb-6">
            Combínalo o ahorra más con…
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {upsells.map((u) => (
              <ProductCard
                key={u.id}
                product={u}
                assets={assets}
                onAddToCart={onAddToCart}
                onOpenProduct={(s) => onNavigate(`/producto/${s}`)}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36] mb-6">
            Opiniones de clientes (ejemplos editables)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SAMPLE_REVIEWS.slice(0, 2).map((r) => (
              <div key={r.id} className="bg-white rounded-2xl p-6 border border-[#1B4D36]/12">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex gap-1 text-[#F2992E]">
                    {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                  </div>
                  <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EBF4EE] text-[#1B4D36]">{r.tag}</span>
                </div>
                <p className="text-sm text-[#18221D] italic">“{r.quote}”</p>
                <p className="mt-3 text-xs font-bold text-[#1B4D36]">{r.name} · <span className="font-normal text-[#4D5C54]">{r.role}</span></p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#1B4D36]/15 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-10px_30px_rgba(27,77,54,0.12)]">
        <div>
          <p className="text-xs font-bold text-[#1B4D36] leading-tight">{product.shortName}</p>
          <p className="font-serif text-lg font-bold text-[#18221D] leading-tight">
            {formatEuro(product.price * qty)} <span className="text-[11px] font-sans font-semibold text-[#4D5C54]">({formatEuro(product.unitPrice).replace(' €', ' €/ud.')})</span>
          </p>
        </div>
        <button
          type="button"
          onClick={(e) => onAddToCart(product, qty, e)}
          className="lum-btn-primary px-5 py-3 text-xs font-extrabold"
        >
          Añadir al carrito
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 11. PÁGINA CIENCIA E INGREDIENTES (/ciencia)
// ============================================================================
function SciencePage({ onNavigate }) {
  return (
    <div className="bg-[#FFF6E5]">
      <section className="py-14 sm:py-20 bg-[#FDE7CF]/65 border-b border-[#1B4D36]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-3">
            <UmlautMotif />
            <span>Ciencia e ingredientes</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B4D36]">
            Formulación Clean Label con propósito real
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#4D5C54] max-w-2xl mx-auto leading-relaxed">
            Sin fórmulas opacas ni promesas vacías. Combinamos botánicos naturales y micronutrientes esenciales para ofrecer apoyo al foco y la concentración diaria sin comprometer tu bienestar.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCIENCE_INGREDIENTS.map((ing, i) => (
            <Reveal key={ing.name} delay={i * 60} className="bg-white rounded-[22px] p-6 border border-[#1B4D36]/12 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-[#EBF4EE] text-[#1B4D36] flex items-center justify-center mb-4">
                <ing.icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#EE8E5E]">{ing.origin}</span>
              <h2 className="font-serif text-2xl font-semibold text-[#1B4D36] mt-1">{ing.name}</h2>
              <p className="text-xs font-bold text-[#18221D] mt-1">{ing.dose}</p>
              <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">{ing.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 border-y border-[#1B4D36]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-[22px] bg-[#FFF6E5] p-7 border border-[#1B4D36]/12">
            <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">Sinergia Cafeína + L-Teanina</h3>
            <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
              La cafeína natural aporta apoyo al estado de alerta; la L-teanina suaviza la sensación de nerviosismo y ayuda a mantener una concentración estable, reduciendo el bajón asociado a las bebidas energéticas convencionales.
            </p>
          </div>
          <div className="rounded-[22px] bg-[#FDE7CF]/70 p-7 border border-[#1B4D36]/12">
            <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">Nivel inteligente: 28 mg/100 ml</h3>
            <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
              Calibramos FOCUS a ~28 mg/100 ml (~100 mg por botella de 355 ml), deliberadamente <strong>por debajo del umbral de 32 mg/100 ml</strong> que define a las bebidas energéticas de alto contenido en cafeína.
            </p>
          </div>
          <div className="rounded-[22px] bg-[#EBF4EE] p-7 border border-[#1B4D36]/12">
            <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">¿Qué significa Clean Label?</h3>
            <p className="mt-3 text-sm text-[#4D5C54] leading-relaxed">
              Etiqueta corta, comprensible y honesta: 0% azúcar añadido, 0% taurina, 0% edulcorantes artificiales y trazabilidad transparente de cada extracto botánico.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-6 sm:p-9 border border-[#1B4D36]/15 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36]">
              Información nutricional (ficha editable)
            </h2>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFF6E5] text-[#1B4D36]">
              Envase de 355 ml
            </span>
          </div>

          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1B4D36]/20 text-left text-xs uppercase text-[#4D5C54]">
                <th className="py-3">Nutriente / Compuesto</th>
                <th className="py-3">Por 100 ml</th>
                <th className="py-3">Por botella (355 ml)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B4D36]/10">
              {[
                ['Valor energético', '[por completar]', '[por completar]'],
                ['Grasas / de las cuales saturadas', '[por completar]', '[por completar]'],
                ['Hidratos de carbono', '[por completar]', '[por completar]'],
                ['Azúcares añadidos', '0 g', '0 g'],
                ['Proteínas', '[por completar]', '[por completar]'],
                ['Sal', '[por completar]', '[por completar]'],
                ['Cafeína natural', '~28 mg', '~100 mg'],
                ['L-Teanina', '[por completar]', '[por completar]'],
                ['Complejo de Vitaminas B (% VRN)', '[por completar]', '[por completar]'],
                ['Extracto de ginseng y jengibre', '[por completar]', '[por completar]']
              ].map(([n, c100, c355]) => (
                <tr key={n}>
                  <td className="py-3 font-semibold text-[#18221D]">{n}</td>
                  <td className="py-3 text-[#4D5C54] font-mono text-xs">{c100}</td>
                  <td className="py-3 text-[#1B4D36] font-mono text-xs font-semibold">{c355}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-5 text-xs text-[#4D5C54] leading-relaxed">
            * Los valores marcados como <code>[por completar]</code> se actualizarán con el certificado analítico definitivo de laboratorio del lote de producción. Contiene cafeína (~100 mg/botella). No recomendado para menores de 18 años, embarazadas ni personas sensibles a la cafeína.
          </p>

          <div className="mt-6">
            <button type="button" onClick={() => onNavigate('/tienda')} className="lum-btn-primary px-7 py-3.5 text-sm font-bold">
              Probar FOCUS ahora
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 12. PÁGINA CLUB LÜM (/club)
// ============================================================================
function ClubPage({ assets, onAddToCart, onShowToast }) {
  const clubProduct = PRODUCTS.find((p) => p.id === 'club-lum-12');
  const [demoState, setDemoState] = useState('activo');

  return (
    <div className="bg-[#FFF6E5]">
      <section className="bg-[#1B4D36] text-[#FFF6E5] py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute -right-24 top-0 w-96 h-96 rounded-full lum-gradient-bg opacity-20 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <BrandImg assetKey="logoWhite" assets={assets} alt="Logo LÜM Blanco" className="w-10 h-10 object-contain" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F4C430]">Suscripción Flexible · Club LÜM</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-tight">
              Tu foco asegurado cada mes al mejor precio: 3,50 €/ud.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#FFF6E5]/85 leading-relaxed">
              Recibe 12 botellas de FOCUS en tu puerta cada mes por <strong>42,00 €/mes</strong> (ahorras 5,40 € cada mes frente al precio suelto de 3,95 €). Control total en 1 clic, cero permanencia.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {clubProduct.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Leaf className="w-4 h-4 text-[#F4C430] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={(e) => onAddToCart(clubProduct, 1, e)}
                className="lum-btn-primary px-8 py-4 text-sm sm:text-base font-extrabold"
              >
                Unirme al Club LÜM · 42 €/mes
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] overflow-hidden bg-[#FFF6E5] p-3 shadow-2xl max-w-md mx-auto">
              <BrandImg assetKey="clubLum" assets={assets} alt="Caja oficial de suscripción LÜM Club 12 unidades" className="w-full rounded-[20px] object-cover aspect-square" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36] text-center mb-10">
          Cómo funciona en 3 pasos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: '1', t: 'Activas tu Club LÜM', d: '12 botellas de FOCUS al mes por 42,00 € (3,50 €/ud.) con envío incluido.' },
            { n: '2', t: 'Recibes tu caja cada mes', d: 'Entrega en 24/48 h antes de quedarte sin reservas en tu nevera.' },
            { n: '3', t: 'Pausas o saltas en 1 clic', d: '¿Te vas de viaje o aún te quedan botellas? Pausa o salta el envío al instante.' }
          ].map((s) => (
            <div key={s.n} className="bg-white rounded-[22px] p-7 border border-[#1B4D36]/12 shadow-sm">
              <span className="w-10 h-10 rounded-full lum-gradient-bg text-[#1B4D36] font-serif font-bold text-lg inline-flex items-center justify-center mb-4">
                {s.n}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">{s.t}</h3>
              <p className="mt-2 text-sm text-[#4D5C54] leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-[24px] p-6 sm:p-9 border border-[#1B4D36]/15 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EE8E5E]">Control sin fricción</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36] mt-1">
              Prueba tu panel de control en 1 clic
            </h3>
            <p className="mt-2 text-sm text-[#4D5C54]">
              En el Club LÜM nunca te atamos. Así de fácil gestionas tu próximo envío mensual:
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF4EE] text-xs font-bold text-[#1B4D36]">
              Estado actual demo:{' '}
              {demoState === 'activo' && 'Envío programado (próximo día 1)'}
              {demoState === 'pausado' && 'Suscripción pausada (0 € cobro)'}
              {demoState === 'saltado' && 'Próximo envío saltado al mes siguiente'}
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => {
                setDemoState(demoState === 'pausado' ? 'activo' : 'pausado');
                onShowToast(demoState === 'pausado' ? 'Suscripción demo reactivada' : 'Suscripción demo pausada en 1 clic');
              }}
              className="px-5 py-3 rounded-full border-2 border-[#1B4D36] text-[#1B4D36] font-bold text-xs flex items-center gap-2 hover:bg-[#1B4D36] hover:text-white transition"
            >
              <PauseCircle className="w-4 h-4" />
              {demoState === 'pausado' ? 'Reactivar envío' : 'Pausar envío'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDemoState('saltado');
                onShowToast('Próximo envío saltado sin coste (modo demo)');
              }}
              className="px-5 py-3 rounded-full bg-[#FDE7CF] text-[#1B4D36] font-bold text-xs flex items-center gap-2 hover:bg-[#EE8E5E]/40 transition"
            >
              <SkipForward className="w-4 h-4" />
              Saltar próximo envío
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[22px] bg-white p-7 border border-[#1B4D36]/12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4D5C54]">Compra suelta (12 uds.)</p>
            <p className="font-serif text-3xl font-bold text-[#4D5C54] mt-2">47,40 € <span className="text-sm font-sans font-normal">(3,95 €/ud.)</span></p>
            <p className="mt-2 text-xs text-[#4D5C54]">Sin acceso al Protocolo LÜM Deep Work ni reposición automática.</p>
          </div>
          <div className="rounded-[22px] lum-gradient-bg p-7 text-[#18221D] shadow-md">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1B4D36]">Suscripción Club LÜM (12 uds./mes)</p>
            <p className="font-serif text-3xl font-bold text-[#18221D] mt-2">42,00 €/mes <span className="text-sm font-sans font-bold text-[#1B4D36]">(3,50 €/ud.)</span></p>
            <p className="mt-2 text-xs font-semibold text-[#1B4D36]">Ahorras 5,40 € cada mes (64,80 €/año) + Protocolo Deep Work + control en 1 clic.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 13. PÁGINA NUESTRA HISTORIA (/historia)
// ============================================================================
function HistoryPage({ assets }) {
  return (
    <div className="bg-[#FFF6E5]">
      <section className="py-16 sm:py-24 bg-[#FDE7CF]/70 relative overflow-hidden">
        <BotanicalCorner className="absolute -left-10 -bottom-10 w-56 opacity-60" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <BrandImg assetKey="logoDarkGreen" assets={assets} alt="Logo LÜM Energy Verde Oscuro" className="w-20 h-20 mx-auto mb-5 object-contain" />
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B4D36]">
            Rendir bien no debería costarte la salud
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4D5C54] max-w-2xl mx-auto leading-relaxed">
            Nacimos para acabar con una falsa elección: o aguantas el agotamiento mental, o ingieres latas cargadas de azúcar, taurina y estimulantes sintéticos.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="bg-white rounded-[24px] p-8 border border-[#1B4D36]/12 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EE8E5E]">Nuestro origen</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36] mt-2">
              Frente a la «pandemia del estrés»
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5C54] leading-relaxed">
              Estudiamos, trabajamos, emprendemos y entrenamos a un ritmo exigente. Ante esa «pandemia del estrés», la industria respondió con fórmulas artificiales diseñadas para darte un latigazo nervioso que termina en <em>crash</em>.
            </p>
          </Reveal>

          <Reveal delay={100} className="bg-white rounded-[24px] p-8 border border-[#1B4D36]/12 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EE8E5E]">Nuestro porqué</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D36] mt-2">
              Energía mental estable y 100% natural
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5C54] leading-relaxed">
              Creemos en una productividad serena, limpia y sostenible. Una botella que puedas disfrutar en tu escritorio o antes de entrenar con la tranquilidad de reconocer cada ingrediente.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Reveal className="rounded-[24px] bg-[#1B4D36] text-[#FFF6E5] p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F4C430]">Misión</span>
            <p className="mt-3 font-serif text-xl leading-relaxed">
              Desarrollar y comercializar soluciones líquidas funcionales, científicamente formuladas y 100% libres de ingredientes artificiales, para potenciar el bienestar físico y mental diario.
            </p>
          </Reveal>
          <Reveal delay={80} className="rounded-[24px] bg-[#FDE7CF] text-[#18221D] p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1B4D36]">Visión</span>
            <p className="mt-3 font-serif text-xl leading-relaxed text-[#1B4D36]">
              Ser la marca referente del bienestar funcional en España y liderar el estándar Clean Label en bebidas, con vocación de crecer a Europa.
            </p>
          </Reveal>
          <Reveal delay={160} className="rounded-[24px] bg-white p-8 border border-[#1B4D36]/12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EE8E5E]">Valores</span>
            <ul className="mt-3 space-y-2.5 text-sm text-[#18221D]">
              {['Naturalidad al 100%', 'Base científica rigurosa', 'Energía estable sin estimulantes químicos', 'Transparencia radical en etiqueta y trazabilidad'].map((v) => (
                <li key={v} className="flex items-start gap-2">
                  <Leaf className="w-4 h-4 text-[#1B4D36] shrink-0 mt-0.5" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="bg-white rounded-[24px] p-8 sm:p-10 border border-[#1B4D36]/12">
          <h2 className="font-serif text-3xl font-semibold text-[#1B4D36] mb-8">Nuestra hoja de ruta</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { fase: 'Hito 1', title: 'Lanzamiento FOCUS D2C', desc: 'Estreno online en España de nuestra fórmula insignia Clean Label de 355 ml.' },
              { fase: 'Hito 2', title: 'Comunidad Club LÜM', desc: 'Suscripción flexible con el Protocolo Deep Work y beneficios para miembros.' },
              { fase: 'Hito 3', title: '150 puntos B2B', desc: 'Desembarco en coworkings, boxes de CrossFit, gimnasios boutique y oficinas.' },
              { fase: 'Hito 4', title: 'LÜM de Nuit & Europa', desc: 'Lanzamiento de nuestra fórmula nocturna sin cafeína y expansión internacional.' }
            ].map((h) => (
              <div key={h.fase} className="relative pl-4 border-l-2 border-[#EE8E5E]">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EE8E5E]">{h.fase}</span>
                <h3 className="font-serif text-lg font-semibold text-[#1B4D36] mt-1">{h.title}</h3>
                <p className="mt-1.5 text-xs text-[#4D5C54] leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="rounded-[24px] bg-[#EBF4EE] p-8 border border-[#1B4D36]/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">Compromiso de transparencia</h3>
            <p className="mt-2 text-sm text-[#4D5C54] max-w-2xl">
              Publicamos nuestras fichas de ingredientes, origen de extractos botánicos y nivel exacto de cafeína natural para que siempre sepas qué entra en tu cuerpo.
            </p>
          </div>
          <span className="px-4 py-2 rounded-full bg-white text-[#1B4D36] font-bold text-xs border border-[#1B4D36]/20 shrink-0">
            Trazabilidad Clean Label
          </span>
        </Reveal>

        <Reveal className="bg-white rounded-[24px] p-8 sm:p-12 border border-[#1B4D36]/12 text-center shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
            <UmlautMotif />
            <span>Comunidad</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">Encuéntranos</h2>
          <p className="mt-2 text-sm sm:text-base text-[#4D5C54]">
            Encuéntranos en Instagram, TikTok y LinkedIn (<span className="font-semibold text-[#1B4D36]">@lumenergy</span>)
          </p>
          <div className="mt-7 flex items-center justify-center gap-5">
            {[
              { id: 'instagram', label: 'Instagram @lumenergy', href: 'https://instagram.com/lumenergy' },
              { id: 'tiktok', label: 'TikTok @lumenergy', href: 'https://tiktok.com/@lumenergy' },
              { id: 'linkedin', label: 'LinkedIn @lumenergy', href: 'https://linkedin.com/company/lumenergy' }
            ].map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="lum-social-btn w-14 h-14 rounded-full border border-[#1B4D36]/40 text-[#1B4D36] flex items-center justify-center transition-all duration-300"
              >
                <SocialIcon name={soc.id} className="w-6 h-6" />
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

// ============================================================================
// 14. PÁGINA B2B DISTRIBUIDORES Y RETAILERS (/distribuidores)
// ============================================================================
function DistributorsPage({ assets, onSaveDistributorLead, onShowToast }) {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    tipoNegocio: 'Coworking / Hub',
    ciudad: '',
    email: '',
    telefono: '',
    volumenMensual: '2 – 5 cajas (48 – 120 uds.)',
    mensaje: '',
    privacidad: false
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.nombre.trim() || !form.empresa.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Completa tu nombre, empresa y un email profesional válido.');
      return;
    }
    if (!form.privacidad) {
      setError('Acepta la política de privacidad para enviar tu solicitud.');
      return;
    }
    setSending(true);
    try {
      await onSaveDistributorLead(form);
      setSent(true);
      onShowToast('Solicitud B2B registrada correctamente (modo demo)');
    } catch {
      setError('Error al registrar tu solicitud. Inténtalo de nuevo.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#FFF6E5]">
      <section className="bg-[#1B4D36] text-[#FFF6E5] py-16 sm:py-22 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <BrandImg assetKey="logoWhite" assets={assets} alt="Logo LÜM Blanco" className="w-10 h-10 object-contain" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4C430]">Canal Profesional · B2B & Retail</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Lleva FOCUS a tu espacio
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#FFF6E5]/85 leading-relaxed max-w-2xl">
              Pensado para coworkings, oficinas con <em>corporate wellness</em>, boxes de CrossFit, gimnasios boutique, clubes de running, tiendas de alimentación saludable y distribuidores selectivos.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['IVA reducido 10%', '< 32 mg/100 ml cafeína', 'Margen retail ~39%', 'Caja de 24 uds.'].map((tag) => (
                <span key={tag} className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/12 text-[#F4C430] border border-[#F4C430]/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFF6E5] text-[#18221D] rounded-[24px] p-6 sm:p-8 shadow-xl">
            <h2 className="font-serif text-2xl font-semibold text-[#1B4D36]">Condiciones mayoristas</h2>
            <dl className="mt-4 space-y-3 text-sm divide-y divide-[#1B4D36]/12">
              <div className="pt-2 flex justify-between"><dt className="text-[#4D5C54]">Formato logístico</dt><dd className="font-bold text-[#1B4D36]">Caja de 24 uds. (355 ml)</dd></div>
              <div className="pt-3 flex justify-between"><dt className="text-[#4D5C54]">Tarifa mayorista neta</dt><dd className="font-bold text-[#1B4D36]">2,20 €/ud. neto</dd></div>
              <div className="pt-3 flex justify-between"><dt className="text-[#4D5C54]">Precio por caja</dt><dd className="font-bold text-[#1B4D36]">52,80 € + IVA (10%)</dd></div>
              <div className="pt-3 flex justify-between"><dt className="text-[#4D5C54]">PVP recomendado</dt><dd className="font-bold text-[#1B4D36]">3,95 € / botella</dd></div>
              <div className="pt-3 flex justify-between"><dt className="text-[#4D5C54]">Margen comercial estimado</dt><dd className="font-extrabold text-[#1B4D36] bg-[#FDE7CF] px-2.5 py-0.5 rounded-full">~39% neto</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { t: 'Fuera del lineal energético', d: 'Ubicable en neveras grab & go junto a cafés fríos y kombuchas, sin estigma sanitario.' },
            { t: 'Ventaja fiscal IVA 10%', d: 'Sin azúcar ni edulcorantes añadidos: tributa al 10% frente al 21% de las energéticas.' },
            { t: 'Demanda validada D2C', d: 'Tracción digital previa y comunidad activa en las principales ciudades españolas.' },
            { t: 'Activaciones en tu espacio', d: 'PLV minimalista, neveras serigrafiadas, códigos QR y eventos «Focus Fridays» y «Clean WODs».' }
          ].map((c) => (
            <div key={c.t} className="bg-white rounded-[20px] p-6 border border-[#1B4D36]/12 shadow-sm">
              <Building2 className="w-5 h-5 text-[#1B4D36] mb-3" />
              <h3 className="font-serif text-xl font-semibold text-[#1B4D36]">{c.t}</h3>
              <p className="mt-2 text-xs sm:text-sm text-[#4D5C54] leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-3xl mx-auto bg-white rounded-[24px] p-6 sm:p-10 border border-[#1B4D36]/15 shadow-sm">
          <h2 className="font-serif text-3xl font-semibold text-[#1B4D36]">Contacta con nosotros</h2>
          <p className="mt-1 text-sm text-[#4D5C54]">
            Déjanos los datos de tu espacio y nuestro equipo comercial te enviará dossier y muestras en menos de 24 h.
          </p>

          {sent ? (
            <div className="mt-6 p-6 rounded-2xl bg-[#EBF4EE] border border-[#1B4D36]/20 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#1B4D36] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#1B4D36]">¡Solicitud recibida!</h3>
              <p className="text-sm text-[#4D5C54]">
                Hemos registrado tu consulta comercial para nuestro equipo en <strong>lum.energy@gmail.com</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Nombre completo *</label>
                <input required type="text" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="lum-input" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Empresa / Espacio *</label>
                <input required type="text" value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} className="lum-input" placeholder="Nombre de tu negocio" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Tipo de negocio</label>
                <select value={form.tipoNegocio} onChange={(e) => setForm({ ...form, tipoNegocio: e.target.value })} className="lum-input">
                  <option>Coworking / Hub</option>
                  <option>Oficina / Corporate Wellness</option>
                  <option>Box de CrossFit</option>
                  <option>Gimnasio boutique / Club running</option>
                  <option>Tienda alimentación saludable</option>
                  <option>Distribuidor profesional</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Ciudad *</label>
                <input required type="text" value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} className="lum-input" placeholder="Madrid, Barcelona, Valencia…" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Email profesional *</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="lum-input" placeholder="nombre@empresa.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Teléfono</label>
                <input type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="lum-input" placeholder="+34 600 000 000" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Volumen estimado mensual</label>
                <select value={form.volumenMensual} onChange={(e) => setForm({ ...form, volumenMensual: e.target.value })} className="lum-input">
                  <option>1 caja (24 uds. · prueba inicial)</option>
                  <option>2 – 5 cajas (48 – 120 uds.)</option>
                  <option>6 – 15 cajas (144 – 360 uds.)</option>
                  <option>Más de 15 cajas / Distribución regional</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Mensaje</label>
                <textarea rows={3} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} className="lum-input rounded-2xl" placeholder="Cuéntanos sobre tu espacio, neveras disponibles o si te interesa una activación Focus Friday / Clean WOD…" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-2.5 text-xs text-[#4D5C54] cursor-pointer">
                  <input type="checkbox" checked={form.privacidad} onChange={(e) => setForm({ ...form, privacidad: e.target.checked })} className="mt-0.5 accent-[#1B4D36]" />
                  <span>He leído y acepto la política de privacidad para gestionar mi consulta comercial.</span>
                </label>
              </div>
              {error && <p className="sm:col-span-2 text-xs font-bold text-[#EE8E5E]">{error}</p>}
              <div className="sm:col-span-2">
                <button type="submit" disabled={sending} className="w-full lum-btn-primary py-3.5 text-sm font-extrabold">
                  {sending ? 'Enviando solicitud…' : 'Solicitar condiciones B2B y muestras'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 15. PÁGINA CONTACTO (/contacto)
// ============================================================================
function ContactPage({ onNavigate, onSaveContactMessage, onShowToast }) {
  const [form, setForm] = useState({ nombre: '', email: '', asunto: 'Consulta sobre pedidos', mensaje: '', privacidad: false });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.mensaje || !form.privacidad) return;
    setSending(true);
    await onSaveContactMessage(form);
    setSending(false);
    setSent(true);
    onShowToast('Mensaje enviado correctamente. Te responderemos muy pronto.');
  };

  return (
    <div className="bg-[#FFF6E5] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36]">
            <UmlautMotif />
            <span>Hablemos</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B4D36]">Estamos aquí para ayudarte</h1>
          <p className="text-sm sm:text-base text-[#4D5C54] leading-relaxed">
            Dudas sobre tu pedido, el Club LÜM, ingredientes o colaboraciones: escríbenos y te respondemos en persona.
          </p>

          <div className="bg-white rounded-[22px] p-6 border border-[#1B4D36]/12 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#1B4D36]" />
              <a href="mailto:lum.energy@gmail.com" className="font-bold text-[#1B4D36] hover:underline">lum.energy@gmail.com</a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#1B4D36]" />
              <span className="text-[#4D5C54]">Lunes a viernes · 09:00 – 18:30 (CET)</span>
            </div>
            <div className="pt-2 border-t border-[#1B4D36]/10 flex items-center gap-3">
              {['instagram', 'tiktok', 'linkedin'].map((s) => (
                <a key={s} href={`https://${s}.com`} target="_blank" rel="noopener noreferrer" aria-label={s} className="lum-social-btn w-10 h-10 rounded-full border border-[#1B4D36]/30 text-[#1B4D36] flex items-center justify-center">
                  <SocialIcon name={s} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <button type="button" onClick={() => onNavigate('/faq')} className="text-sm font-bold text-[#1B4D36] inline-flex items-center gap-1.5 hover:underline">
            <HelpCircle className="w-4 h-4" /> Consulta primero nuestras Preguntas Frecuentes
          </button>
        </div>

        <div className="lg:col-span-7 bg-white rounded-[24px] p-6 sm:p-9 border border-[#1B4D36]/15 shadow-sm">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#1B4D36] mx-auto" />
              <h2 className="font-serif text-3xl text-[#1B4D36]">¡Gracias por escribirnos!</h2>
              <p className="text-sm text-[#4D5C54]">Hemos guardado tu mensaje y te contestaremos en menos de 24 horas laborables.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1B4D36]">Envíanos un mensaje</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Nombre *</label>
                  <input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="lum-input" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Email *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="lum-input" placeholder="tu@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Asunto</label>
                <select value={form.asunto} onChange={(e) => setForm({ ...form, asunto: e.target.value })} className="lum-input">
                  <option>Consulta sobre pedidos</option>
                  <option>Suscripción Club LÜM</option>
                  <option>Ciencia e ingredientes</option>
                  <option>Prensa / Colaboraciones / Embajadores</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Mensaje *</label>
                <textarea required rows={4} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} className="lum-input rounded-2xl" placeholder="¿En qué te podemos ayudar?" />
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[#4D5C54] cursor-pointer">
                <input required type="checkbox" checked={form.privacidad} onChange={(e) => setForm({ ...form, privacidad: e.target.checked })} className="mt-0.5 accent-[#1B4D36]" />
                <span>Acepto la política de privacidad para recibir respuesta a esta consulta.</span>
              </label>
              <button type="submit" disabled={sending} className="w-full lum-btn-primary py-3.5 text-sm font-extrabold">
                {sending ? 'Enviando…' : 'Enviar mensaje'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 16. CHECKOUT DEMO COMPLETO
// ============================================================================
function CheckoutPage({
  cart,
  assets,
  appliedPromo,
  onApplyPromo,
  onClearPromo,
  onCompleteOrder,
  onNavigate
}) {
  const [summaryOpenMobile, setSummaryOpenMobile] = useState(false);
  const [promoInput, setPromoInput] = useState(appliedPromo?.code || '');
  const [promoMsg, setPromoMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const [form, setForm] = useState({
    email: '',
    newsletter: true,
    nombre: '',
    apellidos: '',
    direccion: '',
    piso: '',
    cp: '',
    ciudad: '',
    provincia: '',
    telefono: '',
    billingSame: true,
    terms: false,
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: ''
  });
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce((s, item) => s + item.product.price * item.qty, 0);
  const discount = appliedPromo ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal - discount);
  const baseImponible = total / 1.1;
  const iva10 = total - baseImponible;

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const validateAll = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Introduce un email válido.';
    if (form.nombre.trim().length < 2) e.nombre = 'Nombre obligatorio.';
    if (form.apellidos.trim().length < 2) e.apellidos = 'Apellidos obligatorios.';
    if (form.direccion.trim().length < 5) e.direccion = 'Indica calle y número.';
    if (!/^\d{5}$/.test(form.cp.trim())) e.cp = 'El código postal debe tener 5 dígitos.';
    if (form.ciudad.trim().length < 2) e.ciudad = 'Ciudad obligatoria.';
    if (form.provincia.trim().length < 2) e.provincia = 'Provincia obligatoria.';
    if (form.telefono.replace(/\D/g, '').length < 9) e.telefono = 'Teléfono válido de 9 dígitos.';

    if (paymentMethod === 'card') {
      if (!luhnCheck(form.cardNumber)) e.cardNumber = 'Número de tarjeta no válido (verificación Luhn).';
      if (form.cardName.trim().length < 3) e.cardName = 'Indica el titular de la tarjeta.';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = 'Formato MM/AA.';
      if (!/^\d{3,4}$/.test(form.cardCvc)) e.cardCvc = 'CVC de 3 o 4 dígitos.';
    }
    if (!form.terms) e.terms = 'Debes aceptar los términos y condiciones.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePromo = async (e) => {
    e.preventDefault();
    setPromoMsg('');
    const res = await onApplyPromo(promoInput.trim().toUpperCase());
    setPromoMsg(res.message);
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    setProcessing(true);
    setTimeout(async () => {
      await onCompleteOrder({
        customer: form,
        paymentMethod,
        subtotal,
        discount,
        iva10,
        total,
        promoCode: appliedPromo?.code || null
      });
      setProcessing(false);
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FFF6E5] min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-[24px] p-8 sm:p-12 text-center max-w-md border border-[#1B4D36]/15 shadow-sm">
          <ShoppingBag className="w-10 h-10 text-[#1B4D36] mx-auto mb-3" />
          <h1 className="font-serif text-3xl font-semibold text-[#1B4D36]">Tu carrito está vacío</h1>
          <p className="mt-2 text-sm text-[#4D5C54]">Añade FOCUS o únete al Club LÜM antes de pasar por caja.</p>
          <button type="button" onClick={() => onNavigate('/tienda')} className="mt-6 lum-btn-primary px-7 py-3 text-sm font-bold">
            Ir a la tienda
          </button>
        </div>
      </div>
    );
  }

  const cardBrand = detectCardBrand(form.cardNumber);

  const OrderSummaryCard = (
    <div className="bg-white rounded-[24px] p-6 border border-[#1B4D36]/15 shadow-sm space-y-5">
      <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">Resumen del pedido</h2>
      <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1">
        {cart.map(({ product, qty }) => (
          <div key={product.id} className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF6E5] border border-[#1B4D36]/10 shrink-0 relative">
              <BrandImg assetKey={product.imageKey} assets={assets} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#18221D] truncate">{product.name}</p>
              <p className="text-[11px] text-[#4D5C54]">Cant.: {qty} · {formatEuro(product.unitPrice).replace(' €', ' €/ud.')}</p>
            </div>
            <p className="text-sm font-bold text-[#1B4D36]">{formatEuro(product.price * qty)}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handlePromo} className="pt-4 border-t border-[#1B4D36]/10 space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
            placeholder="Código LUM10-XXXXXX"
            className="flex-1 rounded-full border border-[#1B4D36]/25 px-4 py-2 text-xs font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#1B4D36]"
          />
          <button type="submit" className="px-4 py-2 rounded-full bg-[#1B4D36] text-[#FFF6E5] text-xs font-bold hover:bg-[#143B29]">
            Aplicar
          </button>
        </div>
        {appliedPromo && (
          <div className="flex items-center justify-between text-xs bg-[#EBF4EE] text-[#1B4D36] px-3 py-1.5 rounded-xl font-semibold">
            <span>✓ Código {appliedPromo.code} (−10%) aplicado</span>
            <button type="button" onClick={onClearPromo} className="underline text-[11px]">Quitar</button>
          </div>
        )}
        {promoMsg && !appliedPromo && <p className="text-xs text-[#EE8E5E] font-semibold">{promoMsg}</p>}
      </form>

      <div className="pt-4 border-t border-[#1B4D36]/10 space-y-2 text-sm">
        <div className="flex justify-between text-[#4D5C54]"><span>Subtotal</span><span>{formatEuro(subtotal)}</span></div>
        {discount > 0 && (
          <div className="flex justify-between text-[#1B4D36] font-bold">
            <span>Descuento 10% ({appliedPromo.code})</span>
            <span>−{formatEuro(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#4D5C54]"><span>Envío 24/48 h</span><span className="font-bold text-[#1B4D36]">Gratis</span></div>
        <div className="flex justify-between text-xs text-[#4D5C54]">
          <span>IVA reducido incluido (10%)</span>
          <span>{formatEuro(iva10)}</span>
        </div>
        <div className="pt-3 border-t border-[#1B4D36]/15 flex justify-between items-baseline">
          <span className="font-serif text-lg font-bold text-[#18221D]">Total</span>
          <span className="font-serif text-2xl font-bold text-[#1B4D36]">{formatEuro(total)}</span>
        </div>
      </div>

      <p className="text-[11px] text-[#4D5C54] bg-[#FFF6E5] p-3 rounded-xl border border-[#1B4D36]/10">
        Modo demostración: no se conecta a ninguna pasarela de cobro ni se realiza ningún cargo real.
      </p>
    </div>
  );

  return (
    <div className="bg-[#FFF6E5] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">Finalizar compra</h1>
          <div className="flex items-center gap-2 text-xs font-bold text-[#1B4D36]">
            <span className="px-3 py-1 rounded-full bg-[#1B4D36] text-[#FFF6E5]">1. Datos</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            <span className="px-3 py-1 rounded-full bg-[#EBF4EE]">2. Envío</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            <span className="px-3 py-1 rounded-full bg-[#EBF4EE]">3. Pago</span>
          </div>
        </div>

        <div className="lg:hidden mb-6">
          <button
            type="button"
            onClick={() => setSummaryOpenMobile(!summaryOpenMobile)}
            className="w-full bg-white rounded-2xl p-4 border border-[#1B4D36]/15 flex items-center justify-between font-bold text-sm text-[#1B4D36]"
          >
            <span className="flex items-center gap-2"><ShoppingBag className="w-4 h-4" /> {summaryOpenMobile ? 'Ocultar resumen' : 'Ver resumen del pedido'}</span>
            <span className="font-serif text-lg">{formatEuro(total)}</span>
          </button>
          {summaryOpenMobile && <div className="mt-3">{OrderSummaryCard}</div>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handlePay} className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[24px] p-6 border border-[#1B4D36]/12 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">1. Datos de contacto</h2>
              <div>
                <label className="block text-xs font-bold text-[#1B4D36] mb-1">Email *</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="lum-input" placeholder="tu@email.com" />
                {errors.email && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.email}</p>}
              </div>
              <label className="flex items-center gap-2.5 text-xs text-[#4D5C54] cursor-pointer">
                <input type="checkbox" checked={form.newsletter} onChange={(e) => setForm({ ...form, newsletter: e.target.checked })} className="accent-[#1B4D36]" />
                <span>Quiero recibir novedades, consejos de foco y acceso anticipado a LÜM de Nuit.</span>
              </label>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#1B4D36]/12 shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">2. Dirección de envío (España)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Nombre *</label>
                  <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="lum-input" />
                  {errors.nombre && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.nombre}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Apellidos *</label>
                  <input value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} className="lum-input" />
                  {errors.apellidos && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.apellidos}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Dirección (calle y número) *</label>
                  <input value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} className="lum-input" placeholder="Calle Diagonal, 412" />
                  {errors.direccion && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.direccion}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Piso / Puerta</label>
                  <input value={form.piso} onChange={(e) => setForm({ ...form, piso: e.target.value })} className="lum-input" placeholder="3º 2ª" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Código postal (5 dígitos) *</label>
                  <input value={form.cp} onChange={(e) => setForm({ ...form, cp: e.target.value.replace(/\D/g, '').slice(0, 5) })} className="lum-input" placeholder="08008" />
                  {errors.cp && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.cp}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Ciudad *</label>
                  <input value={form.ciudad} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} className="lum-input" placeholder="Barcelona" />
                  {errors.ciudad && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.ciudad}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Provincia *</label>
                  <input value={form.provincia} onChange={(e) => setForm({ ...form, provincia: e.target.value })} className="lum-input" placeholder="Barcelona" />
                  {errors.provincia && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.provincia}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#1B4D36] mb-1">Teléfono de entrega *</label>
                  <input type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="lum-input" placeholder="612 345 678" />
                  {errors.telefono && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.telefono}</p>}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#1B4D36]/12 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-[#1B4D36] mb-3">3. Método de envío</h2>
              <div className="p-4 rounded-2xl bg-[#EBF4EE] border border-[#1B4D36]/25 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-[#1B4D36]" />
                  <div>
                    <p className="text-sm font-bold text-[#1B4D36]">Envío Express 24/48 h (España peninsular)</p>
                    <p className="text-xs text-[#4D5C54]">Seguimiento en tiempo real</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#1B4D36]">Gratis</span>
              </div>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#1B4D36]/12 shadow-sm space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">4. Método de pago</h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4D36] bg-[#EBF4EE] px-3 py-1 rounded-full">
                  <Lock className="w-3.5 h-3.5" /> Pago seguro · cifrado SSL
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'card', label: 'Tarjeta crédito/débito' },
                  { id: 'applepay', label: 'Apple Pay' },
                  { id: 'googlepay', label: 'Google Pay' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-2xl border-2 text-xs font-bold transition ${
                      paymentMethod === m.id
                        ? 'border-[#1B4D36] bg-[#FFF6E5] text-[#1B4D36]'
                        : 'border-[#1B4D36]/15 text-[#4D5C54] hover:border-[#1B4D36]/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-[#1B4D36]">Número de tarjeta *</label>
                      {cardBrand && (
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FDE7CF] text-[#1B4D36]">
                          {cardBrand} detectada
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        value={form.cardNumber}
                        onChange={(e) => setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })}
                        className="lum-input pr-10 font-mono"
                        placeholder="4532 0151 1283 0366"
                      />
                      <CreditCard className="w-4 h-4 text-[#4D5C54] absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                    {errors.cardNumber && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#1B4D36] mb-1">Titular de la tarjeta *</label>
                    <input value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} className="lum-input" placeholder="Nombre como aparece en la tarjeta" />
                    {errors.cardName && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.cardName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1B4D36] mb-1">Caducidad (MM/AA) *</label>
                    <input value={form.cardExpiry} onChange={(e) => setForm({ ...form, cardExpiry: formatExpiry(e.target.value) })} className="lum-input font-mono" placeholder="09/29" />
                    {errors.cardExpiry && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.cardExpiry}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1B4D36] mb-1">CVC *</label>
                    <input value={form.cardCvc} onChange={(e) => setForm({ ...form, cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} className="lum-input font-mono" placeholder="123" />
                    {errors.cardCvc && <p className="text-xs text-[#EE8E5E] font-semibold mt-1">{errors.cardCvc}</p>}
                  </div>
                </div>
              )}

              {paymentMethod === 'applepay' && (
                <div className="p-4 rounded-2xl bg-[#18221D] text-white text-center space-y-1">
                  <p className="font-semibold text-base tracking-tight"> Pay</p>
                  <p className="text-xs text-[#FFF6E5]/80">Pago rápido simulado con Apple Pay al pulsar «Pagar ahora».</p>
                </div>
              )}

              {paymentMethod === 'googlepay' && (
                <div className="p-4 rounded-2xl bg-[#FFF6E5] border border-[#1B4D36]/20 text-center space-y-1">
                  <p className="font-bold text-base text-[#1B4D36]">G Pay</p>
                  <p className="text-xs text-[#4D5C54]">Pago rápido simulado con Google Pay al pulsar «Pagar ahora».</p>
                </div>
              )}

              <label className="flex items-center gap-2.5 text-xs text-[#4D5C54] pt-2 cursor-pointer">
                <input type="checkbox" checked={form.billingSame} onChange={(e) => setForm({ ...form, billingSame: e.target.checked })} className="accent-[#1B4D36]" />
                <span>La dirección de facturación es la misma que la de envío.</span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[#4D5C54] cursor-pointer">
                <input type="checkbox" checked={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.checked })} className="mt-0.5 accent-[#1B4D36]" />
                <span>Acepto los términos y condiciones, la política de privacidad y confirmo el modo demostración sin cargo real.</span>
              </label>
              {errors.terms && <p className="text-xs text-[#EE8E5E] font-semibold">{errors.terms}</p>}

              <button
                type="submit"
                disabled={processing}
                className="w-full lum-btn-primary py-4 text-base font-extrabold flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Procesando pedido…</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pagar ahora · {formatEuro(total)}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            {OrderSummaryCard}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 17. PEDIDO CONFIRMADO (/pedido-confirmado)
// ============================================================================
function OrderConfirmedPage({ order, onNavigate, onShowToast }) {
  const [subStatus, setSubStatus] = useState('activa');

  if (!order) {
    return (
      <div className="bg-[#FFF6E5] py-20 text-center px-4">
        <h1 className="font-serif text-3xl text-[#1B4D36]">No hay ningún pedido reciente</h1>
        <button type="button" onClick={() => onNavigate('/tienda')} className="mt-5 lum-btn-primary px-6 py-3 text-sm font-bold">
          Ir a la tienda
        </button>
      </div>
    );
  }

  const hasSub = order.items.some((i) => i.product.isSubscription);

  return (
    <div className="bg-[#FFF6E5] min-h-screen py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[28px] p-7 sm:p-11 border border-[#1B4D36]/15 shadow-sm text-center">
          <div className="w-16 h-16 rounded-full bg-[#EBF4EE] text-[#1B4D36] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EE8E5E]">Pedido #{order.orderNumber}</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36] mt-2">
            ¡Gracias por tu pedido, {order.customer.nombre}!
          </h1>
          <p className="mt-2 text-sm text-[#4D5C54]">
            Hemos registrado tu pedido demo para <strong>{order.customer.email}</strong>.
          </p>
          <p className="mt-2 inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-[#FFF6E5] text-[#4D5C54]">
            Modo demostración: no se ha realizado ningún cargo real.
          </p>

          <div className="mt-8 text-left bg-[#FFF6E5]/70 rounded-2xl p-5 border border-[#1B4D36]/10 space-y-2.5 text-sm">
            {order.items.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between">
                <span>{qty}× {product.name}</span>
                <span className="font-bold text-[#1B4D36]">{formatEuro(product.price * qty)}</span>
              </div>
            ))}
            {order.discount > 0 && (
              <div className="flex justify-between text-[#1B4D36] font-semibold">
                <span>Descuento ({order.promoCode})</span>
                <span>−{formatEuro(order.discount)}</span>
              </div>
            )}
            <div className="pt-2.5 border-t border-[#1B4D36]/15 flex justify-between font-serif text-lg font-bold text-[#1B4D36]">
              <span>Total (IVA 10% incl.)</span>
              <span>{formatEuro(order.total)}</span>
            </div>
          </div>

          {hasSub ? (
            <div className="mt-6 rounded-2xl bg-[#EBF4EE] p-5 border border-[#1B4D36]/20 text-left">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1B4D36]">Gestión Club LÜM (estado demo: {subStatus})</p>
              <p className="text-xs text-[#4D5C54] mt-1">Tienes el control total de tu suscripción mensual en un clic:</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = subStatus === 'pausada' ? 'activa' : 'pausada';
                    setSubStatus(next);
                    onShowToast(`Suscripción ${next} (modo demo)`);
                  }}
                  className="px-4 py-2 rounded-full border border-[#1B4D36] text-[#1B4D36] text-xs font-bold hover:bg-[#1B4D36] hover:text-white transition"
                >
                  {subStatus === 'pausada' ? 'Reactivar suscripción' : 'Pausar'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubStatus('próximo envío saltado');
                    onShowToast('Próximo envío saltado sin coste (modo demo)');
                  }}
                  className="px-4 py-2 rounded-full bg-white text-[#1B4D36] text-xs font-bold hover:bg-[#FDE7CF] transition"
                >
                  Saltar próximo envío
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl lum-gradient-bg p-5 text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg font-bold text-[#18221D]">¿Sabías que en el Club LÜM pagas 3,50 €/ud.?</p>
                <p className="text-xs text-[#18221D]/85">Ahorra 5,40 € cada mes y pausa o salta envíos en 1 clic.</p>
              </div>
              <button type="button" onClick={() => onNavigate('/club')} className="px-5 py-2.5 rounded-full bg-[#1B4D36] text-[#FFF6E5] text-xs font-bold shrink-0">
                Ver Club LÜM
              </button>
            </div>
          )}

          <div className="mt-8">
            <button type="button" onClick={() => onNavigate('/')} className="lum-btn-primary px-8 py-3.5 text-sm font-bold">
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 18. RUTA OCULTA /qr (QR REAL ESCANEABLE NIVEL H + LOGO CENTRADO)
// ============================================================================
function QrPage({ assets, onShowToast }) {
  const [urlValue, setUrlValue] = useState(() => {
    try {
      const origin = window.location.origin;
      return origin && origin !== 'null' ? origin : 'https://lumenergy.es';
    } catch {
      return 'https://lumenergy.es';
    }
  });

  const matrix = useMemo(() => generateQrMatrix(urlValue), [urlValue]);
  const N = matrix.length;
  const quiet = 4;
  const totalMods = N + quiet * 2;

  const buildSvgString = useCallback(() => {
    const cell = 20;
    const size = totalMods * cell;
    const centerMin = Math.floor(N * 0.36);
    const centerMax = Math.ceil(N * 0.64);
    let rects = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!matrix[r][c]) continue;
        if (r >= centerMin && r <= centerMax && c >= centerMin && c <= centerMax) continue;
        const x = (c + quiet) * cell;
        const y = (r + quiet) * cell;
        rects += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="#1B4D36"/>`;
      }
    }
    const cx = size / 2;
    const badgeR = size * 0.145;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <rect width="100%" height="100%" rx="40" fill="#FFFFFF"/>
      ${rects}
      <circle cx="${cx}" cy="${cx}" r="${badgeR}" fill="#FFFFFF" stroke="#1B4D36" stroke-width="6"/>
      <text x="${cx}" y="${cx + 4}" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="${badgeR * 0.56}" fill="#1B4D36">LÜM</text>
      <text x="${cx}" y="${cx + badgeR * 0.42}" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="${badgeR * 0.18}" letter-spacing="3" fill="#1B4D36">ENERGY</text>
    </svg>`;
  }, [matrix, N, totalMods]);

  const downloadSvg = () => {
    const svg = buildSvgString();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'QR_LUM_Energy.svg';
    a.click();
    onShowToast('Código QR descargado en formato SVG vectorial');
  };

  const downloadPng2048 = () => {
    const SIZE = 2048;
    const drawBaseQr = () => {
      const canvas = document.createElement('canvas');
      canvas.width = SIZE;
      canvas.height = SIZE;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, SIZE, SIZE);

      const cell = SIZE / totalMods;
      const centerMin = Math.floor(N * 0.36);
      const centerMax = Math.ceil(N * 0.64);

      ctx.fillStyle = '#1B4D36';
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (!matrix[r][c]) continue;
          if (r >= centerMin && r <= centerMax && c >= centerMin && c <= centerMax) continue;
          ctx.fillRect(Math.floor((c + quiet) * cell), Math.floor((r + quiet) * cell), Math.ceil(cell), Math.ceil(cell));
        }
      }
      return { canvas, ctx };
    };

    const saveCanvas = (imgEl) => {
      const { canvas, ctx } = drawBaseQr();
      const cx = SIZE / 2;
      const badgeR = SIZE * 0.145;
      ctx.beginPath();
      ctx.arc(cx, cx, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      if (imgEl) {
        const s = badgeR * 1.82;
        ctx.drawImage(imgEl, cx - s / 2, cx - s / 2, s, s);
      } else {
        ctx.strokeStyle = '#1B4D36';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#1B4D36';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 165px Georgia, serif';
        ctx.fillText('LÜM', cx, cx - 18);
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('ENERGY', cx, cx + 100);
      }

      try {
        const dataUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.download = 'QR_LUM_Energy_2048x2048.png';
        a.href = dataUrl;
        a.click();
        onShowToast('Código QR descargado en alta resolución (2048×2048 px)');
      } catch {
        if (imgEl) {
          saveCanvas(null);
        }
      }
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => saveCanvas(img);
    img.onerror = () => saveCanvas(null);
    img.src = assets.logoBrandGreen;
  };

  return (
    <div className="bg-[#FFF6E5] min-h-screen py-14 sm:py-20 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-[28px] p-7 sm:p-10 border border-[#1B4D36]/15 shadow-lg text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1B4D36] mb-2">
          <UmlautMotif />
          <span>Acceso presentación</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1B4D36]">
          Escanea y descubre LÜM Energy
        </h1>

        <div className="mt-7 mx-auto w-72 h-72 sm:w-80 sm:h-80 bg-white p-4 rounded-3xl border-2 border-[#1B4D36]/20 shadow-inner relative flex items-center justify-center">
          <svg viewBox={`0 0 ${totalMods} ${totalMods}`} className="w-full h-full" role="img" aria-label={`Código QR hacia ${urlValue}`}>
            <rect width={totalMods} height={totalMods} fill="#FFFFFF" />
            {matrix.map((row, r) =>
              row.map((val, c) => {
                if (!val) return null;
                if (r >= Math.floor(N * 0.36) && r <= Math.ceil(N * 0.64) && c >= Math.floor(N * 0.36) && c <= Math.ceil(N * 0.64)) return null;
                return <rect key={`${r}-${c}`} x={c + quiet} y={r + quiet} width="1" height="1" rx="0.16" fill="#1B4D36" />;
              })
            )}
          </svg>
          <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-1.5 shadow-md flex items-center justify-center">
            <BrandImg assetKey="logoBrandGreen" assets={assets} alt="Logo LÜM" className="w-full h-full object-contain" />
          </div>
        </div>

        <div className="mt-6 text-left">
          <label className="block text-xs font-bold text-[#1B4D36] mb-1">URL pública codificada (Nivel H):</label>
          <input
            type="url"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            className="lum-input text-xs font-mono"
          />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button type="button" onClick={downloadPng2048} className="lum-btn-primary px-6 py-3.5 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2">
            <Download className="w-4 h-4" /> Descargar PNG (2048×2048)
          </button>
          <button type="button" onClick={downloadSvg} className="px-6 py-3.5 rounded-full border-2 border-[#1B4D36] text-[#1B4D36] hover:bg-[#1B4D36] hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition">
            <QrCode className="w-4 h-4" /> Descargar SVG
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 19. PÁGINAS LEGALES Y DE AYUDA
// ============================================================================
function InfoLegalPage({ type }) {
  const sections = {
    faq: {
      title: 'Preguntas Frecuentes',
      blocks: FAQ_ITEMS.map((f) => ({ h: f.q, p: f.a }))
    },
    envios: {
      title: 'Envíos y Devoluciones',
      blocks: [
        { h: 'Plazos de entrega (24/48 h)', p: 'Todos los pedidos confirmados antes de las 14:00 h de lunes a viernes se preparan el mismo día y llegan en 24/48 h laborables en España peninsular.' },
        { h: 'Derecho de desistimiento', p: 'Dispones de 14 días naturales desde la recepción para solicitar la devolución de packs precintados sin abrir escribiendo a lum.energy@gmail.com.' },
        { h: 'Gestión de suscripciones Club LÜM', p: 'Puedes pausar, saltar el próximo envío o cancelar tu suscripción mensual en cualquier momento antes de la fecha de renovación sin coste alguno.' }
      ]
    },
    privacidad: {
      title: 'Política de Privacidad (RGPD)',
      blocks: [
        { h: 'Responsable del tratamiento', p: 'LÜM Energy España (contacto: lum.energy@gmail.com) trata tus datos conforme al Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD.' },
        { h: 'Finalidad y legitimación', p: 'Gestionar pedidos, envíos, emisión de códigos promocionales del 10%, suscripción al Club LÜM y atención a distribuidores o consultas bajo tu consentimiento expreso.' },
        { h: 'Tus derechos', p: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y portabilidad escribiendo en cualquier momento a lum.energy@gmail.com.' }
      ]
    },
    terminos: {
      title: 'Términos y Condiciones',
      blocks: [
        { h: 'Precios e impuestos', p: 'Todos los precios D2C mostrados incluyen el IVA reducido del 10% aplicable en España a bebidas sin azúcares ni edulcorantes añadidos. Los precios mayoristas B2B se indican netos + IVA.' },
        { h: 'Consumo responsable de cafeína', p: 'FOCUS contiene aproximadamente 100 mg de cafeína natural por botella de 355 ml (~28 mg/100 ml). No recomendado para menores de 18 años, embarazadas ni personas sensibles a la cafeína.' },
        { h: 'Entorno de demostración de pago', p: 'El checkout simula la confirmación de pago para fines de demostración sin realizar cobros reales.' }
      ]
    }
  };

  const data = sections[type] || sections.faq;

  return (
    <div className="bg-[#FFF6E5] min-h-[75vh] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1B4D36] mb-8">{data.title}</h1>
        <div className="space-y-4">
          {data.blocks.map((b) => (
            <div key={b.h} className="bg-white rounded-[22px] p-6 sm:p-8 border border-[#1B4D36]/12 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">{b.h}</h2>
              <p className="mt-2 text-sm sm:text-base text-[#4D5C54] leading-relaxed">{b.p}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 20. COMPONENTE PRINCIPAL APP
// ============================================================================
export default function App() {
  const getRouteFromLocation = () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && hash.startsWith('/')) return hash;
    const path = window.location.pathname;
    if (path && path !== '/' && !path.includes('.html')) return path;
    return '/';
  };

  const assets = DEFAULT_ASSETS;
  const [route, setRoute] = useState(getRouteFromLocation);

  const [cart, setCart] = useState(() => readLocalJson('lum_cart_v1', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [discountRegistry, setDiscountRegistry] = useState(() =>
    readLocalJson('lum_discounts_v1', [])
  );
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [cartPromoInput, setCartPromoInput] = useState('');
  const [cartPromoMsg, setCartPromoMsg] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const welcomeShownRef = useRef(false);
  const [cookieAccepted, setCookieAccepted] = useState(() =>
    readLocalJson('lum_cookies_v1', false)
  );
  const [toast, setToast] = useState(null);
  const [flyingBadge, setFlyingBadge] = useState(null);

  useEffect(() => {
    writeLocalJson('lum_cart_v1', cart);
  }, [cart]);

  useEffect(() => {
    writeLocalJson('lum_discounts_v1', discountRegistry);
  }, [discountRegistry]);

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromLocation());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles = {
      '/': 'LÜM ENERGY FOCUS · Foco sostenido, 0% crash, 100% natural',
      '/tienda': 'Tienda FOCUS · LÜM ENERGY España',
      '/ciencia': 'Ciencia e Ingredientes Clean Label · LÜM ENERGY',
      '/club': 'Club LÜM · Suscripción 3,50 €/ud. sin permanencia',
      '/historia': 'Nuestra Historia · LÜM ENERGY',
      '/distribuidores': 'Distribuidores y Retailers B2B · LÜM ENERGY',
      '/contacto': 'Contacto · LÜM ENERGY',
      '/checkout': 'Finalizar compra segura · LÜM ENERGY',
      '/pedido-confirmado': 'Pedido confirmado · LÜM ENERGY',
      '/qr': 'Código QR de acceso · LÜM ENERGY'
    };
    document.title = titles[route] || 'LÜM ENERGY · Bebida Nootrópica Clean Label';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  useEffect(() => {
    if (route === '/qr' || route === '/checkout') return;
    const timer = setTimeout(() => {
      if (!welcomeShownRef.current) {
        welcomeShownRef.current = true;
        setWelcomeOpen(true);
      }
    }, 12000);

    const onMouseLeave = (e) => {
      if (e.clientY <= 4 && !welcomeShownRef.current) {
        welcomeShownRef.current = true;
        setWelcomeOpen(true);
      }
    };
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [route]);

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(window._lumToastTimer);
    window._lumToastTimer = setTimeout(() => setToast(null), 3800);
  }, []);

  const navigate = useCallback((path) => {
    setRoute(path);
    setMobileMenuOpen(false);
    try {
      window.location.hash = path;
    } catch {}
  }, []);

  const handleAddToCart = (product, qty = 1, evt) => {
    if (evt && evt.clientX) {
      setFlyingBadge({ x: evt.clientX, y: evt.clientY, imageKey: product.imageKey });
      setTimeout(() => setFlyingBadge(null), 650);
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { product, qty }];
    });
    setCartOpen(true);
    showToast(`${qty}× ${product.shortName} añadido al carrito`);
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const registerDiscount = async (email) => {
    const code = generateDiscountCode();
    const record = { code, email, used: false, createdAt: new Date().toISOString() };
    setDiscountRegistry((prev) => [...prev, record]);
    return code;
  };

  const applyPromoCode = async (rawCode) => {
    if (!rawCode) return { ok: false, message: 'Introduce un código válido.' };
    const match = discountRegistry.find((d) => d.code === rawCode);

    if (!match) {
      return { ok: false, message: 'Código no encontrado. Genera tu −10% dejando tu email.' };
    }
    if (match.used) {
      return { ok: false, message: 'Este código ya ha sido utilizado en una primera compra.' };
    }
    setAppliedPromo(match);
    showToast(`Descuento del 10% (${match.code}) aplicado`);
    return { ok: true, message: 'Código aplicado correctamente.' };
  };

  const saveDistributorLead = async (leadData) => {
    const current = readLocalJson('lum_b2b_leads_v1', []);
    writeLocalJson('lum_b2b_leads_v1', [...current, { ...leadData, createdAt: new Date().toISOString() }]);
  };

  const saveContactMessage = async (msgData) => {
    const current = readLocalJson('lum_messages_v1', []);
    writeLocalJson('lum_messages_v1', [...current, { ...msgData, createdAt: new Date().toISOString() }]);
  };

  const completeOrder = async (orderPayload) => {
    const orderNumber = generateOrderNumber();
    const orderObj = {
      orderNumber,
      items: cart,
      ...orderPayload,
      createdAt: new Date().toISOString()
    };

    if (appliedPromo) {
      setDiscountRegistry((prev) => prev.map((d) => (d.code === appliedPromo.code ? { ...d, used: true } : d)));
    }
    setLastOrder(orderObj);
    setCart([]);
    setAppliedPromo(null);
    navigate('/pedido-confirmado');
  };

  const totalCartItems = cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const cartDiscount = appliedPromo ? cartSubtotal * 0.1 : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);
  const freeShippingTarget = 40;
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingTarget) * 100);

  const NAV_LINKS = [
    { label: 'Inicio', path: '/' },
    { label: 'Tienda', path: '/tienda' },
    { label: 'Ciencia e ingredientes', path: '/ciencia' },
    { label: 'Club LÜM', path: '/club' },
    { label: 'Nuestra historia', path: '/historia' },
    { label: 'Distribuidores y retailers', path: '/distribuidores' },
    { label: 'Contacto', path: '/contacto' }
  ];

  const renderPage = () => {
    if (route.startsWith('/producto/')) {
      const slug = route.replace('/producto/', '');
      return (
        <ProductDetailPage
          slug={slug}
          assets={assets}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
        />
      );
    }

    switch (route) {
      case '/tienda':
        return (
          <ShopPage
            assets={assets}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onRegisterDiscount={registerDiscount}
            onShowToast={showToast}
          />
        );
      case '/ciencia':
        return <SciencePage onNavigate={navigate} />;
      case '/club':
        return (
          <ClubPage
            assets={assets}
            onAddToCart={handleAddToCart}
            onShowToast={showToast}
          />
        );
      case '/historia':
        return <HistoryPage assets={assets} />;
      case '/distribuidores':
        return (
          <DistributorsPage
            assets={assets}
            onSaveDistributorLead={saveDistributorLead}
            onShowToast={showToast}
          />
        );
      case '/contacto':
        return (
          <ContactPage
            onNavigate={navigate}
            onSaveContactMessage={saveContactMessage}
            onShowToast={showToast}
          />
        );
      case '/checkout':
        return (
          <CheckoutPage
            cart={cart}
            assets={assets}
            appliedPromo={appliedPromo}
            onApplyPromo={applyPromoCode}
            onClearPromo={() => setAppliedPromo(null)}
            onCompleteOrder={completeOrder}
            onNavigate={navigate}
          />
        );
      case '/pedido-confirmado':
        return <OrderConfirmedPage order={lastOrder} onNavigate={navigate} onShowToast={showToast} />;
      case '/qr':
        return <QrPage assets={assets} onShowToast={showToast} />;
      case '/faq':
        return <InfoLegalPage type="faq" />;
      case '/envios-y-devoluciones':
        return <InfoLegalPage type="envios" />;
      case '/privacidad':
        return <InfoLegalPage type="privacidad" />;
      case '/terminos':
        return <InfoLegalPage type="terminos" />;
      case '/':
      default:
        return (
          <HomePage
            assets={assets}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onRegisterDiscount={registerDiscount}
            onShowToast={showToast}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6E5] text-[#18221D] font-sans selection:bg-[#F4C430]/50 selection:text-[#1B4D36]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --lum-coral: #EE8E5E;
          --lum-orange: #F2992E;
          --lum-gold: #F4C430;
          --lum-cream: #FFF6E5;
          --lum-peach: #FDE7CF;
          --lum-green: #1B4D36;
          --lum-sage: #EBF4EE;
          --lum-text: #18221D;
          --lum-muted: #4D5C54;
        }

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #FFF6E5;
          color: #18221D;
        }

        .font-serif {
          font-family: 'Fraunces', Georgia, serif;
        }

        .font-sans {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .lum-gradient-bg {
          background: linear-gradient(135deg, #EE8E5E 0%, #F2992E 50%, #F4C430 100%);
        }

        .lum-btn-primary {
          background: linear-gradient(135deg, #EE8E5E 0%, #F2992E 52%, #F4C430 100%);
          color: #1B4D36;
          border-radius: 9999px;
          box-shadow: 0 10px 24px -10px rgba(238, 142, 94, 0.7);
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease, filter 240ms ease;
          cursor: pointer;
        }

        .lum-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 32px -10px rgba(242, 153, 46, 0.85);
          filter: brightness(1.04);
        }

        .lum-input {
          width: 100%;
          border-radius: 9999px;
          border: 1px solid rgba(27, 77, 54, 0.22);
          background-color: #FFFDF8;
          padding: 0.7rem 1rem;
          font-size: 0.875rem;
          color: #18221D;
          transition: border-color 200ms ease, box-shadow 200ms ease;
        }

        .lum-input:focus {
          outline: none;
          border-color: #1B4D36;
          box-shadow: 0 0 0 3px rgba(27, 77, 54, 0.16);
        }

        .lum-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .lum-reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes lumFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }

        .lum-float {
          animation: lumFloat 6s ease-in-out infinite;
        }

        @keyframes lumShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .lum-nuit-shimmer {
          background: linear-gradient(
            110deg,
            rgba(255, 246, 229, 0) 35%,
            rgba(255, 246, 229, 0.16) 50%,
            rgba(255, 246, 229, 0) 65%
          );
          background-size: 200% 100%;
          animation: lumShimmer 7s linear infinite;
        }

        .lum-social-btn:hover {
          background-color: #1B4D36;
          border-color: #1B4D36;
          color: #FFF6E5;
          transform: translateY(-2px);
        }

        @keyframes lumFlyToCart {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(calc(92vw - var(--start-x)), calc(28px - var(--start-y))) scale(0.25);
          }
        }

        .lum-fly-badge {
          position: fixed;
          z-index: 90;
          pointer-events: none;
          animation: lumFlyToCart 620ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Barra Superior de Anuncios */}
      {route !== '/qr' && (
        <div className="bg-[#1B4D36] text-[#FFF6E5] text-[11px] sm:text-xs font-medium py-2 px-4 text-center">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#F4C430]" />
              Envío 24/48 h gratis desde 40 €
            </span>
            <span className="hidden sm:inline opacity-40">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-[#F4C430]" />
              Club LÜM: 3,50 €/ud. sin permanencia
            </span>
          </div>
        </div>
      )}

      {/* Cabecera Sticky de Navegación */}
      <header className="sticky top-0 z-40 bg-[#FFF6E5]/92 backdrop-blur-md border-b border-[#1B4D36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Ir al inicio de LÜM Energy"
          >
            <BrandImg
              assetKey="logoBrandGreen"
              assets={assets}
              loading="eager"
              alt="Logo LÜM Energy"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="text-left leading-none">
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1B4D36]">
                LÜM ENERGY
              </span>
              <span className="block text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#4D5C54] mt-0.5">
                Clean Label · España
              </span>
            </div>
          </button>

          <nav aria-label="Navegación principal" className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = route === link.path;
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => navigate(link.path)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition ${
                    active
                      ? 'bg-[#1B4D36] text-[#FFF6E5]'
                      : 'text-[#18221D] hover:bg-[#FDE7CF]/70 hover:text-[#1B4D36]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1B4D36] hover:bg-[#143B29] text-[#FFF6E5] text-xs font-bold shadow-sm transition"
              aria-label={`Abrir carrito (${totalCartItems} artículos)`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Carrito</span>
              <span className="min-w-[20px] h-5 px-1.5 rounded-full lum-gradient-bg text-[#1B4D36] text-[11px] font-extrabold flex items-center justify-center">
                {totalCartItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden w-10 h-10 rounded-full border border-[#1B4D36]/25 bg-white flex items-center justify-center text-[#1B4D36]"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú Móvil Desplegable */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-[#18221D]/45 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-xs bg-[#FFF6E5] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1B4D36]/12">
                <span className="font-serif text-lg font-bold text-[#1B4D36]">LÜM ENERGY</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-white border border-[#1B4D36]/15 flex items-center justify-center text-[#1B4D36]"
                  aria-label="Cerrar menú"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="mt-5 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => navigate(link.path)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition ${
                      route === link.path
                        ? 'bg-[#1B4D36] text-[#FFF6E5]'
                        : 'text-[#18221D] hover:bg-[#FDE7CF]/70'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#1B4D36]/12">
              <button
                type="button"
                onClick={() => navigate('/tienda')}
                className="w-full lum-btn-primary py-3 text-xs font-extrabold"
              >
                Comprar FOCUS ahora
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contenido Principal */}
      <main className="flex-1">{renderPage()}</main>

      {/* Pie de Página */}
      <footer className="bg-[#1B4D36] text-[#FFF6E5] pt-14 pb-10 border-t border-[#FFF6E5]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF6E5]/15">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <BrandImg
                assetKey="logoWhite"
                assets={assets}
                alt="Logo LÜM Energy Blanco"
                className="w-12 h-12 object-contain"
              />
              <div>
                <p className="font-serif text-xl font-bold text-white">LÜM ENERGY</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4C430] font-bold">
                  Clean Label Functional Energy
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#FFF6E5]/80 leading-relaxed max-w-sm">
              Foco sostenido. 0% crash. 100% natural. Bebida nootrópica española elaborada con cafeína natural, L-teanina, vitaminas B y cítricos frescos.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { id: 'instagram', href: 'https://instagram.com/lumenergy', label: 'Instagram' },
                { id: 'tiktok', href: 'https://tiktok.com/@lumenergy', label: 'TikTok' },
                { id: 'linkedin', href: 'https://linkedin.com/company/lumenergy', label: 'LinkedIn' }
              ].map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-[#FFF6E5]/30 text-[#FFF6E5] hover:bg-[#FFF6E5] hover:text-[#1B4D36] flex items-center justify-center transition"
                >
                  <SocialIcon name={s.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4C430] mb-4">Explora</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#FFF6E5]/85">
              {[
                { label: 'Tienda FOCUS', path: '/tienda' },
                { label: 'Ciencia e ingredientes', path: '/ciencia' },
                { label: 'Club LÜM', path: '/club' },
                { label: 'Nuestra historia', path: '/historia' },
                { label: 'Distribuidores B2B', path: '/distribuidores' },
                { label: 'Contacto', path: '/contacto' }
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="hover:text-[#F4C430] transition text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4C430] mb-4">Ayuda y Legal</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#FFF6E5]/85">
              {[
                { label: 'Preguntas frecuentes', path: '/faq' },
                { label: 'Envíos y devoluciones', path: '/envios-y-devoluciones' },
                { label: 'Política de privacidad', path: '/privacidad' },
                { label: 'Términos y condiciones', path: '/terminos' },
                { label: 'Acceso QR presentación', path: '/qr' }
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="hover:text-[#F4C430] transition text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <DiscountCaptureBlock
              variant="footer"
              assets={assets}
              onRegisterDiscount={registerDiscount}
              onShowToast={showToast}
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FFF6E5]/70">
          <p>© {new Date().getFullYear()} LÜM ENERGY · España · Todos los derechos reservados.</p>
          <p className="text-center sm:text-right">
            Contiene cafeína (~100 mg/botella). No recomendado para menores de 18 años ni embarazadas.
          </p>
        </div>
      </footer>

      {/* Drawer Lateral del Carrito */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-[#18221D]/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <aside
            aria-label="Carrito de compra"
            className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-[#FFF6E5] shadow-2xl flex flex-col"
          >
            <div className="p-5 border-b border-[#1B4D36]/12 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#1B4D36]" />
                <h2 className="font-serif text-xl font-semibold text-[#1B4D36]">
                  Tu carrito ({totalCartItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-9 h-9 rounded-full bg-[#FFF6E5] border border-[#1B4D36]/15 flex items-center justify-center text-[#1B4D36] hover:bg-[#EBF4EE]"
                aria-label="Cerrar carrito"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#EBF4EE] border-b border-[#1B4D36]/10">
              <p className="text-xs font-bold text-[#1B4D36]">
                {cartSubtotal >= freeShippingTarget
                  ? '✓ ¡Tienes envío urgente 24/48 h GRATIS!'
                  : `Te faltan ${formatEuro(freeShippingTarget - cartSubtotal)} para envío 24/48 h gratis`}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white overflow-hidden">
                <div
                  className="h-full lum-gradient-bg rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="w-10 h-10 text-[#1B4D36]/40 mx-auto" />
                  <p className="font-serif text-xl text-[#1B4D36]">Tu carrito está vacío</p>
                  <p className="text-xs text-[#4D5C54]">Descubre FOCUS y elige tu pack o el Club LÜM.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/tienda');
                    }}
                    className="lum-btn-primary px-6 py-2.5 text-xs font-bold"
                  >
                    Ver productos
                  </button>
                </div>
              ) : (
                <>
                  {cart.map(({ product, qty }) => (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl p-3.5 border border-[#1B4D36]/12 flex items-center gap-3.5 shadow-sm"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#FFF6E5] border border-[#1B4D36]/10 shrink-0">
                        <BrandImg
                          assetKey={product.imageKey}
                          assets={assets}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1B4D36] truncate">{product.name}</p>
                        <p className="text-[11px] text-[#4D5C54]">
                          {formatEuro(product.unitPrice).replace(' €', ' €/ud.')}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-[#1B4D36]/20 bg-[#FFF6E5] px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, -1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white"
                              aria-label="Restar unidad"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold">{qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#1B4D36] hover:bg-white"
                              aria-label="Sumar unidad"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-[#18221D]">
                              {formatEuro(product.price * qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              className="text-[#4D5C54] hover:text-[#EE8E5E] transition"
                              aria-label="Eliminar producto"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {!cart.some((i) => i.product.id === 'club-lum-12') && (
                    <div className="rounded-2xl bg-[#FDE7CF]/80 border border-[#EE8E5E]/40 p-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-extrabold text-[#1B4D36]">Ahorra más con Club LÜM</p>
                        <p className="text-[11px] text-[#4D5C54]">12 uds./mes a 3,50 €/ud. Sin permanencia.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const clubProd = PRODUCTS.find((p) => p.id === 'club-lum-12');
                          if (clubProd) handleAddToCart(clubProd, 1);
                        }}
                        className="px-3.5 py-2 rounded-full bg-[#1B4D36] text-[#FFF6E5] text-[11px] font-bold shrink-0 hover:bg-[#143B29]"
                      >
                        + Añadir
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-[#1B4D36]/12 space-y-3.5">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setCartPromoMsg('');
                    const res = await applyPromoCode(cartPromoInput.trim().toUpperCase());
                    setCartPromoMsg(res.message);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={cartPromoInput}
                    onChange={(e) => setCartPromoInput(e.target.value.toUpperCase())}
                    placeholder="Código LUM10-XXXXXX"
                    className="flex-1 rounded-full border border-[#1B4D36]/25 px-3.5 py-2 text-xs font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#1B4D36]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#1B4D36] text-[#FFF6E5] text-xs font-bold hover:bg-[#143B29]"
                  >
                    Aplicar
                  </button>
                </form>

                {appliedPromo && (
                  <div className="flex items-center justify-between text-xs bg-[#EBF4EE] text-[#1B4D36] px-3 py-1.5 rounded-xl font-semibold">
                    <span>✓ {appliedPromo.code} (−10%)</span>
                    <button type="button" onClick={() => setAppliedPromo(null)} className="underline text-[11px]">
                      Quitar
                    </button>
                  </div>
                )}
                {cartPromoMsg && !appliedPromo && (
                  <p className="text-[11px] font-semibold text-[#EE8E5E]">{cartPromoMsg}</p>
                )}

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-xs text-[#4D5C54]">
                    <span>Subtotal</span>
                    <span>{formatEuro(cartSubtotal)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-xs font-bold text-[#1B4D36]">
                      <span>Descuento 10%</span>
                      <span>−{formatEuro(cartDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-serif text-lg font-bold text-[#1B4D36] pt-1">
                    <span>Total (IVA 10% incl.)</span>
                    <span>{formatEuro(cartTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full lum-btn-primary py-3.5 text-sm font-extrabold flex items-center justify-center gap-2"
                >
                  <span>Finalizar compra</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Modal de Bienvenida −10% */}
      {welcomeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#18221D]/55 backdrop-blur-sm" onClick={() => setWelcomeOpen(false)} />
          <div className="relative z-10 w-full max-w-2xl rounded-[28px] overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setWelcomeOpen(false)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FFF6E5]/90 text-[#1B4D36] flex items-center justify-center hover:bg-white transition shadow"
              aria-label="Cerrar ventana de descuento"
            >
              <X className="w-4 h-4" />
            </button>
            <DiscountCaptureBlock
              assets={assets}
              onRegisterDiscount={registerDiscount}
              onShowToast={showToast}
            />
          </div>
        </div>
      )}

      {/* Banner de Cookies (RGPD) */}
      {!cookieAccepted && route !== '/qr' && (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 bg-white/95 backdrop-blur-md border border-[#1B4D36]/20 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[#4D5C54] leading-relaxed">
            Usamos cookies técnicas para mantener tu carrito y mejorar tu experiencia.{' '}
            <button
              type="button"
              onClick={() => navigate('/privacidad')}
              className="underline font-bold text-[#1B4D36]"
            >
              Más info
            </button>
          </p>
          <button
            type="button"
            onClick={() => {
              setCookieAccepted(true);
              writeLocalJson('lum_cookies_v1', true);
            }}
            className="px-4 py-2 rounded-full bg-[#1B4D36] text-[#FFF6E5] text-xs font-bold shrink-0 hover:bg-[#143B29] transition"
          >
            Aceptar
          </button>
        </div>
      )}

      {/* Animación Botella Volando al Carrito */}
      {flyingBadge && (
        <div
          className="lum-fly-badge w-12 h-12 rounded-full overflow-hidden border-2 border-[#1B4D36] bg-[#FFF6E5] shadow-lg"
          style={{
            left: flyingBadge.x,
            top: flyingBadge.y,
            '--start-x': `${flyingBadge.x}px`,
            '--start-y': `${flyingBadge.y}px`
          }}
        >
          <BrandImg
            assetKey={flyingBadge.imageKey}
            assets={assets}
            alt="Añadiendo al carrito"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Notificación Toast Flotante */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#1B4D36] text-[#FFF6E5] px-4 py-3 rounded-2xl shadow-2xl border border-[#F4C430]/40 flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F4C430] shrink-0" />
          <p className="text-xs font-semibold">{toast}</p>
        </div>
      )}
    </div>
  );
}

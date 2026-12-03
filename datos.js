// ═══════════════════════════════════════════════════════════════
// CEL · DATOS DEL COTIZADOR
// Aquí se cambian precios, planes y tours. Precios en COP, sin puntos.
// ═══════════════════════════════════════════════════════════════

window.CEL_DATOS = {

  // Cuántos COP vale 1 CLP (referencia para mostrar el aprox. en pesos chilenos)
  cambioCLP: 3.32,

  // URL del script de Google que guarda la cotización en tu Sheet y te la manda por correo.
  // Mientras esté vacío, las cotizaciones llegan por WhatsApp.
  envioURL: 'https://script.google.com/macros/s/AKfycbzxbYKMB6llOjEdMqUXz348bwIgzm7zHvJlmbesA_toqpwhRole5QR3w8BKoBI7kACC/exec',

  whatsapp: '56961148561',

  // ── PLANES ────────────────────────────────────────────────────
  // unidad: 'pareja' (2 personas) · 'persona' · 'adulto' (niños se confirman)
  planes: [
    // Con alojamiento (5 noches, Cartagena Royal Hotel Boutique)
    { id: 'relax-base', grupo: 'hotel', etiqueta: 'Para descansar', nombre: 'Relax Base', precio: 3450000, unidad: 'pareja', desde: true,
      desc: 'Cinco noches para parar de verdad. Playa tranquila, la ciudad en una tarde y una cena para los dos.',
      incluye: ['5 noches en Superior Queen con desayuno', 'PAO PAO o Bora Bora Área Club · Islas del Rosario', 'Palmarito · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto', 'Cena romántica en Royal Sunset'] },
    { id: 'equilibrio', grupo: 'hotel', etiqueta: 'El más completo', nombre: 'Equilibrio', precio: 3650000, unidad: 'pareja', desde: true, destacado: true,
      desc: 'Un poco de todo lo que Cartagena tiene para dar: isla, playa, ciudad y atardecer.',
      incluye: ['5 noches en Superior Queen con desayuno', 'Mantas Beach Club VIP · Islas del Rosario', 'Fénix Beach · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto', 'Cena romántica en Royal Sunset'] },
    { id: 'exploracion', grupo: 'hotel', etiqueta: 'Para conocer', nombre: 'Exploración', precio: 3800000, unidad: 'pareja', desde: true,
      desc: 'Tres islas en un día, y eso es solo el comienzo. Para los que quieren ver más que una reposera.',
      incluye: ['5 noches en Superior Queen con desayuno', 'Top 3 Islas: tres islas del Rosario en un día', 'Fénix Beach · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto', 'Cena romántica en Royal Sunset'] },
    { id: 'fiestero', grupo: 'hotel', etiqueta: 'Con rumba', nombre: 'Fiestero', precio: 3600000, unidad: 'pareja', desde: true,
      desc: 'De barra libre en la isla a la chiva de noche. Cartagena de fiesta, bien organizada.',
      incluye: ['5 noches en Superior Queen con desayuno', 'Luxury VIP Open Bar · Islas del Rosario', 'Fénix Beach · Tierra Bomba', 'City Tour en Chiva', 'Dos noches de Rumba en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'] },
    { id: 'relax-premium', grupo: 'hotel', etiqueta: 'Un nivel más', nombre: 'Relax Premium', precio: 4500000, unidad: 'pareja', desde: true,
      desc: 'El mismo descanso, subiendo de nivel: habitación con balcón y beach clubs VIP.',
      incluye: ['5 noches en Superior King con Balcón con desayuno', 'Bora Bora VIP o Luxury VIP Open Bar · Islas del Rosario', 'Eteka VIP · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto', 'Cena romántica en Royal Sunset'] },

    // Parejas sin alojamiento
    { id: 'isla-en-calma', grupo: 'parejas', etiqueta: 'Tranquila', nombre: 'Isla en Calma', precio: 1500000, unidad: 'pareja',
      desc: 'Un día de beach club VIP sin apuro, para desconectarse de verdad.',
      incluye: ['Mantas Beach Club VIP · Islas del Rosario', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Cena romántica en Royal Sunset', 'Recogida en el aeropuerto'] },
    { id: 'brindis-en-la-isla', grupo: 'parejas', etiqueta: 'Con barra libre', nombre: 'Brindis en la Isla', precio: 1630000, unidad: 'pareja', destacado: true,
      desc: 'Un día en la isla con barra libre y zona VIP, para celebrar.',
      incluye: ['Luxury VIP Open Bar · Islas del Rosario', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Cena romántica en Royal Sunset', 'Recogida en el aeropuerto'] },
    { id: 'tres-islas-para-dos', grupo: 'parejas', etiqueta: 'Para recorrer', nombre: 'Tres Islas para Dos', precio: 1680000, unidad: 'pareja',
      desc: 'Tres islas del Rosario en un solo día, para la pareja que quiere conocer.',
      incluye: ['Top 3 Islas · Islas del Rosario', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Cena romántica en Royal Sunset', 'Recogida en el aeropuerto'] },

    // Amigos
    { id: 'la-rumba', grupo: 'amigos', etiqueta: 'De fiesta', nombre: 'La Rumba', precio: 840000, unidad: 'persona',
      desc: 'Dos días de playa con música y la chiva de noche.',
      incluye: ['Bora Bora Área Club · Islas del Rosario', 'Fénix Beach · Tierra Bomba', 'Rumba en Chiva, de noche', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'], soloAdultos: true },
    { id: 'copa-en-mano', grupo: 'amigos', etiqueta: 'Con barra libre', nombre: 'Copa en Mano', precio: 970000, unidad: 'persona', destacado: true,
      desc: 'Un día de barra libre en la isla y otro en un beach club boutique.',
      incluye: ['Luxury Área Club Open Bar · Islas del Rosario', 'Eteka VIP · Tierra Bomba', 'Rumba en Chiva, de noche', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'] },
    { id: 'de-isla-en-isla', grupo: 'amigos', etiqueta: 'Para recorrer', nombre: 'De Isla en Isla', precio: 990000, unidad: 'persona',
      desc: 'Tres islas en un día y un día de playa VIP.',
      incluye: ['Top 3 Islas · Islas del Rosario', 'Palmarito VIP · Tierra Bomba', 'Rumba en Chiva, de noche', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'], soloAdultos: true },

    // Familias (precio por adulto; niños se confirman según edad)
    { id: 'pequenos-exploradores', grupo: 'familias', etiqueta: 'Para los que aman los animales', nombre: 'Pequeños Exploradores', precio: 620000, unidad: 'adulto',
      desc: 'Oceanario, mapaches y snorkel en una mañana, de 8 a 12.',
      incluye: ['Rosario Express 3x1 · Islas del Rosario', 'Palmarito · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'] },
    { id: 'isla-en-familia', grupo: 'familias', etiqueta: 'Para los que aman la playa', nombre: 'Isla en Familia', precio: 790000, unidad: 'adulto', destacado: true,
      desc: 'Un día completo de beach club en las islas.',
      incluye: ['Mantas Beach Club · Islas del Rosario', 'Palmarito · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'] },
    { id: 'familia-a-bordo', grupo: 'familias', etiqueta: 'Para navegar', nombre: 'Familia a Bordo', precio: 830000, unidad: 'adulto',
      desc: 'Un día entero en catamarán por las Islas del Rosario.',
      incluye: ['Pasadía en catamarán · Islas del Rosario', 'Palmarito · Tierra Bomba', 'City Tour en Chiva', 'Catamarán al atardecer'],
      regalos: ['Recogida en el aeropuerto'] }
  ],

  // ── TOURS DE LA PÁGINA ───────────────────────────────────────
  // El nombre tiene que ser igual al título de la tarjeta.
  // precio: por persona · nino: precio de niño (null = se confirma) · desde: muestra "desde"
  // edadMin: edad mínima · precio null = "precio a consultar"
  tours: [
    { nombre: 'Bora Bora VIP', precio: 550000, nino: null, edadMin: 18 },
    { nombre: 'Mantas Beach Club', precio: 390000, nino: 280000 },
    { nombre: 'Ibbiza Island', precio: 380000, nino: 330000 },
    { nombre: 'Mangata Beach Club', precio: 399000, nino: 280000 },
    { nombre: 'Isla Múlata', precio: null },
    { nombre: 'Isla del Sol', precio: 390000, nino: 240000 },
    { nombre: 'Tour 5 Islas VIP', precio: 320000, nino: null },
    { nombre: 'Fénix Beach', precio: 295000, nino: null },
    { nombre: 'Club Kabanna', precio: 180000, nino: null, desde: true, edadMin: 18 },
    { nombre: 'Palmarito', precio: 230000, nino: 180000 },
    { nombre: 'Eteka VIP', precio: 380000, nino: null, edadMin: 18 },
    { nombre: 'Chiva Rumbera', precio: 45000, nino: null, edadMin: 18 },
    { nombre: 'City Tour Privado', precio: 270000, nino: null },
    { nombre: 'Volcán del Totumo', precio: 110000, nino: null, desde: true },
    { nombre: 'Tour Palenque', precio: 450000, nino: null },
    { nombre: 'Bike Tour Privado', precio: null },
    { nombre: 'Sunset en Catamarán', precio: 130000, nino: null },
    { nombre: 'Sunset Golden Hours', precio: 125000, nino: null, edadMin: 15 },
    { nombre: 'Cena por la Bahía', precio: 300000, nino: 150000 },
    { nombre: '5 Islas + Plancton', precio: 360000, nino: null }
  ],

  // ── MÁS EXPERIENCIAS (se suman desde el cotizador, no tienen tarjeta) ──
  extras: [
    { nombre: 'PAO PAO · Islas del Rosario', precio: 440000, nino: null, edadMin: 12, nota: 'Un día de isla tranquilo' },
    { nombre: 'Bora Bora Área Club · Islas del Rosario', precio: 450000, nino: null, edadMin: 18, nota: 'Un día de isla con ambiente' },
    { nombre: 'Top 3 Islas · Islas del Rosario', precio: 510000, nino: null, edadMin: 18, nota: 'Tres islas en un día' },
    { nombre: 'Luxury Área Club Open Bar · Islas del Rosario', precio: 420000, nino: 280000, nota: 'Día de isla con barra libre' },
    { nombre: 'Isla Palma · San Bernardo', precio: 490000, nino: 420000, nota: 'Salida 5 a.m., regreso 4 p.m.' },
    { nombre: 'City Tour en Chiva', precio: 100000, nino: null, nota: 'La ciudad de día, en chiva típica' },
    { nombre: 'Experiencia del Café', precio: 160000, nino: null, nota: 'Probar y aprender del café colombiano' },
    { nombre: 'Cena romántica en Royal Sunset', precio: 300000, nino: null, unidad: 'pareja', nota: 'En el rooftop, para dos' }
  ]
};

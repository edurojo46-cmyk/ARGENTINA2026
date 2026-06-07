/* ============================================================
   ARGENTINA 2026 — JavaScript Principal
   ============================================================ */

// ─── DATOS DE HISTORIAS (demo realista) ───────────────────────
const STORIES_DATA = [
  {
    id: 1,
    chapter: 1,
    title: "El turno que no llegó",
    author: "Norma",
    location: "Buenos Aires",
    category: "salud",
    quote: "Esperé cuatro meses el turno. Mi mamá no llegó a la consulta.",
    excerpt: "Mi mamá tiene 74 años y una diabetes que viene peleando desde hace veinte. Antes iba al PAMI y la atendían. Desde los recortes, el turno tardó cuatro meses...",
    content: `<p>Mi mamá tiene 74 años y una diabetes que viene peleando desde hace veinte. Toda la vida trabajó cosiendo ropa ajena. Nunca se quejó de nada.</p>

<p>Antes iba al PAMI y la atendían. Las obras sociales funcionaban. Los médicos la conocían. Desde que empezaron los recortes, el turno tardó cuatro meses. Cuatro meses sin controlar su glucosa porque los insumos tampoco llegaban a la farmacia de barrio.</p>

<p>En el tercer mes tuvo una descompensación. La tuve que llevar a la guardia en un taxi porque la ambulancia del barrio estaba fuera de servicio. En urgencias esperamos cinco horas. No había camas. No había médicos suficientes.</p>

<p>Mi mamá salió bien, gracias a Dios. Pero cuando me pregunta si puede ir a la farmacia, yo le digo que sí aunque sepa que a veces el remedio no está. Porque no le puedo decir la verdad: que el sistema que ella aportó toda su vida ya no la sostiene.</p>`,
    hearts: 234,
    date: "Marzo 2025"
  },
  {
    id: 2,
    chapter: 2,
    title: "El almacén que cerré con mis manos",
    author: "Rodolfo",
    location: "Santa Fe",
    category: "trabajo",
    quote: "Treinta años abrí la persiana. Treinta años. El ajuste tardó seis meses en cerrarlo.",
    excerpt: "Mi padre abrió ese almacén en 1991. Pasamos el dos mil uno, la pandemia, todo. Pero esto fue diferente. La gente dejó de comprar. No porque no quisiera...",
    content: `<p>Mi padre abrió ese almacén en 1991. Pasamos el dos mil uno, la pandemia, todo. Pero esto fue diferente.</p>

<p>La gente dejó de comprar. No porque no quisiera, sino porque no podía. Los clientes de toda la vida empezaron a llevar menos. Un kilo en vez de dos. Aceite de la marca barata en vez de la que siempre compraban. Después empezaron a venir con vergüenza a pedirme si podía fiarles.</p>

<p>Durante ocho meses les fiaba. Los conocía de toda la vida. ¿Cómo les iba a decir que no? Pero el proveedor no me fiaba a mí. Yo tenía que pagar al contado y mis clientes me pagaban cuando podían, si podían.</p>

<p>En junio bajé la persiana por última vez. Lloré solo, adentro, antes de poner el candado. Treinta y dos años de historia familiar. Un barrio que me conoce. Y tuve que cerrar porque el ajuste hizo que mis vecinos no tuvieran plata para comer.</p>

<p>No les guardo rencor. Les guardo cariño. Y mucha rabia para otros.</p>`,
    hearts: 189,
    date: "Junio 2025"
  },
  {
    id: 3,
    chapter: 3,
    title: "Mi hija pregunta si hay comida",
    author: "Valentina",
    location: "Tucumán",
    category: "familia",
    quote: "Tiene cinco años y ya aprendió a preguntar si hay para cenar antes de pedir lo que quiere.",
    excerpt: "Valentina Beatriz cumple seis en agosto. Ya aprendió a no pedir lo que quiere sino lo que puede. Una criatura de cinco años no debería saber eso...",
    content: `<p>Valentina Beatriz cumple seis en agosto. Yo me llamo igual que ella porque se lo puse yo.</p>

<p>Antes de dormir, todas las noches, me pregunta: "Mami, ¿hay para cenar?" No me pide qué hay. Solo si hay. Una criatura de cinco años no debería saber eso.</p>

<p>Mi marido trabaja en la construcción, pero desde que pararon las obras del Estado, los días de trabajo bajaron a la mitad. Yo hago changas de limpieza. Entre los dos, pagamos el alquiler y a veces la comida y a veces la medicina de mi suegra.</p>

<p>El comedor del barrio ayuda. No me da vergüenza decirlo. Somos muchas familias que pasamos por ahí. Mujeres que trabajamos, que estudiamos, que queremos lo mejor para nuestros hijos. Y que igual no alcanza.</p>

<p>Lo que más me duele no es el hambre. Lo que más me duele es ver cómo mi hija ya aprendió a medir. A calcular. A no pedir. Eso no se lo debería haber enseñado la vida todavía.</p>`,
    hearts: 412,
    date: "Abril 2025"
  },
  {
    id: 4,
    chapter: 4,
    title: "La beca que me sacaron",
    author: "Tomás",
    location: "Córdoba",
    category: "educacion",
    quote: "Estudié toda la vida para llegar a la universidad. El ajuste me sacó la beca cuando más la necesitaba.",
    excerpt: "Soy el primer universitario de mi familia. Mi mamá hace empanadas para vender. Mi papá cuida coches. Cuando me dieron la beca del Progresar sentí que algo era posible...",
    content: `<p>Soy el primer universitario de mi familia. Eso siempre fue motivo de orgullo en mi casa. Mi mamá hace empanadas para vender los domingos. Mi papá cuida coches en el centro. Los dos trabajaron para que yo pudiera ir a estudiar.</p>

<p>Cuando me dieron la beca del Progresar sentí que algo era posible. No era mucho, pero me pagaba el colectivo, los apuntes, y algo de comida para los días de cursado.</p>

<p>Este año me la sacaron. Bueno, técnicamente no me la "sacaron": la actualizaron tan por debajo de la inflación que dejó de alcanzar para nada. Lo que antes me pagaba el mes, ahora me paga tres días.</p>

<p>Tuve que empezar a trabajar de noche para poder seguir estudiando de día. Duermo cinco horas. Mis notas bajaron. Casi abandono en mayo.</p>

<p>No abandoné. Pero hay compañeros míos que sí. Gente brillante, dedicada, que tuvo que elegir entre comer y estudiar. Eso no se recupera fácil. La sociedad que pierde esos profesionales lo va a sentir en veinte años.</p>`,
    hearts: 156,
    date: "Mayo 2025"
  },
  {
    id: 5,
    chapter: 5,
    title: "Veintidós años jubilado, hoy en el comedor",
    author: "Don Alberto",
    location: "Entre Ríos",
    category: "jubilados",
    quote: "Trabajé cuarenta años. La jubilación me alcanza para la mitad del mes.",
    excerpt: "Entré a trabajar a los dieciséis, en la fábrica de mi pueblo. Aporté toda mi vida. Nunca pedí nada que no me correspondiera. Ahora tengo 71 años...",
    content: `<p>Entré a trabajar a los dieciséis, en la fábrica de mi pueblo. Aporté toda mi vida. Nunca pedí nada que no me correspondiera.</p>

<p>Ahora tengo 71 años y mi jubilación no me alcanza para el mes. En serio. Hago las cuentas: el alquiler, los remedios para la presión y el colesterol, la luz, el gas. Ya ahí me quedo sin nada.</p>

<p>Una señora del barrio me avisó del comedor para mayores. Fui la primera vez con mucha vergüenza. Cuarenta años de trabajo y tengo que ir a un comedor. Pero fui.</p>

<p>Y ahí encontré a veinte jubilados más, todos con la misma historia. Maestros, obreros, empleados públicos. Gente que trabajó toda su vida y hoy no puede comprarse un pedazo de carne.</p>

<p>No pido lástima. Pido respeto. Pido que lo que aporté toda mi vida me alcance para vivir con dignidad los años que me quedan. No me parece mucho pedir.</p>`,
    hearts: 387,
    date: "Febrero 2025"
  },
  {
    id: 6,
    chapter: 6,
    title: "El negocio que no pudimos abrir",
    author: "Mariela y Diego",
    location: "Mendoza",
    category: "comercio",
    quote: "Ahorramos cinco años para ese local. La inflación se lo comió en seis meses.",
    excerpt: "Habíamos ahorrado durante cinco años para abrir nuestra librería. Nos parecía un sueño posible. Empezamos a buscar local en enero. Para junio, el dinero ahorrado no alcanzaba ni para el depósito...",
    content: `<p>Habíamos ahorrado durante cinco años para abrir nuestra librería. Un sueño de los dos, desde que éramos novios. Algo propio, algo cultural, algo que le dejara algo al barrio.</p>

<p>Empezamos a buscar local en enero. Los precios estaban altos pero manejables. Para junio, la inflación había comido más de la mitad del poder adquisitivo de lo que habíamos ahorrado.</p>

<p>Hicimos las cuentas tres veces. No cerraban. El alquiler del local subía mes a mes, los libros también, el habilitación también. Para abrir necesitábamos el doble de lo que teníamos y conseguir ese doble era imposible.</p>

<p>Diego estuvo una semana sin hablar mucho. Yo lloraba cuando me duchaba para que no me viera. Cinco años de privarnos de viajes, de cenas, de cosas pequeñas. Todo para ese sueño.</p>

<p>Seguimos ahorrando. Seguimos soñando. Pero hay días en que da mucha rabia pensar que el país que nos vio crecer nos hace difícil construir algo propio.</p>`,
    hearts: 201,
    date: "Julio 2025"
  },
  {
    id: 7,
    chapter: 7,
    title: "El frío de este invierno",
    author: "Mirta",
    location: "Neuquén",
    category: "vivienda",
    quote: "No puedo pagar la garrafa y el alquiler al mismo tiempo. Elegir eso en invierno es cruel.",
    excerpt: "Vivo sola desde que murió mi marido. El departamento es chico pero era mío, era calentito. Este invierno tuve que elegir entre pagar el alquiler o comprar la garrafa de gas...",
    content: `<p>Vivo sola desde que murió mi marido, hace tres años. El departamento es chico pero era mi refugio. Siempre lo mantuve limpio, siempre pagué a tiempo.</p>

<p>Este invierno neuquino fue durísimo. Las temperaturas bajaban a menos diez. Y yo tuve que elegir entre pagar el alquiler o comprar la garrafa de gas.</p>

<p>Elegí el alquiler. Y pasé dos semanas en las que me acostaba con abrigo, con calcetines, con todo lo que tenía encima. Cocinaba lo mínimo para no gastar el poco gas que quedaba. Me duchaba con agua tibia del calentador eléctrico.</p>

<p>Mi hija, que vive en Buenos Aires, no sabe todo esto. No quiero preocuparla. Ella también tiene sus problemas.</p>

<p>Lo que más duele no es el frío físico. Es saber que esto no está bien. Que una persona mayor, que pagó sus aportes, que vive sola y responsablemente, no debería tener que elegir entre el calor y el techo.</p>`,
    hearts: 298,
    date: "Agosto 2025"
  },
  {
    id: 8,
    chapter: 8,
    title: "Mi hijo emigró",
    author: "Graciela",
    location: "Rosario",
    category: "familia",
    quote: "Lo criamos para el mundo, pero no para que el mundo le quedara más cerca que su casa.",
    excerpt: "Mi hijo Lucas se fue a España en marzo. Tiene 29 años, es ingeniero, habla bien, trabaja bien. Argentina no le dio lo que él necesitaba para vivir...",
    content: `<p>Mi hijo Lucas se fue a España en marzo. Tiene 29 años, es ingeniero, habla bien, trabaja bien. Argentina no le pudo dar lo que él necesitaba para vivir.</p>

<p>No lo digo con rencor. Lo entiendo. Ganaba en pesos, sus gastos subían en dólares, el alquiler se llevaba más de la mitad del sueldo, y el sueño de tener algo propio se alejaba cada mes.</p>

<p>La última noche antes del vuelo comimos en casa. No hablamos mucho. Él trataba de mantenerme contenta y yo trataba de no llorar delante de él.</p>

<p>Ahora hablamos por videollamada los domingos. Está bien allá. Trabaja, tiene su cuarto, va a poder ahorrar. Me manda fotos de la ciudad y yo le mando empanadas por correo cuando puedo.</p>

<p>Pero el domingo es un día largo cuando tu hijo está del otro lado del océano. Y pienso que Argentina perdió a un chico brillante, trabajador, buena persona. Y que esto le pasa a miles de familias.</p>

<p>¿Cuántos Lucas se fueron? ¿Cuántas madres tienen el domingo largo?</p>`,
    hearts: 543,
    date: "Abril 2025"
  }
];

let currentFilter = 'all';
let visibleCount = 6;
let currentStoryId = null;

// ─── ESTADÍSTICAS ANIMADAS ────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString('es-AR');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString('es-AR');
    }
  }, 16);
}

function initStats() {
  setTimeout(() => {
    animateCounter(document.getElementById('stat-stories'), 847);
    animateCounter(document.getElementById('stat-reads'), 12430);
    animateCounter(document.getElementById('stat-provinces'), 23);
  }, 800);
}

// ─── PARTÍCULAS ───────────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.r = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.color = Math.random() > 0.6 ? '#c9a84c' : '#5b9bd5';
  }

  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  };

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.update();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    // Conectar partículas cercanas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(201, 168, 76, 0.08)';
          ctx.globalAlpha = (1 - dist/100) * 0.3;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}

// ─── CURSOR ───────────────────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor) return;

  let mx = -100, my = -100, fx = -100, fy = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function animFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animFollower);
  }
  animFollower();

  document.querySelectorAll('button, a, .story-card, .filter-btn, .nav-cta').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      follower.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      follower.classList.remove('hovered');
    });
  });
}

// ─── SCROLL NAV ───────────────────────────────────────────────
function initScrollNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ─── NAVEGACIÓN ENTRE SECCIONES ──────────────────────────────
function showSection(name) {
  const sections = ['home', 'historias', 'escribir', 'about'];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = id === name ? 'block' : 'none';
  });

  if (name === 'historias') {
    renderStories();
    setTimeout(initReparacionObserver, 100);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mostrar hero al inicio
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('home').style.display = 'flex';
});

// ─── CITAS FLOTANTES ROTATORIAS ──────────────────────────────
const FLOATING_QUOTES = [
  { text: '"El ajuste no son números. Son caras."', author: '— Un vecino de Rosario' },
  { text: '"Trabajé toda mi vida. No pedía tanto."', author: '— Don Alberto, jubilado' },
  { text: '"Mi hija aprendió a preguntar si hay para cenar."', author: '— Valentina, Tucumán' },
  { text: '"Cerré el almacén de mi padre con mis manos."', author: '— Rodolfo, Santa Fe' },
  { text: '"Mi hijo emigró. Los domingos son largos."', author: '— Graciela, Rosario' },
];

function initFloatingQuote() {
  let idx = 0;
  const textEl = document.getElementById('fq-text');
  const authorEl = document.getElementById('fq-author');
  const wrapper = document.getElementById('floating-quote');

  setInterval(() => {
    wrapper.style.opacity = '0';
    wrapper.style.transform = 'translateY(10px)';
    wrapper.style.transition = 'all 0.5s ease';
    setTimeout(() => {
      idx = (idx + 1) % FLOATING_QUOTES.length;
      textEl.textContent = FLOATING_QUOTES[idx].text;
      authorEl.textContent = FLOATING_QUOTES[idx].author;
      wrapper.style.opacity = '1';
      wrapper.style.transform = 'translateY(0)';
    }, 500);
  }, 5000);
}

// ─── RENDER HISTORIAS ─────────────────────────────────────────
function getCategoryLabel(cat) {
  const map = {
    salud: 'Salud', trabajo: 'Trabajo', familia: 'Familia',
    educacion: 'Educación', jubilados: 'Jubilados', vivienda: 'Vivienda',
    comercio: 'Comercio', otro: 'Otra vivencia'
  };
  return map[cat] || cat;
}

function renderStories() {
  const grid = document.getElementById('stories-grid');
  const filtered = currentFilter === 'all'
    ? STORIES_DATA
    : STORIES_DATA.filter(s => s.category === currentFilter);

  const toShow = filtered.slice(0, visibleCount);

  grid.innerHTML = toShow.map((story, i) => `
    <article class="story-card" onclick="openStory(${story.id})" style="animation: fadeInCard 0.5s ${i * 0.08}s ease both;">
      <div class="story-card-header">
        <span class="story-chapter-badge">Capítulo ${story.chapter}</span>
        <span class="story-category">${getCategoryLabel(story.category)}</span>
      </div>
      <div class="story-card-body">
        <h3 class="story-card-title">${story.title}</h3>
        ${story.quote ? `<p class="story-card-quote">"${story.quote}"</p>` : ''}
        <p class="story-card-excerpt">${story.excerpt}</p>
      </div>
      <div class="story-card-footer">
        <div class="story-author-info">
          <span class="story-author-name">${story.author}</span>
          <span class="story-author-loc">📍 ${story.location}</span>
        </div>
        <button class="story-heart ${localStorage.getItem('heart_'+story.id) ? 'loved' : ''}"
          onclick="event.stopPropagation(); toggleCardHeart(this, ${story.id})"
          aria-label="Me tocó el corazón">
          <span class="heart-sym">♥</span>
          <span class="heart-cnt">${story.hearts + (localStorage.getItem('heart_'+story.id) ? 1 : 0)}</span>
        </button>
      </div>
    </article>
  `).join('');

  const loadBtn = document.getElementById('load-more-btn');
  if (loadBtn) loadBtn.style.display = filtered.length > visibleCount ? 'flex' : 'none';
}

function filterStories(filter, btn) {
  currentFilter = filter;
  visibleCount = 6;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStories();
}

function loadMoreStories() {
  visibleCount += 4;
  renderStories();
}

// ─── ABRIR / CERRAR MODAL ─────────────────────────────────────
function openStory(id) {
  const story = STORIES_DATA.find(s => s.id === id);
  if (!story) return;
  currentStoryId = id;

  document.getElementById('modal-chapter-tag').textContent = `Capítulo ${story.chapter}`;
  document.getElementById('modal-category-badge').textContent = getCategoryLabel(story.category);
  document.getElementById('modal-title').textContent = story.title;
  document.getElementById('modal-author').textContent = story.author;
  document.getElementById('modal-location').textContent = story.location;
  document.getElementById('modal-date').textContent = story.date;

  const hearts = story.hearts + (localStorage.getItem('heart_'+id) ? 1 : 0);
  document.getElementById('modal-heart-count').textContent = hearts;

  const heartBtn = document.getElementById('modal-heart-btn');
  heartBtn.classList.toggle('loved', !!localStorage.getItem('heart_'+id));

  document.getElementById('modal-content-area').innerHTML = story.content;

  const modal = document.getElementById('story-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeStoryModal(event, force = false) {
  if (!force && event && event.target !== document.getElementById('story-modal')) return;
  document.getElementById('story-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentStoryId = null;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeStoryModal(null, true);
});

// ─── CORAZONES ────────────────────────────────────────────────
function toggleHeart(btn) {
  if (!currentStoryId) return;
  const key = 'heart_' + currentStoryId;
  const story = STORIES_DATA.find(s => s.id === currentStoryId);
  if (!story) return;

  const loved = localStorage.getItem(key);
  if (loved) {
    localStorage.removeItem(key);
    btn.classList.remove('loved');
    document.getElementById('modal-heart-count').textContent = story.hearts;
  } else {
    localStorage.setItem(key, '1');
    btn.classList.add('loved');
    document.getElementById('modal-heart-count').textContent = story.hearts + 1;
    pulseHeart(btn.querySelector('.heart-icon'));
  }
  renderStories();
}

function toggleCardHeart(btn, id) {
  const key = 'heart_' + id;
  const story = STORIES_DATA.find(s => s.id === id);
  if (!story) return;
  const loved = localStorage.getItem(key);
  const cntEl = btn.querySelector('.heart-cnt');
  if (loved) {
    localStorage.removeItem(key);
    btn.classList.remove('loved');
    cntEl.textContent = story.hearts;
  } else {
    localStorage.setItem(key, '1');
    btn.classList.add('loved');
    cntEl.textContent = story.hearts + 1;
    pulseHeart(btn.querySelector('.heart-sym'));
  }
}

function pulseHeart(el) {
  if (!el) return;
  el.style.transform = 'scale(1.5)';
  el.style.transition = 'transform 0.2s ease';
  setTimeout(() => { el.style.transform = 'scale(1)'; }, 200);
}

// ─── COMPARTIR ────────────────────────────────────────────────
function shareStory() {
  const story = STORIES_DATA.find(s => s.id === currentStoryId);
  if (!story) return;
  const text = `"${story.title}" — ${story.author}, ${story.location}\n\n${story.quote}\n\nLeé más en Argentina 2026`;
  if (navigator.share) {
    navigator.share({ title: story.title, text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Historia copiada al portapapeles ✓');
    });
  }
}

// ─── FORMULARIO ───────────────────────────────────────────────
function updateCharCount(ta) {
  document.getElementById('char-count').textContent = `${ta.value.length} / 3000`;
}

function submitStory(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.classList.add('loading');
  btn.disabled = true;

  const data = {
    author: document.getElementById('author-name').value,
    province: document.getElementById('province').value,
    category: document.getElementById('category').value,
    title: document.getElementById('story-title').value,
    text: document.getElementById('story-text').value,
    quote: document.getElementById('story-quote').value,
    timestamp: new Date().toISOString()
  };

  console.log('Historia enviada:', data);

  setTimeout(() => {
    btn.classList.remove('loading');
    document.getElementById('write-form').style.display = 'none';
    document.getElementById('write-success').style.display = 'block';
  }, 1800);
}

function resetForm() {
  document.getElementById('write-form').reset();
  document.getElementById('char-count').textContent = '0 / 3000';
  document.getElementById('write-form').style.display = 'flex';
  document.getElementById('write-success').style.display = 'none';
  document.getElementById('submit-btn').disabled = false;
}

// ─── TOAST ────────────────────────────────────────────────────
function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '32px', left: '50%',
    transform: 'translateX(-50%)',
    background: 'var(--gold)', color: 'var(--ink)',
    fontFamily: 'var(--font-ui)', fontSize: '0.85rem',
    fontWeight: '700', padding: '12px 24px',
    zIndex: '9999', opacity: '0',
    transition: 'opacity 0.3s ease',
    letterSpacing: '0.05em', textTransform: 'uppercase'
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.style.opacity = '1', 10);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ─── INTERSECTION OBSERVER (animaciones al scroll) ─────────────
function initScrollAnimations() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.value-card, .about-text-block').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    obs.observe(el);
  });
}

// ─── OBSERVER PARA BLOQUE REPARACIÓN ─────────────────────────
function initReparacionObserver() {
  const block = document.querySelector('.reparacion-block');
  if (!block) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // Delay para que aparezca después de las cards
        setTimeout(() => block.classList.add('visible'), 200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  obs.observe(block);
}


// ─── INICIO ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCursor();
  initScrollNav();
  initStats();
  initFloatingQuote();
  initScrollAnimations();

  // Iniciar en home
  showSection('home');
  document.getElementById('home').style.display = 'flex';
});

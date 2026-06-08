// GreenIndus Control - Interacciones básicas

const formulario = document.getElementById("formularioContacto");
const respuesta = document.getElementById("respuestaFormulario");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const modoBtn = document.getElementById("modoBtn");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scrollProgress");

// Formulario con validación sencilla y mensaje de confirmación
formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const consulta = document.getElementById("consulta").value;

  if (nombre === "" || correo === "" || consulta === "" || mensaje.value.trim() === "") {
    respuesta.textContent = "Por favor, completa todos los campos obligatorios.";
    respuesta.className = "mt-3 fw-bold text-danger";
    return;
  }

  respuesta.textContent = `Gracias, ${nombre}. Tu solicitud ficticia sobre ${consulta} ha sido registrada correctamente.`;
  respuesta.className = "mt-3 fw-bold text-success";

  formulario.reset();
  contador.textContent = "0 / 300 caracteres";
});

// Contador de caracteres
mensaje.addEventListener("input", function() {
  contador.textContent = `${mensaje.value.length} / 300 caracteres`;
});

// Modo claro / oscuro
modoBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    modoBtn.textContent = "Modo claro";
    modoBtn.classList.remove("btn-outline-success");
    modoBtn.classList.add("btn-success");
  } else {
    modoBtn.textContent = "Modo oscuro";
    modoBtn.classList.remove("btn-success");
    modoBtn.classList.add("btn-outline-success");
  }
});

// Botón volver arriba y barra de progreso de lectura
window.addEventListener("scroll", function() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;

  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > 450) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Contadores animados
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function startCounters() {
  counters.forEach(function(counter) {
    const target = Number(counter.dataset.target);
    let current = 0;
    const increment = Math.ceil(target / 60);

    const timer = setInterval(function() {
      current += increment;

      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      if (target === 30) {
        counter.textContent = `${current}%`;
      } else if (target === 24) {
        counter.textContent = `${current}h`;
      } else {
        counter.textContent = current;
      }
    }, 24);
  });
}

const statsSection = document.querySelector(".stats-section");

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  });
}, { threshold: 0.4 });

observer.observe(statsSection);

// Cerrar menú móvil al pulsar un enlace
const navLinks = document.querySelectorAll(".navbar-nav a");
const navbarCollapse = document.getElementById("menuPrincipal");

navLinks.forEach(function(link) {
  link.addEventListener("click", function() {
    if (navbarCollapse.classList.contains("show")) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// --- NAVEGACIÓN DE PROYECTOS ---
function showProject(id) {
    var secciones = document.querySelectorAll('.project-section');
    for (var i = 0; i < secciones.length; i++) {
        secciones[i].classList.remove('active');
    }
    document.getElementById(id).classList.add('active');
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// --- CONTADOR INTELIGENTE ---
var contador = document.getElementById('counter-value');
var count = localStorage.getItem('count') ? parseInt(localStorage.getItem('count'), 10) : 0;

function actualizarContador() {
    contador.innerText = count;
    if (count > 0) {
        contador.style.color = 'green';
    } else if (count < 0) {
        contador.style.color = 'red';
    } else {
        contador.style.color = 'gray';
    }
    localStorage.setItem('count', count);
}

document.getElementById('increment').onclick = function() {
    count = count + 1;
    actualizarContador();
};

document.getElementById('decrement').onclick = function() {
    count = count - 1;
    actualizarContador();
};

document.getElementById('reset-counter').onclick = function() {
    count = 0;
    actualizarContador();
};

actualizarContador();

// --- LISTA DE TAREAS ---
var todoInput = document.getElementById('todo-input');
var todoList = document.getElementById('todo-list');
var tareas = JSON.parse(localStorage.getItem('tasks')) || [];

function guardarTareas() {
    localStorage.setItem('tasks', JSON.stringify(tareas));
}

function mostrarTareas() {
    todoList.innerHTML = '';
    for (var i = 0; i < tareas.length; i++) {
        var task = tareas[i];
        var li = document.createElement('li');
        li.innerHTML = '<span style="text-decoration:' + (task.done ? 'line-through' : 'none') + '">' + task.text + '</span>' +
            '<button onclick="toggleTask(' + i + ')">✔</button>' +
            '<button onclick="deleteTask(' + i + ')">🗑</button>';
        todoList.appendChild(li);
    }
    guardarTareas();
}

document.getElementById('add-todo').onclick = function() {
    var texto = todoInput.value.trim();
    if (texto === '') {
        return;
    }
    tareas.push({ text: texto, done: false });
    todoInput.value = '';
    mostrarTareas();
};

window.toggleTask = function(index) {
    tareas[index].done = !tareas[index].done;
    mostrarTareas();
};

window.deleteTask = function(index) {
    tareas.splice(index, 1);
    mostrarTareas();
};

mostrarTareas();

// --- ADIVINA EL NÚMERO ---
var numeroSecreto = Math.floor(Math.random() * 100) + 1;
var intentos = 0;
var guessInput = document.getElementById('guess-input');
var guessMessage = document.getElementById('guess-message');
var attemptsDisplay = document.getElementById('attempts');

document.getElementById('guess-btn').onclick = function() {
    var valor = parseInt(guessInput.value, 10);
    if (!valor || valor < 1 || valor > 100) {
        guessMessage.innerText = 'Ingresa un número válido entre 1 y 100.';
        guessMessage.style.color = '#ff4757';
        return;
    }
    intentos = intentos + 1;
    attemptsDisplay.innerText = intentos;
    if (valor === numeroSecreto) {
        guessMessage.innerText = '¡Correcto! Lo lograste.';
        guessMessage.style.color = 'green';
    } else if (valor > numeroSecreto) {
        guessMessage.innerText = 'Muy alto';
        guessMessage.style.color = 'orange';
    } else {
        guessMessage.innerText = 'Muy bajo';
        guessMessage.style.color = 'orange';
    }
};

document.getElementById('new-game').onclick = function() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    intentos = 0;
    attemptsDisplay.innerText = '0';
    guessMessage.innerText = '';
    guessInput.value = '';
};

// --- CALCULADORA ---
var calcDisplay = document.getElementById('calc-display');
window.appendCalc = function(value) {
    if (calcDisplay.innerText === '0' || calcDisplay.innerText === 'Error') {
        calcDisplay.innerText = value;
    } else {
        calcDisplay.innerText = calcDisplay.innerText + value;
    }
};

window.clearCalc = function() {
    calcDisplay.innerText = '0';
};

window.calculateResult = function() {
    try {
        var resultado = eval(calcDisplay.innerText);
        if (isFinite(resultado)) {
            calcDisplay.innerText = resultado;
        } else {
            calcDisplay.innerText = 'Error';
        }
    } catch (e) {
        calcDisplay.innerText = 'Error';
    }
};

// --- CAMBIADOR DE COLORES ---
var hexValues = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];
var colorHex = document.getElementById('color-hex');

document.getElementById('color-btn').onclick = function() {
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += hexValues[Math.floor(Math.random() * hexValues.length)];
    }
    document.body.style.backgroundColor = color;
    colorHex.innerText = color;
};

document.getElementById('copy-color').onclick = function() {
    var color = colorHex.innerText;
    navigator.clipboard.writeText(color).then(function() {
        alert('Color copiado: ' + color);
    }).catch(function() {
        alert('No se pudo copiar el color. Intenta nuevamente.');
    });
};

// --- TEMPORIZADOR ---
var timerInterval = null;
var timerRemaining = 0;
var timerDisplay = document.getElementById('timer-display');
var startButton = document.getElementById('t-start');
var pauseButton = document.getElementById('t-pause');
var resetButton = document.getElementById('t-reset');

function mostrarTiempo(segundos) {
    if (segundos <= 0) {
        timerDisplay.innerText = '¡TIEMPO TERMINADO!';
        return;
    }
    var minutos = Math.floor(segundos / 60);
    var segundosRestantes = segundos % 60;
    timerDisplay.innerText = (minutos < 10 ? '0' + minutos : minutos) + ':' + (segundosRestantes < 10 ? '0' + segundosRestantes : segundosRestantes);
}

function pararTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

startButton.onclick = function() {
    var mins = parseInt(document.getElementById('t-min').value, 10) || 0;
    var secs = parseInt(document.getElementById('t-sec').value, 10) || 0;
    timerRemaining = mins * 60 + secs;
    if (timerRemaining <= 0) {
        timerDisplay.innerText = 'Ingresa tiempo válido';
        return;
    }
    pararTimer();
    mostrarTiempo(timerRemaining);
    timerInterval = setInterval(function() {
        timerRemaining = timerRemaining - 1;
        if (timerRemaining <= 0) {
            pararTimer();
            timerRemaining = 0;
            mostrarTiempo(timerRemaining);
            return;
        }
        mostrarTiempo(timerRemaining);
    }, 1000);
};

pauseButton.onclick = function() {
    if (timerInterval) {
        pararTimer();
    }
};

resetButton.onclick = function() {
    pararTimer();
    timerRemaining = 0;
    timerDisplay.innerText = '00:00';
    document.getElementById('t-min').value = '';
    document.getElementById('t-sec').value = '';
};

// --- GENERADOR DE CONTRASEÑAS ---
var lengthVal = document.getElementById('length-val');
var passLength = document.getElementById('pass-length');
var passwordDisplay = document.getElementById('pass-display');

passLength.oninput = function() {
    lengthVal.innerText = passLength.value;
};

document.getElementById('gen-pass').onclick = function() {
    var largo = parseInt(passLength.value, 10);
    var charset = '';
    if (document.getElementById('c-upper').checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (document.getElementById('c-lower').checked) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (document.getElementById('c-num').checked) charset += '0123456789';
    if (document.getElementById('c-sym').checked) charset += '!@#$%^&*()';
    if (charset === '') {
        passwordDisplay.innerText = 'Selecciona al menos una opción';
        return;
    }
    var pass = '';
    for (var i = 0; i < largo; i++) {
        pass += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    passwordDisplay.innerText = pass;
};

document.getElementById('copy-pass').onclick = function() {
    var pass = passwordDisplay.innerText;
    if (!pass || pass.indexOf('Selecciona') !== -1) return;
    navigator.clipboard.writeText(pass).then(function() {
        alert('Contraseña copiada al portapapeles');
    }).catch(function() {
        alert('No se pudo copiar la contraseña');
    });
};

// --- MODO OSCURO ---
var themeToggle = document.getElementById('theme-toggle');
var savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.checked = true;
} else {
    document.documentElement.setAttribute('data-theme', 'light');
}

themeToggle.onchange = function(event) {
    var tema = event.target.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('theme', tema);
};

// --- PIEDRA PAPEL TIJERA ---
var scores = { user: 0, pc: 0 };
window.playPPT = function(userChoice) {
    var opciones = ['Piedra', 'Papel', 'Tijera'];
    var pcChoice = opciones[Math.floor(Math.random() * opciones.length)];
    var result = '';
    if (userChoice === pcChoice) {
        result = 'Empate';
    } else if ((userChoice === 'Piedra' && pcChoice === 'Tijera') ||
        (userChoice === 'Papel' && pcChoice === 'Piedra') ||
        (userChoice === 'Tijera' && pcChoice === 'Papel')) {
        result = '¡Ganaste!';
        scores.user = scores.user + 1;
    } else {
        result = 'Perdiste...';
        scores.pc = scores.pc + 1;
    }
    document.getElementById('ppt-result').innerText = 'Elegiste ' + userChoice + ', PC eligió ' + pcChoice + '. ' + result;
    document.getElementById('u-score').innerText = scores.user;
    document.getElementById('pc-score').innerText = scores.pc;
};

document.getElementById('reset-ppt').onclick = function() {
    scores = { user: 0, pc: 0 };
    document.getElementById('u-score').innerText = 0;
    document.getElementById('pc-score').innerText = 0;
    document.getElementById('ppt-result').innerText = '¡Elige tu arma!';
};

// --- GALERÍA ---
var images = [
    { url: 'https://picsum.photos/id/237/400/300', cat: 'animal', tags: 'perro mascota' },
    { url: 'https://picsum.photos/id/1062/400/300', cat: 'nature', tags: 'bosque naturaleza' },
    { url: 'https://picsum.photos/id/180/400/300', cat: 'tech', tags: 'computadora tecnología' },
    { url: 'https://picsum.photos/id/1025/400/300', cat: 'animal', tags: 'pájaro animal' },
    { url: 'https://picsum.photos/id/1005/400/300', cat: 'nature', tags: 'montaña paisaje' },
    { url: 'https://picsum.photos/id/1050/400/300', cat: 'tech', tags: 'cámara tecnología' },
    { url: 'https://picsum.photos/id/1084/400/300', cat: 'animal', tags: 'gato mascota' },
    { url: 'https://picsum.photos/id/1011/400/300', cat: 'nature', tags: 'río naturaleza' },
    { url: 'https://picsum.photos/id/839/400/300', cat: 'tech', tags: 'robot tecnología' }
];
var galleryGrid = document.getElementById('gallery-grid');
var gallerySearch = document.getElementById('gallery-search');
var currentGalleryCategory = 'all';

function renderGallery(category, query) {
    if (!category) category = 'all';
    if (!query) query = '';
    currentGalleryCategory = category;
    galleryGrid.innerHTML = '';
    var q = query.trim().toLowerCase();
    var filtered = [];
    for (var i = 0; i < images.length; i++) {
        var img = images[i];
        var matchCategory = category === 'all' || img.cat === category;
        var matchQuery = q === '' || img.tags.indexOf(q) !== -1 || img.cat.indexOf(q) !== -1;
        if (matchCategory && matchQuery) {
            filtered.push(img);
        }
    }
    if (filtered.length === 0) {
        galleryGrid.innerHTML = '<p class="empty-state">No se encontraron imágenes.</p>';
        return;
    }
    for (var j = 0; j < filtered.length; j++) {
        var image = filtered[j];
        var item = document.createElement('img');
        item.src = image.url;
        item.alt = image.tags;
        item.onclick = function() {
            document.getElementById('modal-img').src = this.src;
            document.getElementById('modal').classList.add('show');
        };
        galleryGrid.appendChild(item);
    }
}

window.filterImg = function(category) {
    renderGallery(category, gallerySearch.value);
};

gallerySearch.oninput = function() {
    renderGallery(currentGalleryCategory, gallerySearch.value);
};

var modal = document.getElementById('modal');
modal.onclick = function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
    }
};

renderGallery('all', '');

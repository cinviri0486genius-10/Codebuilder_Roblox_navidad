const levels = [
    {
        tag: "Misión 1 • Estrella de Belén (Material y Color)",
        title: "Enciende la Estrella del Árbol de Navidad",
        desc: "Guarda la estrella en una variable, pon su material en Neon y píntala de amarillo dorado ('New Yeller').",
        hint: "Orden:\n1. local estrella = workspace.Estrella\n2. estrella.Material = Enum.Material.Neon\n3. estrella.BrickColor = BrickColor.new('New Yeller')",
        workspaceName: "🌐 Workspace.Estrella",
        initialEmoji: "⭐",
        chips: [
            "estrella.BrickColor = BrickColor.new('New Yeller')",
            "local estrella = workspace.Estrella",
            "estrella.Material = Enum.Material.Neon",
            "estrella.Anchored = false"
        ],
        solution: [
            "local estrella = workspace.Estrella",
            "estrella.Material = Enum.Material.Neon",
            "estrella.BrickColor = BrickColor.new('New Yeller')"
        ],
        explanation: "¡Brillante! Combinando Enum.Material.Neon con BrickColor.new('New Yeller') creas luces navideñas en Roblox Studio.",
        applyVisual: (el, status) => {
            el.style.background = "#ffd700";
            el.classList.add("part-neon");
            status.textContent = "Estrella encendida • Material: Neon";
        }
    },
    {
        tag: "Misión 2 • Pasadizo Secreto (Colisiones)",
        title: "Crea una Chimenea Secreta atravesable",
        desc: "Para que Santa pueda entrar por la chimenea, ánclala (Anchored = true) y desactiva su colisión (CanCollide = false).",
        hint: "Orden:\n1. local chimenea = workspace.Chimenea\n2. chimenea.Anchored = true\n3. chimenea.CanCollide = false",
        workspaceName: "🌐 Workspace.Chimenea",
        initialEmoji: "🧱",
        chips: [
            "chimenea.CanCollide = false",
            "local chimenea = workspace.Chimenea",
            "chimenea.Anchored = true",
            "chimenea.CanCollide = true"
        ],
        solution: [
            "local chimenea = workspace.Chimenea",
            "chimenea.Anchored = true",
            "chimenea.CanCollide = false"
        ],
        explanation: "Cuando CanCollide es false y Anchored es true, el bloque se queda en su lugar pero los jugadores pueden atravesarlo.",
        applyVisual: (el, status) => {
            el.textContent = "🎅";
            el.classList.add("part-ghost");
            status.textContent = "Anchored: true | CanCollide: false";
        }
    },
    {
        tag: "Misión 3 • Galleta de Jengibre (Humanoid)",
        title: "Dale súper velocidad navideña al jugador",
        desc: "Accede al Humanoid del personaje y cambia su velocidad (WalkSpeed) a 45.",
        hint: "Orden:\n1. local hum = character.Humanoid\n2. hum.WalkSpeed = 45",
        workspaceName: "🌐 Workspace.Jugador.Humanoid",
        initialEmoji: "🍪",
        chips: [
            "hum.WalkSpeed = 45",
            "hum.Health = 0",
            "local hum = character.Humanoid"
        ],
        solution: [
            "local hum = character.Humanoid",
            "hum.WalkSpeed = 45"
        ],
        explanation: "La velocidad normal en Roblox es 16. Al subir WalkSpeed a 45, el jugador corre como un reno de Santa.",
        applyVisual: (el, status) => {
            el.textContent = "🦌";
            el.style.background = "#1b8a4b";
            el.classList.add("part-speed");
            status.textContent = "WalkSpeed actualizado a 45 studs/s";
        }
    },
    {
        tag: "Misión 4 • Audio Navideño (Sound)",
        title: "Reproduce los cascabeles en el escenario",
        desc: "Guarda el sonido en la variable 'musica', activa el bucle (Looped = true) y dale Play con :Play().",
        hint: "Orden:\n1. local musica = workspace.Cascabeles\n2. musica.Looped = true\n3. musica:Play()",
        workspaceName: "🌐 Workspace.Cascabeles (Sound)",
        initialEmoji: "🔔",
        chips: [
            "musica:Play()",
            "local musica = workspace.Cascabeles",
            "musica.Looped = true",
            "musica:Stop()"
        ],
        solution: [
            "local musica = workspace.Cascabeles",
            "musica.Looped = true",
            "musica:Play()"
        ],
        explanation: "En Luau, los métodos de un objeto (como :Play()) se llaman usando dos puntos ':' en lugar de un punto.",
        applyVisual: (el, status) => {
            el.textContent = "🎶";
            el.style.background = "#0284c7";
            el.classList.add("part-neon");
            status.textContent = "Reproduciendo Cascabeles (Looped = true)";
        }
    },
    {
        tag: "Misión 5 • Condicionales (if / then)",
        title: "Entrega un regalo solo si el jugador tiene puntos",
        desc: "Arma una condición que revise si 'puntos >= 10', imprima '¡Regalo desbloqueado!' y cierre con 'end'.",
        hint: "Orden:\n1. if puntos >= 10 then\n2.     print('¡Regalo desbloqueado!')\n3. end",
        workspaceName: "🌐 ServerScriptService.Premios",
        initialEmoji: "🎁",
        chips: [
            "    print('¡Regalo desbloqueado!')",
            "if puntos >= 10 then",
            "end",
            "if puntos >= 10:"
        ],
        solution: [
            "if puntos >= 10 then",
            "    print('¡Regalo desbloqueado!')",
            "end"
        ],
        explanation: "Recuerda que en Luau las condiciones siempre usan 'then' después de la comparación y se cierran con 'end'.",
        applyVisual: (el, status) => {
            el.textContent = "🧸";
            el.style.background = "#16a34a";
            status.textContent = "Condición cumplida: ¡Regalo entregado!";
        }
    },
    {
        tag: "Misión 6 • Ciclo For (Cuenta Regresiva)",
        title: "Haz una cuenta regresiva para Navidad",
        desc: "Usa un ciclo 'for i = 3, 1, -1 do' para contar hacia atrás con print(i), esperar 1 segundo y cerrar con 'end'.",
        hint: "Orden:\n1. for i = 3, 1, -1 do\n2.     print(i)\n3.     task.wait(1)\n4. end",
        workspaceName: "🌐 Workspace.RelojNavidad",
        initialEmoji: "⏳",
        chips: [
            "    task.wait(1)",
            "end",
            "for i = 3, 1, -1 do",
            "    print(i)"
        ],
        solution: [
            "for i = 3, 1, -1 do",
            "    print(i)",
            "    task.wait(1)",
            "end"
        ],
        explanation: "El tercer número (-1) en 'for i = 3, 1, -1 do' le indica a Luau que debe restar 1 en cada vuelta del ciclo.",
        applyVisual: (el, status) => {
            el.textContent = "🎄";
            el.style.background = "#d90429";
            el.classList.add("part-neon");
            status.textContent = "¡Cuenta regresiva completada: 3, 2, 1!";
        }
    }
];

let currentIdx = 0;
let stars = 0;
let selectedLines = new Array();

const levelDisplay = document.getElementById("level-display");
const xpDisplay = document.getElementById("xp-display");
const missionTag = document.getElementById("mission-tag");
const missionTitle = document.getElementById("mission-title");
const missionDesc = document.getElementById("mission-desc");
const workspaceLabel = document.getElementById("workspace-label");
const robloxPart = document.getElementById("roblox-part");
const partStatus = document.getElementById("part-status");
const outputConsole = document.getElementById("output-console");
const codeBank = document.getElementById("code-bank");
const scriptArea = document.getElementById("script-area");

const clearBtn = document.getElementById("clear-btn");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const winModal = document.getElementById("win-modal");
const winExplanation = document.getElementById("win-explanation");
const nextBtn = document.getElementById("next-btn");

function loadMission(idx) {
    currentIdx = idx;
    const m = levels[idx];
    selectedLines = new Array();

    levelDisplay.textContent = idx + 1;
    missionTag.textContent = m.tag;
    missionTitle.textContent = m.title;
    missionDesc.textContent = m.desc;
    workspaceLabel.textContent = m.workspaceName;

    robloxPart.className = "roblox-part";
    robloxPart.style = "";
    robloxPart.textContent = m.initialEmoji;
    partStatus.textContent = "Esperando ejecución...";
    logOutput("> Output: Taller de Santa listo para programar...", false);
    winModal.classList.add("hidden");

    codeBank.innerHTML = "";
    m.chips.forEach(lineText => {
        const btn = document.createElement("button");
        btn.className = "code-chip";
        btn.textContent = `+  ${lineText}`;
        btn.addEventListener("click", () => {
            selectedLines.push(lineText);
            renderScriptArea();
        });
        codeBank.appendChild(btn);
    });

    renderScriptArea();
}
function renderScriptArea() {
    scriptArea.innerHTML = "";

    if (selectedLines.length === 0) {
        scriptArea.innerHTML = `<div class="empty-msg">Haz clic en las piezas de arriba para agregarlas aquí...</div>`;
        return;
    }

    selectedLines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = "script-line";
        row.innerHTML = `
            <div><span class="line-num">${index + 1}</span>${line}</div>
            <button class="remove-line" title="Quitar línea">✖</button>
        `;
        row.querySelector(".remove-line").addEventListener("click", () => {
            selectedLines.splice(index, 1);
            renderScriptArea();
        });
        scriptArea.appendChild(row);
    });
}

function logOutput(msg, isError) {
    outputConsole.textContent = msg;
    outputConsole.className = isError ? "output-console output-error" : "output-console";
}

runBtn.addEventListener("click", () => {
    const m = levels[currentIdx];

    if (selectedLines.length === 0) {
        logOutput("> Error: El script está vacío. Agrega líneas de código primero.", true);
        return;
    }

    const isCorrect =
        selectedLines.length === m.solution.length &&
        selectedLines.every((val, i) => val === m.solution[i]);

    if (isCorrect) {
        m.applyVisual(robloxPart, partStatus);
        stars += 10;
        xpDisplay.textContent = stars;
        logOutput("> ✅ ¡Código Luau ejecutado sin errores!", false);

        setTimeout(() => {
            winExplanation.textContent = m.explanation;
            nextBtn.textContent = currentIdx < levels.length - 1 ? "Siguiente Misión ➔" : "🎄 Reiniciar Taller";
            winModal.classList.remove("hidden");
        }, 900);
    } else {
        logOutput("> ❌ Error en el script: Revisa el orden o la sintaxis de Luau.", true);
    }
});

clearBtn.addEventListener("click", () => {
    selectedLines = new Array();
    renderScriptArea();
    logOutput("> Script limpiado.", false);
});

hintBtn.addEventListener("click", () => {
    alert("💡 Pista Navideña:\n\n" + levels[currentIdx].hint);
});

nextBtn.addEventListener("click", () => {
    if (currentIdx < levels.length - 1) {
        loadMission(currentIdx + 1);
    } else {
        stars = 0;
        xpDisplay.textContent = 0;
        loadMission(0);
    }
});

// --- EFECTO DE NIEVE CAYENDO ---
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let width, height;
let snowflakes = new Array();

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createSnowflakes() {
    const count = 95;
    snowflakes = new Array();
    for (let i = 0; i < count; i++) {
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3.5 + 1.5,
            speedY: Math.random() * 1.3 + 0.5,
            speedX: Math.random() * 0.7 - 0.35,
            opacity: Math.random() * 0.7 + 0.3
        });
    }
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, width, height);
    snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speedY;
        flake.x += flake.speedX;

        if (flake.y > height) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });
    requestAnimationFrame(drawSnowflakes);
}

createSnowflakes();
drawSnowflakes();
loadMission(0);

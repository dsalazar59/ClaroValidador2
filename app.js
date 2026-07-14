// App Lógica Principal (v1.2) - Validador Claro Perú

// Configuración por defecto
const DEFAULT_CHECKLIST = [
    {
        id: "claro-logo",
        category: "Gráfico",
        name: "Logotipo Claro Oficial",
        description: "El logotipo de Claro debe estar visible, sin deformaciones, ubicado preferentemente en la esquina superior derecha o inferior derecha, y respetar el fondo rojo o blanco reglamentario.",
        active: true
    },
    {
        id: "claro-colors",
        category: "Gráfico",
        name: "Paleta Cromática de Marca",
        description: "Uso de los colores oficiales de Claro: Rojo (#EE122B), Negro, Blanco y Gris. Se deben evitar degradados no autorizados en fondos corporativos.",
        active: true
    },
    {
        id: "claro-typography",
        category: "Gráfico",
        name: "Tipografía Oficial",
        description: "El texto del mensaje principal y secundarios debe utilizar la tipografía de marca (Claro Sans u Outfit en su defecto).",
        active: true
    },
    {
        id: "osiptel-identification",
        category: "OSIPTEL",
        name: "Razón Social e Identificación",
        description: "Toda publicidad de Claro debe contener de forma clara y visible la denominación social 'América Móvil Perú S.A.C.' o la marca 'Claro'.",
        active: true
    },
    {
        id: "osiptel-tariffs",
        category: "OSIPTEL",
        name: "Exhibición Legible de Tarifas",
        description: "Los precios de planes prepago, postpago o equipos deben mostrarse de forma legible, detallando si incluye IGV y la moneda nacional (Soles - S/).",
        active: true
    },
    {
        id: "osiptel-conditions",
        category: "OSIPTEL",
        name: "Restricciones y Cobertura",
        description: "Debe indicarse la frase 'Sujeto a cobertura y facilidades técnicas' en las legales y cualquier restricción crítica del plan ofertado.",
        active: true
    },
    {
        id: "indecopi-validity",
        category: "INDECOPI",
        name: "Vigencia de la Promoción",
        description: "Se debe especificar la vigencia exacta de la promoción indicando el día, mes y año de inicio, así como el término, o el stock mínimo disponible (ej: Stock mínimo: 50 unidades).",
        active: true
    },
    {
        id: "indecopi-double-price",
        category: "INDECOPI",
        name: "Precios en Soles y Dólares",
        description: "Si se muestra el precio en dólares americanos ($), obligatoriamente debe mostrarse el precio en Soles (S/) en el mismo tamaño y destaque, además de indicar el tipo de cambio.",
        active: true
    },
    {
        id: "indecopi-clear-terms",
        category: "INDECOPI",
        name: "Términos y Condiciones Legales",
        description: "Los textos legales de discalimers deben tener un tamaño mínimo de letra (generalmente no menor a 3% de la altura total de la pieza) y un contraste que permita su lectura sin dificultad.",
        active: true
    }
];

const DEFAULT_DOCUMENTS = [
    {
        id: "claro_branding.txt",
        title: "claro_branding.txt",
        content: `DIRECTRICES DE MARCA CLARO PERÚ
1. LOGOTIPO: El logo de Claro consta de la palabra 'Claro' en tipografía propietaria con una esfera roja de fondo o la tipografía en color rojo sobre fondo blanco.
2. ESPACIO DE RESPETO: El logotipo debe mantener un área libre a su alrededor de al menos el 50% de su altura. No se permite invadir esta área con textos u otros logos.
3. PALETA DE COLORES: 
   - Rojo Claro: Pantone 485 C (#EE122B)
   - Negro: #1D1D1D
   - Blanco: #FFFFFF
   - Gris Claro: #F4F4F4
4. TIPOGRAFÍA: Claro Sans es la fuente institucional. En su defecto para medios digitales de baja resolución se puede usar Outfit o Arial. Está prohibido el uso de tipografías decorativas o góticas para textos normativos.`
    },
    {
        id: "osiptel_regulations.txt",
        title: "osiptel_regulations.txt",
        content: `COMPENDIO DE NORMAS DE PUBLICIDAD OSIPTEL (PERÚ)
1. IDENTIFICACIÓN DE OPERADOR: Todo anuncio de servicios móviles o fijos debe identificar al operador como 'América Móvil Perú S.A.C.' o usar claramente la marca comercial registrada 'Claro'.
2. TRANSPARENCIA EN TARIFAS: Las tarifas de telecomunicaciones deben indicarse en moneda nacional (Soles - S/) e incluir todos los impuestos de ley (IGV). Si se indica una tarifa de promoción, se debe especificar el precio regular posterior.
3. COBERTURA: Es obligatorio consignar la advertencia 'Servicio sujeto a cobertura y facilidades técnicas' en piezas donde se promocionen altas velocidades (Fibra, 5G) o coberturas específicas.
4. TEXTOS LEGALES: Los legales vinculados a planes de telefonía e internet móvil deben detallar la cantidad de GB de alta velocidad y la velocidad de degradación si aplica.`
    },
    {
        id: "indecopi_regulations.txt",
        title: "indecopi_regulations.txt",
        content: `NORMAS DE PROTECCIÓN AL CONSUMIDOR Y COMPETENCIA DESLEAL (INDECOPI PERÚ)
1. PUBLICIDAD DE PROMOCIONES: Todo anuncio que publicite una promoción de ventas debe indicar de forma clara y destacada:
   - Su vigencia (fecha de inicio y fecha de fin, ej: 'Válido del 01/07/2026 al 31/07/2026').
   - El stock de productos disponibles si es limitado (ej: 'Stock mínimo: 10 unidades').
2. PRECIOS VINCULANTES: El precio publicitado debe ser el precio final. Está prohibido anunciar un precio que no incluya cargos obligatorios.
3. DOBLE MONEDA: De conformidad con el Código de Protección al Consumidor, si los precios se expresan en moneda extranjera (dólares), deben mostrarse también en moneda nacional (soles), con iguales caracteres, tamaño y relevancia.
4. TEXTOS DE PIE DE PÁGINA (LEGALES): El tamaño de la letra de los textos legales no debe dificultar la lectura. INDECOPI sanciona la 'letra chica' ilegible. El contraste debe ser alto (ej: letras blancas sobre fondo gris oscuro, no gris claro sobre blanco).`
    }
];

const DEFAULT_SETTINGS = {
    mode: "demo",
    provider: "gemini",
    apiKey: "",
    geminiModel: "gemini-2.5-flash",
    openaiModel: "gpt-4o",
    systemPrompt: `Eres un experto auditor de piezas gráficas publicitarias para la empresa Claro Perú.
Tu tarea es validar la imagen publicitaria subida contra el checklist interno de pautas gráficas y normativas legales (OSIPTEL e INDECOPI).

Analiza rigurosamente la imagen y los textos contenidos en ella. Debes responder estrictamente en formato JSON utilizando el esquema indicado.`
};

// Variables de estado
let checklist = [];
let documents = [];
let settings = {};
let historyList = [];
let selectedImageBase64 = null;
let selectedImageName = "";
let currentDocIndex = 0;
let isServerConnected = false;
let activeFilter = 'all';
let validationResultData = null;
let currentUser = null;

// Inicialización de la aplicación
document.addEventListener("DOMContentLoaded", () => {
    initDragAndDrop();
    checkServerConnection()
        .then(() => loadData())
        .then(() => checkActiveSession())
        .catch(() => {
            console.log("Error al inicializar datos del servidor. Usando modo offline.");
            loadData().then(() => checkActiveSession());
        });
});

// Cambiar de Pestaña (Tab Navigation)
function switchTab(tabId) {
    // Quitar active de todos los botones y contenidos
    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));
    
    // Activar el seleccionado
    const btn = document.getElementById(`nav-btn-${tabId}`);
    if (btn) btn.classList.add("active");
    
    const content = document.getElementById(`tab-${tabId}`);
    if (content) content.classList.add("active");
    
    // Actualizar título
    const titles = {
        'dashboard': 'Dashboard General',
        'validator': 'Validador de Piezas Gráficas',
        'history': 'Historial de Validaciones',
        'checklist': 'Gestión de Checklist Interno',
        'documents': 'Base de Conocimientos',
        'approvals': 'Solicitudes de Aprobación Manual',
        'settings': 'Configuración del Sistema'
    };
    document.getElementById("page-title").textContent = titles[tabId] || 'Validador';

    // Acciones especiales al entrar a pestañas
    if (tabId === 'dashboard') {
        renderDashboard();
    } else if (tabId === 'checklist') {
        renderChecklistTable();
    } else if (tabId === 'documents') {
        renderDocumentsList();
    } else if (tabId === 'settings') {
        loadSettingsView();
    } else if (tabId === 'history') {
        renderHistoryTable();
    } else if (tabId === 'approvals') {
        renderApprovalsTab();
    }
}

// Verificar si el servidor Python local está activo
async function checkServerConnection() {
    try {
        const response = await fetch('/api/status', { signal: AbortSignal.timeout(1500) });
        if (response.ok) {
            isServerConnected = true;
            document.getElementById("server-status-text").textContent = "Servidor: Conectado (Python)";
            document.getElementById("status-dot").className = "dot online";
            return true;
        }
    } catch (e) {
        // Fallback a simulación
    }
    isServerConnected = false;
    document.getElementById("server-status-text").textContent = "Servidor: Local (Simulado)";
    document.getElementById("status-dot").className = "dot offline";
    return false;
}

// Cargar Datos
async function loadData() {
    if (isServerConnected) {
        try {
            const clResponse = await fetch('/api/checklist');
            checklist = await clResponse.json();

            const docsResponse = await fetch('/api/documents');
            documents = await docsResponse.json();

            const settingsResponse = await fetch('/api/settings');
            settings = await settingsResponse.json();
            
            const historyResponse = await fetch('/api/history');
            historyList = await historyResponse.json();
            return;
        } catch (e) {
            console.error("Error al cargar datos del servidor:", e);
        }
    }
    
    // Cargar de LocalStorage o usar Defaults
    checklist = JSON.parse(localStorage.getItem("claro_checklist")) || DEFAULT_CHECKLIST;
    documents = JSON.parse(localStorage.getItem("claro_documents")) || DEFAULT_DOCUMENTS;
    settings = JSON.parse(localStorage.getItem("claro_settings")) || DEFAULT_SETTINGS;
    historyList = JSON.parse(localStorage.getItem("claro_history")) || [];
    
    saveDataToLocalStorage();
}

// Guardar datos localmente en LocalStorage
function saveDataToLocalStorage() {
    localStorage.setItem("claro_checklist", JSON.stringify(checklist));
    localStorage.setItem("claro_documents", JSON.stringify(documents));
    localStorage.setItem("claro_settings", JSON.stringify(settings));
    localStorage.setItem("claro_history", JSON.stringify(historyList));
}

// Sincronizar datos con el servidor local
async function syncWithServer(endpoint, method, bodyData) {
    if (!isServerConnected) {
        saveDataToLocalStorage();
        return false;
    }
    try {
        const response = await fetch(endpoint, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bodyData)
        });
        return response.ok;
    } catch (e) {
        console.error(`Error al sincronizar con ${endpoint}:`, e);
        return false;
    }
}

// MOSTRAR TOAST NOTIFICATION
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let icon = "";
    if (type === "success") icon = "✓ ";
    if (type === "error") icon = "✕ ";
    if (type === "warning") icon = "⚠ ";
    if (type === "info") icon = "ℹ ";

    toast.innerText = icon + message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = "toastSlideIn 0.3s reverse forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Reiniciar aplicación a defaults
function resetApp() {
    if (confirm("¿Estás seguro de que deseas reiniciar la aplicación? Esto restablecerá el checklist, los documentos, la configuración y el historial a sus valores por defecto.")) {
        if (isServerConnected) {
            fetch('/api/reset', { method: 'POST' })
                .then(() => checkServerConnection())
                .then(() => loadData())
                .then(() => {
                    clearSelectedImage();
                    document.getElementById("empty-results").style.display = "flex";
                    document.getElementById("validation-report").style.display = "none";
                    if (currentUser) {
                        switchTab(currentUser.role === 'admin' ? 'approvals' : 'dashboard');
                    }
                    showToast("Aplicación reiniciada a valores por defecto", "success");
                });
        } else {
            localStorage.removeItem("claro_checklist");
            localStorage.removeItem("claro_documents");
            localStorage.removeItem("claro_settings");
            localStorage.removeItem("claro_history");
            loadData().then(() => {
                clearSelectedImage();
                document.getElementById("empty-results").style.display = "flex";
                document.getElementById("validation-report").style.display = "none";
                if (currentUser) {
                    switchTab(currentUser.role === 'admin' ? 'approvals' : 'dashboard');
                }
                showToast("LocalStorage restablecido a valores por defecto", "success");
            });
        }
    }
}


/* ==========================================================================
   SISTEMA DE AUTENTICACIÓN (LOGIN)
   ========================================================================== */

function fillCredentials(email, password) {
    document.getElementById("login-email").value = email;
    document.getElementById("login-password").value = password;
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const errorMsg = document.getElementById("login-error-msg");

    errorMsg.style.display = "none";

    if (email === "admin@claro.com.pe" && password === "admin123") {
        currentUser = {
            email: email,
            name: "Claudia Rossi",
            role: "admin",
            avatar: "admin_avatar.jpg"
        };
    } else if (email === "analista@claro.com.pe" && password === "analista123") {
        currentUser = {
            email: email,
            name: "Raúl García",
            role: "analista",
            avatar: "user_avatar.jpg"
        };
    }

    if (currentUser) {
        localStorage.setItem("claro_session", JSON.stringify(currentUser));
        applyUserSession();
        showToast(`Bienvenido, ${currentUser.name}`, "success");
    } else {
        errorMsg.style.display = "block";
        showToast("Credenciales de ingreso incorrectas", "error");
    }
}

function checkActiveSession() {
    const session = localStorage.getItem("claro_session");
    if (session) {
        try {
            currentUser = JSON.parse(session);
            applyUserSession();
        } catch (e) {
            localStorage.removeItem("claro_session");
            showLoginScreen();
        }
    } else {
        showLoginScreen();
    }
}

function applyUserSession() {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("app-container").style.display = "flex";

    // Set User Profile Info
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-role").textContent = currentUser.role === 'admin' ? 'Administrador' : 'Analista';
    document.getElementById("user-avatar-img").src = currentUser.avatar;

    // Toggle navigation buttons based on role
    const menuAnalista = document.getElementById("menu-analista");
    const menuAdmin = document.getElementById("menu-admin");

    if (currentUser.role === 'admin') {
        menuAdmin.style.display = "flex";
        menuAnalista.style.display = "none";
        switchTab("approvals");
    } else {
        menuAnalista.style.display = "flex";
        menuAdmin.style.display = "none";
        switchTab("dashboard");
    }
}

function showLoginScreen() {
    document.getElementById("login-screen").style.display = "flex";
    document.getElementById("app-container").style.display = "none";
    
    // reset login form inputs
    document.getElementById("login-email").value = "";
    document.getElementById("login-password").value = "";
    document.getElementById("login-error-msg").style.display = "none";
    currentUser = null;
}

function logout() {
    localStorage.removeItem("claro_session");
    showLoginScreen();
    showToast("Sesión cerrada correctamente", "info");
}


/* ==========================================================================
   SECCIÓN: VISTA ANALISTA - DASHBOARD
   ========================================================================== */

function renderDashboard() {
    const totalValidations = historyList.length;
    
    // KPI 1: Total
    document.getElementById("kpi-total-validations").textContent = totalValidations;

    // KPI 2: Promedio
    let averageScore = 0;
    if (totalValidations > 0) {
        const sum = historyList.reduce((acc, curr) => acc + curr.score, 0);
        averageScore = Math.round(sum / totalValidations);
    }
    document.getElementById("kpi-average-score").textContent = `${averageScore}%`;
    
    // Color del KPI de score promedio
    const scoreColorIcon = document.getElementById("kpi-score-color");
    if (averageScore >= 90) scoreColorIcon.className = "kpi-icon icon-green";
    else if (averageScore >= 70) scoreColorIcon.className = "kpi-icon icon-warning";
    else scoreColorIcon.className = "kpi-icon icon-red";

    // KPI 3: Tasa de Aprobación (score >= 90 o aprobado manualmente)
    let passedCount = 0;
    let warningCount = 0;
    let failedCount = 0;

    historyList.forEach(item => {
        if (item.status === 'approved_manually') {
            passedCount++;
        } else if (item.status === 'rejected_manually') {
            failedCount++;
        } else {
            if (item.score >= 90) passedCount++;
            else if (item.score >= 70) warningCount++;
            else failedCount++;
        }
    });

    const approvedCount = passedCount + warningCount;
    const complianceRate = totalValidations > 0 ? Math.round((passedCount / totalValidations) * 100) : 0;
    document.getElementById("kpi-compliance-rate").textContent = `${complianceRate}%`;

    // Distribución Bar fills
    const approvedPct = totalValidations > 0 ? Math.round((passedCount / totalValidations) * 100) : 0;
    const warningPct = totalValidations > 0 ? Math.round((warningCount / totalValidations) * 100) : 0;
    const failedPct = totalValidations > 0 ? Math.round((failedCount / totalValidations) * 100) : 0;

    document.getElementById("bar-aprobadas-lbl").textContent = `${passedCount} (${approvedPct}%)`;
    document.getElementById("bar-observadas-lbl").textContent = `${warningCount} (${warningPct}%)`;
    document.getElementById("bar-rechazadas-lbl").textContent = `${failedCount} (${failedPct}%)`;

    document.getElementById("bar-aprobadas-fill").style.width = `${approvedPct}%`;
    document.getElementById("bar-observadas-fill").style.width = `${warningPct}%`;
    document.getElementById("bar-rechazadas-fill").style.width = `${failedPct}%`;

    // Incumplimientos más comunes
    const infListContainer = document.getElementById("infringements-list-container");
    infListContainer.innerHTML = "";

    const ruleFailCounts = {};

    historyList.forEach(item => {
        // Solo contar fallas de piezas que no hayan sido aprobadas manualmente
        if (item.results && item.status !== 'approved_manually') {
            item.results.forEach(res => {
                if (res.status === 'failed') {
                    ruleFailCounts[res.name] = (ruleFailCounts[res.name] || 0) + 1;
                }
            });
        }
    });

    const sortedFails = Object.keys(ruleFailCounts).map(name => ({
        name: name,
        count: ruleFailCounts[name]
    })).sort((a, b) => b.count - a.count).slice(0, 3);

    if (sortedFails.length === 0) {
        infListContainer.innerHTML = `<div style="color: var(--text-muted); font-size: 13px; text-align: center; padding-top: 30px;">No se registran fallas normativas en el historial de piezas gráficas.</div>`;
    } else {
        sortedFails.forEach(fail => {
            const item = document.createElement("div");
            item.className = "infringement-item";
            item.innerHTML = `
                <span class="infringement-name" title="${fail.name}">${fail.name}</span>
                <span class="infringement-badge">${fail.count} ${fail.count === 1 ? 'falla' : 'fallas'}</span>
            `;
            infListContainer.appendChild(item);
        });
    }
}

// Vaciar historial
function clearHistoryData() {
    if (confirm("¿Estás seguro de que deseas limpiar el historial de auditorías pasadas?")) {
        if (isServerConnected) {
            fetch('/api/history/clear', { method: 'POST' })
                .then(() => loadData())
                .then(() => {
                    renderDashboard();
                    showToast("Historial del servidor limpiado", "success");
                });
        } else {
            historyList = [];
            saveDataToLocalStorage();
            renderDashboard();
            showToast("Historial local limpiado", "success");
        }
    }
}


/* ==========================================================================
   SECCIÓN: VISTA ANALISTA - VALIDADOR
   ========================================================================== */

function triggerFileInput(event) {
    if (selectedImageBase64) return;
    document.getElementById("file-input").click();
}

function handleFileSelect(event) {
    const files = event.target.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function initDragAndDrop() {
    const dropZone = document.getElementById("drop-zone");
    if (!dropZone) return;
    
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('dragover');
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    }, false);
}

function processFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast("Por favor, selecciona únicamente archivos de imagen.", "error");
        return;
    }

    selectedImageName = file.name;
    const reader = new FileReader();
    reader.onload = function(e) {
        selectedImageBase64 = e.target.result;
        
        document.getElementById("image-preview").src = selectedImageBase64;
        document.getElementById("drag-drop-content").style.display = "none";
        document.getElementById("image-preview-container").style.display = "flex";
        document.getElementById("btn-validate").disabled = false;
        
        showToast("Imagen cargada con éxito: " + file.name, "info");
    };
    reader.readAsDataURL(file);
}

function clearSelectedImage(event) {
    if (event) {
        event.stopPropagation();
    }
    selectedImageBase64 = null;
    selectedImageName = "";
    document.getElementById("image-preview").src = "";
    document.getElementById("drag-drop-content").style.display = "flex";
    document.getElementById("image-preview-container").style.display = "none";
    document.getElementById("btn-validate").disabled = true;
    document.getElementById("file-input").value = "";
    
    document.getElementById("scan-overlay").className = "scan-overlay";
    document.getElementById("status-card").style.display = "none";
}

// Cargar imagen de prueba
function loadSampleImageToApp() {
    showToast("Cargando pieza de prueba Claro...", "info");
    
    fetch('pieza_prueba_claro.jpg')
        .then(response => {
            if (!response.ok) {
                throw new Error("No se pudo obtener el archivo de muestra.");
            }
            return response.blob();
        })
        .then(blob => {
            selectedImageName = "pieza_prueba_claro.jpg";
            const reader = new FileReader();
            reader.onload = function(e) {
                selectedImageBase64 = e.target.result;
                
                document.getElementById("image-preview").src = selectedImageBase64;
                document.getElementById("drag-drop-content").style.display = "none";
                document.getElementById("image-preview-container").style.display = "flex";
                document.getElementById("btn-validate").disabled = false;
                
                showToast("Pieza de prueba cargada con éxito", "success");
            };
            reader.readAsDataURL(blob);
        })
        .catch(error => {
            console.error("Error al cargar imagen de muestra:", error);
            showToast("No se halló la pieza de prueba en el servidor local. Sube una manualmente.", "error");
        });
}

// Iniciar proceso de validación
function startValidation() {
    if (!selectedImageBase64) return;
    
    document.getElementById("btn-validate").disabled = true;
    document.getElementById("btn-validate").querySelector('span').innerText = "Validando...";
    
    document.getElementById("scan-overlay").className = "scan-overlay scanning";
    document.getElementById("status-card").style.display = "block";
    
    document.getElementById("empty-results").style.display = "flex";
    document.getElementById("validation-report").style.display = "none";
    
    const steps = ['upload', 'ocr', 'graphic', 'osiptel', 'indecopi'];
    steps.forEach(step => {
        document.getElementById(`step-${step}`).className = "step pending";
    });
    
    const progressFill = document.getElementById("progress-fill");
    progressFill.style.width = "0%";
    
    executeStep(0, steps, progressFill);
}

function executeStep(index, steps, progressFill) {
    if (index >= steps.length) {
        runFinalValidation();
        return;
    }
    
    const currentStepId = steps[index];
    const currentStepEl = document.getElementById(`step-${currentStepId}`);
    currentStepEl.className = "step active";
    
    const targetProgress = ((index + 1) / steps.length) * 100;
    progressFill.style.width = `${targetProgress}%`;
    
    setTimeout(() => {
        currentStepEl.className = "step completed";
        executeStep(index + 1, steps, progressFill);
    }, 1000);
}

// Validación final
async function runFinalValidation() {
    document.getElementById("scan-overlay").className = "scan-overlay";
    document.getElementById("btn-validate").disabled = false;
    document.getElementById("btn-validate").querySelector('span').innerText = "Iniciar Validación de Pieza";
    
    if (settings.mode === "api") {
        await runRealApiValidation();
    } else {
        runSimulatedValidation();
    }
}

// Simulación local de resultados
function runSimulatedValidation() {
    const activeRules = checklist.filter(r => r.active);
    
    if (activeRules.length === 0) {
        showToast("No hay reglas activas en el checklist para validar.", "warning");
        return;
    }

    const mockDb = {
        "claro-logo": {
            status: "passed",
            reasoning: "El logotipo esférico de Claro está presente en la esquina superior derecha. Respeta las proporciones de escala y cuenta con un fondo con alto contraste.",
            suggested_fix: ""
        },
        "claro-colors": {
            status: "passed",
            reasoning: "Se respetan los colores corporativos oficiales. El color de fondo es el gris oscuro reglamentario y el isotipo de la marca utiliza el rojo Pantone 485 C.",
            suggested_fix: ""
        },
        "claro-typography": {
            status: "passed",
            reasoning: "El texto principal utiliza la familia tipográfica sans-serif institucional Claro Sans de forma homogénea.",
            suggested_fix: ""
        },
        "osiptel-identification": {
            status: "passed",
            reasoning: "Se detalla en la sección inferior de la pieza el texto legal obligatorio con la denominación social 'América Móvil Perú S.A.C.'",
            suggested_fix: ""
        },
        "osiptel-tariffs": {
            status: "passed",
            reasoning: "Las tarifas de S/ 39.90 y S/ 59.90 están visibles, especificando la moneda en Soles e indicando que incluyen el Impuesto General a las Ventas (IGV).",
            suggested_fix: ""
        },
        "osiptel-conditions": {
            status: "warning",
            reasoning: "Si bien se menciona la restricción 'Servicio sujeto a facilidades técnicas', la cobertura está indicada en una tipografía condensada de difícil lectura rápida para el usuario medio.",
            suggested_fix: "Se recomienda incrementar el espaciado entre letras (letter-spacing) en la sección de legales de cobertura para mejorar la legibilidad."
        },
        "indecopi-validity": {
            status: "failed",
            reasoning: "La pieza publicitaria carece de la fecha explícita de vigencia de la promoción (ej: Válido del DD/MM/AAAA al DD/MM/AAAA) ni especifica el stock mínimo garantizado para el equipo móvil ofertado.",
            suggested_fix: "Obligatorio incluir en el pie legal: 'Válido del 15/07/2026 al 15/08/2026 y/o hasta agotar stock de 50 unidades'."
        },
        "indecopi-double-price": {
            status: "passed",
            reasoning: "El precio se detalla únicamente en Soles (S/). Al no existir precios en moneda extranjera (Dólares), no aplica la obligatoriedad del doble precio.",
            suggested_fix: ""
        },
        "indecopi-clear-terms": {
            status: "warning",
            reasoning: "El texto de legales al pie de la página tiene una altura de 2.2% con respecto al alto total de la pieza gráfica. La normativa de INDECOPI/OSIPTEL sugiere que no sea inferior al 3% para no considerarse 'letra chica ilegible'.",
            suggested_fix: "Aumentar el tamaño de la fuente de las letras legales a al menos un 3% del alto de la imagen y mejorar el contraste con el fondo."
        }
    };

    let passed = 0, warning = 0, failed = 0;
    const results = [];

    activeRules.forEach(rule => {
        const id = rule.id;
        let evaluation = mockDb[id];
        
        if (!evaluation) {
            if (rule.name.toLowerCase().includes("obligatorio") || rule.description.toLowerCase().includes("fecha")) {
                evaluation = {
                    status: "warning",
                    reasoning: `La Inteligencia Artificial analizó la regla '${rule.name}' y detectó que se requiere mayor detalle visual para un cumplimiento óptimo.`,
                    suggested_fix: `Agregar un aviso explicativo complementario acorde a la instrucción: "${rule.description}".`
                };
            } else {
                evaluation = {
                    status: "passed",
                    reasoning: `Criterio validado automáticamente con éxito en base a la regla: "${rule.description}". No se hallaron inconsistencias en la pieza gráfica analizada.`,
                    suggested_fix: ""
                };
            }
        }

        if (evaluation.status === "passed") passed++;
        else if (evaluation.status === "warning") warning++;
        else if (evaluation.status === "failed") failed++;

        results.push({
            id: rule.id,
            name: rule.name,
            category: rule.category,
            status: evaluation.status,
            reasoning: evaluation.reasoning,
            suggested_fix: evaluation.suggested_fix
        });
    });

    const total = results.length;
    const score = Math.round(((passed + (warning * 0.5)) / total) * 100);
    
    let verdict = "Pieza Rechazada";
    if (score >= 90) verdict = "Pieza Aprobada";
    else if (score >= 70) verdict = "Aprobado con Observaciones";

    validationResultData = {
        id: "validation-" + Date.now(),
        score: score,
        verdict: verdict,
        passedCount: passed,
        warningCount: warning,
        failedCount: failed,
        results: results,
        status: "normal",
        meta: `Evaluación simulada localmente el ${new Date().toLocaleDateString('es-PE')}`
    };

    // Guardar en Historial
    saveValidationToHistory();
    renderValidationReport();
}

// Validación real API
async function runRealApiValidation() {
    const apiKey = settings.apiKey;
    if (!apiKey) {
        showToast("Error: No se ha configurado la API Key. Por favor ve a Configuración.", "error");
        switchTab("settings");
        return;
    }

    showToast("Conectando con la API de IA...", "info");

    const activeRules = checklist.filter(r => r.active);
    const knowledgeText = documents.map(d => `=== DOCUMENTO: ${d.title} ===\n${d.content}`).join("\n\n");
    const base64Data = selectedImageBase64.split(',')[1];
    const mimeType = selectedImageBase64.split(',')[0].split(':')[1].split(';')[0];

    try {
        let result = null;
        if (settings.provider === "gemini") {
            result = await callGeminiVisionAPI(apiKey, settings.geminiModel, base64Data, mimeType, activeRules, knowledgeText);
        } else {
            result = await callOpenAiVisionAPI(apiKey, settings.openaiModel, base64Data, mimeType, activeRules, knowledgeText);
        }

        if (result) {
            validationResultData = {
                id: "validation-" + Date.now(),
                score: result.score,
                verdict: result.verdict,
                passedCount: result.passedCount,
                warningCount: result.warningCount,
                failedCount: result.failedCount,
                results: result.results,
                status: "normal",
                meta: result.meta
            };
            saveValidationToHistory();
            renderValidationReport();
            showToast("Validación finalizada con éxito", "success");
        }
    } catch (e) {
        console.error("Error en llamada API real:", e);
        showToast("Error al conectar con la API de IA: " + e.message, "error");
        showToast("Ejecutando simulación de contingencia...", "warning");
        runSimulatedValidation();
    }
}

async function callGeminiVisionAPI(apiKey, model, base64Data, mimeType, activeRules, knowledgeText) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const prompt = `Analiza la imagen publicitaria de Claro Perú y audítala en base al checklist de criterios y los documentos de conocimientos adjuntos.

CHECKLIST DE REGLAS A AUDITAR (Formato JSON):
${JSON.stringify(activeRules, null, 2)}

DOCUMENTOS LEGALES Y DE IDENTIDAD DE MARCA (CONTEXTO):
${knowledgeText}

Debes responder únicamente en un bloque de código JSON con la siguiente estructura y sin texto adicional:
{
  "score": 85,
  "verdict": "Aprobado con Observaciones",
  "results": [
    {
      "id": "id-del-criterio",
      "status": "passed|failed|warning|not_applicable",
      "reasoning": "Explicación detallada aquí...",
      "suggested_fix": "Instrucciones de corrección si aplica..."
    }
  ]
}`;

    const payload = {
        contents: [{
            parts: [
                { text: prompt },
                { inlineData: { mimeType: mimeType, data: base64Data } }
            ]
        }],
        generationConfig: { responseMimeType: "application/json" }
    };

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Error en la API de Gemini");
    }

    const data = await response.json();
    const parsedData = JSON.parse(data.candidates[0].content.parts[0].text);
    
    const ruleMap = {};
    activeRules.forEach(r => { ruleMap[r.id] = { name: r.name, category: r.category }; });

    let passed = 0, warning = 0, failed = 0;
    const finalResults = parsedData.results.map(res => {
        const details = ruleMap[res.id] || { name: res.id, category: "Otros" };
        if (res.status === "passed") passed++;
        else if (res.status === "warning") warning++;
        else if (res.status === "failed") failed++;

        return {
            id: res.id,
            name: details.name,
            category: details.category,
            status: res.status,
            reasoning: res.reasoning,
            suggested_fix: res.suggested_fix || ""
        };
    });

    return {
        score: parsedData.score || 0,
        verdict: parsedData.verdict || "Pieza Rechazada",
        passedCount: passed,
        warningCount: warning,
        failedCount: failed,
        results: finalResults,
        meta: `Evaluado mediante Gemini el ${new Date().toLocaleDateString('es-PE')}`
    };
}

async function callOpenAiVisionAPI(apiKey, model, base64Data, mimeType, activeRules, knowledgeText) {
    const url = "https://api.openai.com/v1/chat/completions";
    const systemPrompt = `Eres un experto auditor de piezas gráficas publicitarias para la empresa Claro Perú.
Tu tarea es validar la imagen publicitaria subida contra el checklist de pautas y las normativas legales de OSIPTEL e INDECOPI.

CHECKLIST DE REGLAS A AUDITAR:
${JSON.stringify(activeRules, null, 2)}

DOCUMENTOS DE CONOCIMIENTO (NORMATIVAS VIGENTES):
${knowledgeText}

Responde estrictamente en formato JSON con el esquema:
{
  "score": 0-100,
  "verdict": "Pieza Aprobada" | "Aprobado con Observaciones" | "Pieza Rechazada",
  "results": [
    {
      "id": "id-del-criterio",
      "status": "passed" | "failed" | "warning" | "not_applicable",
      "reasoning": "razonamiento en español",
      "suggested_fix": "sugerencia de corrección si aplica"
    }
  ]
}`;

    const payload = {
        model: model,
        response_format: { type: "json_object" },
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: [
                { type: "text", text: "Valida esta pieza gráfica publicitaria en base al checklist." },
                { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64Data}` } }
            ]}
        ],
        temperature: 0.1
    };

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Error en la API de OpenAI");
    }

    const data = await response.json();
    const parsedData = JSON.parse(data.choices[0].message.content);

    const ruleMap = {};
    activeRules.forEach(r => { ruleMap[r.id] = { name: r.name, category: r.category }; });

    let passed = 0, warning = 0, failed = 0;
    const finalResults = parsedData.results.map(res => {
        const details = ruleMap[res.id] || { name: res.id, category: "Otros" };
        if (res.status === "passed") passed++;
        else if (res.status === "warning") warning++;
        else if (res.status === "failed") failed++;

        return {
            id: res.id,
            name: details.name,
            category: details.category,
            status: res.status,
            reasoning: res.reasoning,
            suggested_fix: res.suggested_fix || ""
        };
    });

    return {
        score: parsedData.score || 0,
        verdict: parsedData.verdict || "Pieza Rechazada",
        passedCount: passed,
        warningCount: warning,
        failedCount: failed,
        results: finalResults,
        meta: `Evaluado mediante OpenAI el ${new Date().toLocaleDateString('es-PE')}`
    };
}

// Guardar validación actual en el historial
async function saveValidationToHistory() {
    const historyItem = {
        id: validationResultData.id,
        date: new Date().toLocaleString('es-PE'),
        timestamp: Date.now(),
        imageName: selectedImageName,
        score: validationResultData.score,
        verdict: validationResultData.verdict,
        passedCount: validationResultData.passedCount,
        warningCount: validationResultData.warningCount,
        failedCount: validationResultData.failedCount,
        results: validationResultData.results,
        status: validationResultData.status || "normal",
        argument: validationResultData.argument || "",
        adminComments: validationResultData.adminComments || ""
    };

    // Verificar si ya existe (para re-guardar actualizaciones de estado)
    const index = historyList.findIndex(h => h.id === historyItem.id);
    if (index !== -1) {
        historyList[index] = historyItem;
    } else {
        historyList.unshift(historyItem);
    }
    
    saveDataToLocalStorage();

    if (isServerConnected) {
        await syncWithServer('/api/history', 'PUT', historyList);
    }
}

// Solicitar aprobación manual (Analista)
async function submitForManualApproval() {
    const argumentInput = document.getElementById("analyst-argument-input");
    const argument = argumentInput.value.trim();
    
    if (!argument) {
        showToast("Por favor, ingresa una justificación para solicitar la aprobación.", "error");
        return;
    }

    if (!validationResultData) return;

    validationResultData.status = "pending_approval";
    validationResultData.argument = argument;
    validationResultData.verdict = "Pendiente de Aprobación";

    // Guardar cambio en el historial
    await saveValidationToHistory();
    
    // Limpiar campo
    argumentInput.value = "";
    
    showToast("Solicitud de aprobación manual enviada con éxito.", "success");
    renderValidationReport();
}

// Renderizar el reporte final
function renderValidationReport() {
    const data = validationResultData;
    if (!data) return;
    
    document.getElementById("empty-results").style.display = "none";
    document.getElementById("validation-report").style.display = "flex";
    
    const scoreVal = document.getElementById("score-val");
    const ringFill = document.getElementById("ring-fill");
    
    animateScoreCount(0, data.score, scoreVal);
    
    let strokeColor = "var(--color-danger)";
    if (data.score >= 90 || data.status === 'approved_manually') strokeColor = "var(--color-success)";
    else if (data.score >= 70) strokeColor = "var(--color-warning)";
    
    ringFill.style.stroke = strokeColor;
    ringFill.style.strokeDasharray = `${data.score}, 100`;

    const verdictEl = document.getElementById("report-verdict");
    
    // Mostrar veredicto según estado
    let finalVerdict = data.verdict;
    if (data.status === "pending_approval") finalVerdict = "Pendiente de Aprobación";
    else if (data.status === "approved_manually") finalVerdict = "Aprobado Manualmente";
    else if (data.status === "rejected_manually") finalVerdict = "Rechazo Confirmado";

    verdictEl.textContent = finalVerdict;
    if (data.score >= 90 || data.status === 'approved_manually') verdictEl.style.color = "var(--color-success)";
    else if (data.score >= 70 && data.status !== 'rejected_manually') verdictEl.style.color = "var(--color-warning)";
    else verdictEl.style.color = "var(--color-danger)";

    document.getElementById("report-meta").textContent = data.meta || `Evaluado el ${new Date().toLocaleDateString('es-PE')}`;
    document.getElementById("badge-passed-count").textContent = data.passedCount;
    document.getElementById("badge-warning-count").textContent = data.warningCount;
    document.getElementById("badge-failed-count").textContent = data.failedCount;

    // Manejo de Aprobación Manual UI
    const requestBox = document.getElementById("manual-approval-request-box");
    const statusBox = document.getElementById("manual-approval-status-box");

    requestBox.style.display = "none";
    statusBox.style.display = "none";

    // Si la pieza tiene menos de 90 de score
    if (data.score < 90) {
        if (!data.status || data.status === "normal") {
            if (currentUser && currentUser.role === 'analista') {
                requestBox.style.display = "block";
            }
        } else {
            // Mostrar estado para Analista y Administrador
            statusBox.style.display = "block";
            const pulseDot = document.getElementById("status-pulse-dot");
            const statusTitle = document.getElementById("manual-approval-status-title");
            const statusDesc = document.getElementById("manual-approval-status-desc");
            const commentsBox = document.getElementById("admin-comments-box");
            const commentsText = document.getElementById("admin-comments-text");

            commentsBox.style.display = "none";

            if (data.status === "pending_approval") {
                pulseDot.className = "dot warning-pulse";
                statusTitle.textContent = "Esperando aprobación manual";
                statusTitle.style.color = "var(--color-warning)";
                statusDesc.textContent = `Tu justificación enviada al administrador: "${data.argument}"`;
            } else if (data.status === "approved_manually") {
                pulseDot.className = "dot online";
                statusTitle.textContent = "Aprobado Manualmente";
                statusTitle.style.color = "var(--color-success)";
                statusDesc.textContent = `El administrador revisó tu argumento: "${data.argument}" y aprobó esta pieza publicitaria para su publicación.`;
                if (data.adminComments) {
                    commentsBox.style.display = "block";
                    commentsText.textContent = data.adminComments;
                }
            } else if (data.status === "rejected_manually") {
                pulseDot.className = "dot offline";
                statusTitle.textContent = "Rechazo Confirmado";
                statusTitle.style.color = "var(--color-danger)";
                statusDesc.textContent = `El administrador rechazó la solicitud y confirmó los comentarios del validador. Justificación del analista: "${data.argument}"`;
                if (data.adminComments) {
                    commentsBox.style.display = "block";
                    commentsText.textContent = data.adminComments;
                }
            }
        }
    }

    document.querySelectorAll(".report-filters button").forEach(btn => btn.classList.remove("active"));
    document.getElementById("filter-btn-all").classList.add("active");
    activeFilter = 'all';

    renderResultsListFiltered();
}

function animateScoreCount(current, target, element) {
    if (target === 0) {
        element.textContent = "0";
        return;
    }
    const duration = 600;
    const stepTime = Math.max(Math.floor(duration / target), 10);
    const timer = setInterval(() => {
        current += 1;
        element.textContent = current;
        if (current >= target) {
            clearInterval(timer);
        }
    }, stepTime);
}

function filterResults(filterType) {
    document.querySelectorAll(".report-filters button").forEach(btn => btn.classList.remove("active"));
    
    let btnId = "filter-btn-all";
    if (filterType === 'failed') btnId = "filter-btn-failed";
    else if (filterType === 'warning') btnId = "filter-btn-warning";
    else if (filterType === 'passed') btnId = "filter-btn-passed";
    
    document.getElementById(btnId).classList.add("active");
    activeFilter = filterType;
    
    renderResultsListFiltered();
}

function renderResultsListFiltered() {
    const listContainer = document.getElementById("results-list");
    listContainer.innerHTML = "";
    
    if (!validationResultData || !validationResultData.results) return;

    let filtered = validationResultData.results;
    if (activeFilter === 'failed') {
        filtered = validationResultData.results.filter(r => r.status === 'failed');
    } else if (activeFilter === 'warning') {
        filtered = validationResultData.results.filter(r => r.status === 'warning');
    } else if (activeFilter === 'passed') {
        filtered = validationResultData.results.filter(r => r.status === 'passed');
    }

    if (filtered.length === 0) {
        listContainer.innerHTML = `<div style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 13px;">No hay resultados que coincidan con este filtro.</div>`;
        return;
    }

    filtered.forEach(result => {
        const item = document.createElement("div");
        item.className = `result-item ${result.status}`;
        
        let statusIcon = "✓", statusText = "Cumple";
        if (result.status === 'warning') { statusIcon = "!"; statusText = "Advertencia"; }
        else if (result.status === 'failed') { statusIcon = "✕"; statusText = "No Cumple"; }
        else if (result.status === 'not_applicable') { statusIcon = "-"; statusText = "No Aplica"; }

        item.innerHTML = `
            <div class="result-item-header" onclick="toggleResultItemExpand(this)">
                <div class="result-item-title-col">
                    <div class="result-status-icon">${statusIcon}</div>
                    <div>
                        <div class="result-rule-name">${result.name}</div>
                        <span class="result-category-badge">${result.category}</span>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 11px; font-weight: 600; text-transform: uppercase;">${statusText}</span>
                    <svg class="result-chevron" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
            </div>
            <div class="result-item-body">
                <div class="result-section">
                    <div class="result-section-label">Análisis de la IA:</div>
                    <div class="result-section-content">${result.reasoning}</div>
                </div>
                ${result.suggested_fix ? `
                    <div class="result-section">
                        <div class="result-section-label">¿Cómo corregir?</div>
                        <div class="fix-box">${result.suggested_fix}</div>
                    </div>
                ` : ''}
            </div>
        `;
        listContainer.appendChild(item);
    });
}

function toggleResultItemExpand(headerEl) {
    headerEl.parentElement.classList.toggle("expanded");
}


/* ==========================================================================
   SECCIÓN: VISTA ANALISTA - HISTORIAL
   ========================================================================== */

function renderHistoryTable() {
    const tbody = document.getElementById("history-table-body");
    tbody.innerHTML = "";

    if (historyList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 30px;">No se registran validaciones anteriores en este dispositivo.</td></tr>`;
        return;
    }

    historyList.forEach((item) => {
        const tr = document.createElement("tr");
        
        let verdictClass = "passed";
        if (item.score < 70) verdictClass = "failed";
        else if (item.score < 90) verdictClass = "warning";

        let badgeHtml = `<span class="badge-pill badge-${verdictClass}">${item.verdict}</span>`;
        if (item.status === "pending_approval") {
            badgeHtml = `<span class="badge-pill badge-pending_approval">Pendiente Aprobación</span>`;
        } else if (item.status === "approved_manually") {
            badgeHtml = `<span class="badge-pill badge-approved_manually">Aprobado Manual (Reg.)</span>`;
        } else if (item.status === "rejected_manually") {
            badgeHtml = `<span class="badge-pill badge-rejected_manually">Rechazo Confirmado</span>`;
        }

        tr.innerHTML = `
            <td>${item.date}</td>
            <td><strong>${item.imageName}</strong></td>
            <td style="text-align: center;"><strong>${item.score}%</strong></td>
            <td>${badgeHtml}</td>
            <td style="text-align: center;">
                <button class="btn btn-secondary btn-icon" onclick="viewHistoryItemDetail('${item.id}')" style="padding: 4px 10px; font-size: 11px;">
                    Ver Reporte
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function viewHistoryItemDetail(historyId) {
    const item = historyList.find(h => h.id === historyId);
    if (!item) return;

    validationResultData = item;
    selectedImageName = item.imageName;
    
    switchTab("validator");
    
    document.getElementById("image-preview").src = "pieza_prueba_claro.jpg";
    document.getElementById("drag-drop-content").style.display = "none";
    document.getElementById("image-preview-container").style.display = "flex";
    document.getElementById("btn-validate").disabled = false;

    renderValidationReport();
}


/* ==========================================================================
   SECCIÓN: VISTAS ADMINISTRADOR (CHECKLIST, CONOCIMIENTO, APROBACIONES, CONFIG)
   ========================================================================== */

function renderChecklistTable() {
    const tbody = document.getElementById("checklist-table-body");
    tbody.innerHTML = "";

    checklist.forEach((item, index) => {
        const tr = document.createElement("tr");
        
        let catClass = "grafico";
        if (item.category === "OSIPTEL") catClass = "osiptel";
        if (item.category === "INDECOPI") catClass = "indecopi";

        tr.innerHTML = `
            <td><span class="category-badge ${catClass}">${item.category}</span></td>
            <td><strong>${item.name}</strong></td>
            <td><div style="max-width: 320px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;" title="${item.description}">${item.description}</div></td>
            <td style="text-align: center;">
                <label class="switch">
                    <input type="checkbox" ${item.active ? 'checked' : ''} onchange="toggleCriteriaActive(${index}, this.checked)">
                    <span class="slider"></span>
                </label>
            </td>
            <td style="text-align: center;">
                <div class="table-actions">
                    <button class="btn-icon-small" onclick="openEditCriteriaModal(${index})" title="Editar">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="btn-icon-small" onclick="deleteCriteria(${index})" title="Eliminar">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function toggleCriteriaActive(index, isChecked) {
    checklist[index].active = isChecked;
    saveDataToLocalStorage();
    syncWithServer('/api/checklist', 'PUT', checklist);
    showToast(`Criterio ${isChecked ? 'activado' : 'desactivado'} con éxito`, "info");
}

function openAddCriteriaModal() {
    document.getElementById("modal-title").textContent = "Agregar Criterio de Validación";
    document.getElementById("modal-criteria-id").value = "";
    document.getElementById("modal-criteria-category").value = "Gráfico";
    document.getElementById("modal-criteria-name").value = "";
    document.getElementById("modal-criteria-desc").value = "";
    document.getElementById("modal-criteria-active").checked = true;
    document.getElementById("criteria-modal").style.display = "flex";
}

function openEditCriteriaModal(index) {
    const item = checklist[index];
    document.getElementById("modal-title").textContent = "Editar Criterio de Validación";
    document.getElementById("modal-criteria-id").value = index;
    document.getElementById("modal-criteria-category").value = item.category;
    document.getElementById("modal-criteria-name").value = item.name;
    document.getElementById("modal-criteria-desc").value = item.description;
    document.getElementById("modal-criteria-active").checked = item.active;
    document.getElementById("criteria-modal").style.display = "flex";
}

function closeCriteriaModal() {
    document.getElementById("criteria-modal").style.display = "none";
}

function saveCriteria() {
    const indexStr = document.getElementById("modal-criteria-id").value;
    const category = document.getElementById("modal-criteria-category").value;
    const name = document.getElementById("modal-criteria-name").value.trim();
    const description = document.getElementById("modal-criteria-desc").value.trim();
    const active = document.getElementById("modal-criteria-active").checked;

    if (!name || !description) {
        showToast("Por favor rellena el nombre y la descripción de la regla.", "error");
        return;
    }

    if (indexStr === "") {
        const id = "rule-" + Date.now();
        checklist.push({ id, category, name, description, active });
        showToast("Nuevo criterio agregado", "success");
    } else {
        const index = parseInt(indexStr);
        checklist[index].category = category;
        checklist[index].name = name;
        checklist[index].description = description;
        checklist[index].active = active;
        showToast("Criterio actualizado", "success");
    }

    saveDataToLocalStorage();
    syncWithServer('/api/checklist', 'PUT', checklist);
    closeCriteriaModal();
    renderChecklistTable();
}

function deleteCriteria(index) {
    if (confirm(`¿Estás seguro de que deseas eliminar el criterio "${checklist[index].name}"?`)) {
        checklist.splice(index, 1);
        saveDataToLocalStorage();
        syncWithServer('/api/checklist', 'PUT', checklist);
        renderChecklistTable();
        showToast("Criterio eliminado", "success");
    }
}

// LÓGICA DE BASE DE CONOCIMIENTOS (ADMIN)
function renderDocumentsList() {
    const listContainer = document.getElementById("doc-list-container");
    listContainer.innerHTML = "";

    if (documents.length === 0) {
        listContainer.innerHTML = `<div style="padding: 10px; color: var(--text-muted); font-size: 12px; text-align: center;">No hay documentos.</div>`;
        document.getElementById("doc-title").value = "";
        document.getElementById("doc-editor").value = "";
        document.getElementById("doc-editor").disabled = true;
        document.getElementById("btn-delete-doc").disabled = true;
        return;
    }

    document.getElementById("doc-editor").disabled = false;
    document.getElementById("btn-delete-doc").disabled = false;

    documents.forEach((doc, index) => {
        const btn = document.createElement("button");
        btn.className = `doc-item-btn ${index === currentDocIndex ? 'active' : ''}`;
        btn.onclick = () => selectDocument(index);
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${doc.title}</span>
        `;
        listContainer.appendChild(btn);
    });

    const activeDoc = documents[currentDocIndex];
    if (activeDoc) {
        document.getElementById("doc-title").value = activeDoc.title;
        document.getElementById("doc-editor").value = activeDoc.content;
    }
}

function selectDocument(index) {
    currentDocIndex = index;
    renderDocumentsList();
}

function createNewDocument() {
    const defaultName = "nuevo_documento_" + (documents.length + 1) + ".txt";
    documents.push({
        id: defaultName.toLowerCase().replace(/\s+/g, '_'),
        title: defaultName,
        content: ""
    });
    currentDocIndex = documents.length - 1;
    saveDataToLocalStorage();
    syncWithServer('/api/documents', 'PUT', documents);
    
    renderDocumentsList();
    showToast("Documento creado", "success");
    document.getElementById("doc-title").focus();
}

function saveCurrentDocument() {
    if (documents.length === 0) return;

    const titleInput = document.getElementById("doc-title").value.trim();
    const contentInput = document.getElementById("doc-editor").value;

    if (!titleInput) {
        showToast("El nombre del archivo no puede estar vacío.", "error");
        return;
    }

    const currentDoc = documents[currentDocIndex];
    const exists = documents.some((d, idx) => d.title === titleInput && idx !== currentDocIndex);
    if (exists) {
        showToast("Ya existe un documento con ese nombre.", "error");
        return;
    }

    currentDoc.title = titleInput;
    currentDoc.id = titleInput.toLowerCase().replace(/\s+/g, '_');
    currentDoc.content = contentInput;

    saveDataToLocalStorage();
    syncWithServer('/api/documents', 'PUT', documents);
    renderDocumentsList();
    showToast("Documento guardado", "success");
}

function deleteCurrentDocument() {
    if (documents.length === 0) return;
    
    const docName = documents[currentDocIndex].title;
    if (confirm(`¿Estás seguro de que deseas eliminar la normativa "${docName}"?`)) {
        documents.splice(currentDocIndex, 1);
        currentDocIndex = Math.max(0, currentDocIndex - 1);
        saveDataToLocalStorage();
        syncWithServer('/api/documents', 'PUT', documents);
        renderDocumentsList();
        showToast("Normativa eliminada", "success");
    }
}

// GESTIÓN DE APROBACIONES (ADMIN)
function renderApprovalsTab() {
    const container = document.getElementById("approvals-board-container");
    container.innerHTML = "";

    const pendingRequests = historyList.filter(h => h.status === "pending_approval");

    if (pendingRequests.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" style="margin-bottom: 12px; opacity: 0.5;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
                <p style="font-size: 14px;">No hay solicitudes de aprobación manual pendientes en este momento.</p>
            </div>
        `;
        return;
    }

    pendingRequests.forEach(item => {
        const card = document.createElement("div");
        card.className = "approval-request-card animate";
        card.innerHTML = `
            <div class="approval-request-header">
                <div class="approval-request-meta">
                    <strong style="font-size: 15px; color: var(--text-primary);">Pieza: ${item.imageName}</strong>
                    <span class="doc-meta">Solicitado el ${item.date}</span>
                </div>
                <span class="badge-pill badge-failed">Score original: ${item.score}%</span>
            </div>
            
            <div class="result-section">
                <div class="result-section-label">Justificación del Analista:</div>
                <div class="analyst-argument-block">"${item.argument}"</div>
            </div>

            <div class="form-group" style="margin-top: 8px;">
                <label class="form-label" for="admin-comments-${item.id}">Comentarios del Administrador (Opcional)</label>
                <textarea id="admin-comments-${item.id}" class="form-textarea" rows="2" placeholder="Escribe alguna observación complementaria para el analista..."></textarea>
            </div>

            <div class="approval-actions-row">
                <button class="btn btn-secondary" onclick="viewAuditDetailsFromApproval('${item.id}')" style="margin-right: auto;">Ver Auditoría</button>
                <button class="btn btn-secondary" onclick="processApprovalManual('${item.id}', false)" style="color: var(--color-danger); border-color: rgba(239, 68, 68, 0.2); background-color: var(--color-danger-bg);">Confirmar Rechazo</button>
                <button class="btn btn-primary" onclick="processApprovalManual('${item.id}', true)">Aprobar Pieza</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function viewAuditDetailsFromApproval(id) {
    const item = historyList.find(h => h.id === id);
    if (!item) return;

    validationResultData = item;
    selectedImageName = item.imageName;

    // Abrimos validador de forma temporal
    switchTab("validator");
    
    document.getElementById("image-preview").src = "pieza_prueba_claro.jpg";
    document.getElementById("drag-drop-content").style.display = "none";
    document.getElementById("image-preview-container").style.display = "flex";
    document.getElementById("btn-validate").disabled = false;

    renderValidationReport();
}

async function processApprovalManual(id, isApproved) {
    const commentsInput = document.getElementById(`admin-comments-${id}`);
    const comments = commentsInput ? commentsInput.value.trim() : "";
    
    const index = historyList.findIndex(h => h.id === id);
    if (index === -1) return;

    if (isApproved) {
        historyList[index].status = "approved_manually";
        historyList[index].verdict = "Aprobado Manualmente";
        historyList[index].score = Math.max(90, historyList[index].score); // Ajustar a 90 como mínimo aprobado
    } else {
        historyList[index].status = "rejected_manually";
        historyList[index].verdict = "Rechazo Confirmado";
    }
    
    historyList[index].adminComments = comments;

    saveDataToLocalStorage();

    if (isServerConnected) {
        await syncWithServer('/api/history', 'PUT', historyList);
    }

    showToast(isApproved ? "Pieza aprobada manualmente con éxito." : "Solicitud rechazada. Rechazo confirmado.", isApproved ? "success" : "info");
    
    renderApprovalsTab();
}

// CONFIGURACIÓN (ADMIN)
function loadSettingsView() {
    document.getElementById("setting-mode").value = settings.mode;
    document.getElementById("setting-provider").value = settings.provider;
    document.getElementById("setting-apikey").value = settings.apiKey;
    document.getElementById("setting-gemini-model").value = settings.geminiModel;
    document.getElementById("setting-openai-model").value = settings.openaiModel;
    document.getElementById("setting-custom-prompt").value = settings.systemPrompt;
    
    toggleSettingsMode();
}

function toggleSettingsMode() {
    const mode = document.getElementById("setting-mode").value;
    const container = document.getElementById("api-fields-container");
    if (mode === "api") container.style.display = "block";
    else container.style.display = "none";
    toggleApiProvider();
}

function toggleApiProvider() {
    const provider = document.getElementById("setting-provider").value;
    const geminiGroup = document.getElementById("gemini-model-group");
    const openaiGroup = document.getElementById("openai-model-group");
    
    if (provider === "gemini") {
        geminiGroup.style.display = "block";
        openaiGroup.style.display = "none";
    } else {
        geminiGroup.style.display = "none";
        openaiGroup.style.display = "block";
    }
}

def = null; // garbage helper
function saveSettings() {
    settings.mode = document.getElementById("setting-mode").value;
    settings.provider = document.getElementById("setting-provider").value;
    settings.apiKey = document.getElementById("setting-apikey").value.trim();
    settings.geminiModel = document.getElementById("setting-gemini-model").value;
    settings.openaiModel = document.getElementById("setting-openai-model").value;
    settings.systemPrompt = document.getElementById("setting-custom-prompt").value;
    
    saveDataToLocalStorage();
    syncWithServer('/api/settings', 'PUT', settings);
    
    showToast("Configuración guardada", "success");
    
    setTimeout(() => {
        switchTab("checklist");
    }, 1000);
}

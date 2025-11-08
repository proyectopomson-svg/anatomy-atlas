const ATLAS_SYSTEMS = {
    "NERVOUS": {
        name: "Sistema Nervioso",
        parts: [
            { 
                model: 'cerebro.glb', 
                name: "Cerebro", 
                details: "El Cerebro es el centro de control de todo el cuerpo. Interpreta la información sensorial, coordina el movimiento y es la sede de la conciencia, el pensamiento y la memoria.", 
                imageSrc: "imagenes_organos/cerebro.jpg" 
            },
            { 
                model: 'none', 
                name: "Médula Espinal", 
                details: "La Médula Espinal es la principal vía de transmisión de información entre el cerebro y el resto del cuerpo. Controla la mayoría de los movimientos reflejos.", 
                imageSrc: "imagenes_organos/medula_espinal.jpg" 
            },
            { 
                model: 'none', 
                name: "Nervios Periféricos", 
                details: "Los Nervios Periféricos son un vasto sistema de cables que conecta el sistema nervioso central con los músculos y órganos sensoriales.", 
                imageSrc: "imagenes_organos/nervios.jpg" 
            }
        ]
    },
    "RESPIRATORY": {
        name: "Sistema Respiratorio",
        parts: [
            { 
                model: 'pulmones.glb', 
                name: "Pulmones", 
                details: "Los Pulmones son órganos esponjosos donde ocurre el intercambio de gases vitales: el oxígeno entra a la sangre y el dióxido de carbono es liberado.", 
                imageSrc: "imagenes_organos/pulmones.jpg" 
            },
            { 
                model: 'none', 
                name: "Tráquea y Bronquios", 
                details: "La Tráquea es el conducto principal que lleva el aire a los dos **Bronquios**, los cuales se ramifican dentro de los pulmones para distribuir el aire.", 
                imageSrc: "imagenes_organos/traquea.jpg" 
            },
            { 
                model: 'none', 
                name: "Diafragma", 
                details: "El Diafragma es el músculo principal de la respiración. Su contracción crea un vacío que permite la entrada de aire a los pulmones (inhalación).", 
                imageSrc: "imagenes_organos/diafragma.jpg" 
            }
        ]
    },
    "CIRCULATORY": {
        name: "Sistema Circulatorio",
        parts: [
            { 
                model: 'corazon.glb', 
                name: "Corazón", 
                details: "El Corazón es una bomba muscular hueca que impulsa la sangre a través de los vasos sanguíneos, llevando oxígeno y nutrientes a todas las células.", 
                imageSrc: "imagenes_organos/corazon.jpg" 
            },
            { 
                model: 'none', 
                name: "Arterias y Venas", 
                details: "Las Arterias llevan sangre rica en oxígeno fuera del corazón, mientras que las **Venas** devuelven la sangre pobre en oxígeno al corazón.", 
                imageSrc: "imagenes_organos/vasos_sanguineos.jpg" 
            },
            { 
                model: 'none', 
                name: "Capilares", 
                details: "Los Capilares son los vasos sanguíneos más pequeños, donde ocurre el intercambio real de gases, nutrientes y desechos entre la sangre y los tejidos.", 
                imageSrc: "imagenes_organos/capilares.jpg" 
            }
        ]
    },
    "EXCRETORY": {
        name: "Sistema Excretor (Urinario)",
        parts: [
            { 
                model: 'riñones.glb', 
                name: "Riñones", 
                details: "Los Riñones son órganos vitales en forma de frijol que filtran la sangre para eliminar desechos metabólicos, exceso de sales y agua, produciendo orina.", 
                imageSrc: "imagenes_organos/riñones.jpg" 
            },
            { 
                model: 'none', 
                name: "Vejiga Urinaria", 
                details: "La Vejiga Urinaria es un órgano muscular elástico que actúa como depósito, almacenando la orina antes de ser expulsada del cuerpo.", 
                imageSrc: "imagenes_organos/vejiga.jpg" 
            },
            { 
                model: 'none', 
                name: "Uréteres y Uretra", 
                details: "Los Uréteres transportan la orina de los riñones a la vejiga. La **Uretra** es el conducto final por donde la orina es expulsada.", 
                imageSrc: "imagenes_organos/uretra.jpg" 
            }
        ]
    },
};
// rutas y modelos base 
const MODELOS_ORG_PATH = "modelos_organos/"; 
const BASE_MODELS_PATH = "modelos/"; 

const BASE_MODELS = [
    { file: 'humano.glb', name: 'Humano' },
    { file: 'huesos.glb', name: 'Huesos' },
    { file: 'teto.glb', name: 'Teto' }
];

// --- VARIABLES DE ESTADO ---
let currentSystemKey = null; // Almacena la clave (ej: "NERVOUS") del sistema actual.
let currentPartIndex = 0;    // Almacena el índice de la parte actual dentro del sistema.
let currentBaseModelIndex = 0; // Índice del modelo base actual (0=humano, 1=huesos, 2=teto).


//  REFERENCIAS DEL DOM 
const visor = document.getElementById("visor");
const selectorPartes = document.getElementById("selector-partes");
const loaderOverlay = document.getElementById("loader-overlay");
const botonCambiar = document.getElementById("boton-cambiar");

// Referencias a los elementos de información en los cubos
const elementName1 = document.getElementById("element-name-1");
const elementName2 = document.getElementById("element-name-2");
const cube2Details = document.getElementById("cube-2-details");
const elementImage = document.getElementById("element-image");
const imageDefaultText = document.getElementById("image-default-text");
const navLeft = document.getElementById("nav-left");
const navRight = document.getElementById("nav-right");


// --- FUNCIONES ESENCIALES ---

// muestra el indicador de carga (loader)
function showLoader() {
    if (loaderOverlay) loaderOverlay.style.display = 'flex';
}

// Oculta el indicador de carga (loader)
function hideLoader() {
    if (loaderOverlay) loaderOverlay.style.display = 'none';
}

/**
 * Actualiza el contenido de texto e imagen en los cubos, y la visibilidad de las flechas.
 * @param {object} elementData - Datos de la parte actual (nombre, detalles, imageSrc).
 */
function updateCubeContent(elementData) {
    // esto oculta las flechas cuando no hay sistema seleccionado
    if (!currentSystemKey) {
        navLeft.style.display = 'none';
        navRight.style.display = 'none';
        
        // actualiza la info de los cubos
        elementName1.textContent = elementData.name || "Anatomy Atlas";
        elementName2.textContent = elementData.name || "Anatomy Atlas";
        cube2Details.innerHTML = elementData.details || "Selecciona un sistema corporal o cambia de modelo base.";
        
        // oculta imagen
        elementImage.src = "";
        elementImage.style.display = 'none';
        imageDefaultText.style.display = 'block';
        return;
    }

    // Lógica original para visualización de sistemas
    const parts = ATLAS_SYSTEMS[currentSystemKey].parts;
    
    // zctualiza los textos de nombre y detalles
    elementName1.textContent = elementData.name;
    elementName2.textContent = elementData.name;
    cube2Details.innerHTML = elementData.details; 

    // zctualización de la imagen
    if (elementData.imageSrc) {
        elementImage.src = elementData.imageSrc;
        elementImage.style.display = 'block'; // Muestra la imagen
        imageDefaultText.style.display = 'none'; // Oculta el texto de placeholder
    } else {
        elementImage.src = "";
        elementImage.style.display = 'none'; // Oculta la imagen
        imageDefaultText.style.display = 'block'; // Muestra el texto de placeholder
    }

    // actualiza las flechas de navegacion
    const totalParts = parts.length;
    
    // esto oculta o muestra las flechas
    navLeft.style.display = (currentPartIndex > 0 && totalParts > 1) ? 'block' : 'none';
    navRight.style.display = (currentPartIndex < totalParts - 1 && totalParts > 1) ? 'block' : 'none';
}


/**
 * Carga el modelo 3D y actualiza el contenido al seleccionar un nuevo sistema.
 * @param {string} systemKey - La clave del sistema a cargar (ej: "NERVOUS").
 */
async function loadSystem(systemKey) {
    // esto es para cuando no se esta en el modelo humano
    const currentModelFile = BASE_MODELS[currentBaseModelIndex].file;
    if (currentModelFile !== 'humano.glb') {
        // No hacemos nada, el selector ya mostrará la opción de "Cambie al modelo humano"
        // que no tiene un valor real para cargar.
        return; 
    }
    
    showLoader();
    
    currentSystemKey = systemKey;
    currentPartIndex = 0; // siempre empezar en la primera parte al cargar un sistema

    const systemData = ATLAS_SYSTEMS[systemKey];
    const firstPart = systemData.parts[0];
    const mainModel = firstPart.model; // obtiene el nombre del archivo .glb principal
    
    if (!mainModel || mainModel === 'none') {
        console.error("El modelo principal del sistema no está definido.");
        hideLoader();
        return;
    }
    
    const fullPath = MODELOS_ORG_PATH + mainModel;
    
    // 1. Cargar el modelo en el visor (solo si la ruta es diferente a la actual)
    if (visor.src.indexOf(mainModel) === -1) {
        // Crea una promesa que se resuelve cuando el visor 3D termina de cargar el modelo
        const modelLoaded = new Promise(resolve => {
            visor.addEventListener("load", resolve, { once: true });
        });
        
        visor.src = fullPath;
        await modelLoaded; // Espera a que el evento 'load' se dispare (modelo cargado)
        
        // Reiniciar la vista de la cámara al cargar un modelo nuevo
        visor.setAttribute("camera-controls", "");
        visor.setAttribute("auto-rotate", "");
        visor.removeAttribute("camera-orbit");
    }
    
    // Al cargar un sistema de órganos, el botón de cambiar modelo base se deshabilita
    if (botonCambiar) {
        botonCambiar.textContent = `Sistema: ${systemData.name}`;
        botonCambiar.disabled = true;
    }

    // 2. Cargar el contenido de la primera parte en los cubos de información
    updateCubeContent(firstPart);
    
    hideLoader();
}

/**
 * Función que se llama con las flechas, SOLO cambia el contenido de los cubos, NO el modelo GLB.
 * @param {number} direction - 1 para adelante (derecha/siguiente), -1 para atrás (izquierda/anterior).
 */
function navigateParts(direction) {
    if (!currentSystemKey) return; // No hacer nada si no hay un sistema cargado

    const parts = ATLAS_SYSTEMS[currentSystemKey].parts;
    const newIndex = currentPartIndex + direction;

    // Verifica que el nuevo índice esté dentro de los límites válidos
    if (newIndex >= 0 && newIndex < parts.length) {
        currentPartIndex = newIndex;
        // Actualiza el contenido con los datos de la nueva parte
        updateCubeContent(parts[currentPartIndex]); 
    }
}

/**
 * Función para cambiar el modelo base principal (humano, huesos, teto).
 */
async function changeBaseModel() {
    showLoader();
    
    // 1. Calcular el índice del siguiente modelo (ciclando)
    currentBaseModelIndex = (currentBaseModelIndex + 1) % BASE_MODELS.length;
    
    const newModelData = BASE_MODELS[currentBaseModelIndex];
    const newModelPath = BASE_MODELS_PATH + newModelData.file;
    
    // 2. Cargar el modelo en el visor
    const modelLoaded = new Promise(resolve => {
        visor.addEventListener("load", resolve, { once: true });
    });
    
    visor.src = newModelPath;
    await modelLoaded;
    
    // 3. Actualizar el texto del botón y el estado del selector
    if (botonCambiar) {
        botonCambiar.textContent = `Modelo: ${newModelData.name}`;
        botonCambiar.disabled = false;
    }
    
    // 4. Actualizar el selector de partes y la información de los cubos
    currentSystemKey = null; // Quita el sistema actual para indicar que se está viendo un modelo base
    fillSelector(); // Vuelve a rellenar el selector para mostrar las opciones correctas
    updateCubeContent({
        name: `${newModelData.name} - Base`,
        details: `Estás viendo el modelo base de **${newModelData.name}**. Selecciona un sistema corporal para ver un órgano específico.`,
        imageSrc: "" // Sin imagen en el modelo base
    });

    hideLoader();
}

// Rellena el menú desplegable (selector) basándose en el modelo base actual.

function fillSelector() {
    // Limpia el selector
    selectorPartes.innerHTML = '';
    
    const currentModelFile = BASE_MODELS[currentBaseModelIndex].file;

    if (currentModelFile === 'humano.glb') {
        // Caso 1: Modelo humano - Muestra todos los sistemas
        // Opción predeterminada
        selectorPartes.innerHTML = '<option value="" disabled selected>Selecciona un Sistema...</option>';
        
        // Opciones de sistemas
        Object.keys(ATLAS_SYSTEMS).forEach(key => {
            const option = document.createElement('option');
            option.value = key; // El valor es la clave del sistema (ej: "NERVOUS")
            option.textContent = ATLAS_SYSTEMS[key].name; // El texto visible es el nombre del sistema
            selectorPartes.appendChild(option);
        });
    } else {
        // Caso 2: Otros modelos (Huesos, Teto) - Muestra el mensaje de notificación
        const message = `Cambie al Modelo Humano (${BASE_MODELS[currentBaseModelIndex].name} seleccionado)`;
        
        const option = document.createElement('option');
        option.value = "";
        option.textContent = message; 
        option.disabled = true; // deshabilita la opción para que no se pueda seleccionar ni hacer nada
        option.selected = true;
        selectorPartes.appendChild(option);
    }
}

// Función principal de inicialización
function initialize() {
    // inicia el modelo base y el texto del boton
    if (visor) {
        const initialModel = BASE_MODELS[0]; // Humano.glb
        visor.src = BASE_MODELS_PATH + initialModel.file;
        if (botonCambiar) botonCambiar.textContent = `Modelo: ${initialModel.name}`;
    }

    // pone por defecto el modelo humano
    fillSelector(); 

    // listeners
    selectorPartes.addEventListener("change", (e) => {
        loadSystem(e.target.value);
    });
    
    if (navLeft) {
        navLeft.addEventListener("click", () => {
            navigateParts(-1);
        });
    }

    if (navRight) {
        navRight.addEventListener("click", () => {
            navigateParts(1);
        });
    }
    
    if (botonCambiar) {
        botonCambiar.addEventListener("click", changeBaseModel);
    }
    
    // inicia la informacion predeterminada de el cubo
    updateCubeContent({
        name: "Anatomy Atlas",
        details: "Selecciona un sistema corporal del menú desplegable o presiona el botón 'Modelo: Humano' para cambiar entre los modelos base.",
        imageSrc: "" 
    });
}

// Inicia la función initialize cuando todo el contenido HTML ha sido cargado
window.addEventListener('DOMContentLoaded', initialize);
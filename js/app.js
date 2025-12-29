/**
 * =============================================
 * APLICACIÓN PRINCIPAL - MÉXICO MÁGICO
 * =============================================
 * Gestión de galería, filtros, modal y favoritos
 */

// =============================================
// VARIABLES GLOBALES
// =============================================

let swiperInstance = null;
let favoritos = [];
let categoriaActual = 'todos';
let itemsFiltrados = [];
let itemActualModal = 0;

// =============================================
// INICIALIZACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Iniciando México Mágico...');
    
    // Inicializar módulos
    inicializarFavoritos();
    inicializarAOS();
    actualizarSaludo();
    
    // Cargar datos y renderizar
    await cargarDatos();
    
    // Configurar event listeners
    configurarEventListeners();
    
    console.log('✅ Aplicación lista');
});

// =============================================
// GESTIÓN DE DATOS
// =============================================

/**
 * Carga los datos desde la "base de datos"
 */
async function cargarDatos() {
    try {
        itemsFiltrados = await obtenerTodosLosElementos();
        renderizarGaleria();
        actualizarContadores();
    } catch (error) {
        console.error('Error al cargar datos:', error);
        mostrarError('No se pudieron cargar los elementos culturales');
    }
}

/**
 * Filtra elementos por categoría
 */
async function filtrarPorCategoria(categoria) {
    try {
        categoriaActual = categoria;
        itemsFiltrados = await obtenerPorCategoria(categoria);
        
        // Actualizar botones activos
        document.querySelectorAll('.filtro-btn').forEach(btn => {
            btn.classList.remove('activo');
            if (btn.dataset.categoria === categoria) {
                btn.classList.add('activo');
            }
        });
        
        renderizarGaleria();
    } catch (error) {
        console.error('Error al filtrar:', error);
    }
}

// =============================================
// RENDERIZADO DE GALERÍA
// =============================================

/**
 * Renderiza la galería con Swiper
 */
function renderizarGaleria() {
    const contenedor = document.getElementById('galeria-contenedor');
    
    if (!contenedor) {
        console.error('Contenedor de galería no encontrado');
        return;
    }
    
    // Limpiar contenedor
    contenedor.innerHTML = '';
    
    // Verificar si hay elementos
    if (itemsFiltrados.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                <p>No se encontraron elementos en esta categoría</p>
            </div>
        `;
        return;
    }
    
    // Renderizar cada elemento
    itemsFiltrados.forEach((item, index) => {
        const esFavorito = favoritos.includes(item.id);
        const slide = crearSlide(item, index, esFavorito);
        contenedor.appendChild(slide);
    });
    
    // Reinicializar Swiper
    inicializarSwiper();
    
    // Animar aparición de elementos después de un breve delay
    setTimeout(() => {
        animarAparicionElementos();
    }, 100);
}

/**
 * Anima la aparición progresiva de los elementos
 */
function animarAparicionElementos() {
    const items = document.querySelectorAll('.galeria-item');
    
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 150); // 150ms de delay entre cada elemento
    });
}

/**
 * Crea un slide de Swiper
 */
function crearSlide(item, index, esFavorito) {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    
    slide.innerHTML = `
        <div class="galeria-item" data-index="${index}">
            <button class="favorito-btn ${esFavorito ? 'activo' : ''}" 
                    data-id="${item.id}"
                    aria-label="${esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
                ${esFavorito ? '❤️' : '🤍'}
            </button>
            <img src="${item.imagen}" 
                 alt="${item.titulo}" 
                 loading="lazy"
                 onerror="this.src='imagenes/placeholder.webp'">
            <div class="galeria-item__overlay">
                <h3 class="galeria-item__titulo">${item.titulo}</h3>
                <p class="galeria-item__categoria">${item.categoria.toUpperCase()}</p>
            </div>
        </div>
    `;
    
    return slide;
}

// =============================================
// SWIPER
// =============================================

/**
 * Inicializa o reinicia Swiper
 */
function inicializarSwiper() {
    // Destruir instancia anterior si existe
    if (swiperInstance) {
        swiperInstance.destroy(true, true);
    }
    
    // Crear nueva instancia
    swiperInstance = new Swiper('.galeriaSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: false,
        grabCursor: true,
        
        // Paginación
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        
        // Navegación
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        
        // Breakpoints responsive
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
        },
        
        // Lazy loading
        lazy: {
            loadPrevNext: true,
        },
    });
}

// =============================================
// SISTEMA DE FAVORITOS
// =============================================

/**
 * Inicializa favoritos desde localStorage
 */
function inicializarFavoritos() {
    const favoritosGuardados = localStorage.getItem('mexico-favoritos');
    favoritos = favoritosGuardados ? JSON.parse(favoritosGuardados) : [];
    console.log(`📌 ${favoritos.length} favoritos cargados`);
}

/**
 * Toggle favorito (agregar/quitar)
 */
function toggleFavorito(id) {
    const index = favoritos.indexOf(id);
    
    if (index > -1) {
        // Quitar de favoritos
        favoritos.splice(index, 1);
        console.log(`💔 Eliminado de favoritos: ${id}`);
    } else {
        // Agregar a favoritos
        favoritos.push(id);
        console.log(`❤️ Agregado a favoritos: ${id}`);
    }
    
    // Guardar en localStorage
    guardarFavoritos();
    
    // Re-renderizar galería
    renderizarGaleria();
}

/**
 * Guarda favoritos en localStorage
 */
function guardarFavoritos() {
    try {
        localStorage.setItem('mexico-favoritos', JSON.stringify(favoritos));
    } catch (error) {
        console.error('Error al guardar favoritos:', error);
    }
}

// =============================================
// MODAL
// =============================================

/**
 * Abre el modal con la información del elemento
 */
function abrirModal(index) {
    if (index < 0 || index >= itemsFiltrados.length) {
        console.error('Índice de modal inválido');
        return;
    }
    
    itemActualModal = index;
    const item = itemsFiltrados[index];
    
    // Actualizar contenido del modal
    document.getElementById('modal-imagen').src = item.imagen;
    document.getElementById('modal-titulo').textContent = item.titulo;
    document.getElementById('modal-categoria').textContent = item.categoria.toUpperCase();
    document.getElementById('modal-descripcion').textContent = item.descripcion;
    document.getElementById('modal-region').textContent = `📍 Región: ${item.region}`;
    
    // Gestionar botones de navegación
    const btnAnterior = document.getElementById('modal-anterior');
    const btnSiguiente = document.getElementById('modal-siguiente');
    
    btnAnterior.disabled = index === 0;
    btnSiguiente.disabled = index === itemsFiltrados.length - 1;
    
    // Mostrar modal
    document.getElementById('modal').classList.add('activo');
    document.body.style.overflow = 'hidden';
    
    console.log(`📖 Modal abierto: ${item.titulo}`);
}

/**
 * Cierra el modal
 */
function cerrarModal() {
    document.getElementById('modal').classList.remove('activo');
    document.body.style.overflow = 'auto';
    console.log('✖️ Modal cerrado');
}

/**
 * Navega entre elementos del modal
 */
function navegarModal(direccion) {
    const nuevoIndex = itemActualModal + direccion;
    
    if (nuevoIndex >= 0 && nuevoIndex < itemsFiltrados.length) {
        abrirModal(nuevoIndex);
    }
}

// =============================================
// CONTADORES
// =============================================

/**
 * Actualiza los contadores de cada categoría
 */
function actualizarContadores() {
    const contadores = contarPorCategoria();
    
    Object.keys(contadores).forEach(categoria => {
        const elemento = document.getElementById(`contador-${categoria}`);
        if (elemento) {
            elemento.textContent = contadores[categoria];
        }
    });
}

// =============================================
// SALUDO DINÁMICO
// =============================================

/**
 * Actualiza el saludo según la hora del día
 */
function actualizarSaludo() {
    const hora = new Date().getHours();
    let saludo = '';
    
    if (hora >= 5 && hora < 12) {
        saludo = '¡BUENOS DÍAS!';
    } else if (hora >= 12 && hora < 19) {
        saludo = '¡BUENAS TARDES!';
    } else {
        saludo = '¡BUENAS NOCHES!';
    }
    
    const elemento = document.getElementById('saludo-dinamico');
    if (elemento) {
        elemento.innerHTML = `${saludo} <span>DESCUBRE LA MAGIA DE MÉXICO</span>`;
    }
}

// =============================================
// AOS (ANIMATE ON SCROLL)
// =============================================

/**
 * Inicializa AOS para animaciones al scroll
 */
function inicializarAOS() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
    console.log('🎨 AOS inicializado');
}

// =============================================
// EVENT LISTENERS
// =============================================

/**
 * Configura todos los event listeners
 */
function configurarEventListeners() {
    // Filtros
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const categoria = e.target.closest('.filtro-btn').dataset.categoria;
            filtrarPorCategoria(categoria);
        });
    });
    
    // Delegación de eventos para galería
    const galeriaContenedor = document.getElementById('galeria-contenedor');
    if (galeriaContenedor) {
        galeriaContenedor.addEventListener('click', (e) => {
            // Click en botón de favorito
            const btnFavorito = e.target.closest('.favorito-btn');
            if (btnFavorito) {
                e.stopPropagation();
                const id = parseInt(btnFavorito.dataset.id);
                toggleFavorito(id);
                return;
            }
            
            // Click en item de galería (abrir modal)
            const galeriaItem = e.target.closest('.galeria-item');
            if (galeriaItem) {
                const index = parseInt(galeriaItem.dataset.index);
                abrirModal(index);
            }
        });
    }
    
    // Modal - Cerrar
    const btnCerrar = document.getElementById('modal-cerrar');
    if (btnCerrar) {
        btnCerrar.addEventListener('click', cerrarModal);
    }
    
    // Modal - Navegación
    const btnAnterior = document.getElementById('modal-anterior');
    const btnSiguiente = document.getElementById('modal-siguiente');
    
    if (btnAnterior) {
        btnAnterior.addEventListener('click', () => navegarModal(-1));
    }
    
    if (btnSiguiente) {
        btnSiguiente.addEventListener('click', () => navegarModal(1));
    }
    
    // Teclado - ESC para cerrar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('modal');
            if (modal && modal.classList.contains('activo')) {
                cerrarModal();
            }
        }
    });
    
    // Click fuera del modal para cerrarlo
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.id === 'modal') {
                cerrarModal();
            }
        });
    }
    
    console.log('🎯 Event listeners configurados');
}

// =============================================
// UTILIDADES
// =============================================

/**
 * Muestra un mensaje de error
 */
function mostrarError(mensaje) {
    console.error(mensaje);
    // Aquí podrías agregar un toast o notificación visual
    alert(mensaje);
}

/**
 * Scroll suave a sección
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// =============================================
// EXPORTAR FUNCIONES (por si se necesitan)
// =============================================

// Si necesitas acceder a estas funciones desde la consola para debugging
window.mexicoApp = {
    filtrarPorCategoria,
    toggleFavorito,
    abrirModal,
    cerrarModal,
    favoritos: () => favoritos,
    datos: () => itemsFiltrados
};
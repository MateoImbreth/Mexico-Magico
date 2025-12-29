/**
 * =============================================
 * BASE DE DATOS - ELEMENTOS CULTURALES DE MÉXICO
 * =============================================
 * Esta es una simulación de base de datos
 * En producción, esto vendría de PostgreSQL
 */

const elementosCulturales = [
    {
        id: 1,
        titulo: "Tacos al Pastor",
        categoria: "comida",
        imagen: "/imagenes/tacos-pastor.webp",
        descripcion: "Los tacos al pastor son uno de los platillos más emblemáticos de México. Originarios de la Ciudad de México, combinan la influencia libanesa con ingredientes mexicanos tradicionales. La carne marinada con achiote y especias se cocina en un trompo vertical, creando una fusión perfecta de sabores que conquista paladares.",
        region: "Ciudad de México"
    },
    {
        id: 2,
        titulo: "Chichén Itzá",
        categoria: "lugares",
        imagen: "/imagenes/chichen-itza.webp",
        descripcion: "Chichén Itzá es una de las Siete Maravillas del Mundo Moderno. Esta antigua ciudad maya en la península de Yucatán fue uno de los centros urbanos más importantes de la civilización maya. Su icónica pirámide de Kukulkán es un testimonio del avanzado conocimiento astronómico maya y atrae millones de visitantes cada año.",
        region: "Yucatán"
    },
    {
        id: 3,
        titulo: "Día de Muertos",
        categoria: "tradiciones",
        imagen: "/imagenes/dia-muertos.webp",
        descripcion: "El Día de Muertos es una celebración mexicana de origen prehispánico que honra a los difuntos. Esta tradición, declarada Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO, combina elementos indígenas con católicos. Las familias crean ofrendas con flores de cempasúchil, pan de muerto, fotografías y objetos queridos de sus seres amados.",
        region: "Todo México"
    },
    {
        id: 4,
        titulo: "Mole Poblano",
        categoria: "comida",
        imagen: "/imagenes/mole-poblano.webp",
        descripcion: "El mole poblano es una salsa compleja que puede contener más de 20 ingredientes, incluyendo diferentes tipos de chiles, chocolate, especias y frutos secos. Esta receta tradicional requiere horas de preparación y es considerada uno de los platillos más sofisticados de la gastronomía mexicana. Su sabor único representa la complejidad culinaria del país.",
        region: "Puebla"
    },
    {
        id: 5,
        titulo: "Alebrijes",
        categoria: "arte",
        imagen: "/imagenes/alebrijes.webp",
        descripcion: "Los alebrijes son artesanías mexicanas de figuras fantásticas que combinan elementos de diferentes animales. Estas coloridas esculturas fueron creadas por Pedro Linares en la década de 1930 y se han convertido en un símbolo del arte popular mexicano. En Oaxaca, los alebrijes de madera tallada son especialmente famosos por sus vibrantes colores y diseños únicos.",
        region: "Oaxaca"
    },
    {
        id: 6,
        titulo: "Mariachi",
        categoria: "tradiciones",
        imagen: "/imagenes/mariachi.webp",
        descripcion: "El mariachi es un género musical y un conjunto instrumental tradicional de México. Declarado Patrimonio Cultural Inmaterial de la Humanidad, el mariachi representa el alma festiva del pueblo mexicano. Sus integrantes visten el tradicional traje de charro bordado con aplicaciones de plata, y sus melodías van desde canciones románticas hasta corridos revolucionarios.",
        region: "Jalisco"
    },
    {
        id: 7,
        titulo: "Teotihuacán",
        categoria: "lugares",
        imagen: "/imagenes/teotihuacan.webp",
        descripcion: "Teotihuacán, 'el lugar donde los dioses fueron creados', fue una de las ciudades más grandes del mundo antiguo. Sus monumentales Pirámides del Sol y la Luna son testimonio de una civilización avanzada que floreció entre los siglos I y VII d.C. La Calzada de los Muertos conecta estos impresionantes monumentos en un complejo urbano planificado magistralmente.",
        region: "Estado de México"
    },
    {
        id: 8,
        titulo: "Pozole",
        categoria: "comida",
        imagen: "/imagenes/pozole.webp",
        descripcion: "El pozole es un caldo tradicional mexicano hecho a base de maíz cacahuazintle y carne. Este platillo ceremonial tiene raíces prehispánicas y existen tres variedades principales: blanco, verde y rojo, dependiendo de los chiles utilizados en su preparación. Se sirve tradicionalmente con lechuga, rábano, orégano, tostadas y limón.",
        region: "Guerrero"
    },
    {
        id: 9,
        titulo: "Frida Kahlo",
        categoria: "arte",
        imagen: "/imagenes/frida-kahlo.webp",
        descripcion: "Frida Kahlo es una de las artistas mexicanas más reconocidas internacionalmente. Sus autorretratos surrealistas exploran temas de identidad, dolor, feminidad y cultura mexicana. Su icónica Casa Azul en Coyoacán es ahora un museo dedicado a su vida y obra, donde se pueden apreciar sus pinturas, objetos personales y el jardín que tanto amaba.",
        region: "Ciudad de México"
    },
    {
        id: 10,
        titulo: "Lucha Libre",
        categoria: "tradiciones",
        imagen: "/imagenes/lucha-libre.webp",
        descripcion: "La lucha libre mexicana es mucho más que un deporte, es un fenómeno cultural. Los luchadores con sus coloridas máscaras representan personajes heroicos o villanos en espectáculos llenos de acrobacia y drama. Es una tradición familiar que se transmite de generación en generación, y las máscaras son símbolos sagrados que representan la identidad del luchador.",
        region: "Todo México"
    },
    {
        id: 11,
        titulo: "Cenotes de Yucatán",
        categoria: "lugares",
        imagen: "/imagenes/cenotes.webp",
        descripcion: "Los cenotes son formaciones naturales únicas de la península de Yucatán. Estas piscinas naturales de agua dulce eran consideradas sagradas por los mayas, quienes las utilizaban para ceremonias y como fuente de agua. Hoy son destinos turísticos populares para nadar y bucear, ofreciendo una experiencia mágica rodeada de estalactitas y estalagmitas.",
        region: "Yucatán"
    },
    {
        id: 12,
        titulo: "Churros con Chocolate",
        categoria: "comida",
        imagen: "/imagenes/churros.webp",
        descripcion: "Los churros son una delicia frita espolvoreada con azúcar y canela, tradicionalmente acompañados de chocolate caliente espeso. Aunque tienen origen español, se han convertido en parte fundamental de la cultura gastronómica mexicana, especialmente como desayuno o merienda. Las churrerías son lugares emblemáticos donde las familias se reúnen.",
        region: "Todo México"
    },
    {
        id: 13,
        titulo: "Palacio de Bellas Artes",
        categoria: "lugares",
        imagen: "/imagenes/bellas_artes.webp",
        descripcion: "El Palacio de Bellas Artes es el recinto cultural más importante de México. Su arquitectura art nouveau y art déco lo convierten en una joya arquitectónica. En su interior alberga murales de los grandes maestros mexicanos como Diego Rivera, David Alfaro Siqueiros y Rufino Tamayo. Es sede de la Orquesta Sinfónica Nacional y del Ballet Folklórico de México.",
        region: "Ciudad de México"
    },
    {
        id: 14,
        titulo: "Tamales",
        categoria: "comida",
        imagen: "/imagenes/tamales.webp",
        descripcion: "Los tamales son uno de los platillos más antiguos de México, con origen prehispánico. Consisten en masa de maíz rellena de diversos ingredientes (carne, pollo, mole, rajas, dulce) envuelta en hojas de maíz o plátano y cocida al vapor. Cada región tiene sus propias variedades, desde los tamales oaxaqueños hasta los zacahuiles huastecos.",
        region: "Todo México"
    },
    {
        id: 15,
        titulo: "Xochimilco",
        categoria: "lugares",
        imagen: "/imagenes/tamales.webp",
        descripcion: "Xochimilco es un barrio de la Ciudad de México famoso por sus canales prehispánicos y trajineras coloridas. Declarado Patrimonio de la Humanidad, es uno de los últimos vestigios del sistema de chinampas (jardines flotantes) de la época azteca. Los paseos en trajinera son acompañados por mariachis y vendedores de comida tradicional.",
        region: "Ciudad de México"
    },
    {
        id: 16,
        titulo: "Calaveras de Azúcar",
        categoria: "arte",
        imagen: "/imagenes/calaveras-azucar.webp",
        descripcion: "Las calaveras de azúcar son un elemento icónico del Día de Muertos. Estas decorativas calaveras hechas de azúcar, con diseños coloridos y el nombre del difunto en la frente, representan la creencia mexicana de que la muerte es parte natural de la vida. Su elaboración es todo un arte que se transmite de generación en generación.",
        region: "Todo México"
    },
    {
        id: 17,
        titulo: "Danza de los Voladores",
        categoria: "tradiciones",
        imagen: "/imagenes/voladores.webp",
        descripcion: "La Danza de los Voladores es una ceremonia ritual ancestral de pueblos indígenas de México. Cinco hombres suben a un poste de 30 metros: cuatro se lanzan al vacío atados con cuerdas, girando 13 veces cada uno (representando el calendario ritual de 52 años), mientras el quinto toca la flauta en la cima. Es Patrimonio Cultural Inmaterial de la Humanidad.",
        region: "Veracruz"
    },
    {
        id: 18,
        titulo: "Guacamole",
        categoria: "comida",
        imagen: "/imagenes/guacamole.webp",
        descripcion: "El guacamole es una salsa mexicana a base de aguacate machacado con limón, sal, cebolla, tomate y chile. Su nombre proviene del náhuatl 'ahuacamolli'. Es uno de los platillos mexicanos más populares en el mundo y se sirve como acompañamiento de casi cualquier comida. La receta tradicional azteca sigue siendo la base de su preparación.",
        region: "Todo México"
    }
];

/**
 * =============================================
 * FUNCIONES SIMULADAS DE BASE DE DATOS
 * =============================================
 * Estas funciones simulan operaciones de BD
 * En producción, estas serían llamadas a la API
 */

// Obtener todos los elementos
function obtenerTodosLosElementos() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...elementosCulturales]);
        }, 100); // Simula latencia de red
    });
}

// Obtener elementos por categoría
function obtenerPorCategoria(categoria) {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (categoria === 'todos') {
                resolve([...elementosCulturales]);
            } else {
                const filtrados = elementosCulturales.filter(
                    item => item.categoria === categoria
                );
                resolve(filtrados);
            }
        }, 100);
    });
}

// Obtener elemento por ID
function obtenerPorId(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const elemento = elementosCulturales.find(item => item.id === id);
            if (elemento) {
                resolve(elemento);
            } else {
                reject(new Error('Elemento no encontrado'));
            }
        }, 100);
    });
}

// Contar elementos por categoría
function contarPorCategoria() {
    return {
        todos: elementosCulturales.length,
        comida: elementosCulturales.filter(i => i.categoria === 'comida').length,
        lugares: elementosCulturales.filter(i => i.categoria === 'lugares').length,
        tradiciones: elementosCulturales.filter(i => i.categoria === 'tradiciones').length,
        arte: elementosCulturales.filter(i => i.categoria === 'arte').length
    };
}
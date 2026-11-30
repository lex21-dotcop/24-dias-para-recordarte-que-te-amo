
// ==========================================
// CALENDARIO DE ADVIENTO PARA DANAHI ❤️
// Diciembre 2026
// Zona horaria: Bolivia
// ==========================================

const TIME_ZONE = "America/La_Paz";
// MODO DE PRUEBA
const TEST_MODE = true;

// Fecha actual según Bolivia
function getBoliviaDate() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const get = type => parts.find(p => p.type === type).value;

    return `${get("year")}-${get("month")}-${get("day")}`;
}

// Contenido de las 24 sorpresas
const surprises = [
     {
        title: "Una bienvenida para ti, Danahi ❤️",
        icon: "💌",
        special: true,
        message: `Mi Danahi:

Bienvenida a diciembre, mi amor. ❤️

Este año quiero regalarte algo diferente: 24 días llenos de pequeños detalles que preparé pensando en ti.

Cada día encontrarás una sorpresa. Algunas tendrán recuerdos, otras promesas, canciones, juegos y palabras que quizás no siempre sé cómo decirte.

No sé si podré hacer que todos tus días sean perfectos, pero sí quiero ser alguien que tenga motivos para hacerte sonreír.

Así que abre una casilla cada día y déjame recordarte cuánto significas para mí.

Con todo mi amor,

Alex ❤️`
    },
    
{
    title: "Mi casualidad favorita ❤️",
    icon: "🦋",
    message: `¿Sabes algo, Danahi?

A veces pienso en lo curioso que fue encontrarnos. Entre tantas personas, tantos perfiles y tantos caminos, terminamos coincidiendo nosotros.

Y lo más bonito es que no sabía cuánto podía significar alguien hasta que empezaste a formar parte de mis días.

Me gusta tenerte en mis planes, contarte mis cosas, escuchar las tuyas y encontrar cualquier excusa para compartir un ratito contigo.

No sé si fue destino, casualidad o un simple match... pero qué suerte la mía que hayas sido tú.

Eres mi casualidad favorita. ❤️

Alex`
},

    
{
    title: "Una sonrisa que amo ❤️",
    icon: "😊",
    message: `Danahi:

Hay algo de ti que quisiera poder guardar para siempre: tu sonrisa.

Me gusta verte feliz, escucharte reír y saber que, aunque sea por un instante, puedo ser parte de esa felicidad.

Quizás no te lo digo todos los días, pero tu sonrisa tiene esa capacidad de cambiarme el ánimo y hacer que cualquier momento se vuelva especial.

Quiero seguir coleccionando momentos contigo, fotografías, ocurrencias y razones para verte sonreír.

Y si algún día olvidas lo maravillosa que eres, espero poder recordártelo.

Nunca dejes de sonreír, mi amor.

Alex ❤️`
},

    {
    title: "Nuestra canción ❤️",
    icon: "🎵",
    special: true,
    message: `Danahi, ❤️

Hay canciones que simplemente escuchamos y otras que terminan teniendo un significado especial porque nos recuerdan a alguien.

Esta canción me recuerda a ti, a nosotros y a esa forma tan bonita en la que llegaste a mi vida.

Quiero que cuando la escuches, aunque sea por unos minutos, sientas que estoy cerquita de ti.

Porque entre tantas cosas que podría pedirle a la vida, una de las que más quiero es seguir compartiendo mi camino contigo.

Te amo, mi niña. ❤️

Alex`
},
    {
        title: "Un recuerdo nuestro",
        icon: "📸",
        message: "De todos los momentos que hemos compartido, hay algo que siempre quiero conservar: la felicidad de haberlos vivido contigo."
    },
    {
        title: "Una promesa",
        icon: "🤞",
        message: "Te prometo seguir eligiéndote, escucharte, respetarte y construir contigo algo bonito, incluso cuando los días no sean fáciles."
    },
    {
        title: "Buenos días, mi amor",
        icon: "🌷",
        message: "Ojalá hoy encuentres muchos motivos para sonreír. Y si alguno te falta, recuerda que tienes a alguien que te ama muchísimo."
    },
    {
        title: "Un pequeño universo",
        icon: "🌌",
        message: "Entre tantas personas, tantos lugares y tantos caminos, qué bonito que nuestras historias hayan terminado encontrándose."
    },
    {
        title: "Lo que admiro de ti",
        icon: "✨",
        message: "Admiro tu esfuerzo, tus ganas de salir adelante y esa mujer que eres. Nunca dudes de todo lo que puedes conseguir."
    },
    {
        title: "Gracias por existir",
        icon: "🫶",
        message: "Gracias por compartir tus días conmigo, por tus detalles, por tus palabras y por permitirme formar parte de tu vida."
    },
    {
        title: "Nuestro futuro",
        icon: "🏡",
        message: "Quiero vivir contigo muchos domingos tranquilos, viajes improvisados, risas, proyectos, abrazos y todos esos pequeños momentos que hacen una vida."
    },
    {
        title: "Cinco meses eligiéndote",
        icon: "💍",
        special: true,
        message: "Hoy cumplimos cinco meses juntos, Danahi.\n\nCinco meses desde que comenzamos a construir este nosotros. Desde aquel match, aquel primer mensaje y todos los momentos que nos trajeron hasta aquí.\n\nNo quiero contar solamente los días que llevamos juntos. Quiero pensar en todos los que todavía nos esperan.\n\nGracias por ser mi compañera, mi alegría y una parte tan bonita de mi vida.\n\nTe volvería a elegir. Hoy, mañana y en todos los diciembres que nos queden por vivir.\n\nFelices cinco meses, mi amor. ❤️"
    },
    {
        title: "Un abrazo a distancia",
        icon: "🤗",
        message: "Si hoy pudiera aparecer mágicamente en algún lugar, sería a tu lado. Te daría uno de esos abrazos en los que no hace falta decir absolutamente nada."
    },
    {
        title: "Mi lugar favorito",
        icon: "❤️",
        message: "No importa tanto el lugar al que vayamos, sino poder compartirlo contigo. Contigo hasta lo cotidiano tiene algo especial."
    },
    {
        title: "Un deseo para ti",
        icon: "⭐",
        message: "Deseo que nunca te falten motivos para luchar por tus sueños, personas que te valoren y momentos que te hagan sentir orgullosa de ti misma."
    },
    {
        title: "Una cita pendiente",
        icon: "🍓",
        message: "Te debo una cita llena de risas, comida rica, fotografías y muchos besos. Y pienso cobrarla con intereses."
    },
    {
        title: "Mañana es tu día",
        icon: "🎁",
        message: "Mañana celebramos algo maravilloso: tu llegada al mundo. Quiero que sepas que estoy muy feliz de poder compartir esta etapa de tu vida contigo."
    },
    {
        title: "Feliz cumpleaños, Danahi",
        icon: "🎂",
        special: true,
        message: "¡FELICES 24 AÑOS, MI AMOR! ❤️\n\nHoy nació una persona que, sin saberlo, algún día iba a cambiar también la vida de alguien más.\n\nMe siento afortunado de conocerte, de admirarte y de acompañarte en esta etapa tan bonita.\n\nDeseo que este nuevo año esté lleno de oportunidades, sueños cumplidos, salud, tranquilidad y muchísima felicidad.\n\nNunca dejes de ser esa mujer increíble que eres.\n\nY ojalá me permitas acompañarte en muchos cumpleaños más.\n\nTe amo, Danahi. Feliz cumpleaños. 🎂"
    },
    {
        title: "24 razones para sonreír",
        icon: "🌻",
        message: "Hoy quiero recordarte que mereces cosas bonitas, oportunidades increíbles, abrazos sinceros y una vida llena de momentos felices. Nunca olvides lo especial que eres."
    },
    {
        title: "Un sueño contigo",
        icon: "🌙",
        message: "Sueño con conocer lugares contigo, descubrir cosas nuevas, construir proyectos y mirar atrás algún día pensando: qué bonito fue no rendirnos."
    },
    {
        title: "Mi equipo favorito",
        icon: "🤝",
        message: "No quiero que seamos perfectos. Quiero que seamos un equipo, que aprendamos, que conversemos y que siempre encontremos razones para cuidarnos."
    },
    {
        title: "Un pequeño secreto",
        icon: "💗",
        message: "Si alguien me preguntara qué regalo inesperado me dio la vida este año, probablemente empezaría a contarle nuestra historia."
    },
    {
        title: "Antes de Navidad",
        icon: "🎄",
        message: "Mañana llega la última sorpresa. Pero quiero que sepas que mi cariño por ti no termina cuando se acabe este calendario. Apenas estamos escribiendo nuestra historia."
    },
    {
        title: "Nuestro regalo de Navidad",
        icon: "🎄",
        special: true,
        message: "Danahi:\n\nLlegamos al último día de este pequeño calendario, pero no al final de nada.\n\nCada ventanita fue una manera de decirte algo que a veces no encuentro cómo expresar: lo feliz que me hace compartir mi vida contigo.\n\nNo puedo prometerte que todos los días serán perfectos, pero sí que quiero seguir construyendo algo sincero, bonito y nuestro.\n\nGracias por este año, por los recuerdos y por todos los sueños que todavía nos esperan.\n\nMi deseo de Navidad es sencillo: que sigamos encontrándonos, eligiéndonos y creciendo juntos.\n\nFeliz Navidad, mi amor.\n\nCon todo mi amor,\nAlex. ❤️"
    }
];

// Elementos de la página
const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const today = getBoliviaDate();

// Actualizar mensaje superior
function updateToday() {
    const current = getBoliviaDate();
    const display = document.getElementById("today");

    if (current < "2026-12-01") {
        display.textContent = "🎄 La magia comienza el 1 de diciembre";
    } else if (current > "2026-12-24") {
        display.textContent = "❤️ Gracias por vivir este diciembre conmigo";
    } else {
        const day = Number(current.slice(8, 10));
        display.textContent = `✨ Hoy es ${day} de diciembre`;
    }
}

// Abrir una sorpresa
function openSurprise(day) {
    const surprise = surprises[day - 1];

    document.getElementById("modalIcon").textContent = surprise.icon;
    document.getElementById("modalDay").textContent =
        `DÍA ${day} · DICIEMBRE 2026`;

    document.getElementById("modalTitle").textContent = surprise.title;
    document.getElementById("modalMessage").textContent = surprise.message;
    // Contenido especial para cada sorpresa
const modalExtra = document.getElementById("modalExtra");
modalExtra.innerHTML = "";

if (day === 4) {
    modalExtra.innerHTML = `
        <div class="music-player">
            <p>🎵 Nuestra canción, Danahi</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/ZLqq8aL1O5U"
                title="Lo poco que yo quiero - Morat"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/watch?v=ZLqq8aL1O5U"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>
        </div>
    `;
}

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

// Crear las 24 casillas
function createCalendar() {
    const current = getBoliviaDate();

    calendar.innerHTML = "";

    surprises.forEach((surprise, index) => {
        const day = index + 1;
        const date = `2026-12-${String(day).padStart(2, "0")}`;

        const unlocked = TEST_MODE || current >= date;

        const button = document.createElement("button");
        button.className = "door";

        if (surprise.special) {
            button.classList.add("special");
        }

        if (day === 24) {
            button.classList.add("final");
        }

        button.disabled = !unlocked;
        button.setAttribute(
            "aria-label",
            unlocked ? `Abrir sorpresa del día ${day}` : `Día ${day}, todavía cerrado`
        );

        button.innerHTML = `
            <span class="number">${String(day).padStart(2, "0")}</span>
            <span class="gift">${unlocked ? surprise.icon : "🔒"}</span>
            <span class="door-label">
                ${unlocked ? "Abrir regalo" : "Próximamente"}
            </span>
        `;

        if (unlocked) {
            button.addEventListener("click", () => openSurprise(day));
        }

        calendar.appendChild(button);
    });
}

// Cerrar ventana
function closeSurprise() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeSurprise);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeSurprise();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeSurprise();
    }
});

// Inicializar
updateToday();
createCalendar();


// ==========================================
// CALENDARIO DE ADVIENTO PARA DANAHI ❤️
// Diciembre 2026
// Zona horaria: Bolivia
// ==========================================

const TIME_ZONE = "America/La_Paz";
// MODO DE PRUEBA
// MODO DE PRUEBA
const TEST_MODE = false;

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
    title: "El día que por fin te vi",
    icon: "📸",
    message: `Danahi:

Antes de conocerte en persona, ya habíamos empezado a conocernos a través de una pantalla.

Pero llegó ese momento en el que dejaste de ser solamente un nombre, una conversación y una notificación para convertirte en alguien que tenía frente a mí.

Todavía me parece bonito pensar que todo comenzó con un simple match y terminó llevándome hasta ti.

Quizás aquel primer encuentro parecía un momento cualquiera, pero hoy sé que fue el comienzo de algo que significaría muchísimo para mí.

Si pudiera volver a ese día, volvería a acercarme a ti sin pensarlo.

Porque volvería a elegir conocerte.

Alex ❤️`
},
    {
    title: "Una promesa que sí quiero cumplir",
    icon: "🤍",
    message: `Danahi:

No voy a prometerte que todo será perfecto, porque sé que habrá días difíciles y momentos en los que no pensemos igual.

Pero sí quiero prometerte algo: voy a intentar escucharte incluso cuando no sepa qué decir, hablar contigo cuando algo nos duela y cuidar lo que estamos construyendo.

Quiero que nunca sientas que tienes que enfrentar sola las cosas que podamos resolver juntos.

No quiero ser alguien que solamente te prometa un futuro bonito; quiero ser alguien que trabaje contigo para construirlo.

Y, sobre todo, quiero seguir eligiéndote, incluso en esos días en los que amar también signifique tener paciencia.

Alex ❤️`
},
    {
    title: "Quisiera despertar contigo",
    icon: "☀️",
    message: `Mi Danahi:

Hay mañanas en las que me gustaría que lo primero que viera al despertar fueras tú.

Prepararte algo rico, darte un beso con sueño y preguntarte cómo descansaste. Quizás quedarnos unos minutos más abrazados, sin preocuparnos por nada.

No sé cómo serán todas nuestras mañanas en el futuro, pero sí sé que me hace ilusión imaginarte en ellas.

Quiero compartir contigo los días especiales, pero también esos días comunes que, cuando estamos juntos, se vuelven especiales.

Porque no necesito que cada día sea extraordinario. Me basta con tenerte cerca.

Alex ❤️`
},
    {
    title: "Mi pequeño universo",
    icon: "🌻",
    message: `Danahi:

A veces pienso en todas las pequeñas cosas que me hacen pensar en ti.

Una canción de Morat, un girasol, una Coca-Cola, una sonrisa o cualquier detalle bonito que quisiera compartir contigo.

Sin darte cuenta, has ido dejando pedacitos de ti en muchas partes de mis días.

Y me encanta que ahora existan tantas cosas que me recuerden a ti, porque hasta lo más sencillo puede sacarme una sonrisa cuando tiene algo que ver contigo.

No sé si te lo digo lo suficiente, pero me encanta tenerte en mi mundo.

Alex ❤️`
},
    {
    title: "Lo que veo en ti",
    icon: "✨",
    message: `Mi Danahi:

Admiro mucho más de ti de lo que quizás imaginas.

Admiro tu manera de salir adelante, tus ganas de cumplir tus metas y esa capacidad que tienes de seguir construyendo tu camino.

Me gusta verte crecer, verte conseguir lo que te propones y saber que tengo la oportunidad de acompañarte en una parte de tu vida.

Nunca quiero que dejes de perseguir tus sueños por estar conmigo. Al contrario, quiero ser quien te anime, te apoye y celebre cada logro como si también fuera mío.

Estoy orgulloso de ti, mi amor. Y espero que nunca olvides lo valiosa que eres.

Alex ❤️`
},
    {
    title: "Gracias por llegar a mi vida",
    icon: "💗",
    message: `Mi Danahi:

Gracias por llegar a mi vida de esa manera tan inesperada.

Gracias por cada conversación, cada risa, cada abrazo, cada beso y hasta por esas pequeñas ocurrencias que terminan convirtiéndose en recuerdos que guardo con cariño.

Gracias por permitirme conocerte, por compartir conmigo tus días y por dejarme formar parte de tu historia.

No sé qué hice para coincidir contigo entre tantas personas, pero me alegra muchísimo que aquel match nos haya traído hasta aquí.

Si hay algo que quiero que sepas hoy, es que tu presencia hace más bonita mi vida.

Gracias por ser tú.

Alex ❤️`
},
    {
    title: "Todo lo que sueño contigo",
    icon: "🏡",
    message: `Mi Danahi:

Cuando pienso en el futuro, hay muchas cosas que me gustaría conseguir, lugares que quisiera conocer y sueños que quisiera cumplir.

Pero entre todos esos planes, hay algo que me hace especial ilusión: compartirlos contigo.

Me imagino construyendo una vida a nuestro ritmo, apoyándonos en nuestros estudios, en nuestros trabajos y en cada meta que tengamos.

Quiero celebrar tus logros, contarte los míos, hacer planes, equivocarnos, aprender y volver a intentarlo.

No sé exactamente qué nos espera, pero sí sé que me gustaría descubrirlo de tu mano.

No quiero solamente imaginar un futuro contigo. Quiero construirlo contigo, día a día.

Alex ❤️`
},
    {
        title: "Cinco meses eligiéndote",
        icon: "💍",
        special: true,
        message: "Hoy cumplimos cinco meses juntos, Danahi.\n\nCinco meses desde que comenzamos a construir este nosotros. Desde aquel match, aquel primer mensaje y todos los momentos que nos trajeron hasta aquí.\n\nNo quiero contar solamente los días que llevamos juntos. Quiero pensar en todos los que todavía nos esperan.\n\nGracias por ser mi compañera, mi alegría y una parte tan bonita de mi vida.\n\nTe volvería a elegir. Hoy, mañana y en todos los diciembres que nos queden por vivir.\n\nFelices cinco meses, mi amor. ❤️"
    },
    {
    title: "Si pudiera abrazarte ahora",
    icon: "🫂",
    message: `Mi Danahi:

Si pudiera pedir algo en este momento, sería tenerte cerquita.

Abrazarte sin apuro, rodearte con mis brazos y quedarme así un ratito, como si el mundo pudiera esperar.

A veces un abrazo dice mucho más que cualquier mensaje. Por eso quiero que sepas que, cuando te abrazo, también quiero transmitirte tranquilidad, cariño y esa sensación de que conmigo puedes ser tú misma.

Ojalá nunca te falten mis abrazos cuando los necesites.

Y cuando no pueda estar ahí, recuerda que hay alguien que piensa en ti y que siempre encuentra un motivo para extrañarte.

Alex ❤️`
},
    {
    title: "Mi lugar favorito eres tú",
    icon: "🏡",
    message: `Mi Danahi:

He descubierto que mi lugar favorito no siempre tiene una dirección.

A veces es una conversación contigo, otras veces es caminar a tu lado, compartir algo rico o simplemente mirarte mientras me cuentas cualquier cosa.

No importa demasiado dónde estemos; hay algo en tu compañía que hace que todo se sienta diferente.

Quiero conocer muchos lugares contigo, tomar fotografías, vivir aventuras y guardar recuerdos.

Pero, si tengo que elegir dónde quisiera estar, muchas veces la respuesta será sencilla: donde estés tú.

Porque mi lugar favorito no es un sitio. Es compartir la vida contigo.

Alex ❤️`
},
    {
    title: "Lo que deseo para ti",
    icon: "🌟",
    message: `Mi Danahi:

Hoy quiero desearte muchas cosas bonitas.

Que nunca te falten motivos para sonreír, que tus esfuerzos den frutos, que tengas fuerzas para superar los días complicados y que nunca dudes de todo lo que eres capaz de conseguir.

Deseo que cumplas cada uno de tus sueños, incluso esos que todavía no me has contado.

Quiero verte feliz, segura de ti misma y orgullosa de la mujer en la que te estás convirtiendo.

Y si la vida me permite acompañarte en ese camino, quiero estar ahí para aplaudir tus victorias, sostener tu mano en los días difíciles y recordarte lo maravillosa que eres.

Te deseo un mundo bonito, mi amor. Y ojalá pueda compartir muchos capítulos de él contigo.

Alex ❤️`
},
    {
    title: "Todavía tenemos tantas citas",
    icon: "🎟️",
    message: `Mi Danahi:

Quiero invitarte a muchas citas más.

A comer algo rico, a caminar sin rumbo, a conocer lugares nuevos, a ver una película, a compartir un postre y a reírnos por cualquier tontería.

También quiero esas citas sencillas que no necesitan mucho dinero ni grandes planes: una tarde juntos, una charla larga o simplemente estar cerquita.

Y quiero que nunca dejemos de tener ganas de conquistarnos, de sorprendernos y de buscar momentos para nosotros.

Nuestra primera cita no tiene que ser la más bonita de todas. Me gustaría que cada nueva cita nos diera una razón más para sonreír.

Todavía nos quedan muchísimas historias por vivir.

Alex ❤️`
},
    {
    title: "Mañana celebramos tu vida",
    icon: "🎂",
    message: `Mi Danahi:

Mañana es un día muy especial porque el mundo celebra que existes.

Y yo no quería dejar pasar este momento sin decirte cuánto me alegra que hayas llegado a mi vida.

Espero que mañana sonrías muchísimo, que recibas abrazos sinceros, que te sientas querida y que recuerdes lo increíble que eres.

Quiero que este nuevo año de vida te traiga oportunidades, aprendizajes, sueños cumplidos y muchísima felicidad.

Ojalá pueda seguir acompañándote en muchos cumpleaños más, viendo cómo creces, cómo alcanzas tus metas y cómo te conviertes cada día en esa mujer que tanto admiro.

Mañana es tu día, mi amor. Y para mí, siempre será bonito celebrar que estás aquí.

Alex ❤️`
},
    {
        title: "Feliz cumpleaños, Danahi",
        icon: "🎂",
        special: true,
        message: "¡FELICES 24 AÑOS, MI AMOR! ❤️\n\nHoy nació una persona que, sin saberlo, algún día iba a cambiar también la vida de alguien más.\n\nMe siento afortunado de conocerte, de admirarte y de acompañarte en esta etapa tan bonita.\n\nDeseo que este nuevo año esté lleno de oportunidades, sueños cumplidos, salud, tranquilidad y muchísima felicidad.\n\nNunca dejes de ser esa mujer increíble que eres.\n\nY ojalá me permitas acompañarte en muchos cumpleaños más.\n\nTe amo, Danahi. Feliz cumpleaños. 🎂"
    },
    {
    title: "Una de mis razones para sonreír",
    icon: "😊",
    message: `Mi Danahi:

¿Sabes algo? Muchas veces me descubro sonriendo por cosas que tienen que ver contigo.

A veces recuerdo alguna conversación, una ocurrencia tuya, tu forma de reír o simplemente algo bonito que vivimos juntos.

Y ahí estás, apareciendo en mis pensamientos incluso cuando estoy ocupado haciendo cualquier otra cosa.

No necesitas hacer algo extraordinario para alegrarme el día. A veces basta con un mensaje tuyo o con saber que estás bien.

Quizás nunca te des cuenta de cuántas veces consigues sacarme una sonrisa sin siquiera intentarlo.

Pero hoy quiero que lo sepas: eres una de mis alegrías favoritas.

Alex ❤️`
},
    {
    title: "Un sueño que quiero vivir",
    icon: "🌙",
    message: `Mi Danahi:

Hay sueños que uno guarda en silencio porque todavía no sabe cuándo podrán hacerse realidad.

Yo tengo varios, y muchos de ellos tienen algo en común: me gustaría vivirlos contigo.

Quiero que algún día miremos hacia atrás y recordemos todo lo que nos costó llegar hasta donde estamos.

Quiero que tengamos nuestras propias historias, nuestras pequeñas tradiciones, nuestros lugares favoritos y miles de anécdotas que solo nosotros entendamos.

No sueño con una vida perfecta. Sueño con una vida en la que podamos apoyarnos, crecer juntos y seguir encontrando motivos para elegirnos.

Y si algún día cumplimos todo eso, espero que todavía nos miremos con la misma ilusión de ahora.

Alex ❤️`
},
    {
    title: "Siempre en el mismo equipo",
    icon: "🤝",
    message: `Mi Danahi:

Quiero que sepas que no te veo como alguien con quien competir, sino como alguien con quien quiero construir.

Quiero celebrar tus victorias sin sentir que opacan las mías, apoyarte cuando tengas dudas y recordar que tus sueños también merecen espacio.

No siempre vamos a pensar igual, y está bien. Lo importante será aprender a escucharnos, respetarnos y encontrar juntos la manera de seguir adelante.

Quiero que seamos compañeros, que podamos contarnos las cosas sin miedo y que nunca olvidemos que estamos del mismo lado.

No se trata de ganar discusiones, mi amor. Se trata de cuidar lo nuestro.

Tú y yo, aprendiendo a ser un buen equipo.

Alex ❤️`
},
    {
    title: "Un secreto que quiero contarte",
    icon: "🤫",
    message: `Mi Danahi:

Te voy a contar un secreto, aunque quizás ya lo sospeches.

A veces me quedo pensando en lo bonito que es tenerte en mi vida y me cuesta creer que una coincidencia tan pequeña haya terminado significando tanto para mí.

Me gusta presumirte, hablar de ti, guardar tus detalles y encontrar cualquier excusa para hacerte saber cuánto te quiero.

Y hay algo más: todavía me pongo feliz cuando sé que voy a verte, todavía me emociono con tus mensajes y todavía tengo muchas ganas de seguir enamorándote.

Ese es mi secreto: después de todo este tiempo, sigo sintiendo esa ilusión de cuando todo comenzaba.

Y espero que nunca se me quite.

Alex ❤️`
},
    {
    title: "Mi deseo antes de Navidad",
    icon: "🎄",
    message: `Mi Danahi:

Ya casi llega Navidad, y mientras todos piensan en regalos, luces y celebraciones, yo pienso en lo afortunado que soy por tenerte.

Este año me regaló muchas cosas, pero una de las más bonitas fue encontrarte.

No necesito que todo sea perfecto para sentirme feliz. Me basta con compartir momentos contigo, seguir conociéndote y crear recuerdos que algún día podamos recordar con una sonrisa.

Mi deseo antes de Navidad es que nunca nos falten motivos para abrazarnos, paciencia para comprendernos y ganas de seguir construyendo algo bonito.

Y ojalá esta sea una de muchas Navidades en las que podamos decir: qué bonito fue compartir otro año juntos.

Te quiero, mi Danahi.

Alex ❤️`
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
    if (day === 3) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia3.jpeg"
                alt="Un recuerdo de Danahi"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Esta foto de nosotros está entre mis favoritas. ❤️
                La guardo con muchísimo cariño porque cada vez que la miro
                recuerdo lo bonito que es tenerte a mi lado.
                No sé si ese día te diste cuenta, pero yo estaba guardando
                otro momento que algún día volvería a mirar con una sonrisa.
                Me encanta tener recuerdos contigo, mi amor.
            </p>

            <p>🎵 Una canción para ti, mi Danahi</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/U28pYrR8TI0"
                title="Me Tiene Mal - Paulo Londra"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/watch?v=U28pYrR8TI0"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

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
    
if (day === 5) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia5.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Esta también es una de esas fotografías que guardaría
                mil veces en mis favoritas. ❤️
                Porque no solamente veo una imagen de nosotros,
                veo un recuerdo que me hace pensar en lo afortunado
                que soy de compartir tantos momentos contigo.
                Me gusta mirar atrás y descubrir que, entre tantas
                cosas de la vida, tengo la suerte de tenerte a ti.
                Ojalá nos queden muchísimas fotografías más por guardar,
                mi Danahi.
            </p>

            <p>🎵 Esta canción me hace pensar en ti ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/yTwzhCKMA7k"
                title="Con las ganas - Zahara"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/watch?v=yTwzhCKMA7k"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 6) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia6.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Esta fotografía me recuerda que lo nuestro es algo
                que quiero cuidar y defender todos los días. ❤️
                No necesito que todo el mundo entienda lo que siento
                por ti, porque soy yo quien tiene la suerte de vivirlo.
                Si algo tengo claro, es que quiero seguir eligiéndote,
                caminar a tu lado y construir algo bonito contigo.
                Que hablen lo que quieran, mi amor;
                yo sé lo que significas para mí.
            </p>

            <p>🎵 Una canción para nosotros ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/6geljA2OZSY"
                title="Que Se Mueran - Romeo Santos"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/watch?v=6geljA2OZSY"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 7) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia7.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                A veces pienso en lo curioso que fue encontrarte.
                Entre tantas personas, tantos días y tantas casualidades,
                terminaste convirtiéndote en alguien tan importante
                para mí. ❤️
                Esta fotografía guarda un pedacito de esa magia
                que siento cuando estoy contigo.
                No sé cómo explicarlo, pero desde que llegaste
                hay cosas que simplemente se sienten diferentes.
                Y si pudiera volver a vivir todos esos momentos,
                volvería a elegir encontrarte, mi Danahi.
            </p>

            <p>🎵 Porque contigo hay algo mágico ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/_oELcBpH1gg"
                title="Algo Mágico - Rauw Alejandro"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/watch?v=_oELcBpH1gg"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 8) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia8.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                ¿Sabes qué es lo que más me gusta de esta fotografía?
                Que en ella estás tú, y eso ya es suficiente para que
                sea especial para mí. ❤️
                Me encanta tu forma de ser, tus gestos, tu sonrisa
                y hasta esas pequeñas cosas que quizás tú no notas,
                pero que yo adoro.
                No sé si alguna vez lograré explicarte lo encantadora
                que eres para mí, pero quiero pasar muchísimo tiempo
                demostrándotelo.
                Me tienes enamorado, mi Danahi.
            </p>

            <p>🎵 Una canción para mi chica encantadora ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Encantadora Remix - Yandel"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Yandel+Encantadora+Remix+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 9) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia9.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                No voy a mentirte, mi amor: a veces me descubro
                pensando en ti sin siquiera darme cuenta. ❤️
                En lo que estarás haciendo, en cómo estará tu día,
                en cuándo volveré a verte o en qué ocurrencia
                tendremos la próxima vez.
                Me encanta tenerte presente incluso cuando no estás
                conmigo. Esta fotografía es otro de esos recuerdos
                que miro y que me hacen extrañarte un poquito más.
                Creo que ya te diste cuenta de lo mucho que me encantas,
                mi Danahi.
            </p>

            <p>🎵 Una canción que me recuerda cuánto me encantas ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Obsesionado - Farruko"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Farruko+Obsesionado+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 10) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia10.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Si supieras todas las veces que miro una fotografía
                nuestra y sonrío sin darme cuenta... ❤️
                Si supieras cuánto me gusta recordar cada salida,
                cada abrazo, cada beso y cada instante a tu lado.
                Quizás no siempre encuentro las palabras exactas
                para explicarte lo importante que eres para mí,
                pero quiero que nunca dudes de algo:
                me haces muy feliz y me encanta compartir mi vida contigo.
                Ojalá pudiera mostrarte por un instante todo lo bonito
                que siento cuando pienso en nosotros.
                Te quiero muchísimo, mi Danahi.
            </p>

            <p>🎵 Hay tantas cosas que quisiera que supieras ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Si Supieras - Wisin y Yandel ft. Daddy Yankee"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Wisin+Yandel+Daddy+Yankee+Si+Supieras"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 11) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia11.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Parece que fue hace poquito cuando comenzamos
                a compartir nuestros primeros momentos, y mira
                todo lo bonito que hemos ido construyendo. ❤️
                A veces quisiera regresar a algunos de esos días,
                no para cambiar nada, sino para volver a sentir
                la emoción de tenerte cerquita, de descubrirte
                y de enamorarme un poquito más de ti.
                Qué bonito es mirar esta fotografía y saber
                que ahora tenemos tantos recuerdos que son nuestros.
                Y qué bonito sería seguir creando muchos más contigo.
                Te elegiría una y mil veces, mi Danahi.
            </p>

            <p>🎵 Para recordar lo bonito que comenzó todo ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Hace Mucho Tiempo - Arcángel"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Arcangel+Hace+Mucho+Tiempo+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 12) {
    modalExtra.innerHTML = `
        <div class="anniversary-special">
            <h2>🌷 Cinco meses de nosotros 🌷</h2>

            <p>
                Cinco meses desde que aquella casualidad
                comenzó a convertirse en mi historia favorita.
            </p>

            <div style="
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
                margin: 20px 0;
            ">
                <img src="dia12-1.jpg"
                     alt="Un recuerdo juntos"
                     style="width:100%; border-radius:15px;">

                <img src="dia12-2.jpg"
                     alt="Otro recuerdo juntos"
                     style="width:100%; border-radius:15px;">

                <img src="dia12-3.jpg"
                     alt="Un momento especial"
                     style="width:100%; border-radius:15px; grid-column: span 2;">
            </div>

            <p style="font-style: italic;">
                Y si pudiera volver al principio,
                volvería a elegir aquel match que me llevó hasta ti.
            </p>

            <p>Felices cinco meses, mi Danahi. ❤️</p>

            <div class="music-player">
                <p>🎵 Nuestra canción para estos cinco meses</p>

                <iframe
                    src="https://www.youtube-nocookie.com/embed/o1LulB1uFOA"
                    title="Mi Vida Entera - Morat"
                    width="100%"
                    height="220"
                    style="border:0; border-radius:15px;"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
                </iframe>

                <a href="https://www.youtube.com/watch?v=o1LulB1uFOA"
                   target="_blank"
                   rel="noopener noreferrer">
                    Escuchar en YouTube ❤️
                </a>
            </div>
    `;
    }
    
if (day === 13) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia13.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                No sé si existe una manera perfecta de encontrar
                a la persona correcta, pero sí sé que desde que
                llegaste a mi vida muchas cosas comenzaron a tener
                un sentido diferente. ❤️
                Me gusta lo que somos, lo que compartimos y hasta
                esas pequeñas locuras que solamente nosotros entendemos.
                No necesito que seamos perfectos, solamente quiero
                que sigamos aprendiendo, creciendo y eligiéndonos.
                Porque si algo tengo claro, es que quiero seguir
                construyendo esta historia contigo, mi Danahi.
            </p>

            <p>🎵 Porque contigo todo se siente más bonito ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="La Correcta - Morat"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Morat+La+Correcta+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 14) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia14.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Creo que nunca voy a cansarme de tenerte cerca,
                de buscar tu mano, de abrazarte un poquito más
                y de encontrar cualquier excusa para darte un beso. ❤️
                Hay algo en ti que me encanta de una manera
                que no sé explicar. Me haces falta cuando no estás
                y me haces feliz con cosas tan sencillas como
                una mirada o una sonrisa.
                Esta fotografía es otro pedacito de todo eso
                que siento por ti.
                Y si de algo quiero tener siempre una buena dosis,
                es de tus abrazos, mi Danahi.
            </p>

            <p>🎵 Una dosis de amor para ti ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Sobredosis - Romeo Santos ft. Ozuna"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Romeo+Santos+Ozuna+Sobredosis+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 15) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia15.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Me gusta pensar que esta historia es de los dos.
                Que cada recuerdo que guardamos, cada abrazo,
                cada risa y cada pequeño momento forma parte
                de algo que estamos construyendo juntos. ❤️
                No quiero que lo nuestro sea solamente bonito
                en las fotografías; quiero que también lo sea
                en los días difíciles, en las conversaciones
                largas y en todos esos planes que todavía
                nos quedan por cumplir.
                Porque no se trata de tener una historia perfecta,
                sino de tener una historia nuestra.
                Y yo quiero seguir escribiéndola contigo, Danahi.
            </p>

            <p>🎵 Porque esta historia es de dos ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Amor de Dos - Karol G y Nicky Jam"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Karol+G+Nicky+Jam+Amor+de+Dos"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 16) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia16.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                A veces siento que decirte "te amo" se queda
                pequeño para explicar todo lo que significas
                para mí. ❤️
                Te amo en los días bonitos y también en esos
                en los que las cosas no salen como esperamos.
                Te amo cuando estamos juntos, cuando te extraño
                y cuando simplemente me descubro sonriendo
                al recordar algo que vivimos.
                Quiero que nunca te falten motivos para sentirte
                querida, valorada y acompañada.
                Y quiero seguir demostrándote, con palabras
                y sobre todo con hechos, cuánto te amo,
                mi Danahi.
            </p>

            <p>🎵 Tres palabras que siempre quiero decirte: te amo ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Te Amo - Piso 21 y Paulo Londra"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Piso+21+Paulo+Londra+Te+Amo"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 17) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia17.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Nunca imaginé que aquel match terminaría
                convirtiéndose en una de las partes más bonitas
                de mi vida. ❤️
                No imaginé que un mensaje pudiera llevarme
                a tantas sonrisas, tantos abrazos y tantos
                recuerdos que hoy guardo con muchísimo cariño.
                Si alguien me hubiera contado todo lo que
                viviríamos, quizás no lo habría creído.
                Pero aquí estamos, creando nuestra propia historia,
                y si pudiera volver al principio, volvería
                a responderte, volvería a buscarte
                y volvería a elegirte.
                Qué suerte la mía haberte encontrado, Danahi.
            </p>

            <p>🎵 Para esa casualidad que cambió tantas cosas ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Nunca Imaginé - Maycol Riddim y Ryan Castro"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Maycol+Riddim+Ryan+Castro+Nunca+Imagine"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

    if (day === 18) {
    modalExtra.innerHTML = `
        <div class="birthday-special">

            <h2>🎂 ¡Felices 24, mi Danahi! ❤️</h2>

            <p>
                Hoy no solamente celebro tu cumpleaños.
                Celebro que existas, que seas tú y que
                la vida me haya permitido conocerte.
            </p>

            <div style="
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
                margin: 20px 0;
            ">
                <img src="dia18-1.jpg"
                     alt="Danahi"
                     style="width:100%; border-radius:15px;">

                <img src="dia18-2.jpg"
                     alt="Danahi con sus girasoles"
                     style="width:100%; border-radius:15px;">

                <img src="dia18-3.jpg"
                     alt="Un recuerdo juntos"
                     style="width:100%; border-radius:15px; grid-column: span 2;">
            </div>

            <h3>24 razones para celebrar tu vida 🌷</h3>

            <p>
                1. Tu sonrisa.<br>
                2. Tu manera de reír.<br>
                3. Tu mirada.<br>
                4. Tu forma de ser.<br>
                5. Tu ternura.<br>
                6. Tu inteligencia.<br>
                7. Tus sueños.<br>
                8. Tu valentía.<br>
                9. Tu esfuerzo.<br>
                10. Tu corazón.<br>
                11. Tu espontaneidad.<br>
                12. Tus ocurrencias.<br>
                13. Tu manera de hablar.<br>
                14. Tu paciencia.<br>
                15. Tu fortaleza.<br>
                16. Tu dulzura.<br>
                17. Tu autenticidad.<br>
                18. Tus ganas de crecer.<br>
                19. Tu compañía.<br>
                20. Tus abrazos.<br>
                21. Tus besos.<br>
                22. Tu forma de querer.<br>
                23. Todo lo que todavía quiero descubrir de ti.<br>
                24. Simplemente, porque eres tú.
            </p>

            <p style="font-style: italic;">
                Nunca olvides lo valiosa que eres,
                mi niña bonita.
            </p>

            <h3>Feliz cumpleaños, mi amor. ❤️</h3>

            <p>
                Que tus 24 años estén llenos de sueños cumplidos,
                aventuras y motivos para sonreír.
            </p>

            <p>Con muchísimo amor, Alex. ❤️</p>
            <div class="music-player">
    <p>🎵 Una canción para ti, Danahi</p>

    <iframe
        src="https://www.youtube-nocookie.com/embed/szeA9tvItJY"
        title="Cuando Nadie Ve - Morat"
        width="100%"
        height="220"
        style="border:0; border-radius:15px;"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen>
    </iframe>

    <a href="https://www.youtube.com/watch?v=szeA9tvItJY"
       target="_blank"
       rel="noopener noreferrer">
        Escuchar en YouTube ❤️
    </a>
</div>

        </div>
    `;
}

if (day === 19) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia19.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Si alguien me preguntara cuál es una de las cosas
                más bonitas que me ha regalado la vida,
                seguramente hablaría de ti. ❤️
                De tu manera de mirarme, de tu sonrisa,
                de cómo puedes hacer especial hasta el día
                más sencillo y de todos esos detalles tuyos
                que me enamoran sin que te des cuenta.
                No eres solamente alguien con quien comparto
                fotografías bonitas; eres la persona con quien
                quiero seguir viviendo esos momentos.
                Y entre tantas cosas hermosas que existen,
                qué suerte haber encontrado algo tan bonito
                en ti, mi Danahi.
            </p>

            <p>🎵 Para la cosa más bonita de mi vida ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="La cosa más bella - Eros Ramazzotti"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Eros+Ramazzotti+La+Cosa+Mas+Bella+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 20) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia20.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                No sé si te he contado suficientes veces lo bien
                que me hace tenerte en mi vida. ❤️
                Desde que llegaste, hasta los días más normales
                tienen algo especial.
                Me haces sonreír con un mensaje, me alegras
                con una llamada y me haces feliz con esos pequeños
                momentos que compartimos.
                No quiero que pienses que todo lo bonito que siento
                por ti se queda solamente en palabras.
                Quiero demostrarte cada día que tu presencia
                es uno de los regalos más lindos que tengo.
                Gracias por hacerme tanto bien, mi Danahi.
            </p>

            <p>🎵 Porque tu amor me hace tanto bien ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Tu amor me hace tanto bien - Alejandro Fernández"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Alejandro+Fernandez+Tu+Amor+Me+Hace+Tanto+Bien"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 21) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia21.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Lo bonito de todo esto es que no siento que me
                haya enamorado de ti una sola vez.
                Siento que lo hago una y otra vez, en cada abrazo,
                en cada beso, en cada conversación y en cada
                pequeño detalle que descubro de ti. ❤️
                A veces te miro y pienso en lo afortunado que soy
                de tenerte a mi lado.
                Y aunque ya conozco muchas de tus sonrisas,
                todavía consigues hacer que me enamore un poquito más.
                No quiero acostumbrarme a lo maravilloso que es
                tenerte en mi vida.
                Quiero seguir enamorándome de ti, mi Danahi.
            </p>

            <p>🎵 Y yo sigo enamorándome de ti ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Me Estoy Enamorando - La Mafia"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=La+Mafia+Me+Estoy+Enamorando"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 22) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia22.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Si tuviera que volver a elegir a alguien para
                compartir mis días, mis sueños y mis momentos
                más bonitos, volvería a elegirte a ti. ❤️
                Porque eres tú quien consigue sacarme una sonrisa
                con un simple mensaje, quien hace que extrañe
                un abrazo y quien convierte los pequeños momentos
                en recuerdos que quiero guardar para siempre.
                No sé qué nos tiene preparado la vida,
                pero sí sé con quién quiero descubrirlo.
                Contigo, mi Danahi. Siempre quiero que seas tú.
            </p>

            <p>🎵 Porque entre tantas personas, eres tú ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Tú - Noelia"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Noelia+Tu+video+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}

if (day === 23) {
    modalExtra.innerHTML = `
        <div class="music-player">

            <img
                src="dia23.jpeg"
                alt="Un recuerdo de nosotros"
                style="width:100%; max-width:380px; display:block; margin:20px auto; border-radius:15px;"
            >

            <p>
                Hay canciones que dejan de ser solamente canciones
                cuando comienzan a formar parte de nuestra historia.
                Y esta siempre me llevará a aquel momento en el que
                te pedí que fueras mi novia. ❤️

                Desde entonces hemos compartido tantas cosas,
                tantos abrazos, tantas risas y tantos recuerdos.
                Pero si hay algo que quiero que sepas es que
                no quiero solamente quererte en los momentos bonitos.
                Quiero aprender a quererte cada día mejor,
                acompañarte en tus sueños, celebrar tus logros
                y construir contigo todo eso que todavía imaginamos.

                Porque querernos no es solamente sentir bonito,
                también es elegirnos, cuidarnos y crecer juntos.

                Y yo quiero seguir queriéndote, mi Danahi.
                Hoy, mañana y en todos los días que nos esperan.

                Alex ❤️
            </p>

            <p>🎵 Una canción que siempre será parte de nosotros ❤️</p>

            <iframe
                src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="Querer querernos - Canserbero"
                width="100%"
                height="220"
                style="border:0; border-radius:15px;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

            <a
                href="https://www.youtube.com/results?search_query=Canserbero+Querer+Querernos+oficial"
                target="_blank"
                rel="noopener noreferrer">
                Escuchar en YouTube ❤️
            </a>

        </div>
    `;
}
    
if (day === 24) {
    modalExtra.innerHTML = `
        <div class="birthday-special">

            <h2>🎄 Para ti, mi Danahi ❤️</h2>

            <p>
                Y llegamos al último día de este pequeño calendario.
                Pero antes de despedirnos de diciembre,
                quiero recordarte algo...
            </p>

            <img
                src="dia24.jpg"
                alt="Nuestra primera fotografía juntos"
                style="
                    width: 100%;
                    max-width: 380px;
                    display: block;
                    margin: 22px auto;
                    border-radius: 18px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.18);
                "
            >

            <p style="font-style: italic;">
                Esta fue nuestra primera foto.
                Quizás en ese momento no imaginábamos
                todo lo que vendría después.
            </p>

            <h3>Mi última sorpresa para ti 💌</h3>

            <p>
                Mi amor:
            </p>

            <p>
                Durante estos 24 días intenté regalarte un pedacito
                de todo lo que siento por ti. Te dejé recuerdos,
                canciones, palabras y pequeñas promesas.
            </p>

            <p>
                Y si algo quiero que te lleves de todo esto,
                es que no necesito que cada día sea perfecto
                para seguir eligiéndote. Quiero estar contigo
                en los días bonitos, en los difíciles,
                en los planes que salgan bien y en los que
                tengamos que volver a intentar.
            </p>

            <p>
                Quiero seguir creando fotografías contigo,
                acumulando historias, conociendo lugares,
                cumpliendo sueños y descubriendo todas esas
                pequeñas cosas que todavía nos esperan.
            </p>

            <p>
                Gracias por llegar a mi vida y hacer que
                tantas cosas tengan un significado diferente.
                Ojalá esta sea solamente una de las muchas
                Navidades que podamos compartir.
            </p>

            <h2>Te elijo hoy, mañana y en todos los días que vienen. ❤️</h2>

            <p>
                Feliz Navidad, mi Danahi.
            </p>

            <p style="font-weight: bold;">
                Con todo mi amor,<br>
                Alex ❤️
            </p>

            <p style="font-size: 28px; margin-top: 25px;">
                🎄✨❤️
            </p>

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

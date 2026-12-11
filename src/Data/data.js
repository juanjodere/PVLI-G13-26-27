import item from "../objects/item.js";

export const dialogs = {
    error:{
        choice: false,
        name: "System",
        text: ["[No tienes el objeto necesario]"],
        nextNode: [null],
        action: () => { }
    },
    //Dialgos NPC tienda comprar
    StoreExit:{
        choice: true,
        name: "npcWorker",
        text: ["A: Irse     B:Irse con aura"],
        nextNode: [null],
        action: () => { 
            return 6767;
        }
    },
    StoreNpc0:{
        choice: false,
        name: "System",
        text: ["Ten mucho cuidado en shibuya,","Sobretodo si eres nuevo por aquí","Hay muchos robos"],
        nextNode: ["StoreExit"],
        action: () => { }
    },
    StoreNpc1:{
         choice: false,
        name: "System",
        text: ["Te recomiendo que tras visitar el cruce de shibuya, vayas al 'Callejón de TekeTeke' ","¡DA MUCHO MIEDO!"],
        nextNode: ["StoreExit"],
        action: () => { }
    },
       StoreNpc2:{
         choice: false,
        name: "System",
        text: ["Si tras jugar muchos videojuegos en el arcade te da sed, ve a la tienda de conveniencia","¡Seguro que encuentras algo para refrescarte!"],
        nextNode: ["StoreExit"],
        action: () => { }
    },
       StoreNpc3:{
         choice: false,
        name: "System",
        text: ["UFFF a estas horas cualquiera tiene muchísima hambre","Ojalá poder coger comida en la tienda de conveniencia y luego viciarme en el arcade"],
        nextNode: ["StoreExit"],
        action: () => { }
    },

    'continue?':{
        choice: true,
        name:"System",
        text: ["Ya has reunido el suficiente aura para ir con kojima","Pero,¿será suficiente para impresionarle?","Si decides continuar y encontrarte con kojima no podrás volver",
            "¿Deseas continuar?","A:SI      B:NO"
        ],
        nextNode: [null],
        action: (option) => {
            if(option){
                return 67;
            }
            else
            return 0;
         }
    },
    //Dialogos shibuya //DONE
    shibuyaDial01: {
        choice: false,
        name: "Jugador",
        text: ["Madre mía", "Sí que hay ambiente en Shibuya"],
        nextNode: [null],
        action: () => { }
    },
    shibuyaDial03mision: {
        choice: false,
        name: "Jugador",
        text: ["[Te quitaron la cartera]", "¡OYE A DONDE VAS!", "Anda se le ha caido algo", "[Encontraste 'Job Aplication']"],
        nextNode: ["shibuyaDial01"],
        action: (option) => { }
    },
    shibuyaDial02mision:{
        choice: true,
        name: "npcThief",
        text: ["A:Dar    B:Negarse"],
        nextNode: ["shibuyaDial03mision","error"],
        action: (option,inventory,misionCondition) => {
            //Quitar Cartera
            //Añadir Job Aplication
            if(inventory.haveObject(objects["wallet"])){
                inventory.removeObject(objects["wallet"]);
                inventory.addObject(objects["jobAplication"]);
                misionCondition[0] = true;
                return 0;
            }
            else
            {
                return 1;
            }            
        }
    },
    shibuyaDial01mision: {
        //PONER ERROR DE OBJETO NULO
        choice: false,
        name: "npcThief",
        text: ["Booohoo", "TURBO PAPEADO", "Dame la cartera anda"],
        nextNode: ["shibuyaDial02mision"],
        action: (option)=> {}
    },

    //Dialogos Callejón //DONE
    alleyDial01: {
        choice: false,
        name: "npcTrakatra",
        text: ["♫♫♫ ♫♫♫♫ ♫♫♫", "♫ Trakanavidad ♫", "♫ Trakanavidad ~♫", "♫♫♫ ♫♫♫♫ ♫♫♫"],
        nextNode: [null],
        action: (option) => { }
    },
    alleyDial09mision: {
        choice: false,
        name: "npcTrakatra",
        text: ["[Diste 'Taca Taca' a Trakatrá]",
            "Uhh qué cosa más rara pa' llevar encima",
            "Pero bueno cada quien con lo suyo",
            "Espero que a Teke Teke le vaya bien",
            "Toma esto por las molestias",
            "[Recibiste 'Trakatrá asalto al boyberry' para la ds]"],
        nextNode: [null],
        action: (option) => { }
    },
    alleyDial08mision: {
        choice: true,
        name: "npcTrakatra",
        text: ["A: Ofrecer TacaTaca    B: Menuda locura"],
        nextNode: [null, "alleyDial09mision","error"],
        action: (option,inventory) => {
            if (option) {
                if(inventory.haveObject(objects["tacataca"])){
                    inventory.removeObject(objects["tacataca"]);
                    inventory.addObject(objects["trakatra"]);
                    misionCondition[1] = true;
                    return 1;
                }
                //Quitar tacataca y dar ds
                else{
                    return 2;
                }
            }
            else {
                return 0;
            }
        }
    },
    alleyDial07mision: {
        //PONER ERROR DE OBJETO NULO
        choice: false,
        name: "npcTrakatra",
        text: ["¡SÍ,ESA!", "Coge y me dice que si necesito mis piernas", "Y yo en plan, po' si tía", "Aunque me sentí un poco mal por ella"],
        nextNode: ["alleyDial08mision"],
        action: (option) => { }
    },
    alleyDial06mision:{
        choice: true,
        name: "npcTrakatra",
        text: ["A: ¡¿TEKE TEKE?!    B: ¿QUE MIEDO, ME VOY!"],
        nextNode: [null, "alleyDial07mision"],
        action: (option) => {
            if (option) {
                return 1;
            }
            else {
                return 0;
            }
        }
    },
    alleyDial05mision: {
        choice: false,
        name: "npcTrakatra",
        text: ["Pues mira amor",
            "Yo es que había venido aquí a ver el nuevo boyberry de Shibuya",
            "Pero en la estación me encontré a una chica",
            "¡Sin la mitad inferior!"],
        nextNode: ["alleyDial06mision"],
        action: (option) => { }
    },
    alleyDial04mision: {
        choice: true,
        name: "npcTrakatra",
        text: ["A: Continua       B: No me interesa"],
        nextNode: [null, "alleyDial05mision"],
        action: (option) => {
            if (option) {
                return 1
            }
            else {
                return 0;
            }
        }
    },
    alleyDial03mision:{
        choice: false,
        name: "npcTrakatra",
        text: ["El mismísimo", "BUAH TIO TENGO UN PROBLEMÓN"],
        nextNode: ["alleyDial04mision"],
        action: (option) => { }
    },
    alleyDial02mision:{
        choice: false,
        name: "Jugador",
        text: ["Ostiaaa si es Trakatrá"],
        nextNode: ["alleyDial03mision"],
        action: (option) => { }
    },
    alleyDial01mision: {
        choice: false,
        name: "npcTrakatra",
        text: ["Holiwiiiis"],
        nextNode: ["alleyDial02mision"],
        action: (option) => { }
    },

    //Dialogos Arcade //Done
    arcadeDial01: {
        choice: false,
        name: "npcKFC",
        text: ["Buenas", "Bienvenido al arcade!!", "¿Has visto los memes de la cuenta de twitter de KFC_ES?", "Bueno, pollo pollo"],
        nextNode: [null],
        action: (option) => { }
    },
    arcadeDial07mision: {
        choice: false,
        name: "npcKFC",
        text: ["Pues mira, es tu día de suerte", "[Perdiste 'Caja vacia']", "[Recibiste 'Disco de pollo]", "¡Disfrutalo!"],
        nextNode: [null],
        action: (option) => { }
    },
    arcadeDial06mision: {
        choice: true,
        name: "npcKFC",
        text: ["A:Anda pues justo tengo aquí una caja vacía\nB:Qué chulo, bueno me voy que me cierran el estanco"],
        nextNode: [null, "arcadeDial07mision","error"],
        action: (option,inventory) => {
            if (option) {
                 if(inventory.haveObject(objects["cajaVacia"])){
                inventory.removeObject(objects["cajaVacia"]);
                inventory.addObject(objects["disco"]);
                misionCondition[2] = true;
                return 1;
                }
                //Quitar tacataca y dar ds
                else{
                return 2;
                }
            }
            else {
                return 0;
            }
        }
    },
    arcadeDial05mision: {
        choice: false,
        name: "npcKFC",
        text: ["¿Kojima?", "Buah, ese tío es un crack", "Es un fiel defensor del formato físico ",
            "De hecho le hicimos un post en nuestra cuenta de twitter",
            "En honor al formato físico, si traes una caja vacía de algún juego te damos un replacement disk de pollo",
            "Y queríamos que Kojima aceptase nuestro regalo, así que le etiquetamos en el post"
        ],
        nextNode: ["arcadeDial06mision"],
        action: (option) => { }
    },
    arcadeDial04mision: {
        choice: true,
        name: "npcKFC",
        text: ["A: Pues claro, SOY SUPER FAN DE KOJIMA\nB: Sí, me voy a jugar"],
        nextNode: [null, "arcadeDial05mision"],
        action: (option) => {
            if (option) {
                return 1;
            }
            else {
                return 0;
            }
        }       
    },
    arcadeDial03mision: {
        choice: false,
        name: "npcKFC",
        text: ["¡Esa es la actitud!", "Te gustan los videojuegos, ¿verdad?", "Si no por qué estarías aquí"],
        nextNode: ["arcadeDial04mision"],
        action: (option) => { }

    },
    arcadeDial02mision: {
        choice: true,
        name: "npcKFC",
        text: ["A: Sipirili :3      B: Noporolo UnU"],
        nextNode: [null, "arcadeDial03mision"],
        action: (option) => {
            if (option) {
                return 1;
            }
            else {
                return 0;
            }
        }
    },
    arcadeDial01mision: {
        choice: false,
        name: "npcKFC",
        text: ["Buenas Buenas", "¿Has venido a las batallas de aura?"],
        nextNode: ["arcadeDial02mision"],
        action: (option) => { }
    },

    //Dialogos SevenSixSeven
    sixSevenDial01: {
        choice: false,
        name: "npcWorker",
        text: ["Bienvenido a SevenSixSeven", "¿O era SixSevenEleven?", "ᵐᶦʳᵃ ᵘⁿᵃ ᵗᵒⁿᵗᵉʳᶦ́ᵃ ᵐᵃ́ˢ ʸ ᵈᵉʲᵒ ˡᵃ ᶜᵃʳʳᵉʳᵃ"],
        nextNode: [null],
        action: () => { }

    },
    sixSevenDial05mision: {
        choice: false,
        name: "npcWorker",
        text: ["Oh, muchas gracias", "toma esto en agradecimiento", "[Recibiste Sushi Kawaii]"],
        nextNode: [null],
        action: () => { }

    },
    sixSevenDial04mision: {
        choice: true,
        name: "npcWorker",
        text: ["A: [Ofrecer Café]\nB: Oh, bueno espero que puedas descansar"],
        nextNode: [null, "sixSevenDial05mision","error"],
        action: (option,inventory) => {
            if (option) {
                 if(inventory.haveObject(objects["cafe"])){
                inventory.removeObject(objects["cafe"]);
                inventory.addObject(objects["onigiri"]);
                misionCondition[3] = true;
                return 1;
                
                }
                //Quitar tacataca y dar ds
                else{
                return 2;
                }
            }
            else {
                return 0;
            }
        }
    },
    sixSevenDial03mision: {
        choice: false,
        name: "npcWorker",
        text: ["Si, estoy bastante cansado",
            "Aunque bueno, espero que mientras todos están distraidos con las batallas de aura, pueda descansar un poco"],
        nextNode: ["sixSevenDial04mision"],
        action: (option) => { }
    },
    sixSevenDial02mision: {
        choice: true,
        name: "npcWorker",
        text: ["A: Pareces cansado      b: Nada"],
        nextNode: [null, "sixSevenDial03mision"],
        action: (option) => {
            if (option) {
                return 1;
            }
            else {
                return 0;
            }
        }

    },
    sixSevenDial01mision: {
        choice: false,
        name: "npcWorker",
        text: ["Oh, hola", "¿necesitas algo?"],
        nextNode: ["sixSevenDial02mision"],
        action: () => { }

    },
}
export const misionCondition = {

    shibuyaMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Alley', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[false, false], [false], [false], [false, false]],
        index:0

    },
    alleyMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Alley', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[false, false], [true], [true], [false, false]],
        index:1

    },
    sixsevenMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Alley', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[true, true], [false], [false], [false, false]],
        index:3

    },
    arcadeMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Alley', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[true, true], [false], [false], [true, true]],
        index:2

    }
}
export const levels = {

    arcade01: {
        levelZone: 'Arcade',
        levelNumber: 0,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            'u','u','u','u','u',
            // 2s
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','d', // type1
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','u','',
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','d',
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','u','',
            // 25s
            'u.','','r.','d.','l.','u.','',
            'r','','l','','r.','','l.','','u','u','', // type2
            'u.','','r.','d.','l.','u.','',
            'r','','l','','r.','','l.','','u','u','',
            'u.','','r.','d.','l.','u.','',
            'r','','l','','r.','','l.','','u','u','',
            'u.','','r.','d.','l.','u.','',
            'r','','l','','r.','','l.','','u','u','',
            'd.','d.','d.','',
            // 48s
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','d',
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','u','',
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','d',
            '', 'r.', '', 'l.', '', 'r', 'l', '', 'u', 'd.', '','r','l', '', 'd.','u.','','u','u'
        ],
        music: "arcade1Song",
        aura: 30,
        money: 20,
        health: 10,
        background: 'battleBackgrArcade',
        bgScale: 0.2
    },

    arcade02: {
        levelZone: 'Arcade',
        levelNumber: 1,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            // intro
            '', '', 'u', '', '', 'd', '', '',
            'r', '', '', 'l', '', 'u', '', '',
            'd', '', 'r.', '', '', 'l.', '', '',
            // verso
            '', 'd.', '', 'r.', '', 'u', 'd', '', 'l', 'l.', '', 'd', 'u', '', 'r.', 'l.', '', 'u', '',
            '', 'l.', '', 'u.', '', 'd', 'r', '', 'r.', 'l.', '', 'u', 'd', '', 'd.', 'l.', '', 'r', '',
            '', 'u.', '', 'l.', '', 'd', 'u', '', 'r', 'r.', '', 'l', 'd', '', 'd.', 'u.', '', 'l', '',
            '', 'd.', '', 'r.', '', 'l', 'd', '', 'u.', 'r.', '', 'd', 'l', '', 'r.', 'u.', '', 'd', '',
            '', 'l.', '', 'd.', '', 'u', 'r', '', 'd', 'd.', '', 'r', 'l', '', 'u.', 'r.', '', 'l', '',
            '', 'u.', '', 'r.', '', 'd', 'l', '', 'l.', 'u.', '',
            // tecno (parte A)
            'l', '', 'r', '', 'd', 'u', '', 'l.',
            'd', '', 'l', '', 'r.', 'u.', '', 'd',
            'u', 'd', '', 'r.', '', 'l', 'r', '',
            'l.', '', 'd', 'u', '', 'r', '', 'l',
            'r', '', 'l', '', 'u', 'd', '', 'r.',
            'l', '', 'd', '', 'u.', 'r.', '', 'l',
            '',
            //verso
            '', 'u.', '', 'd.', '', 'l', 'u', '', 'r', 'r.', '', 'd', 'l', '', 'u.', 'd.', '', 'r', '',
            '', 'd.', '', 'l.', '', 'u', 'd', '', 'd.', 'r.', '', 'l', 'u', '', 'r.', 'd.', '', 'l', '',
            '', 'l.', '', 'r.', '', 'd', 'l', '', 'u', 'u.', '', 'r', 'd', '', 'l.', 'r.', '', 'u', '',
            '', 'r.', '', 'd.', '', 'l.', 'u.', '',
            '', 'd.', '', 'u.', '', 'l', 'r', 'd.', 'd.', '',
            // tecno (parte B con pequeña variación)
            'r', '', 'l', '', 'u', 'd', '', 'r.',
            'u', '', 'r', '', 'l.', 'd.', '', 'u',
            'd', 'u', '', 'l.', '', 'r', 'l', '',
            'r.', '', 'u', 'd', '', 'l', '', 'r',
            'l', '', 'r', '', 'd', 'u', '', 'l.',
            'd', '', 'u', '', 'r.', 'l.', '', 'd',
            //fade
            '', 'u.', '', 'd.', '', 'l', 'u', '', 'r.', '', 'd', 'l', '', 'u.', 'd.', '', 'r', '',
            '', 'd.', '', 'l.', '', 'u', 'd', '', 'd.', 'r.', '', 'l', 'u', '', 'r.', 'd.', '', 'l', '',
            'r', '', 'l.', 'd.', '', 'u', 'd', 'u', '','d.','d.','d.','d.',
            '','',''
        ],
        music: "arcade2Song",
        aura: 30,
        money: 20,
        health: 10,
        background: 'battleBackgrArcade',
        bgScale: 0.2
    },

    crossing01: {
        levelZone: 'Crossing',
        levelNumber: 0,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            'd.','d.','d.','d.','d.','u.','',

            'r','l','','r.','l.','','r','l','','r.','l.','',
            'r','l','','r.','l.','','r','l','','r.','l.','',
            //10s
            '','d.','','u','r','l',
            '','d.','','u','l','r',
            '','d.','','u','r','l',
            '','d.','','u','l','r',

            'd.','d.','d.',
            //18s
            'l','r','l','r','u.','',
            'l','r','l','r','d','',
            'l','r','l','r','u','',
            '',
            'u.','','u','','',

            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            '','','',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            'r.','d.','l.','u.',
            // 38s
            '','',
            '','d.','','u','r','l',
            '','d.','','u','l','r',
            '','d.','','u','r','l',
            '','d.','','u','l','',
            // 47s
            'd.','d.','','r.','l.','','r','l','','r.','l.','',
            'u','u','','r.','l.','','r','l','','r.','l.','',
            'd.','d.','','r.','l.','','r','l','','r.','l.','',
            'u','u','','r.','l.','','r','l','','r.','l.','',
            'd.','d.','',
            'u','',
            // 1m 3s
            '','','','u.',
            '','l','','','','',
            'd.','u',
            '','r','','','','',
            'd.',
            '','l','','','u.','',
            '','r.','','','u','',
            '','l','','d.',
            '','r.','','u',
            '','l','','r.','l.','r.',
            '','d.','d.','d.'  
        ],
        music: "crossingSong",
        aura: 40,
        money: 25,
        health: 10,
        background: 'battleBackgrCrossing',
        bgScale: 0.95
    },

    alley01: {
        levelZone: 'Alley',
        levelNumber: 0,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',

            '',
            'r', 'u', 'l', '', 'd.', '',
            '',
            'l.', 'u.', 'r.', '', 'd.', '', 'u', '',
            '',
            'r', 'u', 'l', '', 'd.', '',
            '',
            'l.', 'u.', 'r.', '', 'd.', '', 'u', '',
            '',
            'r', 'u', 'l', '', 'd.', '',
            '',
            'l.', 'u.', 'r.', '', 'd.', '', 'u', '',
            '',

            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '',
            // 40s
            '', 'l', '', 'r', '', 'l', '', 'r', '', 'l.', 'd.', 'r.', 'u.', '', 'r', 'u', 'l', 'd', '', 'u.',
            '', 'l', '', 'r', '', 'l', '', 'r', '', 'l.', 'd.', 'r.', 'u.', '', 'r', 'u', 'l', 'd', '', 'u.',
            '', 'd.', 'd.', 'd.', '',

            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            '', 'u', 'u', '',
            // 1m 8s
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '',

            '', 'l', '', 'r', '', 'l', '', 'r', '', 'l.', 'd.', 'r.', 'u.', '', 'r', 'u', 'l', 'd', '', 'u.',
            '', 'l', '', 'r', '', 'l', '', 'r', '', 'l.', 'd.', 'r.', 'u.', '', 'r', 'u', 'l', 'd', '', 'u.',
            '', 'd.', 'd.', 'd.', '',
            
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            'l', '', 'r', '', 'd.', '', 'u', '', 'l', '', 'r', '', 'u.', '', 'r.', '', 'l.', '', 'd.', '',
            '', 'u', 'u', '',

            ''
        ],
        music: "alleySong",
        aura: 60,
        money: 27,
        health: 10,
        background: 'battleBackgrAlley',
        bgScale: 0.17
    },

    sixseven01: {
        levelZone: 'SevenSixSeven',
        levelNumber: 0,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            // --- PARTE 1 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '',
            'u.', '', '', 'd.', '', '', 'r.', '', '', 'l.', '', '', 'u', '', 'd', '',
            'r', '', 'l', '', 'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '',
            'u', '', 'd', '', 'r', '', 'l', '', 'u.', '', 'd.', '', 'r.', '', 'l.', '',

            // --- PARTE 2 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u', '', '', 'd', '', '',
            'r', '', '', 'l', '', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '',
            'r', '', 'l', '', 'u.', '', '', 'd.', '', '', 'r.', '', '', 'l.', '', '',

            // --- PARTE 3 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u', '', 'd', '', 'r', '',
            'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u.', '', 'd.', '', 'r.', '',
            'l.', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '',

            // --- PARTE 4 ---
            'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '',
            'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u.', '', '', 'd.', '', '',
            'r.', '', '', 'l.', '', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '',
            'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '',

            // --- PARTE 5 ---
            'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '',
            'd', '', 'r', '', 'l', '', 'u.', '', 'd.', '', 'r.', '', 'l.', '', 'u', '',
            'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '',
            'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '',

            // --- PARTE 6 ---
            'd', '', 'r', '', 'l', '', 'u.', '', '', 'd.', '', '', 'r.', '', '', 'l.', '',
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u', '', '', 'd', '', '',
            'r', '', '', 'l', '', '', 'u', '', '', '', 'd', '', '', '', 'r', '', '', '',
            'l', '', '', '', 'u.', '', '', '', 'd.', '', '', '', 'l.', '', '', 'r.', '', '', '',

            // --- PARTE 7 ---
            'u', 'd', 'r', 'l', '', 'u.', 'd.', 'r.', 'l.', '', 'u', 'd', 'r', 'l', 'u.', 'd.', 'r.', 'l.',
            'u.', 'd.', 'r.', 'l.', '', 'u', 'd.', 'u.', '', ''
        ],

        music: "sevensixseven1Song",
        aura: 30,
        money: 20,
        health: 10,
        background: 'battleBackgrSixSeven',
        bgScale: 0.2
    },

    sixseven02: {
        levelZone: 'SevenSixSeven',
        levelNumber: 1,
        judgeLineSprite: 'judgementLine',
        x: 100, y: 130,
        judgeLineSize: 67,

        movesArray: [
            // --- 1 ---
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', '',

            // --- 2 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', '',
            'u.', '', '', 'd.', '', '', 'r.', '', '', 'l.', '', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', '',

            // --- 3 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u.', '', 'd.', '', 'r.', '', 'l.', '', 'u', '', 'd', '', '',

            // --- 4 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', '',
            'u', '', '', 'd', '', '', 'r', '', '', 'l', '', '', 'u.', '', '', '', 'd.', '', '', '', '', '', '', '', '',

            // --- 5 ---
            'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', 'u', '', 'd', '', 'r', '', 'l', '', '',
            'd.', 'd.', ''
        ],
        //TODO CAMBIAR CANCION
        music: "sevensixseven2Song",
        aura: 30,
        money: 20,
        health: 10,
        background: 'battleBackgrSixSeven',
        bgScale: 0.2
    }

}
export const objects = {
    //Items misiones
    wallet:new item('useWallet','mission',67),
    jobAplication:new item('collectJob','collectable',67),

    cafe:new item('useCoffee','mission',67),
    onigiri:new item('collectSushi','collectable',67),

     tacataca:new item('useTacaTaca','mission',67),
    trakatra:new item('collectTrakatra','collectable',67),

     cajaVacia:new item('useCase','mission',67),
    disco:new item('collectKFC','collectable',67),
    
}

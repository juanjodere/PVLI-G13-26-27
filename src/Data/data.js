export const dialogs = {

    //Dialogos shibuya
    shibuyaDial02: {
        choice: false,
        name: "Shibuyense",
        text: ["soy de albacete jajaja", "pero no lo se bien,Albacete es bonito, si o si", "ayuda"],
        nextNode: ["shibuyaDial03"],
        action: () => { }
    },

    shibuyaDial01: {
        choice: false,
        name: "Shibuyense",
        text: ["Hola", "Que tal, do a deer a female deer, re a ray of golden suuuun, me a name i call myself", "Me pica el ojo"],
        nextNode: ["shibuyaDial02"],
        action:() => { }
    },

    shibuyaDial03: {
        choice: true,
        name: "Shibuyense",
        text: ["Hola", "Entendise todo?", "SI(a) o No(b)"],
        nextNode: ["shibuyaDial01",null],
        action: (option) => {

            if (option) {
                return 1;
            }
            else {
                return 0;
            }
        }

        },

        //Dialogo misiones shibuya

        shibuyaDial02mision: {
            choice: false,
            name: "Shibuyense",
            text: ["eres malo"],
            nextNode: [null],
            action: () => { }
        },
        shibuyaDial03mision: {
            choice: false,
            name: "Shibuyense",
            text: ["Gracias"],
            nextNode: [null],
            action: () => { }
        },
        shibuyaDial01mision: {
            choice: true,
            name: "Shibuyense",
            text: ["Hola", "A que me das una manzana", "SI(a) o No(b)"],
            nextNode: ["shibuyaDial02mision","shibuyaDial03mision"],
            action: (option) => {

                if (option) {
                    //Devolvemos el indice a el siguiente dialogo
                   return 1
                }
                else {
                    return 0;
                }
            }

        }  
}
export const misionCondition = {

    shibuyaMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Allay', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[false, false], [false], [false], [false, false]]

    },
    alleyMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Allay', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[false, false], [true], [true], [false, false]]

    },
    sixsevenMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Allay', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[true, true], [false], [false], [false, false]]

    },
    arcadeMision: {
        //Nombre de las localizaciones que revisar para ver si se cumplen los niveles
        LocationsToCheck: ['Arcade', 'Crossing', 'Allay', 'SevenSixSeven'],
        //Niveles de las localizaciones y el valor que deben tener
        LocationLevel: [[true, true], [false], [false], [true, true]]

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
            '', 'u', '', 'd.', '', '', 'd.', '', '', '', ''
        ],
        music: "arcade1Song",
        aura: 10,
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
            '', 'u', '', 'd.', '', '', 'd.', '', '', '', ''
        ],
        music: "arcade2Song",
        aura: 10,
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
            '', 'u', '', 'd.', '', '', 'd.', '', '', '', ''
        ],
        music: "crossingSong",
        aura: 10,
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
        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        
        '',
        'r','u','l','','d.','',
        '',
        'l.','u.','r.','','d.','','u','',
        '',
        'r','u','l','','d.','',
        '',
        'l.','u.','r.','','d.','','u','',
        '',
        'r','u','l','','d.','',
        '',
        'l.','u.','r.','','d.','','u','',
        '',

        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        'l','','r','',
        // 40s
        '','l','','r','','l','','r','','l.','d.','r.','u.','','r','u','l','d','','u.',
        '','l','','r','','l','','r','','l.','d.','r.','u.','','r','u','l','d','','u.',
        '','d.','d.','d.','',

        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        'l','','r','','d.','','u','','l','','r','','u.','','r.','','l.','','d.','',
        '','u','u'
        // 1m 8s
        ],
        music: "alleySong",
        aura: 10,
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
        'u.', 'd.', 'r.', 'l.','', 'u', 'd.', 'u.', '', ''
        ],
       
        music: "sevensixseven1Song",
        aura: 10,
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
        aura: 10,
        health: 10,
        background: 'battleBackgrSixSeven',
        bgScale: 0.2
    }

}

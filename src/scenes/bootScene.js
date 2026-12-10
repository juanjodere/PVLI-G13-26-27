
export class bootScene extends Phaser.Scene {

    constructor() {
        super({ key: "bootScene" })
    }

    preload() {
        //MainGameSceneAssets(PLACEHOLDER)
        this.load.image('playerSkin', './assets/ObjectAssets/player/player.png');
        //MainMenuAssets
        {
        //MainMenuBackground
        this.load.image('menuBG', './assets/MainMenuSceneAssets/mainMenuBackground.png')
        //ButtonAssets
        this.load.image('startButton', './assets/MainMenuSceneAssets/playButton.png');
        this.load.image('creditsButton', './assets/MainMenuSceneAssets/creditsButton.png');
        }
        //elementos de los niveles
        {
        this.load.image('arrow', './assets/ObjectAssets/arrow.png');
        this.load.image('line', './assets/ObjectAssets/white-line.png');
        this.load.image('judgementLine', './assets/ObjectAssets/judgement-line.png');
        }
        //Iconos LevelSelector
        {
        this.load.image('trainStationIco', './assets/worldMapBuildings/trainStation_MapIcon.png');
        this.load.image('shibuyaCrossIco', './assets/worldMapBuildings/shibuyaCrossroad_MapIcon.png');
        this.load.image('alleyIco', './assets/worldMapBuildings/alley_MapIcon.png');
        this.load.image('donQuijoteIco', './assets/worldMapBuildings/donQuijoteStore_MapIcon.png');
        this.load.image('67elevenIco', './assets/worldMapBuildings/67Eleven_MapIcon.png');
        this.load.image('arcadeIco','./assets/worldMapBuildings/arcade_MapIcon.png');
        }
        // InventoryBackground
        this.load.image('inventoryBackground', 'assets/woodenInventoryUI/normal100_/altered/inventoryBackground.png');
        //MainMapBackground
        this.load.image('levelSelectorBG','./assets/ScenesBackgrounds/JapanLevelSelector/japanLevelSelectorMap.png');
        // creditsBackgroung
        this.load.image('creditsBG', './assets/MainMenuSceneAssets/creditsBackground.png');
        // shopBackground
        this.load.image('DonQuijoteMenu', './assets/ScenesBackgrounds/DonQuijote/donQuijoteMenu.jpg');
        //levelBackgrounds
        {
        this.load.image('battleBackgrSixSeven', './assets/ScenesBackgrounds/SevenEleven/sevenElevenInside.jpg');
        this.load.image('locationBackgrSixSeven', './assets/ScenesBackgrounds/SevenEleven/sevenElevenMenu.JPG');
        this.load.image('battleBackgrArcade', './assets/ScenesBackgrounds/Arcade/arcadeInside.jpg');
        this.load.image('locationBackgrArcade', './assets/ScenesBackgrounds/Arcade/arcadeMenu.jpg');
        this.load.image('battleBackgrCrossing', './assets/ScenesBackgrounds/ShibuyaCrossing/ShibuyaCrossingInside.png');
        this.load.image('locationBackgrCrossing', './assets/ScenesBackgrounds/ShibuyaCrossing/shibuyaCrossingMenu.jpg');
        this.load.image('battleBackgrAlley', './assets/ScenesBackgrounds/Alley/alleyInside.jpg');
        this.load.image('locationBackgrAlley', './assets/ScenesBackgrounds/Alley/alleyMenu.jpg');
        this.load.image('AuraBG', './assets/ScenesBackgrounds/AuraBG.jpg');
        }
        // canciones
        {
        this.load.audio('arcade1Song', './assets/LevelSongs/arcade-1.mp3');
        this.load.audio('arcade2Song', './assets/LevelSongs/arcade-2.mp3');
        this.load.audio('crossingSong', './assets/LevelSongs/crossing.mp3');
        this.load.audio('alleySong', './assets/LevelSongs/alley.mp3');
        this.load.audio('sevensixseven1Song', './assets/LevelSongs/7sixseven-1.mp3');
        this.load.audio('sevensixseven2Song', './assets/LevelSongs/7sixseven-2.mp3');
        this.load.audio('TestSong','./assets/LevelSongs/TestSong.mp3');
        }
        // bgm
        {
        this.load.audio('mainMenuSong', './assets/LevelSongs/main-menu.mp3');
        this.load.audio('charSelectorSong', './assets/LevelSongs/select-menu.mp3');
        this.load.audio('generalSong', './assets/LevelSongs/general-bgm.mp3');
        }
        // efectos de sonido
        {
            // nivel
            this.load.audio('hitSound','./assets/LevelSongs/sfx-correct.wav');
            this.load.audio('missSound','./assets/LevelSongs/sfx-fail.wav');
            this.load.audio('applauseSound','./assets/LevelSongs/sfx-applause.mp3');
            //botones
            this.load.audio('moveSound','./assets/LevelSongs/sfx-move.mp3');
            this.load.audio('enterSound','./assets/LevelSongs/sfx-enter.mp3');
            this.load.audio('backSound','./assets/LevelSongs/sfx-back.mp3');
        }
        // Credits images
        this.load.image('Credits','./assets/CreditsSceneAssets/Credits.png');
        // otros bottones
        {
        this.load.image('BackButton','./assets/MainMenuSceneAssets/BackButton.jpg');
        this.load.image('exitButton','./assets/MainMenuSceneAssets/exitButton.png');
        this.load.image('lvl1Button','./assets/MainMenuSceneAssets/lvl1Button.png');
        this.load.image('lvl2Button','./assets/MainMenuSceneAssets/lvl2Button.png');
        this.load.image('Abutton','./assets/ObjectAssets/Abutton.png')
        this.load.image('Bbutton','./assets/ObjectAssets/Bbutton.png')
        }
        //Imagenes para dialogos
        this.load.image('textBox', './assets/ObjectAssets/textBox.png');
        //Indicadores de mision,nivel completado etc
        this.load.image('alert','./assets/ObjectAssets/indicators/alert.png');
        // npcs
        {
        this.load.image('npcWorker', './assets/ObjectAssets/npcs/npc-sevensixseven-worker.png');
        this.load.image('npcKFC', './assets/ObjectAssets/npcs/npc-mr-kfc.png');
        this.load.image('npcTrakatra', './assets/ObjectAssets/npcs/npc-trakatra.png');
        this.load.image('npcThief', './assets/ObjectAssets/npcs/npc-thief.png');
        this.load.image('PabloNPC', './assets/ObjectAssets/npcs/npc-sevensixseven-worker.png');
        this.load.image('IsmaNPC', './assets/ObjectAssets/player/isma-default-idle.png');
        this.load.image('ToniNPC', './assets/ObjectAssets/player/toni-default-idle.png');
          this.load.image('Kojima', './assets/ObjectAssets/npcs/kojima.png');
        
        }
        // objetos de misión
        {
        this.load.image('useCoffee', './assets/ObjectAssets/objects/mission-coffee.png');
        this.load.image('useCase', './assets/ObjectAssets/objects/mission-game-case.png');
        this.load.image('useTacaTaca', './assets/ObjectAssets/objects/mission-taca-taca.png');
        this.load.image('useWallet', './assets/ObjectAssets/objects/mission-wallet.png');
        }
        // coleccionables
        {
        this.load.image('collectSushi', './assets/ObjectAssets/objects/collectable-sushi-cat.png');
        this.load.image('collectKFC', './assets/ObjectAssets/objects/collectable-kfc-cd.png');
        this.load.image('collectTrakatra', './assets/ObjectAssets/objects/collectable-trakatra-ds.png');
        this.load.image('collectJob', './assets/ObjectAssets/objects/collectable-job-ahh.png');
        }
        //Cargamos los iconos del mapa de los profesores.
        {
            //default
            {
            this.load.image('IsmaDefaultIcon','./assets/ObjectAssets/player/isma-default-icon.png');
            this.load.image('ToniDefaultIcon','./assets/ObjectAssets/player/toni-default-icon.png');
            this.load.image('PabloDefaultIcon','./assets/ObjectAssets/player/pablo-default-icon.png');
            }
            //maid
            //neko
            //halloween
            //xmas
        }
        // se cargan las idles de los profes (nombre+skin) // de momento es un sprite, si da tiempo se hace spritesheet para animarlo
        {
            //default
            {
            this.load.image('IsmaDefaultIdle', './assets/ObjectAssets/player/isma-default-idle.png');
            this.load.image('ToniDefaultIdle', './assets/ObjectAssets/player/toni-default-idle.png');
            this.load.image('PabloDefaultIdle', './assets/ObjectAssets/player/pablo-default-idle.png');
            }
            //maid
            //neko
            //halloween
            //xmas
        }
        //Carga de los sprites de los profesores y sus skins, se cargan con un nombre (nombre+skin+move/+fail)
        {
            //default
            {
                //isma
                {
                this.load.image('IsmaDefaultWJ', './assets/ObjectAssets/player/isma-default-wj.png');
                this.load.image('IsmaDefaultWJFail', './assets/ObjectAssets/player/isma-default-wj-fail.png');
                this.load.image('IsmaDefaultWK', './assets/ObjectAssets/player/isma-default-wk.png');
                this.load.image('IsmaDefaultWKFail', './assets/ObjectAssets/player/isma-default-wk-fail.png');
                this.load.image('IsmaDefaultSJ', './assets/ObjectAssets/player/isma-default-sj.png');
                this.load.image('IsmaDefaultSJFail', './assets/ObjectAssets/player/isma-default-sj-fail.png');
                this.load.image('IsmaDefaultSK', './assets/ObjectAssets/player/isma-default-sk.png');
                this.load.image('IsmaDefaultSKFail', './assets/ObjectAssets/player/isma-default-sk-fail.png');
                this.load.image('IsmaDefaultAJ', './assets/ObjectAssets/player/isma-default-aj.png');
                this.load.image('IsmaDefaultAJFail', './assets/ObjectAssets/player/isma-default-aj-fail.png');
                this.load.image('IsmaDefaultAK', './assets/ObjectAssets/player/isma-default-ak.png');
                this.load.image('IsmaDefaultAKFail', './assets/ObjectAssets/player/isma-default-ak-fail.png');
                this.load.image('IsmaDefaultDJ', './assets/ObjectAssets/player/isma-default-dj.png');
                this.load.image('IsmaDefaultDJFail', './assets/ObjectAssets/player/isma-default-dj-fail.png');
                this.load.image('IsmaDefaultDK', './assets/ObjectAssets/player/isma-default-dk.png');
                this.load.image('IsmaDefaultDKFail', './assets/ObjectAssets/player/isma-default-dk-fail.png');
                }
                //toni
                {
                this.load.image('ToniDefaultWJ', './assets/ObjectAssets/player/toni-default-wj.png');
                this.load.image('ToniDefaultWJFail', './assets/ObjectAssets/player/toni-default-wj-fail.png');
                this.load.image('ToniDefaultWK', './assets/ObjectAssets/player/toni-default-wk.png');
                this.load.image('ToniDefaultWKFail', './assets/ObjectAssets/player/toni-default-wk-fail.png');
                this.load.image('ToniDefaultSJ', './assets/ObjectAssets/player/toni-default-sj.png');
                this.load.image('ToniDefaultSJFail', './assets/ObjectAssets/player/toni-default-sj-fail.png');
                this.load.image('ToniDefaultSK', './assets/ObjectAssets/player/toni-default-sk.png');
                this.load.image('ToniDefaultSKFail', './assets/ObjectAssets/player/toni-default-sk-fail.png');
                this.load.image('ToniDefaultAJ', './assets/ObjectAssets/player/toni-default-aj.png');
                this.load.image('ToniDefaultAJFail', './assets/ObjectAssets/player/toni-default-aj-fail.png');
                this.load.image('ToniDefaultAK', './assets/ObjectAssets/player/toni-default-ak.png');
                this.load.image('ToniDefaultAKFail', './assets/ObjectAssets/player/toni-default-ak-fail.png');
                this.load.image('ToniDefaultDJ', './assets/ObjectAssets/player/toni-default-dj.png');
                this.load.image('ToniDefaultDJFail', './assets/ObjectAssets/player/toni-default-dj-fail.png');
                this.load.image('ToniDefaultDK', './assets/ObjectAssets/player/toni-default-dk.png');
                this.load.image('ToniDefaultDKFail', './assets/ObjectAssets/player/toni-default-dk-fail.png');
                }
                //pablo
                {
                this.load.image('PabloDefaultWJ', './assets/ObjectAssets/player/pablo-default-wj.png');
                this.load.image('PabloDefaultWJFail', './assets/ObjectAssets/player/pablo-default-wj-fail.png');
                this.load.image('PabloDefaultWK', './assets/ObjectAssets/player/pablo-default-wk.png');
                this.load.image('PabloDefaultWKFail', './assets/ObjectAssets/player/pablo-default-wk-fail.png');
                this.load.image('PabloDefaultSJ', './assets/ObjectAssets/player/pablo-default-sj.png');
                this.load.image('PabloDefaultSJFail', './assets/ObjectAssets/player/pablo-default-sj-fail.png');
                this.load.image('PabloDefaultSK', './assets/ObjectAssets/player/pablo-default-sk.png');
                this.load.image('PabloDefaultSKFail', './assets/ObjectAssets/player/pablo-default-sk-fail.png');
                this.load.image('PabloDefaultAJ', './assets/ObjectAssets/player/pablo-default-aj.png');
                this.load.image('PabloDefaultAJFail', './assets/ObjectAssets/player/pablo-default-aj-fail.png');
                this.load.image('PabloDefaultAK', './assets/ObjectAssets/player/pablo-default-ak.png');
                this.load.image('PabloDefaultAKFail', './assets/ObjectAssets/player/pablo-default-ak-fail.png');
                this.load.image('PabloDefaultDJ', './assets/ObjectAssets/player/pablo-default-dj.png');
                this.load.image('PabloDefaultDJFail', './assets/ObjectAssets/player/pablo-default-dj-fail.png');
                this.load.image('PabloDefaultDK', './assets/ObjectAssets/player/pablo-default-dk.png');
                this.load.image('PabloDefaultDKFail', './assets/ObjectAssets/player/pablo-default-dk-fail.png');
                }
            }
            //maid
            {
                //isma
                //toni
                //pablo
            }
            //neko
            {
                //isma
                //toni
                //pablo
            }
            //halloween
            {
                //isma
                //toni
                //pablo
            }
            //xmas
            {
                //isma
                //toni
                //pablo
            }
        }

        // Inventory
        this.load.image('inventorySlotClear', 'assets/woodenInventoryUI/normal100_/altered/inventoryTile1.png')
        this.load.image('inventorySlotMid', 'assets/woodenInventoryUI/normal100_/altered/inventoryTile2.png')
        this.load.image('inventorySlotDark', 'assets/woodenInventoryUI/normal100_/altered/inventoryTile3.png')
        this.load.image('interrogacion', 'assets/woodenInventoryUI/normal100_/altered/interrogacion.png')
        
        // Otros iconos
        this.load.image('bag', './assets/ObjectAssets/indicators/backpack.png');
       this.load.image('fire','assets/ObjectAssets/indicators/fireEmoji.png');
       
        //Iconos Misiones
        this.load.image('completedLevel','assets/ObjectAssets/indicators/star-filled.png');
        this.load.image('uncompletedLevel','assets/ObjectAssets/indicators/star-empty.png');
       
        // Crear elementos visuales de la barra de carga
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(width / 4, height / 2 - 30, width / 2, 50);

        // Escuchar el progreso de carga
        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(width / 4 + 10, height / 2 - 20, (width / 2 - 20) * value, 30);
        });

        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            this.scene.start('MainMenuScene');
        });

    }
}
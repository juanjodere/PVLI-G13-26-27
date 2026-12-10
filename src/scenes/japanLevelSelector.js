import mapNode from "../objects/mapNode.js";
import mapCursor from "../objects/mapCursor.js";
import {objects} from "../Data/data.js";
import locationsRegister from "../objects/levelsRegister.js";
import { misionCondition } from "../Data/data.js";

export class japanLevelSelector extends Phaser.Scene {


    constructor() {
        super({ key: 'japanLevelSelector' })
    }

    init(data) {

        // Estas variables se usarán en esta escena
        this.professor = data.character;
        this.skin = data.skin;
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;
        this.initialNode = data.locationNode;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;
        this.misionCompleted = data.misionCompleted;
    }

    create() {
        // Creamos el fondo
        this.inventory.addObject(objects["wallet"]);
        //Hacemmos un evento en on wake ( ya que vamso a dormir la escena) que haga lo mismo que el init
        this.events.on('wake', (sys, data) => {

            // Estas variables se usarán en esta escena
            this.professor = data.character;
            this.skin = data.skin;
            this.inventory = data.inventory;
            this.globalAura = data.globalAura;
            this.initialNode = data.locationNode;
            this.misionCompleted = data.misionCompleted;

            // Estas se necesitan solo para pasar esta información a otra escena.
            this.levelsCompleted = data.levelsCompleted;
             console.log(this.inventory);

            //updateAuraBar();
            if (this.globalAura <= 100) auraBar.fillRect(AURA_BAR_X + 8, AURA_BAR_Y + 8, INI_BAR_LENGHT + MIN_AURA_BAR_LENGHT * this.globalAura, AURA_BAR_HEIGHT - 2 * 8);

        })
         this.allStars = this.add.group();
        this.Background = this.add.image(0, 0, 'levelSelectorBG').setOrigin(0, 0);

        // creamos la musica de fondo
        let generalBGM = this.registry.get('generalBGM'); // si existe la pillamos
        if (!generalBGM) { // si no existe la creamos y la guardamos en el registro
            generalBGM = this.sound.add('generalSong', { loop: true, volume: 0.5 });
            generalBGM.play();
            this.registry.set('generalBGM', generalBGM);
        }
        else if (!generalBGM.isPlaying) {
            generalBGM.resume();
        }

        //Hacemmos un evento en on wake ( ya que vamso a dormir la escena) que haga lo mismo que el init
        this.events.on('wake', (sys, data) => {

            // Estas variables se usarán en esta escena
            this.professor = data.character;
            this.skin = data.skin;
            this.inventory = data.inventory;
            this.globalAura = data.globalAura;
            this.initialNode = data.locationNode;
            // Estas se necesitan solo para pasar esta información a otra escena.
            this.levelsCompleted = data.levelsCompleted;
            this.misionCompleted = data.misionCompleted;

            console.log(this.misionCompleted)
            // se actualizan las estrellas de la zonas
            this.addAllZoneStars();
            // la musicaaaaa eeeeo
            let generalBGM = this.registry.get('generalBGM');
            if (generalBGM && !generalBGM.isPlaying) {
                generalBGM.resume();
            }
        })

        // Creamos los nodos sin conectar
        this.alley = new mapNode(this, 734, 544, 'alleyIco', () => { this.enterLevel("locationBackgrAlley", this.selectedNode, "alleyDial01", "alley01", "alleyMision") }).setOrigin(0.5, 0.5);
        this.donQuijote = new mapNode(this, 367, 167, 'donQuijoteIco', () => { this.goToShop(this.selectedNode, "") }).setOrigin(0.5, 0.5);
        this.trainStation = new mapNode(this, 975, 434, 'trainStationIco', () => { this.goToKojima(this.selectedNode) });
        this.shibuyaCrossing = new mapNode(this, 777, 200, 'shibuyaCrossIco', () => { this.enterLevel('locationBackgrCrossing', this.selectedNode, "shibuyaDial01", "crossing01", "shibuyaMision") }).setOrigin(0.5, 0.5);
        this.arcade = new mapNode(this, 175, 275, 'arcadeIco', () => { this.enterLevel('locationBackgrArcade', this.selectedNode, "arcadeDial01", "arcade02", "arcadeMision") }).setOrigin(0.5, 0.5);
        this.sixSevenStore = new mapNode(this, 365, 475, '67elevenIco', () => { this.enterLevel('locationBackgrSixSeven', this.selectedNode, "sixSevenDial01", "sixseven02", "sixsevenMision") }).setOrigin(0.5, 0.5);

        // se añaden las estrellas de las zonas
        this.addAllZoneStars();

        /* // Asignamos la variable del nodo seleccionado en función de 
        if(this.initialNode == "don_quijote") this.selectedNode = this.donQuijote;
        else if(this.initialNode == "alley") this.selectedNode = this.alley;
        else if(this.initialNode == "train_station") this.selectedNode = this.trainStation;
        else if (this.initialNode == "crossing") this.selectedNode = this.shibuyaCrossing;
        else if(this.initialNode == "arcade") this.selectedNode = this.arcade;
        else if (this.initialNode == "seven_six_seven") this.selectedNode = this.sixSevenStore;
        else this.selectedNode = this.donQuijote; */

        //Leemos el nodo inicial y si no lo encontramos ponemos el tren por defecto
        if (this.initialNode) {
            this.selectedNode = this.initialNode
        }
        else {
            this.selectedNode = this.trainStation;
        }
        //Conectamos los nodos
        //DonQuijote
        this.donQuijote.nodeRight = this.shibuyaCrossing;
        this.donQuijote.nodeLeft = this.arcade;
        this.donQuijote.nodeDown = this.arcade;

        //CruzeShibuya
        this.shibuyaCrossing.nodeDown = this.trainStation;
        this.shibuyaCrossing.nodeRight = this.trainStation;
        this.shibuyaCrossing.nodeUp = this.donQuijote;
        this.shibuyaCrossing.nodeLeft = this.donQuijote;

        //Estación trenes
        this.trainStation.nodeLeft = this.alley;
        this.trainStation.nodeDown = this.alley;
        this.trainStation.nodeRight = this.shibuyaCrossing;
        this.trainStation.nodeUp = this.shibuyaCrossing;

        //Callejón
        this.alley.nodeLeft = this.sixSevenStore;
        this.alley.nodeUp = this.trainStation;
        this.alley.nodeRight = this.trainStation;

        //Tienda SixSeven
        this.sixSevenStore.nodeUp = this.arcade;
        this.sixSevenStore.nodeDown = this.alley;
        this.sixSevenStore.nodeRight = this.alley;
        this.sixSevenStore.nodeLeft = this.arcade;

        //Arcade
        this.arcade.nodeRight = this.donQuijote;
        this.arcade.nodeUp = this.donQuijote;
        this.arcade.nodeDown = this.sixSevenStore;
        this.arcade.nodeLeft = this.sixSevenStore;


        //Creamos el iconito del jugador;
        //TODO CAMBIAR PARA QUE SE AJSUTE SEGÚN SKIN ELEGIDA
        this.cursor = new mapCursor(this, this.selectedNode.x, this.selectedNode.y, this.professor + this.skin + "Icon").setOrigin(0.5, 0.5).setScale(0.1367, 0.1367);
        this.cameras.main.startFollow(this.cursor);
        this.cameras.main.setBounds(0, 0, 1358, 802);

        //this.Background.setScale(2,2);

        const UIBOX_HEIGHT = this.cameras.main.height / 10;
        const progressBox = this.add.graphics().setDepth(1);

        const AURA_BAR_X = 50;
        const AURA_BAR_Y = 15;
        const TOTAL_AURA_BAR_LENGHT = this.cameras.main.width / 2;
        const INI_BAR_LENGHT = TOTAL_AURA_BAR_LENGHT / 20;
        const MIN_AURA_BAR_LENGHT = (TOTAL_AURA_BAR_LENGHT - INI_BAR_LENGHT * 2) / 100;
        const AURA_BAR_HEIGHT = UIBOX_HEIGHT - AURA_BAR_Y * 2;

        const UIBox = this.add.graphics();

        UIBox.fillStyle(0xFFC5DC, 1);
        UIBox.fillRect(0, 0, this.cameras.main.width, this.cameras.main.height / 10);

        const inventoryButton = this.add.image(this.cameras.main.width - 40, 30, 'bag').setOrigin(0.5, 0.5).setScale(0.042).setDepth(2).setInteractive();
        inventoryButton.on('pointerdown', () => {
            this.sound.play('enterSound', { volume: 0.5 });
            this.openInventory();
        });
        inventoryButton.on('pointerover', () => {
            this.sound.play('moveSound', { volume: 0.5 });
            inventoryButton.setScale(0.05);
        });
        inventoryButton.on('pointerout', () => {
            inventoryButton.setScale(0.042);
        });

        const auraBox = this.add.graphics();
        auraBox.fillStyle(0xffcf90, 0.9);
        auraBox.setDepth(0);
        auraBox.fillRect(AURA_BAR_X, AURA_BAR_Y, TOTAL_AURA_BAR_LENGHT, AURA_BAR_HEIGHT);

        const auraBar = this.add.graphics();
        auraBar.fillStyle(0xffe6c3, 0.9);
        auraBar.setDepth(0.1);
        auraBar.fillRect(AURA_BAR_X + 8, AURA_BAR_Y + 8, INI_BAR_LENGHT, AURA_BAR_HEIGHT - 2 * 8);

        const fire = this.add.image(20, 5, 'fire').setOrigin(0, 0).setScale(0.055).setDepth(0.2);

        fire.setScrollFactor(0);
        UIBox.setScrollFactor(0);
        // exitButton.setScrollFactor(0);
        auraBox.setScrollFactor(0);
        auraBar.setScrollFactor(0);
        progressBox.setScrollFactor(0);
        inventoryButton.setScrollFactor(0);

    }

    addAllZoneStars() {
        // se matine siempre actualizado el estado de las estrellas
        if (this.allStars) {
            this.allStars.clear(true, true);
        }
        else {
            this.allStars = this.add.group();
        }

        // lista de zonas y posiciones de las estrellas
        const zones = [
            { name: "Alley", x: 734, y: 544 + 75 },
            { name: "Crossing", x: 777, y: 200 + 75 },
            { name: "Arcade", x: 175 - 20, y: 275 + 75 },
            { name: "SevenSixSeven", x: 365 - 20, y: 475 + 75 }
        ];

        // se hacen las estrellas para cada zona
        zones.forEach(zone => {
            // vemos cuántos niveles hay para poner el número de estrellas
            let nLevels = this.levelsCompleted.returnNumberOfLevels(zone.name);
            let starSpacing = 50; // espacio entre estrellas
            // estrellas como tal
            for (let i = 0; i < nLevels; i++) {
                let isCompleted = this.levelsCompleted.returnIfLevelCompletedOnLocation(zone.name, i);
                let starTexture = isCompleted ? 'completedLevel' : 'uncompletedLevel';
                let star = this.add.image(zone.x + i * starSpacing, zone.y, starTexture).setScale(0.25);
                // tween to guapo
                this.tweens.add({
                    targets: star,
                    scaleX: -0.25,
                    duration: 800,
                    yoyo: true,
                    repeat: -1,
                    ease: 'Sine.easeInOut',
                });
                // se añade la estrella al grupo
                this.allStars.add(star);
            }
        })
    }

    enterLevel(image, nodeName, startingDialog, levelsList, mision) {
        this.scene.sleep();
        this.scene.launch('locationScene', {
            character: this.professor,
            skin: this.skin,
            background: image,
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory,
            locationNode: nodeName,
            globalAura: this.globalAura,
            startingDialog: startingDialog,
            level: levelsList,
            mision: mision,
            misionCompleted: this.misionCompleted
        })
    }

    goToShop(nodeName, startingDialog) {
        this.scene.sleep();
        this.scene.launch('shopScene', {
            character: this.professor,
            skin: this.skin,
            background: "battleBackgrSixSeven",
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory,
            locationNode: nodeName,
            globalAura: this.globalAura,
            startingDialog: startingDialog,
            misionCompleted: this.misionCompleted
        })
    }

    openInventory() {
        this.scene.sleep();
        this.scene.launch('inventoryScene', {
            character: this.professor,
            skin: this.skin,
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory,
            globalAura: this.globalAura,
            misionCompleted: this.misionCompleted
        })

    }

    goToKojima(nodeName) {
        if (this.globalAura >= 0) {
                 this.scene.sleep();
        this.scene.launch('locationScene', {
            character: this.professor,
            skin: this.skin,
            background: "AuraBG",
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory,
            locationNode: nodeName,
            globalAura: this.globalAura,
            startingDialog: "continue?",
            misionCompleted: this.misionCompleted
        })
        }
    }
    updateAuraBar() {
        if (this.globalAura <= 100) auraBar.fillRect(AURA_BAR_X + 8, AURA_BAR_Y + 8, INI_BAR_LENGHT + MIN_AURA_BAR_LENGHT * this.globalAura, AURA_BAR_HEIGHT - 2 * 8);
    }

};
// Clase creada por Juan José de Reyna Godoy.

import { levels } from "../Data/data.js";
import locationsRegister from "../objects/levelsRegister.js";
import { misionCondition } from "../Data/data.js";
import mapNode from "../objects/mapNode.js"
import misionIndicator from "../objects/misionIndicator.js";
import { dialogs } from "../Data/data.js";

export class locationScene extends Phaser.Scene {

    constructor() {
        super({ key: 'locationScene' });
    }

    init(data) {
        // Estas variables se usarán en esta escena
        this.professor = data.character;
        this.skin = data.skin;
        this.levelsCompleted = data.levelsCompleted;
        this.inventory = data.inventory;
        this.locationNode = data.locationNode;
        this.globalAura = data.globalAura;

        this.locationBackground = data.background;
        this.startingDialog = data.startingDialog;
        this.level = data.level;
        this.mision = data.mision;
        this.misionCompleted = data.misionCompleted;

        this.isOngoingExit = false;

        // // Definir el aura que da 
        // if(this.locationNode == 'arcade') this.auraToGive = auraArcade;
        // else if(this.locationNode == 'crossing') this.auraToGive = auraCrossing;
        // else if(this.locationNode == 'alley') this.auraToGive = auraAlley;
        // else if(this.locationNode == 'seven_six_seven') this.auraToGive = auraShop;
    }

    create() {
        // salir con el escape
        this.input.keyboard.on('keydown-ESC', () => {
            if(this.isOngoingExit) return;
            this.isOngoingExit = true;

            this.sound.play('backSound', { volume: 0.5 });
            // delay para el sfx
            this.time.delayedCall(200, () => {
                this.backToMap();
            });
        });

        // la musica se reanuda si estaba pausada
        let generalBGM = this.registry.get('generalBGM');
        if (generalBGM && !generalBGM.isPlaying) {
            generalBGM.resume();
        }
        // fondo :3
        this.Background = this.add.image(0, 0, this.locationBackground).setOrigin(0, 0);
        // el fondo del callejón tiene que ser redimensiodado pero no quiero afectar al resto
        if (this.locationBackground === 'locationBackgrAlley') {
            this.Background.setScale(0.2);
        }

        let auxmision = misionCondition[this.mision];
        //Configuramos el sufijo para elagir el dialogo que sea según si se cumple la mision o no
        if(this.levelsCompleted.checkMisionCondition(this.mision) && !this.misionCompleted[auxmision.index]){
        this.condition = "mision";
        }
        else{
            this.condition = "";
        }
        
        this.BackButton = new mapNode(this,35,35,'exitButton',()=>{this.backToMap()}, 2)
        //this.add.image(0, 0, 'BackButton').setOrigin(0, 0).setInteractive();

        const npcByLocation ={
            locationBackgrAlley: 'npcTrakatra',
            locationBackgrCrossing: 'npcThief',
            locationBackgrSixSeven: 'npcWorker',
            locationBackgrArcade: 'npcKFC'
        }

        if (npcByLocation[this.locationBackground]) {
            this.auxname = npcByLocation[this.locationBackground];
        }
        else if (this.locationBackground === 'AuraBG'){
            this.auxname = 'Kojima'
        } 
        else {
            this.node = dialogs[this.startingDialog];
            this.auxname = (this.node.name === "Jugador") ? this.professor + "NPC" : this.node.name;
        }

        this.textButtonScale = (this.locationBackground === 'AuraBG') ? 4 : 2.167;
        this.textButtonX = (this.locationBackground === 'AuraBG') ? 400 : 250;
        this.textButtonY = (this.locationBackground === 'AuraBG') ? 750 : 600;
        this.TextButton = new mapNode(this,this.textButtonX,this.textButtonY,this.auxname,()=>{this.loadTextScene()}, this.textButtonScale) //this.add.image(200, 200, 'BackButton').setOrigin(0, 0).setInteractive();
        this.TextButton.setOrigin(0.5,1)
        //this.misionIndicator = new misionIndicator(this,400,200,'alert','',()=>{return this.levelsCompleted.checkMisionCondition(this.mision) && !this.misionCompleted[auxmision.index] })
        
        // se comprueba que haya misión
        const isMisionAvailable = this.levelsCompleted.checkMisionCondition(this.mision) && !this.misionCompleted[auxmision.index];
        // texto de misión
        this.misionText = this.add.text(400, 100, 'Misión disponible!', {
            fontFamily: 'Comic Sans MS',
            fontSize: '28px',
            fontStyle: 'bold',
            color: '#fffbe6',
            stroke: '#ff1e1e',
            strokeThickness: 6
        })
        .setOrigin(0.5)
        .setVisible(isMisionAvailable);
        if (this.misionText.postFX) {
            this.misionText.postFX.addGlow(0xff2a2a, 4, 0, false, 0.1, 12); // brillito :3
        }
        this.tweens.add({
            targets: this.misionText,
            scale: { from: 1.12, to: 0.88 },
            alpha: { from: 1, to: 0.72 }, // para el brillo
            duration: 650,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.selectedNode = this.TextButton;
        this.BackButton.nodeDown = this.TextButton;
        this.BackButton.nodeRight = this.TextButton;
        this.TextButton.nodeUp = this.BackButton;
        //this.TextButton.nodeDown = BattleButton[0];
        this.TextButton.nodeLeft = this.BackButton;

        if(this.level != null){
         //Vamos a leer el nivel que metamos (da igual cual sea ya que todos comparten zona)
        let auxLevel = levels[this.level];
        //Vemos cuantos niveles tiene la zona especificada
        
        this.nLevels = this.levelsCompleted.returnNumberOfLevels(auxLevel.levelZone);
       
        //Creamos un nombre auxiliar, (este será igual al que hemos metido pero sin el ultimo número)
        let i = 0;
        //Vamos leyendo el nombre del nivel de entrada hasta tener nuestro auxiliar
        this.auxLevelName = '';
        while(this.level[i] != '0'){
            this.auxLevelName += this.level[i];
            i++;
        }
        //Este nombre lo usaremso para decirle al nodo de batalla a que batalla debe ir
        this.auxLevelName += '0';

        //Creamos un array de nodos
        const BattleButton=[];
        //Creamos los nodos de los niveles
        for(let i = 0 ; i<this.nLevels;i++)
        {
            BattleButton.push(new mapNode(this,550,300+100*i,'lvl'+ (i+1) + 'Button',()=>{this.goToLevel(this.auxLevelName+(i+1))}, 3.67)); 
            new misionIndicator(this,700,300+100*i,'completedLevel','uncompletedLevel',()=>{return this.levelsCompleted.returnIfLevelCompletedOnLocation(auxLevel.levelZone, i)}).setOrigin(0.5).setScale(0.35);   
        }
        //Ajustamos el primer nodo de batalla (lo hacemos aparte porque necesita conectarse con text)
        if (BattleButton.length > 0) {
            this.TextButton.nodeRight = BattleButton[0];
            BattleButton[0].nodeLeft = this.TextButton;
            BattleButton[0].nodeUp = this.BackButton;
        }
       
        //Conectamos el resto de nodos de batalla conectando ese al anterior, al siguiente y al backbutton
        for (let i = 0; i < this.nLevels; i++) {
            BattleButton[i].nodeLeft = this.TextButton;
            // si hay un nodo anterior, lo conectamos hacia arriba
            if (i > 0) {
                BattleButton[i].nodeUp = BattleButton[i - 1];
            }
            // si hay un nodo siguiente, lo conectamos hacia abajo
            if (i < this.nLevels - 1) {
                BattleButton[i].nodeDown = BattleButton[i + 1];
            }
        }
       }
        else
        {
            this.nLevels = 0;
        }

    }
    goToLevel(level) {
        // se pausa la música del mapa si está sonando
        let generalBGM = this.registry.get('generalBGM');
        if (generalBGM) {
            generalBGM.pause();
        }
        // se carga la escena pasando los datos necesarios
        this.scene.start('songScene', {
            character: this.professor, skin: this.skin,
            locationBackground: this.locationBackground,
            inventory: this.inventory, locationNode: this.locationNode, globalAura: this.globalAura,
            levelsCompleted: this.levelsCompleted,
            level: level,startingDialog:this.startingDialog,
            mision:this.mision,
            misionCompleted:this.misionCompleted
        });
    }
    backToMap() {
        this.scene.stop();
        this.scene.wake('japanLevelSelector', {
            character: this.professor,
            skin: this.skin,
            inventory: this.inventory,
            globalAura: this.globalAura,
            locationNode: this.locationNode,
            levelsCompleted: this.levelsCompleted,
            misionCompleted: this.misionCompleted
        });
    }
    loadTextScene() {
        this.scene.start('dialogScene', {
            levelsCompleted: this.levelsCompleted,
            character: this.professor,
            skin: this.skin,
            inventory: this.inventory,
            globalAura: this.globalAura,
            initialNode: this.initialNode, text: "",
            background: this.locationBackground,
            startingDialog: this.startingDialog,
            condition:this.condition,
            level: this.level,
            mision:this.mision,
            misionCompleted:this.misionCompleted
        });
    }
}


const auraArcade = 10;
const auraShop = 10;
const auraCrossing = 10;
const auraAlley = 10;

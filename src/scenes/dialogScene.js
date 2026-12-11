import { dialogs, levels } from "../Data/data.js";
import dialogManager from "../objects/dialogManager.js";

export class dialogScene extends Phaser.Scene {

    constructor() {
        super({ key: "dialogScene" });
    }

    init(data) {

        // Estas variables se usarán en esta escena
        this.professor = data.character;
        this.skin = data.skin;
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;
        this.initialNode = data.locationNode;

        this.startingDialog = data.startingDialog;
        this.condition = data.condition;
        this.level = data.level
        

        //Manejamos el texto a leer y el sprite del enemigo (WIP)
        this.text = data.text;
        this.enemySprite;
        this.background = data.background;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;
        this.mision = data.mision;
        this.misionCompleted = data.misionCompleted;
        
        this.isOngoingExit = false;
    }

    create()
    {
        /*this.input.keyboard.on('keydown-ESC', () => {
            if(this.isOngoingExit) return;
            this.isOngoingExit = true;

            this.sound.play('backSound', { volume: 0.5 });
            // delay para el sfx
            this.time.delayedCall(200, () => {
                this.backToLocationScene();
            }); 
        });//genera conflicto en la tienda*/
        this.SceneBackGround = this.add.image(0, 0, this.background).setOrigin(0, 0);
        this.SceneBackGround.setDepth(-10);

        this.dialogManager = new dialogManager(this,400,430,'textBox',this.startingDialog+this.condition,this.professor);
       
        // botón de salir (solo visual)
        //this.add.image(35,35,'exitButton').setOrigin(0.5).setScale(0.7);
    }

     backToLocationScene() {
        this.scene.start('locationScene', {
            character: this.professor, skin: this.skin, inventory: this.inventory,
            globalAura: this.globalAura, 
            locationNode: this.locationNode, 
            levelsCompleted:this.levelsCompleted
            ,background:this.background,
            level:this.level,
            startingDialog:this.startingDialog,
            mision:this.mision,
            misionCompleted:this.misionCompleted
        });
    }
}

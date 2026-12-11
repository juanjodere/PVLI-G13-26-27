// Clase creada por Juan José de Reyna Godoy.

import player from "../objects/player.js";
import Item from "../objects/item.js"
import Inventory from "../objects/inventory.js";
import { objects } from "../Data/data.js";

//const anims = {}

export class inventoryScene extends Phaser.Scene {

    constructor(){
        super({ key: 'inventoryScene' });
    }

    init(data){
        
        // Estas variables se usarán en esta escena
        this.skin = data.skin;
        this.inventory = data.inventory;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;
        this.professor = data.character;
        this.globalAura = data.globalAura;
        this.misionCompleted = data.misionCompleted;

    }

    create(){

        this.isOngoingExit = false;
        this.add.image(this.cameras.main.width / 2, 0, 'inventoryBackground').setOrigin(0.5, 0).setScale(12.5);

        let text_name;
        let item;

        // Se renderizan los Slots y se renderizan items o interrogaciones.
        {

            // Skins
            {
                this.add.image(125 + 250, 7 + 5, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 80, 5 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 250, 7 + 5 + 125, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 80, 5 + 125 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 250, 7 + 5 + 250, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 80, 5 + 250 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 250, 7 + 5 + 375, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 80, 5 + 375 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);
            }
            
            // Mission
            {
                this.add.image(500, 5 + 16, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["cafe"])) {text_name = objects["cafe"].sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 80, 5 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(500, 16 + 5 + 125, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["cajaVacia"])) {text_name = objects["cajaVacia"].sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 80, 5 + 125 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(500, 5 + 16 + 250, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["wallet"])) {text_name = objects["wallet"].sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 80, 5 + 250 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(500, 5 + 16 + 375, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["tacataca"])) {text_name = objects["tacataca"].sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 80, 5 + 375 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);
            }
            
            // Collectables
            {
                this.add.image(125 + 500, 5 + 25, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["jobAplication"])) {text_name = objects["jobAplication"].sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 80, 5 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 500, 25 + 5 + 125, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["onigiri"])) {text_name = objects["onigiri"].sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 80, 5 + 125 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 500, 5 + 25 + 250, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["trakatra"])) {text_name = objects["trakatra"].sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 80, 5 + 250 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);

                this.add.image(125 + 500, 5 + 25 + 375, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(objects["disco"])) {text_name = objects["disco"].sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 80, 5 + 375 + 85, text_name).setOrigin(0.5,0.5).setDepth(0.5).setScale(0.15);
            }
            
        }

        // Se crea el botón de salir con su funcionalidad.
        {

        const exitButton = this.add.image(35, 50, 'exitButton').setOrigin(0.5, 0.5).setInteractive();

        exitButton.on('pointerdown',()=>{
            this.sound.play('enterSound', { volume: 0.5 });
            this.backToMap();
        });
        exitButton.on('pointerover',()=>{
            this.sound.play('moveSound', { volume: 0.5 });
            exitButton.setScale(1.1);
        });
        exitButton.on('pointerout',()=>{exitButton.setScale(1)});

        }
        // tmb se puede salir con el escape
        this.input.keyboard.on('keydown-ESC', () => {
            this.triggerExit();
        });
        // Renderiza al profe
        {

            if (this.professor != "Pablo"){
                
                this.player = new player(this, this.game.config.width / 4, this.game.config.height / 2 - 50, {name: this.professor, skin:this.skin }).setOrigin(0.5, 0.5).setScale(0.6);
    
            }    
            else{
                
                this.player = new player(this, this.game.config.width / 4, this.game.config.height / 2 - 8, {name: this.professor, skin:this.skin }).setOrigin(0.5, 0.5).setScale(0.51);
        
            }

        }

    }

    backToMap(){

        this.scene.stop();
        this.scene.wake('japanLevelSelector', {
            character: this.professor,
            skin: this.skin,
            inventory: this.inventory,
            globalAura: this.globalAura,
            locationNode: this.locationNode,
            levelsCompleted: this.levelsCompleted,
            misionCompleted : this.misionCompleted})

    }

    triggerExit(){
      if(this.isOngoingExit) return;
      this.isOngoingExit = true;

      this.sound.play('backSound', { volume: 0.5 });
      // delay para el sfx
      this.time.delayedCall(200, () => {
        this.backToMap();
      });
   }

}
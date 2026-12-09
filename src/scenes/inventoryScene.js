// Clase creada por Juan José de Reyna Godoy.

import player from "../objects/player.js";
import Item from "../objects/item.js"
import Inventory from "../objects/inventory.js";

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
                this.add.image(125 + 250 + 48, 5 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 250, 7 + 5 + 125, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 48, 5 + 125 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 250, 7 + 5 + 250, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 48, 5 + 250 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 250, 7 + 5 + 375, 'inventorySlotClear').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 250 + 48, 5 + 375 + 52, text_name).setScale(4).setOrigin(0,0);
            }
            
            // Mission
            {
                this.add.image(500, 5 + 16, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('useCoffee', 'mission'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 48, 5 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(500, 16 + 5 + 125, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('useCase', 'mission'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 48, 5 + 125 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(500, 5 + 16 + 250, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('useTacaTaca', 'mission'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 48, 5 + 250 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(500, 5 + 16 + 375, 'inventorySlotMid').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('useWallet', 'mission'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(500 + 48, 5 + 375 + 52, text_name).setScale(4).setOrigin(0,0);
            }

            // Collectables
            {
                this.add.image(125 + 500, 5 + 25, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('collectSushi', 'collectable'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 48, 5 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 500, 25 + 5 + 125, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('collectKFC', 'collectable'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 48, 5 + 125 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 500, 5 + 25 + 250, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('collectTrakatra', 'collectable'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 48, 5 + 250 + 52, text_name).setScale(4).setOrigin(0,0);

                this.add.image(125 + 500, 5 + 25 + 375, 'inventorySlotDark').setScale(2).setOrigin(0,0);
                if(this.inventory.haveObject(new Item('collectJob', 'collectable'))) {text_name = item.sprite}
                else text_name = 'interrogacion'
                this.add.image(125 + 500 + 48, 5 + 375 + 52, text_name).setScale(4).setOrigin(0,0);
            }
            
        }

        // Se crea el botón de salir con su funcionalidad.
        {

        const exitButton = this.add.image(5, 25, 'exitButton').setOrigin(0,0).setInteractive();

        exitButton.on('pointerdown',()=>{this.backToMap()});
        exitButton.on('pointerover',()=>{exitButton.setScale(1.1)});
        exitButton.on('pointerout',()=>{exitButton.setScale(1)});

        }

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

}
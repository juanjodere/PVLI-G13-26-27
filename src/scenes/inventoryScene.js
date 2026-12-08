// Clase creada por Juan José de Reyna Godoy.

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

        for(let i = 0; i < 2; ++i){

            this.add.image(i * 125, 5, 'inventorySlotClear').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'skin'))){text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 48, 5 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125, 5 + 125, 'inventorySlotClear').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 48, 5 + 125 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125, 5 + 250, 'inventorySlotClear').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'skin'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 48, 5 + 250 + 47, text_name).setScale(4).setOrigin(0,0);

        }
        
        for(let i = 0; i < 2; ++i){

            this.add.image(i * 125 + 250, 7 + 5, 'inventorySlotMid').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'mission'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 250 + 48, 5 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 250, 7 + 5 + 125, 'inventorySlotMid').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'mission'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 250 + 48, 5 + 125 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 250, 7 + 5 + 250, 'inventorySlotMid').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'mission'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 250 + 48, 5 + 250 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 250, 7 + 5 + 375, 'inventorySlotMid').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'mission'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 250 + 48, 5 + 375 + 47, text_name).setScale(4).setOrigin(0,0);

        }

        for(let i = 0; i < 2; ++i){

            this.add.image(i * 125 + 500, 5 + 17, 'inventorySlotDark').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'collectable'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 500 + 48, 5 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 500, 17 + 5 + 125, 'inventorySlotDark').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'collectable'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 500 + 48, 5 + 125 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 500, 5 + 17 + 250, 'inventorySlotDark').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'collectable'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 500 + 48, 5 + 250 + 47, text_name).setScale(4).setOrigin(0,0);

            this.add.image(i * 125 + 500, 5 + 17 + 375, 'inventorySlotDark').setScale(2).setOrigin(0,0);
            if(this.inventory.haveObject(item = new Item('IsmaDefaultIcon', 'collectable'))) {text_name = item.sprite}
            else text_name = 'interrogacion'
            this.add.image(i * 125 + 500 + 48, 5 + 375 + 47, text_name).setScale(4).setOrigin(0,0);
            
        }

        const exitButton = this.add.image(117, 427, 'exitButton').setOrigin(0,0).setInteractive();

        exitButton.on('pointerdown',()=>{this.backToMap()});
        exitButton.on('pointerover',()=>{exitButton.setScale(1.1)});
        exitButton.on('pointerout',()=>{exitButton.setScale(1)});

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
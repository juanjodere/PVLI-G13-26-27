// Clase creada por Juan José de Reyna Godoy.

import mapNode from "../objects/mapNode.js";
import Item from "../objects/item.js"
import Inventory from "../objects/inventory.js";
import { objects } from "../Data/data.js";

export class shopScene extends Phaser.Scene {

    constructor(){
        super({ key: 'shopScene' });
    }

    init(data){

        // Se usan en esta escena

        this.dialog = data.startingDialog;
        this.misionCompleted = data.misionCompleted;
        this.globalAura = data.globalAura;
        this.inventory = data.inventory;
        this.professor = data.character;
        this.locationBackground = data.background;
        this.levelsCompleted = data.levelsCompleted;

        // No se usan en esta escena.

        this.locationNode = data.locationNode;
        this.skin = data.skin;


    }

    create(){

        this.inventory.addMoney(9999);

        // Background
        this.Background = this.add.image(0, 0, this.locationBackground).setOrigin(0, 0);

        // Arrays de sprites de los objetos, y constantes para las posiciones de los objetos en la tienda.
        {
            this.missionSprites = ['useCoffee', 'useCase', 'useTacaTaca', 'useWallet'];
            this.missionDataIDs = ["cafe", "cajaVacia", "tacataca", "wallet"]
            this.missionObjects = [];
            this.skinSprites = [];
            this.skinObjects = [];
        }

        // Salir con el escape
        {
            this.input.keyboard.on('keydown-ESC', () => {
                if(this.isOngoingExit) return;
                this.isOngoingExit = true;

                this.sound.play('backSound', { volume: 0.5 });
                // delay para el sfx
                this.time.delayedCall(200, () => {
                    this.backToMap();
                });
            });
        }

        // Salir con el botón
        this.BackButton = new mapNode(this,35,35,'exitButton',()=>{this.backToMap()}, 2).setOrigin(0.5, 0.5);

        // Crea el NPC
        {

        }

        // Crea los objetos de skins
        {
            const DIST_ENTRE_SKINS_X = 100;
            const DELT_ENTRE_SKINS_X = 100;
            const DIST_ENTRE_SKINS_Y = 0;
            const DELT_ENTRE_SKIN_Y = 100;
            const ESCALA_SKINS = 0.5;

            for(let i = 0; i < this.skinSprites.length; ++i){

                this.skinObjects.push(new mapNode(this, DIST_ENTRE_SKINS_X * i + DELT_ENTRE_SKINS_X,
                    DIST_ENTRE_SKINS_Y * i + DELT_ENTRE_SKINS_Y, this.missionSprites[i],
                    ()=>{this.buyObject(new Item(this.missionSprites[i], "mission", 0))}, ESCALA_SKINS));

            }
        }

        // Crea los objetos de misión
        {
            
            const DIST_ENTRE_OBJETOS_X = 100;
            const DELT_ENTRE_OBJETOS_X = 100;
            const DIST_ENTRE_OBJETOS_Y = 0;
            const DELT_ENTRE_OBJETOS_Y = 100;
            const ESCALA_OBJETOS = 0.5;

            for(let i = 0; i < this.missionSprites.length; ++i){

                this.missionObjects.push(new mapNode(this, DIST_ENTRE_OBJETOS_X * i + DELT_ENTRE_OBJETOS_X,
                    DIST_ENTRE_OBJETOS_Y * i + DELT_ENTRE_OBJETOS_Y, this.missionSprites[i],
                    ()=>{

                        if(!this.inventory.haveObject(objects[this.missionDataIDs[i]])) {

                            this.buyObject(objects[this.missionDataIDs[i]]);
                            this.SetPurchased(objects[this.missionDataIDs[i]]);

                        } 
                        else{

                            this.OnAlreadyPurchased(objects[this.missionDataIDs[i]]);

                        }

                    },
                    ESCALA_OBJETOS));

                if( this.inventory.haveObject( this.missionObjects[i] ) ){
                    this.SetPurchased(objects[this.missionDataIDs[i]]);
                }

            }
        
        }

        // Nodo inicial
        {
            this.selectedNode = this.missionObjects[0];
        }

        // Determina las conexiones de nodos entre los objetos de misión.
        {


            for(let i = 0; i < this.missionObjects.length; ++i){
                
            this.missionObjects[i].setOrigin(0.5, 0.5);

                if (i == 0) {
                    
                    this.missionObjects[i].nodeRight = this.missionObjects[i + 1];
                    this.missionObjects[i].nodeLeft = this.missionObjects[this.missionObjects.length - 1];
                    
                } else if (i == this.missionObjects.length - 1) {
                    
                    this.missionObjects[i].nodeRight = this.missionObjects[0];
                    this.missionObjects[i].nodeLeft = this.missionObjects[i - 1];

                }
                else {

                    this.missionObjects[i].nodeRight = this.missionObjects[i + 1];
                    this.missionObjects[i].nodeLeft = this.missionObjects[i - 1];

                }
                
                    this.missionObjects[i].nodeUp = this.BackButton;
                    
                    this.missionObjects[i].nodeDown = null;

            }

        }

        // Determina las conexiones de nodos entre los objetos de skins.
        {

            for(let i = 0; i < this.skinObjects.length; ++i){

            this.skinObjects[i].setOrigin(0.5, 0.5);

                if (i == 0) {
                    
                    this.skinObjects[i].nodeRight = this.skinObjects[i + 1];
                    this.skinObjects[i].nodeLeft = this.skinObjects[this.skinObjects.length - 1];
                    
                } else if (i == this.skinObjects.length - 1) {
                    
                    this.skinObjects[i].nodeRight = this.skinObjects[0];
                    this.skinObjects[i].nodeLeft = this.skinObjects[i - 1];

                }
                else {

                    this.skinObjects[i].nodeRight = this.skinObjects[i + 1];
                    this.skinObjects[i].nodeLeft = this.skinObjects[i - 1];

                }
                
                this.skinObjects[i].nodeUp = null;
                    
                this.skinObjects[i].nodeDown = null;

            }

        }

        // Conexiones del BackButton
        {
            this.BackButton.nodeDown = this.missionObjects[0];
        }

        // Conexiones del NPC
        {

        }

    }

    backToMap(){
        this.scene.stop();
        this.scene.wake('japanLevelSelector', {character: this.professor, skin: this.skin, inventory: this.inventory, 
            globalAura: this.globalAura, locationNode: this.locationNode, levelsCompleted: this.levelsCompleted,misionCompleted:this.misionCompleted
        });
    }

    buyObject(obj){
    
        if (obj.type == "skin"){

            this.OnNoMoneyToBuy(obj);

            if (obj.price <= this.inventory.getMoney()){
                this.inventory.addObject(obj);
                this.inventory.removeMoney(obj.price);
                
                this.OnSuccesfullPurchase(obj)
            }
        }
        else if (obj.type == "mission"){

            this.OnNoMoneyToBuy(obj);

            if (obj.price <= this.inventory.getMoney()){
                
                console.log("ahora si que he comprao");
                this.inventory.addObject(obj);
                this.inventory.removeMoney(obj.price);
                
                this.OnSuccesfullPurchase(obj)
            }
        }
        else if (obj.type == "collectable"){

            this.OnNoMoneyToBuy(obj);

            if (obj.price <= this.inventory.getMoney()){
                this.inventory.addObject(obj);
                this.inventory.removeMoney(obj.price);

                this.OnSuccesfullPurchase(obj);
            }
        }

    }

    talkToWorker(){

        this.scene.start('dialogScene', {

            levelsCompleted: this.levelsCompleted,
            character: this.professor,
            skin: this.skin,
            inventory: this.inventory,
            globalAura: this.globalAura,
            initialNode: this.initialNode, text: "",
            background: this.locationBackground,
            startingDialog: this.startingDialog,
            misionCompleted: this.misionCompleted

        });
        
    }

    OnNoMoneyToBuy(obj){

    }

    OnSuccesfullPurchase(obj){
        
    }

    OnAlreadyPurchased(obj){

    }

    SetPurchased(obj){

    }

}

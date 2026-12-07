import mapNode from "../objects/mapNode.js";
import mapCursor from "../objects/mapCursor.js";
import locationsRegister from "../objects/levelsRegister.js";

export class japanLevelSelector extends Phaser.Scene {


    constructor() {
        super({ key: 'japanLevelSelector' })
    }

    init(data){

        // Estas variables se usarán en esta escena
        this.professor = data.character;
        this.skin = data.skin;
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;
        this.initialNode = data.locationNode;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;
    }

    create() {
        // Creamos el fondo
        //Hacemmos un evento en on wake ( ya que vamso a dormir la escena) que haga lo mismo que el init
        this.events.on('wake',(sys,data)=>{
            
        // Estas variables se usarán en esta escena
        this.professor = data.character;
        this.skin = data.skin;
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;
        this.initialNode = data.locationNode;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;

        updateAuraBar();

        })
        this.Background = this.add.image(0, 0, 'levelSelectorBG').setOrigin(0, 0);

        // Creamos los nodos sin conectar
        this.alley = new mapNode(this, 734, 544, 'alleyIco', ()=>{this.enterLevel("locationBackgrAlley",this.selectedNode, "alleyDial01", "alley01","mision")}).setOrigin(0.5, 0.5);
        this.donQuijote = new mapNode(this, 400, 67, 'donQuijoteIco',()=>{this.goToShop(this.selectedNode, "")}).setOrigin(0.5, 0.5);
        this.trainStation = new mapNode(this, 925, 434, 'trainStationIco', ()=>{this.enterLevel("",this.selectedNode)}).setOrigin(0.5, 0.5);
        this.shibuyaCrossing = new mapNode(this, 777, 200, 'shibuyaCrossIco', ()=>{this.enterLevel('locationBackgrCrossing',this.selectedNode, "shibuyaDial01", "crossing01","")}).setOrigin(0.5, 0.5);
        this.arcade = new mapNode(this, 345, 245, 'arcadeIco',()=>{this.enterLevel('locationBackgrArcade',this.selectedNode, "arcadeDial01", "arcade02","arcadeMision")}).setOrigin(0.5, 0.5);
        this.sixSevenStore = new mapNode(this, 365, 475, '67elevenIco',()=>{this.enterLevel('locationBackgrSixSeven',this.selectedNode,"dialog","sixseven02","shibuyaMision")}).setOrigin(0.5, 0.5);

        /* // Asignamos la variable del nodo seleccionado en función de 
        if(this.initialNode == "don_quijote") this.selectedNode = this.donQuijote;
        else if(this.initialNode == "alley") this.selectedNode = this.alley;
        else if(this.initialNode == "train_station") this.selectedNode = this.trainStation;
        else if (this.initialNode == "crossing") this.selectedNode = this.shibuyaCrossing;
        else if(this.initialNode == "arcade") this.selectedNode = this.arcade;
        else if (this.initialNode == "seven_six_seven") this.selectedNode = this.sixSevenStore;
        else this.selectedNode = this.donQuijote; */
        
        //Leemos el nodo inicial y si no lo encontramos ponemos el tren por defecto
        if(this.initialNode)
        {
            this.selectedNode = this.initialNode
        }
        else
        {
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
        this.nodeLeft = this.sixSevenStore;

        //Creamos el iconito del jugador;
        //TODO CAMBIAR PARA QUE SE AJSUTE SEGÚN SKIN ELEGIDA
        this.cursor = new mapCursor(this, this.selectedNode.x, this.selectedNode.y,this.professor+this.skin+"Icon").setOrigin(0.5, 0.5).setScale(0.2, 0.2);
        this.cameras.main.startFollow(this.cursor);
        this.cameras.main.setBounds(0, 0, 1358, 802);

        //this.Background.setScale(2,2);

        const UIBOX_HEIGHT = this.cameras.main.height / 10;

        const AURA_BAR_X = 50;
        const AURA_BAR_Y = 15;
        const TOTAL_AURA_BAR_LENGHT = this.cameras.main.width / 2;
        const INI_BAR_LENGHT = TOTAL_AURA_BAR_LENGHT / 20;
        const MIN_AURA_BAR_LENGHT = (TOTAL_AURA_BAR_LENGHT - INI_BAR_LENGHT * 2) / 100;
        const AURA_BAR_HEIGHT = UIBOX_HEIGHT - AURA_BAR_Y * 2;

        const UIBox = this.add.graphics();

        UIBox.fillStyle(0xFFC5DC, 1);
        UIBox.fillRect(0, 0, this.cameras.main.width, this.cameras.main.height / 10);

        const exitButton = this.add.image(this.cameras.main.width - 75, 3, 'exitButton').setOrigin(0,0).setInteractive();

        exitButton.on('pointerdown',()=>{this.openInventory()});

        const auraBox = this.add.graphics();
        auraBox.fillStyle(0xffcf90, 0.9);
        auraBox.setDepth(0);
        auraBox.fillRect(AURA_BAR_X, AURA_BAR_Y, TOTAL_AURA_BAR_LENGHT, AURA_BAR_HEIGHT);

        const auraBar = this.add.graphics();
        auraBar.fillStyle(0xffe6c3, 0.9);
        auraBar.setDepth(0.1);
        auraBar.fillRect(AURA_BAR_X + 8, AURA_BAR_Y + 8, INI_BAR_LENGHT, AURA_BAR_HEIGHT - 2 * 8);

        const fire = this.add.image(20, 5, 'fire').setOrigin(0,0).setScale(0.055).setDepth(0.2);

        fire.setScrollFactor(0);
        UIBox.setScrollFactor(0);
        exitButton.setScrollFactor(0);
        auraBox.setScrollFactor(0);
        auraBar.setScrollFactor(0);

    }

    enterLevel(image, nodeName,startingDialog,levelsList,mision){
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
            mision:mision})
    }

    goToShop(nodeName, startingDialog){
        this.scene.sleep();
        this.scene.launch('shopScene', {
            character: this.professor, 
            skin: this.skin, 
            background: "battleBackgrSixSeven",
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory, 
            locationNode: nodeName, 
            globalAura: this.globalAura,
            startingDialog: startingDialog})
    }

    openInventory(){
        this.scene.sleep();
        this.scene.launch('inventoryScene', {
            character: this.professor, 
            skin: this.skin, 
            levelsCompleted: this.levelsCompleted,
            inventory: this.inventory, 
            globalAura: this.globalAura})

    }

    updateAuraBar(){
        if(this.globalAura <= 100) auraBar.fillRect(AURA_BAR_X + 8, AURA_BAR_Y + 8, INI_BAR_LENGHT + MIN_AURA_BAR_LENGHT * this.globalAura, AURA_BAR_HEIGHT - 2 * 8);
    }

};
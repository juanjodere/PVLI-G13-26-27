import mapNode from "../objects/mapNode.js";
import locationsRegister from "../objects/levelsRegister.js";
export class CharacterSelectorScene extends Phaser.Scene {

    constructor() {
        super({ key: "charSelScene" });
    }

    init(data){

        // Estas variables se usarán en esta escena
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;
        this.initialNode = data.locationNode;

        // Estas se necesitan solo para pasar esta información a otra escena.
        this.levelsCompleted = data.levelsCompleted;
     
        
    }

    create() {

        this.Background = this.add.image(0, 0, "skyBackground").setOrigin(0, 0);
       
        // musica de fondo
        this.selectSong = this.sound.add('charSelectorSong', {
            loop: true,
            volume: 0.7
        });
        this.selectSong.play();

        //Las funciones las pasamos con ()=> porque si no javascript evalua la funcion en lugar de "Guardarla"
        this.Toni = new mapNode(this, 170, 300, 'ToniDefaultIdle',()=>{selectCharacter(this,"Toni","Default")}, 1.2).setOrigin(0.5, 0.5);
        this.Pablo = new mapNode(this, 395, 300, 'PabloDefaultIdle',()=>{selectCharacter(this,"Pablo","Default")}, 1.2).setOrigin(0.5, 0.5);
        this.Isma = new mapNode(this, 620, 300, 'IsmaDefaultIdle',()=>{selectCharacter(this,"Isma","Default")}, 1.2).setOrigin(0.5, 0.5);
       
        this.Toni.nodeRight = this.Pablo;
        this.Toni.nodeLeft = this.Isma;

        this.Pablo.nodeLeft = this.Toni;
        this.Pablo.nodeRight = this.Isma;
        
        this.Isma.nodeLeft = this.Pablo;
        this.Isma.nodeRight = this.Toni;

        this.selectedNode = this.Isma;
    }
   
}

function selectCharacter(thisScene,name,skin){   
    // se para la música de fondo
    if(thisScene.selectSong){
        thisScene.selectSong.stop();
    }
    thisScene.scene.start('japanLevelSelector', {
        character: name, skin: skin, levelsCompleted:thisScene.levelsCompleted, inventory: thisScene.inventory,
        locationNode: null, globalAura: 0,misionCompleted:[false,false,false,false]
    })
        
}
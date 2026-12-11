import mapNode from "../objects/mapNode.js";
export class endScene extends Phaser.Scene{

    constructor(){
    super({key:"endScene"});
    }
    init(data){
        this.levelsCompleted = data.levelsCompleted;
        this.inventory = data.inventory;
        this.globalAura = data.globalAura;

    }
    create(){
        // se pausa la música del mapa si está sonando
        let generalBGM = this.registry.get('generalBGM');
        if (generalBGM) {
            generalBGM.pause();
        }
        console.log(this.levelsCompleted);
         console.log(this.inventory);
          console.log(this.globalAura);

          //TODO CONDICIONES DE IMAGEN DE FIN
          if(this.globalAura){

          }
        
         this.Background = this.add.image(0, 0, this.locationBackground).setOrigin(0, 0);
         
         this.mapNode = new mapNode(this,400,500,'startButton',()=>{
           this.scene.stop('japanLevelSelector');
            this.scene.start('MainMenuScene');
         });
         this.selectedNode = this.mapNode;
       
    }

}
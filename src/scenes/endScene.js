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
        this.Background = this.add.image(0, 0, 'endBg').setOrigin(0, 0).setScale(0.4);
        // olee
        this.applause = this.sound.add('applauseSound', { volume: 1.1, loop:false });
        this.applause.play();

        const centerX = this.cameras.main.centerX;
        const centerY = this.cameras.main.centerY + 100;

        this.endText = this.add.text(centerX, centerY, '¡Enhorabuena, lo has logrado!', {
            fontFamily: 'Comic Sans MS',
            fontSize: '42px',
            fontStyle: 'bold',
            color: '#fffbe6',
            stroke: '#cb14fe',
            strokeThickness: 6
        })
        .setOrigin(0.5)
        .setDepth(5);

        // Brillo (comprobando postFX por si el renderer es Canvas)
        if (this.endText.postFX) {
            this.endText.postFX.addGlow(0xff3b5c, 4, 0, false, 0.12, 12);
        }

        // Tween que se contrae y vuelve a su tamaño
        this.tweens.add({
            targets: this.endText,
            scale: { from: 1, to: 0.85 },
            alpha: { from: 1, to: 0.85 },
            duration: 700,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        if(this.globalAura){

        }    
         this.mapNode = new mapNode(this,400,500,'startButton',()=>{
            this.scene.stop('japanLevelSelector');
            this.scene.start('MainMenuScene');
         });
         this.selectedNode = this.mapNode;
       
    }

}
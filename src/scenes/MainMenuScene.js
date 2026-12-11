import Inventory from "../objects/inventory.js";
import locationsRegister from "../objects/levelsRegister.js";


export class MainMenuScene extends Phaser.Scene
{
   constructor()
   {
      super({key:"MainMenuScene"});
   }
   preload(){
   }

   create(){
      //musica de fondo
      let menuMusic = this.sound.get('mainMenuSong');
      if (!menuMusic) {
         menuMusic = this.sound.add('mainMenuSong', { volume: 0.5, loop: true });
      }
      if (!menuMusic.isPlaying) {
         menuMusic.play({ volume: 0.5, loop: true });
      }

      //Añadimos la imagen del fondo
      const mainMenuBg = this.add.image(400,300,'menuBG');
      mainMenuBg.setScale(0.4);
      const StartButton = this.add.image(400,400,'startButton').setInteractive();
      StartButton.setScale(1.5);
      const CreditsButton = this.add.image(400,500,'creditsButton').setInteractive();
      CreditsButton.setScale(1.5);

      //Manejo del botón de los creditos
      CreditsButton.on('pointerdown',()=>{
         this.sound.play('enterSound', { volume: 0.5 });
         this.scene.start('CreditsScene');
      })
      CreditsButton.on('pointerover',()=>{
         this.sound.play('moveSound', { volume: 0.5 });
         CreditsButton.setScale(1.7);
      });
      CreditsButton.on('pointerout',()=>{CreditsButton.setScale(1.5)});
       //Manejo del botón de start
     
      StartButton.on('pointerdown',() => {
         this.sound.play('enterSound', { volume: 0.5 });
         // se para la música de fondo
         const menuMusic = this.sound.get('mainMenuSong');
         if (menuMusic && menuMusic.isPlaying) {
            menuMusic.stop();
         }
         const lvls = new locationsRegister();

         // Añadimos las localizaciones con sus niveles.
         lvls.addLocation('Arcade',[false,false]);
         lvls.addLocation('Crossing',[false]);
         lvls.addLocation('Alley',[false]);
         lvls.addLocation('SevenSixSeven',[false,false]);

         this.scene.start('charSelScene', {character: null, skin: null, levelsCompleted: lvls, inventory: new Inventory(),
            locationNode: null, globalAura: 0})
      })
      StartButton.on('pointerover',()=>{
         this.sound.play('moveSound', { volume: 0.5 });
         StartButton.setScale(1.7);
      });
      StartButton.on('pointerout',()=>{StartButton.setScale(1.5)});
    }
    update()
    {

    }

    //FUNCIONES DE FUERA
    //ATENCIÓN, SI SE USA THIS EN UNA FUNCION,HACE REFERENCIA A LA FUNCIÓN, NO A LA CLASE
     
}
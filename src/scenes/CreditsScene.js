export class CreditsScene extends Phaser.Scene
{
 constructor()
 {
    super({key:"CreditsScene"})
 }
  create()
  {
   
      this.Background = this.add.image(0, 0, "skyBackground").setOrigin(0, 0);

      this.isOngoingExit = false;
      const creditsBg = this.add.image(400,450,'creditsBG')
      creditsBg.setScale(0.3);
      //this.add.image(400,300,'Credits');
      const exitButton = this.add.image(20,25,'exitButton').setOrigin(0,0).setInteractive();
      // pintado de los nombres
      this.name1 = this.add.text(92, 167, 'Juan José de Reyna Godoy', {
         fontFamily: 'Comic Sans MS',
         fontSize: '50px',
         fill: '#ffffff',
         stroke: '#000000',
         strokeThickness: 4
      });
      this.name2 = this.add.text(92, 267, 'Leo Reyes Funk', {
         fontFamily: 'Comic Sans MS',
         fontSize: '50px',
         fill: '#ffffff',
         stroke: '#000000',
         strokeThickness: 4
      });
      this.name3 = this.add.text(92, 367, 'Alejandro Jiménez Rojo', {
         fontFamily: 'Comic Sans MS',
         fontSize: '50px',
         fill: '#ffffff',
         stroke: '#000000',
         strokeThickness: 4
      });

      exitButton.on('pointerdown',()=>{this.triggerExit1()});
      exitButton.on('pointerover',()=>{
         this.sound.play('moveSound', { volume: 0.5 });
         exitButton.setScale(1.1);
      });
      exitButton.on('pointerout',()=>{exitButton.setScale(1)});

      // tmb se puede salir con el escape
      this.input.keyboard.on('keydown-ESC', () => {
         this.triggerExit2();
      });
  }

  // salida click
  triggerExit1(){
      if(this.isOngoingExit) return;
      this.isOngoingExit = true;

      this.sound.play('enterSound', { volume: 0.5 });
      this.scene.start('MainMenuScene');
  }
  // salida escape
   triggerExit2(){
      if(this.isOngoingExit) return;
      this.isOngoingExit = true;

      this.sound.play('backSound', { volume: 0.5 });
      // delay para el sfx
      this.time.delayedCall(200, () => {
         this.scene.start('MainMenuScene');
      });
   }
}
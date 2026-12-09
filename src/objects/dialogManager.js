import { dialogs } from "../Data/data.js";

export default class dialogManager extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, dialogBox, dialogNode,teacher) {
        super(scene, x, y, dialogBox);

        this.scene = scene;
        this.index = 0;
        this.internalIndex = 0;

        this.optionA = scene.add.sprite(x+200,y-50,'Abutton').setOrigin(0.5);
        this.optionB = scene.add.sprite(x+200,y+50,'Bbutton').setOrigin(0.5);

        //Constantes para frenar el texto
        this.writeDelay = 60;
        this.timer = 0;
        this.choosenOption = false;

        //Variables del texto (primer nodo y texto)
        this.node = dialogs[dialogNode];
        this.maxIndex = this.node.text.length;
        this.text = scene.add.text(x, y,"",{
             wordWrap: {
                width: 400,
                height:200
              }
        }).setOrigin(0.5);
        this.setDepth(-1);
        //Controles
        this.enter = scene.input.keyboard.addKey('ENTER');
        this.cursors = scene.input.keyboard.createCursorKeys();
        if(this.node.name == "Jugador")
        {
         
         this.npc = scene.add.image(400,270,teacher+"NPC").setScale(0.3);
            this.npc.setDepth(-9);
        }
        else
        {
            this.npc = scene.add.image(400,210,this.node.name).setScale(0.5);
            this.npc.setDepth(-9);
            
        }

        scene.add.existing(this);
    }

    preUpdate(time, deltaTime) {
        super.preUpdate(time, deltaTime);
        this.manageOptions(deltaTime);
        this.talk(deltaTime);
        this.updateText(deltaTime);
    }

    talk() {

        if (Phaser.Input.Keyboard.JustDown(this.enter)) {
            //Comprobamos hasta max-1 ya que si lo hacemos hasta max, se crea un dialogo vacio, debemos no entrar cuando ya estamos en el final
            if (this.index < this.maxIndex - 1) {
                ++this.index;
                this.text.text = ""
                this.internalIndex = 0;
            }
            else {
                //Comprobación cuando hemos terminado de leer el array de texto del nodo actual y queremos pasar al siguiente
                
                //Leemos la función que nos devuelve un index
                let index = 0;
                if (this.node.choice) {
                      index = this.node.action(this.choosenOption,this.scene.inventory,this.scene.misionCompleted);
                }
                
                //Comprobación para ver que no se haya llamado al final del juego (es un 67 porque le da aura)
                if(index == 67)
                {
                    this.scene.scene.start('endScene',{
                        levelsCompleted:this.scene.levelsCompleted,
                        inventory:this.scene.inventory,
                        globalAura:this.scene.globalAura
                    })
                    return;
                }

                //Vemos cual es el siguiente nodo según el indice y comprobames que no sea nulo, si es nulo volvemos
                if(this.node.nextNode[index] == null)
                {
                    this.scene.backToLocationScene();
                }
                else{
                //asignamos el siguiente nodo y limpiamos las variables en caso de haber otro nodo
                this.node = dialogs[this.node.nextNode[index]];
                this.maxIndex = this.node.text.length;
                this.index = 0;
                this.internalIndex = 0;
                this.text.text = "";
                }


            }

        }
    }
    updateText(deltaTime) {
        if (this.index < this.maxIndex) {
            let max = this.node.text[this.index].length;
            if (this.internalIndex < max && this.timer > this.writeDelay) {
                this.text.text += this.node.text[this.index][this.internalIndex];
                this.internalIndex++;
                this.timer = 0;
            }
            else {
                this.timer += deltaTime;
            }
        }
    }
    manageOptions(deltaTime) {
        if (this.node.choice) {
            if (Phaser.Input.Keyboard.JustDown(this.cursors.down)) {
                this.choosenOption = false;
            }
            else if (Phaser.Input.Keyboard.JustDown(this.cursors.up)) {
                this.choosenOption = true;
            }
            //Manejamos el tamaño de los nodos para hacerlos bonitos
            if(this.choosenOption)
            {
                this.optionA.setScale(0.5,0.5);
                this.optionB.setScale(0.3,0.3);
            }
            else
            {
                this.optionB.setScale(0.5,0.5);
                this.optionA.setScale(0.3,0.3);
            }
        }
       this.optionA.visible = this.node.choice && this.index == this.maxIndex - 1 ;
       this.optionB.visible = this.node.choice && this.index == this.maxIndex - 1;

    }
}
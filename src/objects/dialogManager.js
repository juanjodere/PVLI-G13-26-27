import { dialogs } from "../Data/data.js";

export default class dialogManager extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, dialogBox, dialogNode, teacher) {
        super(scene, x, y, dialogBox);
        this.setVisible(false);

        this.scene = scene;
        this.teacher = teacher;
        this.index = 0;
        this.internalIndex = 0;

        // nueva caja de texto
        this.boxWidth = 780;
        this.boxHeight = 160;
        this.boxX = x - this.boxWidth / 2;
        this.boxY = y;

        this.boxGraphics = scene.add.graphics().setDepth(0);
        this.drawDialogBox();

        // opciones
        // estilo
        const optionStyle = {
            fontFamily: 'Comic Sans MS',
            fontSize: '200px',
            fontStyle: 'bold',
            color: '#ff2a4b',
            stroke: '#ffffff',
            strokeThickness: 5,
            shadow: {
                offsetX: 3,
                offsetY: 4,
                color: '#000000',
                blur: 6,
                stroke: true,
                fill: true
            }
        };
        // opciones como tal
        this.optionA = scene.add.text(200, 200, 'A', optionStyle)
            .setOrigin(0.5)
            .setDepth(2)

        this.optionB = scene.add.text(600, 200, 'B', optionStyle)
            .setOrigin(0.5)
            .setDepth(2)
        // brillito
        if (this.optionA.postFX) {
            this.optionA.postFX.addGlow(0xff3b5c, 4, 0, false, 0.12, 10);
        }
        if (this.optionB.postFX) {
            this.optionB.postFX.addGlow(0xff3b5c, 4, 0, false, 0.12, 10);
        }
        // pulso para evitar problemas al escalar
        this.optionAPulse = { value: 1 };
        this.optionBPulse = { value: 1 };
        // tweens
        this.optionATween = scene.tweens.add({
            targets: this.optionA,
            value: { from: 1.12, to: 0.88 },
            y: 190,
            duration: 420,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        this.optionBTween = scene.tweens.add({
            targets: this.optionB,
            value: { from: 1.12, to: 0.88 },
            y: 190,
            duration: 420,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        //Constantes para frenar el texto
        this.writeDelay = 60;
        this.timer = 0;
        this.choosenOption = false;

        //Variables del texto (primer nodo y texto)
        this.node = dialogs[dialogNode];
        this.maxIndex = this.node.text.length;
        this.text = scene.add.text(
            this.boxX + this.boxWidth / 2,
            this.boxY + this.boxHeight / 2,
            "",
            {
                fontSize: '20px',
                color: '#ffffff',
                align: 'center',
                wordWrap: {
                    width: this.boxWidth - 180
                }
            }
        ).setOrigin(0.5);
        this.setDepth(1);

        // etiqueta de quien habla
        this.speakerLabel = scene.add.text(this.boxX + 135, this.boxY - 18, "", {
            fontFamily: 'Comic Sans MS',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#efddff',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5).setDepth(2);

        // nombre de los npcs
        this.npcByNodeName = {
            npcThief: 'Ladroncete',
            npcWorker: "Trabajador 7sixseven",
            npcKFC: "Coronel",
            npcTrakatra: "Trakatrá"
        }
        this.npcByLocation = {
            locationBackgrAlley: "npcTrakatra",
            locationBackgrCrossing: "npcThief",
            locationBackgrSixSeven: "npcWorker",
            locationBackgrArcade: "npcKFC",
            DonQuijoteMenu: "npcWorker",
            AuraBG: "Kojima"
        }

        //Controles
        this.enter = scene.input.keyboard.addKey('ENTER');
        this.cursors = scene.input.keyboard.createCursorKeys();

        // sprite y name tag
        if (this.node.name == "Jugador") {
            this.npc = scene.add.image(400, 300, teacher + "NPC").setScale(0.7);
            this.npc.setDepth(-5);
        }
        else {
            this.npc = scene.add.image(400, 250, this.npcByNodeName[this.node.name]).setScale(0.8);
            this.npc.setDepth(-5);
        }
        this.updateSpeaker(); // cualquier cosa que falte

        scene.add.existing(this);
    }

    // caja del texto
    drawDialogBox() {
        this.boxGraphics.clear();

        // caja de texto
        this.boxGraphics.fillStyle(0x141622, 1);
        this.boxGraphics.fillRoundedRect(this.boxX, this.boxY, this.boxWidth, this.boxHeight, 14);
        this.boxGraphics.lineStyle(3, 0xffffff, 0.9);
        this.boxGraphics.strokeRoundedRect(this.boxX, this.boxY, this.boxWidth, this.boxHeight, 14);

        // etiquetita superior para el nombre de quien habla
        const tagWidth = 230;
        const tagHeight = 45;
        const tagX = this.boxX + 20;
        const tagY = this.boxY - tagHeight + 4;

        this.boxGraphics.fillStyle(0x252942, 1);
        this.boxGraphics.fillRoundedRect(tagX, tagY, tagWidth, tagHeight, 8);
        this.boxGraphics.lineStyle(2, 0xed85ff, 1);
        this.boxGraphics.strokeRoundedRect(tagX, tagY, tagWidth, tagHeight, 8);
    }

    // etiqueta para que se actualice si cambia el personaje
    updateSpeaker() {
        if (!this.node) return;
        if (this.node.choice) {
            if (this.scene.background === 'AuraBG') {
                this.speakerLabel.setText(this.node.name);
                this.npc.setTexture('Kojima');
                this.npc.setPosition(400, 200);
                this.npc.setScale(1.4);
            } else {
                this.speakerLabel.setText(this.teacher);
                this.npc.setTexture(this.node.name);
                //console.log('Textura actual:', this.npc.texture.key);
                this.npc.setPosition(400, 250);
                this.npc.setScale(0.8);
            }
        } else {
            if (this.node.name === "Jugador") {
                this.speakerLabel.setText(this.teacher);
                this.npc.setTexture(this.teacher + "NPC");
                this.npc.setPosition(400, 300);
                this.npc.setScale(0.7);
            }
            else if (this.node.name === "System") {
                this.speakerLabel.setText(this.node.name);
                this.npc.setTexture(this.npcByLocation[this.scene.background]);
                this.npc.setPosition(400, 250);
                this.npc.setScale(0.8);
            }
            else {
                this.speakerLabel.setText(this.npcByNodeName[this.node.name]);
                this.npc.setTexture(this.node.name);
                this.npc.setPosition(400, 250);
                this.npc.setScale(0.8);
            }
        }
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
                    index = this.node.action(this.choosenOption, this.scene.inventory, this.scene.misionCompleted);
                }

                //Comprobación para ver que no se haya llamado al final del juego (es un 67 porque le da aura)
                if (index == 67) {
                    this.scene.scene.start('endScene', {
                        levelsCompleted: this.scene.levelsCompleted,
                        inventory: this.scene.inventory,
                        globalAura: this.scene.globalAura
                    })
                    return;
                }
                //Comprobación para ver si venimos de la escena de tienda
                if (index == 6767) {
                    this.scene.scene.start('shopScene', {
                        character: this.scene.professor, skin: this.scene.skin, inventory: this.scene.inventory,
                        globalAura: this.scene.globalAura,
                        locationNode: this.scene.locationNode,
                        levelsCompleted: this.scene.levelsCompleted
                        , background: this.scene.background,
                        level: this.scene.level,
                        startingDialog: this.scene.startingDialog,
                        mision: this.scene.mision,
                        misionCompleted: this.scene.misionCompleted
                    });
                }

                //Vemos cual es el siguiente nodo según el indice y comprobames que no sea nulo, si es nulo volvemos
                if (this.node.nextNode[index] == null) {
                    this.scene.backToLocationScene();
                }
                else {
                    //asignamos el siguiente nodo y limpiamos las variables en caso de haber otro nodo
                    this.node = dialogs[this.node.nextNode[index]];
                    this.maxIndex = this.node.text.length;
                    this.index = 0;
                    this.internalIndex = 0;
                    this.text.text = "";
                    this.updateSpeaker();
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
            if (Phaser.Input.Keyboard.JustDown(this.cursors.right)) {
                this.choosenOption = false;
            }
            else if (Phaser.Input.Keyboard.JustDown(this.cursors.left)) {
                this.choosenOption = true;
            }
            //Manejamos el tamaño de los nodos para hacerlos bonitos
            const baseScaleA = this.choosenOption ? 1.0 : 0.6;
            const baseScaleB = !this.choosenOption ? 1.0 : 0.6;

            this.optionA.setScale(baseScaleA * this.optionAPulse.value);
            this.optionB.setScale(baseScaleB * this.optionBPulse.value);

            // Pequeño salto proporcional al tamaño
            this.optionA.y = 200 - (this.optionAPulse.value - 1) * 45 * baseScaleA;
            this.optionB.y = 200 - (this.optionBPulse.value - 1) * 45 * baseScaleB;

            this.optionA.setAlpha(this.choosenOption ? 1 : 0.75);
            this.optionB.setAlpha(!this.choosenOption ? 1 : 0.75);
        }
        this.optionA.visible = this.node.choice && this.index == this.maxIndex - 1;
        this.optionB.visible = this.node.choice && this.index == this.maxIndex - 1;

    }
}
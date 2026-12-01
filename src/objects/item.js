// Clase creada por Juan José de Reyna Godoy.

export default class Item{

    constructor(sprite, type, price = 0){

        this.sprite = sprite;
        this.type = type;
        this.price = price;

    }

    getType(){
        return this.type
    }

    getPrice(){ 
        return this.precio
    }

    SetType(t){
        if(typeof(t) === "string") this.type = t;
    }

    SetPrice(p){
        if(typeof(p) === "number") this.price = p;
    }
}
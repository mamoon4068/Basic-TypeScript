// class Chai {
//     flavour: string;
//     price: number

//     constructor(flavour: string){
//         this.flavour = flavour
//         console.log(this)
//     }
// }

// const masalaChai = new Chai("Ginger")
// masalaChai.flavour = "masala"

class Chai {
    public flavor: string = "Masala"

    private secretIngredients = "Cardamom"

    reveal(){
        return this.secretIngredients // ok
    }
    
}
class Shop {
    protected shopName = "Chai corner"
}
class Branch extends Shop {
    getName(){
        return this.shopName //ok
    }
}



// read only 

class Cup{
    readonly capacity: number = 250

    constructor(capacity:number){
        this.capacity = capacity
    }
}

class ModerChai {
    private _sugar = 2

    get suger(){
        return this._sugar
    }

    set suger(value:number){a
        if(value > 5) throw new Error("Too sweet");
        this._sugar = value
    }
}

//static mamber
class EkChai {
    static shopName = "Chaicode caffe"

    constructor(public flavour: string){}
}
console.log(EkChai.shopName);

// abstract classes

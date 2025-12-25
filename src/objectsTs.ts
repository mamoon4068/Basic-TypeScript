const chai = {
    name : "Masala chai",
    price : 20,
    isHot: true

}

//declaring object type
let tea: {
    name: string,
    price: number,
    isHot: boolean
}
tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}

const adrakChai: Tea = {
    name: "Adrakh Chai",
    price: 25,
    ingredients: ["ginger", "tea leaves"]
}

type Cup = {size: string};
let smallCup: Cup = {size: "200ml"}

let bigCup = {size: "500ml", material: "steel"}

smallCup = bigCup

type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Arabica"}
const chaiBrew:Brew = coffee

type ChaiOrder = {
    name?:string;
    quantity?:number
}
const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order);
}

placeOrder({
    name: "Masala Chai",
    quantity: 2
})

type Chai = {
    name: string;
    price: number;
    isHot: boolean;
    ingrediants: string[]
}

type BasicChaiInfo = Pick<Chai, "name" | "price">;

const chaiInfo: BasicChaiInfo = {
    name: "Lemon Tea",
    price: 30
}

type ChaiNew = {
    name: string;
    price: number;
    isHot: boolean;
    secretIngredients: string;

}
type PubliChai = Omit<Chai, "secretIngredients">;
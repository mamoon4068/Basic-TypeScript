const chaiFlavours: string[] = ["Masala", "Adrak"]
const chaiPrice: number[] =[10, 20]

const rating: Array<number> = [4.5, 5.0]

type Chai = {
    name: string;
    price: number
}
const menu: Chai[] = [
    {name: "Masala", price: 15},
    {name: "Adrak", price: 25},
]

// two dimensnal array 

const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
]

let chaiTuple: [string, number];


let userInfo: [string, number, boolean?]
userInfo = ["mamoon", 100]
userInfo = ["yusuf", 100, true]

const location: readonly [number, number] = [28.66, 32.22]

const chaiItems: [name: string, price:number] = ["Masala", 25]

enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE

enum Status {
    PENDING = 100,
    SERVED,//110
    CANCELLED//102
}

enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger"
}
function makeChai(type: ChaiType){
    console.log(`Making: ${type}`);
}
makeChai(ChaiType.GINGER)
// makeChai("masala")
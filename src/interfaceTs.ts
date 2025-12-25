type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeChai(order: ChaiOrder) {
    console.log(order);
}
function serveChai(order: ChaiOrder) {
    console.log("Serving chai:", order);
}

interface TeaRecipe {
    water: number;
    milk: number;
}

// class MasalaChai implements TeaRecipe {
//     water = 100;
//     milk = 50;
// }

interface CupSize {
    size: "small" | "Large"
}
class Chai implements CupSize {
    size: "small" | "Large" = "small";
}

type TeaType = "Green"| "Black" | "Herbal";

function orderChai(t: TeaType) {
    console.log(t);
}
type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra

const cup: MasalaChai = {
    teaLeaves: 2,
    masala: 1
}

type User = {
    username: string;
    bio?: string;
}

const u1: User = {username: "mamoon khan"}
const u2: User = {username: "mamoon khan", bio: "hitesh.ai"}

type Config = {
    readonly appName: string
    version: number
}

const cfg: Config = {
    appName : "Masterji",
    version: 1
}

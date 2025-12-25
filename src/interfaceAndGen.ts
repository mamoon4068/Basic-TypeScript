interface Chai {
    flaour: string
    price: number
    milk?: boolean;
}

const masala: Chai = {
    flaour: "masala",
    price: 30,
};

//index signature
interface ChaiRatings {
    [flavor: string]: number
}

const ratings: ChaiRatings = {
    masala: 4.5,
    ginger:4.5,
}

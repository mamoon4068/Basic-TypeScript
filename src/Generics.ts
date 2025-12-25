function WrapInArray<T>(item: T): T[]{
    return [item]
}

WrapInArray("masala")
WrapInArray(42)
WrapInArray({flavor: "Ginger"})

function pair<A, B>(a: A, b: B): [A, B]{
    return [a, b]
}

pair("masala", 20)
pair("masala", {flavor: "Ginger"})

interface Box<T> {
    context: T
}

const numberBox: Box<number> = {context: 10}
const stringBox: Box<string> = {context: "string"}

interface ApiPromise<T>{
    status: number,
    data: T
}
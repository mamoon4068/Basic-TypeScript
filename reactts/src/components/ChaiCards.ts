

interface ChaiCardProps {
    name: string;
    price: number;
    isspecial?: boolean;
}

export function ChaiCard({name, price, isspecial = false}: ChaiCardProps){
    return (
        <article>
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            {isspecial && <span>Special</span>}
        </article>
    )
}
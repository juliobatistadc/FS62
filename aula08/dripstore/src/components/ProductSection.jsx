import Card from "./Card.jsx"
import img from '../assets/tenis.svg'
import { useEffect, useState } from "react"

function ProductSection() {
    const [produtos, setProdutos] = useState([]);
    useEffect(()=>{
        async function fetchData(){
            const dataFetch = await fetch("http://localhost:3000/v1/product/10/1");
            const data = await dataFetch.json();
            console.log(data)
            setProdutos(data.message);
        }
        
        fetchData();
    }, []);
    
    const listaCards = []
    console.log(produtos)
    
    for (let i = 0; i < produtos?.length; i++) {
        const item = produtos[i]
        // console.log(item)
        listaCards.push(<Card key={item.id} desconto={item.discount} src={img} alt={""} tipo={""} produto={item.name} genero={""} preco={item.price} id={item.id} />)
    }

    return (
        <>
            <div className="flex gap-[5%] flex-wrap items-center justify-center">
                {listaCards}
            </div>
        </>
    )
}

export default ProductSection
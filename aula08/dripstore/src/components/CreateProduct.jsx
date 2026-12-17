import { useEffect, useState } from "react"
import Input from "./Input"

const CreateProduct = () => {
    const [value, setValue] = useState({ enabled: false, name: "", slug: "", useInMenu: false, stock: 0, description: "", discount: 0, price: 0 });

    console.log(value)
    function newValue(key, value) {
        setValue(actualValue => ({ ...actualValue, [key]: value }));
    }

    async function fetchData(e) {
        e.preventDefault()
        const dataFetch = await fetch("http://localhost:3000/v1/product", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(value),
        });

        const data = await dataFetch.json();
        console.log(data)
    }

    const fields = [
        { label: 'enabled', type: "checkbox" },
        { label: 'name' },
        { label: 'slug' },
        { label: 'useInMenu', type: "checkbox" },
        { label: 'stock' },
        { label: 'description' },
        { label: 'discount' },
        { label: 'price' }
    ]

    return (
        <>
            <form action="" onSubmit={(e) => fetchData(e)}>
                {
                    fields.map((field) => (
                        <Input uniqueState={true} key={field.label} valor={value[field.label]} onChange={newValue} label={field.label} htmlfor={field.label} type={field.type} placeholder={field.label} />
                    ))
                }
                <button>Criar</button>
            </form>
        </>
    )
}

export default CreateProduct
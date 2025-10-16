import { useState } from "react"
import { v4 as uuid } from 'uuid';

function ShoppingListForm({addItem}) {
    const [formData, setFormData] = useState({ product: "", quantity: 0 })
    const handleChange = (env) => {
        setFormData(currData => {
            return {
                ...currData, [env.target.name]: env.target.value
            }
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        addItem(formData);
        setFormData({ product: "", quantity: 0 });
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="product">Product Name</label>
            <input
                type="text" placeholder="product name"
                name="product" id="product" onChange={handleChange}
                value={formData.product} />
            
            <label htmlFor="quantity">Quantity Name</label>
            <input
                type="number" placeholder="quantity name"
                name="quantity" id="quantity" onChange={handleChange}
                value={formData.quantity} />
            <button>Add Item</button>
        </form>
    )
}

export default ShoppingListForm
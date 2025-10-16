import { useState } from "react"
import { useForm } from "react-hook-form";
import { v4 as uuid } from 'uuid';

function ValidatedShoppingListForm({addItem}) {
    const [formData, setFormData] = useState({ product: "", quantity: 0 })
    const { register, handleSubmit, formState: { errors } } = useForm({
        mode: "onChange", defaultValues: { product: "", quantity: 0 }
    });
  
    const onSubmit = (data) => {
      addItem(data);
      setFormData({ product: "", quantity: 0 });
    }

    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="product">Product Name</label>
        <input
          type="text"
          placeholder="product name"
          name="product"
          id="product"
          {...register("product", {
            required: "Product Name cannot be empty",
            minLength: {
              value: 2,
              message: "Product name must be at least 2 characters long",
            },
          })}
        />
        {errors.product && <p style={{color: "red", margin: 0}}>{errors.product.message}</p>}

        <label htmlFor="quantity">Quantity Name</label>
        <input
          type="number"
          placeholder="quantity name"
          name="quantity"
          id="quantity"
          {...register("quantity", {
            required: "Quantity is required",
            min: {
              value: 1,
              message: "Quantity must be at least 1",
            },
          })}
        />
        {errors.quantity && (
            <p style={{ color: "red", margin: 0 }}>{errors.quantity.message}</p>
        )}
        <button>Add Item</button>
      </form>
    );
}

export default ValidatedShoppingListForm
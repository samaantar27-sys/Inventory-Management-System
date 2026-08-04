const form = document.getElementById("form")
const NameInput = document.getElementById("name")
const CategoryInput = document.getElementById("category")
const PriceInput = document.getElementById("price")
const QuantityInput = document.getElementById("quantity")
const message = document.getElementById("message")

form.addEventListener("submit",AddProduct)

async function AddProduct(event){
    event.preventDefault()
    try {

        const name = NameInput.value;
        const category = CategoryInput.value;
        const price = Number(PriceInput.value);
        const quantity = Number(QuantityInput.value);

        const product = {
            name,
            category,
            price,
            quantity
        };

        const response = await fetch("http://localhost:3000/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const result = await response.json();

        message.textContent = result.message

    } catch(error) {
        message.textContent = error.message
    }
}
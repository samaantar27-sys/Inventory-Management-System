 const form = document.getElementById("form")
 const NameInput = document.getElementById("name")
 const CategoryInput = document.getElementById("category")
 const PriceInput = document.getElementById("price")
 const QuantityInput = document.getElementById("quantity")
 const btn = document.getElementById("btn")
 const message = document.getElementById("message")

const id = new URLSearchParams(window.location.search).get("id")

async function LoadProduct(){
    const response = await fetch(`http://localhost:3000/products/${id}`)

    const product = await response.json()

    NameInput.value = product.name
    CategoryInput.value = product.category
    PriceInput.value = product.price
    QuantityInput.value = product.quantity

}
LoadProduct()

 form.addEventListener("submit",EditProduct)

 async function EditProduct(event){
    event.preventDefault()
    try{
        const name = NameInput.value
        const category = CategoryInput.value
        const price = Number(PriceInput.value)
        const quantity = Number(QuantityInput.value)

        const product = {
            name,
            category, 
            price,
            quantity
        }
        const response = await fetch(`http://localhost:3000/products/${id}`,
           { method: "PUT",
            headers:{
            "Content-Type": "application/json"},
            body : JSON.stringify(product)
           }
           
        )

        const result = await response.json()

        message.textContent = result.message



    }
    catch(error){
        message.textContent = error.message
    }


 }


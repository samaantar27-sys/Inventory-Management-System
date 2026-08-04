const id = new URLSearchParams (window.location.search).get("id")
const card = document.getElementById("card")
async function ShowProduct(){
   const response = await fetch(`http://localhost:3000/products/${id}`,
    {
        method: "GET"
    }
   )
   
   const product = await response.json()
   
   const CardData = document.createElement("div")
   CardData.className = "card-body"
   CardData.innerHTML = `
   <h5 class="card-title">${product.name}</h5> 
   <h6 class="card-subtitle">ID: ${product.id}</h6>
   <p class="card-text">Category: ${product.category}</p> 
   <p class="card-text">Price: ${product.price}</p> 
   <p class="card-text">Quantity: ${product.quantity}</p> 
  <a href="EditProduct.html?id=${product.id}" class=" btn id="edit">Edit</a>
   <button class=" btn" id="btn">Delete</button>
   `
   card.appendChild(CardData)
   const edit = document.getElementById("edit")
   
   const btn = document.getElementById("btn")

   btn.onclick = async function DeleteProduct(){
    const response = await fetch(`http://localhost:3000/products/${id}`,
        {method : "DELETE"}
    )
    const result = await response.json()
    if(response.ok){
        window.location.href = "AllProducts.html"
    }
    
}
}
ShowProduct()



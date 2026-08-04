const tbody = document.getElementById("tbody")

async function ShowProducts(){
     
    const response = await fetch("http://localhost:3000/products",
        {
            method: "GET"
        }
    )
    const products = await response.json()

    products.forEach(product => {
        const row = document.createElement("tr")
        row.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price}</td>
        <td>${product.quantity}</td>
        <td><a href="ShowProduct.html?id=${product.id}"><button class="btn btn-outline-info" type="submit" id="btn">Show</button></a></td>`

        tbody.appendChild(row)
    });
    }

ShowProducts()


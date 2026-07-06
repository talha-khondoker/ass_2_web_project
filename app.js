let cart = [];

const loadAllDrinks = (searchText = "a") => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
        .then(res => res.json())
        .then(data => {
            displayDrinks(data.drinks);
        });
};

const displayDrinks = (drinks) => {
    const productContainer = document.getElementById("product-container");
    productContainer.innerHTML = "";
    if (!drinks) {
        productContainer.innerHTML = `
            <div class="col-12">
                <div class="not-found">
                    <h2>No Drinks Found! Please use valid name</h2>
                </div>
            </div>
        `;
        return;
    }

    drinks.forEach(drink => {
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";
        col.innerHTML = `        
        <div class="card product-card h-100">
            <img src="${drink.strDrinkThumb}" class="card-img-top">
            <div class="card-body">
                <h5> ${drink.strDrink} </h5>
                <p> <strong>Category :</strong>  ${drink.strCategory} </p>
                <p> <strong>Instructions :</strong>  ${drink.strInstructions.slice(0,15)}... </p>
                <div class="d-flex justify-content-between mt-auto">
                    <button class="btn btn-success" onclick="addToCart('${drink.idDrink}','${drink.strDrink}','${drink.strDrinkThumb}')">
                      Add to Cart
                    </button>
                    <button class="btn btn-primary" onclick="showDetails('${drink.idDrink}')">
                      Details
                    </button>
                </div>
            </div>
        </div>
        `;
        productContainer.appendChild(col);
    });
};


const searchDrink = () => {
    const text = document.getElementById("search-field").value.trim();
    if(text===""){
        loadAllDrinks("a");
    }
    else{
        loadAllDrinks(text);
    }

};

const addToCart = (id,name,image)=>{
    if(cart.length>=7){
        alert("You can't add more than 7 drinks!");
        return;
    }
    if(cart.find(item=>item.id===id)){
        alert("This drink is already added.");
        return;
    }
    cart.push({
        id,
        name,
        image
    });

    updateCart();
};

const updateCart = ()=>{
    document.getElementById("cart-count").innerText = cart.length;
    const cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = "";
    cart.forEach((item,index)=>{
        const tr = document.createElement("tr");
        tr.innerHTML = `        
            <td>${index+1}</td>
            <td>  <img src="${item.image}" width="50">  </td>
            <td>${item.name}</td>
        `;
        cartContainer.appendChild(tr);
    });
};


const showDetails = (id)=>{
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res=>res.json())
    .then(data=>{
        const drink = data.drinks[0];
        document.getElementById("modal-body").innerHTML = `
            <img src="${drink.strDrinkThumb}" class="img-fluid">
            <h3 class="mt-3"> ${drink.strDrink} </h3>
            <p> <strong>Category :</strong> ${drink.strCategory} </p>
            <p> <strong>Alcoholic :</strong> ${drink.strAlcoholic} </p>
            <p> <strong>Glass :</strong> ${drink.strGlass} </p>
            <p> <strong>IBA :</strong> ${drink.strIBA || "N/A"} </p>

            <p> <strong>Instructions :</strong><br> ${drink.strInstructions} </p>
        `;
        const modal = new bootstrap.Modal(
            document.getElementById("detailsModal")
        );
        modal.show();
    });
};


loadAllDrinks();
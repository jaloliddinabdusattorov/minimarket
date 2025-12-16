import "./products.css";
import axios from "axios";

const productsElements = document.getElementById("products");
const  API = "https://fakestoreapi.com/products";
(async () => {
  try {
    const response = await axios.get(API);
    const products = response.data; 

    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />

        <div class="product-info">
          <h3 class="title">${product.title}</h3>

          <div class="price-row">
            <span class="price">$${product.price}</span>
            <button>Add to cart</button>
          </div>
        </div>
      `;

      card.querySelector("button").addEventListener("click", () => {
        window.dispatchEvent(
          new CustomEvent("add-to-cart", { detail: product })
        );
      });

      productsElements.appendChild(card);
    });
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
  }
})();
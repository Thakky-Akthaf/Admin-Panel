const form = document.getElementById('productForm');
const cardsContainer = document.getElementById('cardsContainer');
let editIndex = null;

let inputs = form.querySelectorAll("input");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
let c = 0;

inputs.forEach((input, index) => {
  input.style.display = index === 0 ? "block" : "none";
});
prevBtn.style.display = "none";

nextBtn.addEventListener("click", () => {

  if (inputs[c].value.trim() === "") {
    alert("Please fill out this field before moving to the next step.");
    return; 
  }




  if (c < inputs.length - 1) {
    inputs[c].style.display = "none";
    c++;
    inputs[c].style.display = "block";
  }

  prevBtn.style.display = c > 0 ? "block" : "none";
});

prevBtn.addEventListener("click", () => {
  if (c > 0) {
    inputs[c].style.display = "none";
    c--;
    inputs[c].style.display = "block";
  }

  prevBtn.style.display = c > 0 ? "block" : "none";
});

let products = JSON.parse(localStorage.getItem('products')) || [];
renderProducts();

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const price = document.getElementById('price').value;
  const address = document.getElementById('address').value;
  const status = document.getElementById('status').value;
  const imageInput = document.getElementById('image');

  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (event) {
      const imageUrl = event.target.result;
      const product = { price, address, status, imageUrl };

      if (editIndex !== null) {
        products[editIndex] = product;
        editIndex = null;
      } else {
        products.push(product);
      }

      localStorage.setItem('products', JSON.stringify(products));
      // window.location.href = 'Display.html';

      renderProducts();
      form.reset();

      inputs.forEach((input, index) => input.style.display = index === 0 ? "block" : "none");
      c = 0;
      prevBtn.style.display = "none";
    }
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    alert("Please select an image");
  }
});

function renderProducts() {
  cardsContainer.innerHTML = '';
  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${product.imageUrl}" alt="Product Image">
      <div class="card-details">
        <h3>Price: ₹${product.price}</h3>
        <p>Address: ${product.address}</p>
        <p>Status: ${product.status}</p>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    card.querySelector('.delete').addEventListener('click', () => {
      const confirmDelete = prompt("If you want to delete it, please type 'Delete'");
      if (confirmDelete === "Delete") {
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
      }
    });

    card.querySelector('.edit').addEventListener('click', () => {
      document.getElementById('price').value = product.price;
      document.getElementById('address').value = product.address;
      document.getElementById('status').value = product.status;
      editIndex = index;

      inputs.forEach((input, idx) => input.style.display = idx === 0 ? "block" : "none");
      c = 0;
      prevBtn.style.display = "none";
    });

    cardsContainer.appendChild(card);
  });
}
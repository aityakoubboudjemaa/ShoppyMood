
const paymentHTML = `
  <div class="payment-container" style="text-align: center;">
    <div class="logo">
      <img src="../images/logo-round.png" alt="Payment Logo" />
    </div>
    <p id="success-payment-msg" style="background-color: #e6ffed;
        border: 1px solid #28a745;
        color: #155724;
        padding: 1rem;
        display:none;
        border-radius: 8px;
        font-size: 1.1rem;
        text-align: center;
        box-shadow: 0 2px 5px rgba(0, 128, 0, 0.1);">Payment successful!</p>
    <h2>Secure Payment</h2>
    <input type="number" placeholder="Card Number" />
    <input type="number" placeholder="Security Code (CVV)" />
    <input type="tel" placeholder="Phone Number" />
    <input type="text" placeholder="Expiry Date (MM/YY)" />
    <button onclick="recupererPanel()" id="submitBtn">Submit Payment</button>
  </div>
`;

let panelCode;
let panel;

document.addEventListener("DOMContentLoaded", function () {
  const products = JSON.parse(localStorage.getItem('productTable')) || [];
  panel = document.getElementById('product-panel');


  if (products.length === 0) {
    panel.innerHTML = `
  <div style="
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
    border: 2px dashed #ccc;
    border-radius: 12px;
    background-color: #f9f9f9;
    color: #555;
    font-family: 'Segoe UI', sans-serif;
  ">
    <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="Empty Cart" style="width: 100px; opacity: 0.7; margin-bottom: 20px;">
    <h2 style="margin-bottom: 10px; font-size: 24px;">Your Cart is Empty</h2>
    <p style="font-size: 16px;">Looks like you haven't added anything yet.</p>
    <a href="./boutique.html" style="
      margin-top: 20px;
      padding: 12px 24px;
      background-color: #28a745;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-size: 16px;
      transition: background-color 0.3s ease;
    " onmouseover="this.style.backgroundColor='#218838'" onmouseout="this.style.backgroundColor='#28a745'">
      🛍️ Start Shopping
    </a>
  </div>
`;
    return;
  }

  let totalPrice = 0;
  const quantityMap = {};

  products.forEach((prod, index) => {
    if (!prod) return;

    const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexWrap = "wrap";
    container.style.alignItems = "center";
    container.style.justifyContent = "space-between";
    container.style.gap = "20px";
    container.style.width = "100%";
    container.style.marginBottom = "20px";

    const imageDiv = document.createElement("div");
    imageDiv.className = "product-image";
    imageDiv.innerHTML = `<img src="${prod.image}" alt="${prod.name}">`;

    const infoDiv = document.createElement("div");
    infoDiv.className = "product-info";
    infoDiv.innerHTML = `
      <h2>${prod.name}</h2>
      <div class="detail">Color: <span class="badge">${prod.color}</span></div>
      <div class="detail">Size: <span class="badge">${prod.size}</span></div>
      <div class="detail">Price: <span class="badge">${prod.price}</span></div>
    `;

    const quantityControls = document.createElement("div");
    quantityControls.className = "quantity-controls";

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "−";

    const quantity = typeof prod.quantity === 'number' && prod.quantity > 0 ? prod.quantity : 1;
   quantityMap[index] = quantity;
 
   const quantityDisplay = document.createElement("span");
   quantityDisplay.textContent = quantity;

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";

    quantityMap[index] = 1;
    const numericPrice = parseFloat(prod.price.replace(/[^\d.]/g, '')) || 0;
    totalPrice += numericPrice;
   // Bouton -
  minusBtn.onclick = () => {
  if (quantityMap[index] > 1) {
    quantityMap[index]--;
    prod.quantity = quantityMap[index];
    quantityDisplay.textContent = quantityMap[index];
    totalPrice -= numericPrice;
    updateTotal();
    localStorage.setItem('productTable', JSON.stringify(products));
  }
 };

// Bouton +
 plusBtn.onclick = () => {
  quantityMap[index]++;
  prod.quantity = quantityMap[index];
  quantityDisplay.textContent = quantityMap[index];
  totalPrice += numericPrice;
  updateTotal();
  localStorage.setItem('productTable', JSON.stringify(products));
 };
       

    quantityControls.appendChild(minusBtn);
    quantityControls.appendChild(quantityDisplay);
    quantityControls.appendChild(plusBtn);

    infoDiv.appendChild(quantityControls);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑️ Delete";

    deleteBtn.onclick = function () {
      products.splice(index, 1);
      localStorage.setItem('productTable', JSON.stringify(products));
      location.reload();
    };

    container.appendChild(imageDiv);
    container.appendChild(infoDiv);
    container.appendChild(deleteBtn);
    panel.appendChild(container);
  });

  const totalDiv = document.createElement("div");
  totalDiv.id = "total-price";
  totalDiv.textContent = `Total: ${totalPrice.toFixed(2)} €`;
  panel.appendChild(totalDiv);

  const buyBtn = document.createElement("button");
  buyBtn.textContent = "🛒 Buy Now";
  buyBtn.style.backgroundColor = "#28a745";
  buyBtn.style.color = "white";
  buyBtn.style.padding = "14px 24px";
  buyBtn.style.border = "none";
  buyBtn.style.borderRadius = "8px";
  buyBtn.style.fontSize = "16px";
  buyBtn.style.marginTop = "20px";
  buyBtn.style.cursor = "pointer";
  buyBtn.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
  buyBtn.style.transition = "background-color 0.3s ease, transform 0.2s ease";

  buyBtn.onmouseover = () => {
    buyBtn.style.backgroundColor = "#218838";
    buyBtn.style.transform = "scale(1.05)";
  };
  buyBtn.onmouseout = () => {
    buyBtn.style.backgroundColor = "#28a745";
    buyBtn.style.transform = "scale(1)";
  };

  buyBtn.onclick = function () {
    const accountExist = JSON.parse(localStorage.getItem('accountExist')) || false;
    if (!accountExist) {
      window.location.href = "../userAuth/loginstuff/login.html";
    } else {
      panelCode = panel.innerHTML;
      panel.innerHTML = paymentHTML;
      localStorage.setItem('panelcode', panelCode);
    }
  };

  panel.appendChild(buyBtn);

  function updateTotal() {
    let newTotal = 0;
    products.forEach((prod, i) => {
      const price = parseFloat(prod.price.replace(/[^\d.]/g, '')) || 0;
      newTotal += price * quantityMap[i];
    });
    totalDiv.textContent = `Total: ${newTotal.toFixed(2)} €`;
  }
});


function recupererPanel() {
  /*panel.innerHTML = `<p style="font-size: 20px; color: green; padding: 20px;">✅ Payment successful!</p>`;*/
  const successMsg=document.getElementById("success-payment-msg");
  successMsg.style.display="block";
  setTimeout(() => {
    const savedPanel = localStorage.getItem('panelcode');
    if (savedPanel && panel) {
      /*panel.innerHTML = savedPanel;*/
      localStorage.removeItem('productTable');
      localStorage.removeItem('panelcode');
      window.location.reload();
    }
  }, 2000); // wait 2 seconds before restoring
}



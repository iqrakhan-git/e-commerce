let iconGrid = document.getElementById("icon-grid");
let productContainer = document.getElementById("product-container");

iconGrid.addEventListener("click", () => {
  if (productContainer.style.gridTemplateColumns === "1fr 1fr 1fr") {
    productContainer.style.gridTemplateColumns = "1fr 1fr 1fr 1fr";
  } else {
    productContainer.style.gridTemplateColumns = "1fr 1fr 1fr";
  }
});

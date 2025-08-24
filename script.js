const cartContainer = document.getElementById("cart-container");
const productsContainer = document.getElementById("products-container");
const dessertCards = document.getElementById("dessert-card-container");
const cartBtn = document.getElementById("cart-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const totalNumberOfItems = document.getElementById("total-items");
const cartSubTotal = document.getElementById("subtotal");
const cartTaxes = document.getElementById("taxes");
const cartTotal = document.getElementById("total");
const showHideCartSpan = document.getElementById("show-hide-cart");
let isCartShowing = false;



// "PRODUCTS" é um array de objetos, sendo cada objeto um item da lista de sobremesas
const products = [
  {
    id: 1,
    name: "Vanilla Cupcakes (6 Pack)",
    price: 12.99,
    category: "Cupcake",
  },
  {
    id: 2,
    name: "French Macaron",
    price: 3.99,
    category: "Macaron",
  },
  {
    id: 3,
    name: "Pumpkin Cupcake",
    price: 3.99,
    category: "Cupcake",
  },
  {
    id: 4,
    name: "Chocolate Cupcake",
    price: 5.99,
    category: "Cupcake",
  },
  {
    id: 5,
    name: "Chocolate Pretzels (4 Pack)",
    price: 10.99,
    category: "Pretzel",
  },
  {
    id: 6,
    name: "Strawberry Ice Cream",
    price: 2.99,
    category: "Ice Cream",
  },
  {
    id: 7,
    name: "Chocolate Macarons (4 Pack)",
    price: 9.99,
    category: "Macaron",
  },
  {
    id: 8,
    name: "Strawberry Pretzel",
    price: 4.99,
    category: "Pretzel",
  },
  {
    id: 9,
    name: "Butter Pecan Ice Cream",
    price: 2.99,
    category: "Ice Cream",
  },
  {
    id: 10,
    name: "Rocky Road Ice Cream",
    price: 2.99,
    category: "Ice Cream",
  },
  {
    id: 11,
    name: "Vanilla Macarons (5 Pack)",
    price: 11.99,
    category: "Macaron",
  },
  {
    id: 12,
    name: "Lemon Cupcakes (4 Pack)",
    price: 12.99,
    category: "Cupcake",
  },
];












// O método de arrays "forEach()" é usado para iterar sobre o array "products" (o qual seus elementos são objetos);
// o forEach() pede uma callback function como um dos seus parâmetros, e nesse caso o parametro da callback function é a desestruturação das chaves de cada objeto (name, id, price, category);
// dentro do corpo da função, e quando o array é iterado, o DOM é atualizado com um novo container que é a estrutura em HTML de cada card que está na tela;
// forEach() e map() são ambos métodos de iterar sobre arrays, porém enquanto forEach() é usado para atualizar o DOM, map() é usado para transformar dados de um array já estabelecido em um novo array.
products.forEach(
  ({ name, id, price, category }) => {
    dessertCards.innerHTML += `
      <div class="dessert-card">
        <h2>${name}</h2>
        <p class="dessert-price">$${price}</p>
        <p class="product-category">Category: ${category}</p>
        <button 
          id="${id}" 
          class="btn add-to-cart-btn">Add to cart
        </button>
      </div>
    `;
  }
);










// classes em javascript não são objetos, mas sim CONSTRUTORES e MODIFICADORES de objetos novos e já existentes, respectivamente.
// segundo o copilot, "When you write this.items, this.total, and this.taxRate inside the constructor, 
                    // you are establishing (defining and initializing) new properties for each new ShoppingCart object."
class ShoppingCart {

  // para criarmos essa nova classe, precisamos de um tipo especial de função, o método "CONSTRUCTOR";
  // repare que a estrutura do "constructor" é igual a de uma função; leva um conjunto de parenteses para os parametros e as chaves para o corpo da função.
  constructor() {
    // isso estabelece uma propriedade de "items", que começa com um array vazio pois o array será uma representação do carrinho aonde os items serão posteriormente adicionados
    this.items = [];

    // isso estabelece a soma dos preços dos items adicionados ao carrinho, melhor conhecido como o "total" rs.
    this.total = 0;

    // isso segura o valor da taxa de venda aplicada ao subtotal dos items adicionados ao carrinho
    this.taxRate = 8.25;
  }



  // addItems, getCounts and clearCart são funções normais, porém se definidas dentro de class (e FORA do constructor) são chamadas de métodos.
  // por isso nas instruções do exercício é dito para "chamar o método x na classe y"
  // essas funções/métodos são chamadas dentro de class pois operam com as instâncias criadas pelo método constructor


  addItem(id, products) {

    // variável criada para encontrar (find) o objeto do produto que com a id correspondente, para que assim se clicarmos em um item não adicione outro de ID diferente do escolhido.
    const product = products.find((item) => item.id === id);

    // variavel com NAME e PRICE estabelecida para extrair as propriedades correspondentes do produto;
    const { name, price } = product;

    // informações de NAME e PRICE obtidas anteriormente são inseridas (através do método de array "PUSH") dentro do novo array criado pelo constructor, ITEMS.
    // "this" é usado para alterar o array "ITEMS" criado dentro do constructor
    this.items.push(product);


    // novo objeto estabelecido, porém começando vazio.
    // esse objeto serve para acompanhar quantas vezes o item foi adicionado ao carrinho, ou seja, sua quantidade
    const totalCountPerProduct = {};

    // método forEach() usado novamente para iterar sobre o objeto ITEMS criado dentro do constructor;
    // a callback dele leva "dessert" como parametro; dessert nesse caso é o item adicionado ao carrinho, ou seja, um nome arbitrario que representa o item adicionado;
    this.items.forEach((dessert) => {

      // "dessert.id" é o identificador único do item adicionado ao carrinho quanto o loop (forEach) é realizado
      // essa linha checa se já tem uma contagem (a quantidade de items adicionados) para o item adicionado ("dessert.id"), se não começa ela ao adicionar 1
      totalCountPerProduct[dessert.id] = (totalCountPerProduct[dessert.id] || 0) + 1;
    })

    // variável é criada para guardar a quantidade de vezes que o item foi adicionado ao array de ITEMS
    const currentProductCount = totalCountPerProduct[product.id];

    // variavel criada para obter dentro do DOM o span que guarda a quantidade de vezes que o item foi adicionado
    const currentProductCountSpan = document.getElementById(`product-count-for-id${id}`);

    // condicional que checa que se a quantidade do item adicionado foi maior que 1, altera o textContent do span ao interpolar a quantidade do produto com a letra x para representar a quantidade na página.
    currentProductCount > 1 
      ? currentProductCountSpan.textContent = `${currentProductCount}x`

      // porém se a quantidade for menor que 1 (ou seja, o item ainda não foi adicionado, quantidade 0), o div "products-container" (que começa vazio) tem sua innerHTML alterada para representar que uma sobremesa foi adicionada.
      : productsContainer.innerHTML += `
      <div id="dessert${id}" class="product">
        <p>
          <span class="product-count" id="product-count-for-id${id}"></span>${name}
        </p>
        <p>${price}</p>
      </div>
      `;
  }


  // método que retorna a quantidade de sobremesas que estão dentro do array de ITEMS, ou seja, dentro do carrinho
  getCounts() {
    return this.items.length;
  }


  // método que limpa o carrinho (assim removendo todos os items adicionados)
  clearCart() {

    // condicional que checa que se o array de items (carrinho) á estiver vazio, um alerta é enviado ao navegador com a mensagem abaixo e ao mesmo tempo retornando a função
    if (!this.items.length) {
      alert("Your shopping cart is already empty");
      return;
    }

    // usa uma função do navegador, o CONFIRM (aparecendo no topo da dela a mensagem passada por string com "ok" ou "cancelar") para checar se o usuário quer proceder com a ação
    // confirm trabalha com TRUE ou FALSE, assim um ok da true, e um cancelar da false!
    const isCartCleared = confirm(
      "Are you sure you want to clear all items from your shopping cart?"
    );






    // se o usuário confirmar que quer continuar com a ação: 
            // array do carrinho é setado pra vazio;
            // total do preço dos produtos é zerado;
            // a innerHTML do div do "products-container" fica vazia novamente;
            // texto do número de items adicionados volta a ser 0;
            // texto do subtotal setado também para 0;
            // texto das taxas correspondentes vai para 0;
            // texto do total setado para 0;
    if (isCartCleared) {
      this.items = [];
      this.total = 0;
      productsContainer.innerHTML = "";
      totalNumberOfItems.textContent = 0;
      cartSubTotal.textContent = 0;
      cartTaxes.textContent = 0;
      cartTotal.textContent = 0;
    }
  }
  // fechamento do método do clearCart();






  // método para calcular a quantidade de taxas em porcentagem, setando a quantidade de casas decimais (toFixed) para somente 2;
  calculateTaxes(amount) {
    return parseFloat(((this.taxRate / 100) * amount).toFixed(2));
  }


  // método para calcular subtotal, taxas e total
  calculateTotal() {
    const subTotal = this.items.reduce((total, item) => total + item.price, 0);
    const tax = this.calculateTaxes(subTotal);
    this.total = subTotal + tax;
    cartSubTotal.textContent = `$${subTotal.toFixed(2)}`;
    cartTaxes.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${this.total.toFixed(2)}`;
    return this.total;
  }
};












const cart = new ShoppingCart();
const addToCartBtns = document.getElementsByClassName("add-to-cart-btn");

[...addToCartBtns].forEach(
  (btn) => {
    btn.addEventListener("click", (event) => {
      cart.addItem(Number(event.target.id), products);
      totalNumberOfItems.textContent = cart.getCounts();
      cart.calculateTotal();
    })
  }
);

cartBtn.addEventListener("click", () => {
  isCartShowing = !isCartShowing;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.style.display = isCartShowing ? "block" : "none";
});

clearCartBtn.addEventListener('click', cart.clearCart.bind(cart));
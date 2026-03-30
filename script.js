let herobtn = document.getElementById('hero-btn');
let servicesSection = document.getElementById('services');
herobtn.addEventListener('click', function() {
    servicesSection.scrollIntoView({ behavior: 'smooth' });
});


let buttons = document.querySelectorAll('.add-btn');
let cartitems = document.getElementById('cartitem');
let emptyCart = document.getElementById('emptyCart');
let totalPriceElement = document.getElementById('totalPrice');
let totalPrice = 0;

  buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    let name = button.getAttribute('data-name');
    let price = parseFloat(button.getAttribute('data-price'));
    let oldRow = document.querySelector(`.cart-row[data-name="${name}"]`);

    if (oldRow) {
      oldRow.remove();
      totalPrice -= price;

    button.innerText = "Add to Cart";
      button.classList.remove("remove-btn");
    } else {
      emptyCart.style.display = "none";

      let row = document.createElement('div');
      row.classList.add('cart-row');
      row.setAttribute('data-name', name);

      row.innerHTML = `
        <span></span>
        <span>${name}</span>
        <span>₹${price.toFixed(2)}</span>
      `;

      cartitems.appendChild(row);
      totalPrice += price;

      button.innerText = "Remove";
      button.classList.add("remove-btn");
    }

    let allRows = document.querySelectorAll(".cart-row");

    allRows.forEach(function(row, index) {
      row.children[0].innerText = index + 1;
    });

    if (allRows.length === 0) {
      emptyCart.style.display = "block";
    }

    totalPriceElement.textContent = `₹${totalPrice.toFixed(2)}`;
  });
});

let bookingform = document.getElementById('bookingform');
let formMessage = document.getElementById('formMessage');
bookingform.addEventListener('submit', function(event) {
    event.preventDefault();
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let phone = document.getElementById('phone').value.trim();
    if (name === '' || email === '' || phone === '') {

        formMessage.style.display = 'block';
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please fill in all fields.';
        return;} 

        if (totalPrice === 0) {
            formMessage.style.display = 'block';
            formMessage.style.color = 'red';
            formMessage.textContent = 'Please add at least one service to the cart.';
            return;
        }

        formMessage.style.display = 'block';
        formMessage.style.color = 'green';
        formMessage.textContent = 'Booking successful! Thank you for choosing our service.';
        bookingform.reset();
    });
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    const isExpanded = navLinks.classList.contains('show');
    menuToggle.setAttribute('aria-expanded', isExpanded);
});
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;
        menuItems.forEach(item => {
            if (selectedCategory === 'all' ||
                item.dataset.category === selectedCategory) {
                item.hidden = false;
            } else {
                item.hidden = true;
            }
        });
        filterButtons.forEach(filter => {
            filter.classList.remove('active');
        });
        button.classList.add('active');
    });
});
const orderButtons = document.querySelectorAll('.order-btn');
const orderDialog = document.getElementById('order-dialog');
const itemName = document.getElementById('order-item-name');
const itemDescription = document.getElementById('order-item-description');
const itemPrice = document.getElementById('order-item-price');
const confirmOrder = document.getElementById('confirm-order');
const cancelOrder = document.getElementById('cancel-order');
let selectedOrder = null;
if (orderDialog) {
    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            const menuItem = button.closest('.menu-item');
            selectedOrder = {
                name: menuItem.querySelector('h3').textContent.trim(),
                description: menuItem.querySelector('p:not(.price)').textContent.trim(),
                price: menuItem.querySelector('.price').textContent.trim()
            };
            itemName.textContent = selectedOrder.name;
            itemDescription.textContent = selectedOrder.description;
            itemPrice.textContent = selectedOrder.price;
            orderDialog.showModal();
        });
    });
    confirmOrder.addEventListener('click', () => {
        if (selectedOrder) {
            console.log('Order confirmed:', selectedOrder);
        }
        orderDialog.close();
        selectedOrder = null;
    });
    cancelOrder.addEventListener('click', () => {
        orderDialog.close();
        selectedOrder = null;
    });
}
const contactForm = document.getElementById('contact-form');
const formErrors = document.getElementById('form-errors');
if (contactForm) {
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const errors = [];
        if (name === '') {
            errors.push('Please enter your name.');
        }
        if (email === '') {
            errors.push('Please enter your email address.');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push('Please enter a valid email address.');
        }
        if (message === '') {
            errors.push('Please enter a message.');
        }
        if (errors.length > 0) {
            formErrors.innerHTML = `
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            `;
        } else {
            contactForm.innerHTML = `
                <div class="success-message">
                    <h2>Message Sent!</h2>
                    <p>Thank you for reaching out to me, and I'll be sure to respond shortly!</p>
                </div>
            `;
        }
    });
}
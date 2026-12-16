let cart = JSON.parse(localStorage.getItem("mooncartCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("mooncartWishlist")) || [];
let wishlistContainer = document.querySelector(".wishlist-products");


function updateWishlistIcons() {

    document.querySelectorAll("[data-add-wishlist]").forEach(function(button) {

        let card = button.closest(".product-card");
        let productId = card.dataset.productId;

        let isAdded = wishlist.some(function(item) {
            return String(item.id) === String(productId);
        });

        let icon = button.querySelector("i");

        if (icon) {
            icon.classList.toggle("bi-heart-fill", isAdded);
            icon.classList.toggle("bi-heart", !isAdded);
        }

        button.classList.toggle("is-wishlisted", isAdded);

    });

}

console.log(wishlist);
	
function displayWishlist() {

	let wishlistHTML = "";

	wishlist.forEach(function(item){
		wishlistHTML +=`
			<div class="wishlist-item">
				
				<div class="wishlist-item__image">
					 <img src="${item.image}" alt="${item.name}">
				</div>
				<div class="wishlist-item__content">
					<h3>${item.name}</h3>
					
					<p class="product-card__price">
						${item.price}
					</p>
					<div class="d-flex justify-content-between">
						<button type="button"
							class="wishlist-item__remove"
							data-id="${item.id}">
							Remove
						</button>
						<button type="button"
							class="wishlist-item__add-cart btn btn-primary rounded-pill text-white"
							data-wishlist-add-cart
							data-id="${item.id}">
							Add to Cart
						</button>
					</div>
				</div>
			</div>
		`;	
	});

	if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `
        <div class="empty-wishlist text-center py-5">
            <i class="bi bi-heart fs-1"></i>
            <h5 class="mt-3">Your Wishlist is Empty</h5>
            <p>Looks like you haven't added anything yet.</p>
        </div>
    `;
} else {
    wishlistContainer.innerHTML = wishlistHTML;
}
	
	document.getElementById("wishlistCount").textContent = wishlist.length;
	
	updateWishlistIcons();
	

}


displayWishlist();

wishlistContainer.addEventListener("click", function(event){
	
	let removeButton = event.target.closest(".wishlist-item__remove");
	
	if (!removeButton) {
		return
	}
	
	let productId = removeButton.dataset.id;
	
	wishlist = wishlist.filter(function(item){
		return item.id !== productId;
	});
	 localStorage.setItem("mooncartWishlist", JSON.stringify(wishlist));

    displayWishlist();
	
	let addCartButton = event.target.closest("[data-wishlist-add-cart]");

	if (addCartButton) {

    let productId = addCartButton.dataset.id;

    let product = wishlist.find(function(item) {
        return String(item.id) === String(productId);
    });

    if (!product) return;

    let existingProduct = cart.find(function(item) {
        return String(item.id) === String(productId);
    });

		if (existingProduct) {
			existingProduct.quantity++;
		} else {
			cart.push({
				id: product.id,
				name: product.name,
				price: parseFloat(product.price.replace(/[^0-9.]/g, "")),
				image: product.image,
				quantity: 1
			});
		}

		updateCart();
	}
	
});

let wishlistButtons = document.querySelectorAll("[data-add-wishlist]");

wishlistButtons.forEach(function(button) {
	
	button.addEventListener("click", function(){
		
		let productCard = button.closest(".product-card");
		console.log(productCard.dataset.productId);
		
		let productName = productCard.querySelector(".product-card__title").textContent.trim();
		console.log(productName);
		
		let priceElement = productCard.querySelector(".product-card__price span");
		console.log(priceElement.textContent.trim());
		
		let oldPriceElement = productCard.querySelector(".product-card__price del");
		console.log(oldPriceElement.textContent.trim());

		let productImage = productCard.querySelector(".swiper-slide img").src;
		console.log(productImage);
		
		let wishlistProduct ={
			id: productCard.dataset.productId,
			name : productName,
			price : priceElement.textContent.trim(),
			oldPrice : oldPriceElement.textContent.trim(),
			image : productImage
			
		};
		
		let existingProduct = wishlist.find(function(item) {
			return String(item.id) === String(wishlistProduct.id);
		});

		if (!existingProduct) {

			wishlist.push(wishlistProduct);
		
			showProductToast("wishlist", wishlistProduct.name, wishlistProduct.image);


		} else {

			wishlist = wishlist.filter(function(item) {
				return String(item.id) !== String(wishlistProduct.id);
			});

		}

localStorage.setItem("mooncartWishlist", JSON.stringify(wishlist));

displayWishlist();
		
		localStorage.setItem("mooncartWishlist", JSON.stringify(wishlist));
		
		displayWishlist();

		console.log(wishlist);	
		
		console.log(wishlistProduct);
	});
	
});

 // Add to Cart
 
$(document).ready(function () {
	

	function updateCartIcons() {

    document.querySelectorAll("[data-add-cart]").forEach(function(button) {

        let card = button.closest(".product-card");
        if (!card) return;

        let productId = String(card.dataset.productId);

        let isAdded = cart.some(function(item) {
            return String(item.id) === productId;
        });

        let icon = button.querySelector("i");

        if (icon) {
            icon.classList.toggle("bi-bag-fill", isAdded);
            icon.classList.toggle("bi-bag", !isAdded);
        }

        button.classList.toggle("is-added", isAdded);

    });

}
   
	$(document).on("click", "[data-add-cart]", function () {

		let productCard = $(this).closest(".product-card");

		let id = String(productCard.attr("data-product-id"));

		let name = productCard.find(".product-card__title").text().trim();

		let price = parseFloat(
			productCard.find(".product-card__price span").text().replace("$", "")
		);

		let image = productCard.find(".swiper-slide img").first().attr("src");

		let existingProduct = cart.find(function(item) {
			return String(item.id) === id;
		});

		if (existingProduct) {

			cart = cart.filter(function(item) {
				return String(item.id) !== id;
			});

		} else {

			cart.push({
				id: id,
				name: name,
				price: price,
				image: image,
				quantity: 1
			});

			showProductToast("cart", name, image);
		}

		updateCart();
		

	});


// Increase Quantity
$(document).on("click", ".quantity-plus", function () {

    // Quick View
    if ($(this).closest("#quickViewCanvas").length) {

        let quantity = Number($("#quickViewQuantity").text());

        $("#quickViewQuantity").text(quantity + 1);

        return;
    }

    // My Cart
    let id = $(this).data("id");
    let product = cart.find(item => item.id === id);

    if (product) {
        product.quantity++;
    }

    updateCart();

});


// Decrease Quantity
$(document).on("click", ".quantity-minus", function () {

    // Quick View
    if ($(this).closest("#quickViewCanvas").length) {

        let quantity = Number($("#quickViewQuantity").text());

        if (quantity > 1) {
            $("#quickViewQuantity").text(quantity - 1);
        }

        return;
    }

    // My Cart
    let id = $(this).data("id");
    let product = cart.find(item => item.id === id);

    if (product && product.quantity > 1) {
        product.quantity--;
    }

    updateCart();

});

    // Update Cart
    function updateCart() {

        let cartHTML = "";
        let subtotal = 0;

        cart.forEach(function (item) {

            subtotal += item.price * item.quantity;

            cartHTML += `
                <div class="products d-flex align-items-center gap-3 my-3">

                    <div class="product-card__image">
                        <img src="${item.image}" class="img-fluid" alt="${item.name}">
                    </div>

                    <div class="product-details">
							<h3 class="product-card__title">
								${item.name}
							</h3>
							
					   

                        <p class="product-card__price">
                            $${(item.price).toFixed(2)}
                        </p>
                    </div>
					<div class="d-flex flex-column-reverse align-items-center">

							<button type="button" class="remove-cart-item"
								data-id="${item.id}" aria-label="Remove product">
								Remove
							</button>
							
						<div class="quantity-box d-flex align-items-center mb-2">

							<i class="fa-solid fa-minus quantity-minus"
							   data-id="${item.id}"></i>

							<span class="quantity">${item.quantity}</span>

							<i class="fa-solid fa-plus quantity-plus"
							   data-id="${item.id}"></i>

						</div>
					 </div>

                </div>
            `;

        });

        // Display Products
        if (cart.length === 0) {
			$(".add-products").html(`
				<div class="empty-cart text-center py-5">
					<i class="bi bi-bag fs-1"></i>
					<h5 class="mt-3">Your Cart is Empty</h5>
					<p>Looks like you haven't added anything yet.</p>
				</div>
			`);
		} else {
			$(".add-products").html(cartHTML);
		}
		// Save Cart
		localStorage.setItem("mooncartCart", JSON.stringify(cart));
        // Subtotal
        $(".cart-subtotal").text("$" + subtotal.toFixed(2));

        // Shipping
        let shipping = 0;

        // Grand Total
        let total = subtotal + shipping;

        $(".cart-total").text("$" + total.toFixed(2));

		updateCartIcons();
		
		// Hide payment section when cart is empty
		if (cart.length === 0) {
			$(".cart-payment").hide();
		} else {
			$(".cart-payment").show();
		}
		
		// Update Cart Badge
		
		
		document.getElementById("cartCount").textContent = cart.length;
    }
	
	// Load saved cart on page refresh
	updateCart();

	

	
	// Metal Color Selection
	$(document).on("click", ".quick-view__color", function () {

		// Remove previous active class
		$(".quick-view__color").removeClass("is-active");

		// Add active class to clicked color
		$(this).addClass("is-active");

		// Get selected color
		let color = $(this).data("metal-color");

		// Update selected color name
		$("#selectedMetalColor").text(color);

	});
	
	// Remove Product from Cart
	$(document).on("click", ".remove-cart-item", function () {

		let id = String($(this).attr("data-id"));
	
		cart = cart.filter(item => String(item.id) !== id);

		updateCart();
	});


});
function moveCartButtons() {

    const isMobile = window.matchMedia("(max-width: 1024px)").matches;

    document.querySelectorAll(".product-card").forEach(function(card) {

        let cartButton = card.querySelector("[data-add-cart]");
        let home = card.querySelector(".product-card__cart-home");
        let mobile = card.querySelector(".product-card__cart-mobile");

        if (!cartButton || !home || !mobile) return;

        let target = isMobile ? mobile : home;

        if (cartButton.parentElement !== target) {
            target.appendChild(cartButton);
        }

    });

}

// DOM ready
$(document).ready(function () {

    moveCartButtons();

    window.addEventListener("resize", moveCartButtons);

});5	

document.querySelectorAll('.product-card__action[title]').forEach(function(element) {
    new bootstrap.Tooltip(element, {
        placement: 'right',
		trigger: 'hover'
    });
});







let toastTimer;

function showProductToast(type, name, image) {

    let title = type === "cart" ? "Added to Cart" : "Added to Wishlist";

    let message = type === "cart"
        ? "Successfully added to your cart."
        : "Successfully added to your wishlist.";

    let link = type === "cart" ? "View Cart" : "View Wishlist";

    let target = type === "cart" ? "#offcanvasWithBothOptions" : "#offcanvasScrolling";

    $("#toastTitle").text(title);
    $("#toastProductName").text(name);
    $("#toastMessage").text(message);
    $("#toastImage").attr("src", image);
    $("#toastLink").text(link + " →").attr("href", target);

    $("#moonToast").addClass("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
        $("#moonToast").removeClass("show");
    }, 3500);
	
	
	$("#toastLink").off("click").on("click", function(e) {

    e.preventDefault();

    $("#moonToast").removeClass("show");

    let offcanvasElement = document.querySelector(target);

    let offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);

    offcanvas.show();

});
}

// Close Toast
$("#closeToast").on("click", function () {
    $("#moonToast").removeClass("show");
    clearTimeout(toastTimer);
});

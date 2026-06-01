document.addEventListener('DOMContentLoaded', function () {
    // ===== LỌC SẢN PHẨM =====
    const filterButtons=document.querySelectorAll('[data-filter]');
    const products=document.querySelectorAll('.product-card');
    const categoryTitle=document.getElementById('categoryTitle');
    const sideBanner=document.getElementById('sideBanner');
    filterButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const filterValue=this.getAttribute('data-filter');
            const categoryName=this.textContent;
            // Đổi tiêu đề
            if (categoryTitle) {
                categoryTitle.innerText = filterValue === 'all' ? "Tất Cả Sản Phẩm" : categoryName;
            }

            // Ẩn hiện banner
            if (sideBanner) {
                sideBanner.style.display =
                    filterValue === 'all'
                        ? 'block'
                        : 'none';
            }

            // Lọc sản phẩm
            products.forEach(product => {
                const productCategory=product.getAttribute('data-category');
                if (
                    filterValue === 'all' ||
                    filterValue === productCategory
                ) {
                    product.classList.remove('hide');
                } else {
                    product.classList.add('hide');
                }
            });

            // Active menu
            filterButtons.forEach(btn => btn.classList.remove('active')
            );
            this.classList.add('active');
        });
    });


    // ===== GIỎ HÀNG =====

    const cartButtons=document.querySelectorAll('.btn-add-cart');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const product=this.closest('.product-card');
            const title=product.querySelector('.product-title').innerText;
            const price=product.querySelector('.product-price').innerText;
            const image=product.querySelector('img').src;
            let cart=JSON.parse(localStorage.getItem('cart')) || [];

            // Kiểm tra sản phẩm đã có chưa
            let existing=cart.find(item => item.title === title);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    name: title,
                    price: price,
                    image: image,
                    qty: 1
                });
            }

            // Lưu localStorage
            localStorage.setItem(
                'cart',
                JSON.stringify(cart)
            );

            // Cập nhật icon giỏ hàng
            updateCartCount();

            // Hiệu ứng nút
            this.innerText = "Đã thêm ✔";
            setTimeout(() => {
                this.innerText = "Thêm vào giỏ";
            }, 1000);
        });
    });


    // ===== HIỂN THỊ SỐ LƯỢNG GIỎ HÀNG =====
    function updateCartCount() {
        let cart =JSON.parse(localStorage.getItem('cart'))
            || [];
        let total = 0;
        cart.forEach(item => {
            total += item.qty;
        });
        const cartCount=document.getElementById('cart-count');
        if (cartCount) {
            cartCount.innerText = total;
        }
    }
    updateCartCount();
});
let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];
const cartBody=document.getElementById("cart-items-body");
const totalBox=document.getElementById("cart-page-total");

function showCart() {
    cartBody.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        let price=parseInt(item.price.replace(/\D/g, ""));
        total += price * item.qty;

        cartBody.innerHTML += `

        <div class="cart-item-row">
            <div class="cart-product">
                  <img src="${item.image}" width="60">
                <span class="cart-item-name">
                    ${item.name}
                </span>
            </div>
            <div>
                ${item.qty}
            </div>
            <div>
                ${(price * item.qty).toLocaleString()} đ
            </div>
            <div>
                <button onclick="removeItem(${index})">
                    ❌
                </button>
            </div>

        </div>
        `;
    });
    totalBox.innerText =
        total.toLocaleString() + " đ";
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    showCart();
    updateCartCount();
}

function updateCartCount() {
    let total = 0;
    cart.forEach(item => {
        total += item.qty;
    });
    let badge=document.getElementById("cart-count");
    if (badge) {
        badge.innerText = total;
    }
}

showCart();
updateCartCount();

// XỬ LÝ PHƯƠNG THỨC THANH TOÁN VÀ ĐẶT HÀNG
const checkoutBtn=document.getElementById("checkout-action-btn");
checkoutBtn.addEventListener("click", () => {
    
    // Lấy thông tin input
    const name=document.querySelector('input[placeholder="Họ và tên *"]').value;
    const phone=document.querySelector('input[placeholder="Số điện thoại *"]').value;
    const address=document.querySelector('textarea').value;

    // KIỂM TRA RỖNG
    if (
        name.trim() === "" ||
        phone.trim() === "" ||
        address.trim() === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
        return;
    }

    // LẤY HÌNH THỨC THANH TOÁN
    const paymentMethod=document.querySelector('input[name="paymentMethod"]:checked').value;

    // THANH TOÁN COD
    if (paymentMethod === "cod") {
        alert("Đặt hàng thành công!");
        localStorage.removeItem("cart");
        location.reload();
    }

    // THANH TOÁN QR
    else if (paymentMethod === "qr") {
        alert("Vui lòng quét mã QR để thanh toán!");
        alert("Tính năng thanh toán QR hiện đang được phát triển thêm. Quý khách vui lòng sử dụng phương thức thanh toán khác.");
    }
});
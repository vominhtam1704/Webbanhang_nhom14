class Cart {
    constructor() {
        this.items = [];
    }

    // Thêm sản phẩm vào giỏ hàng
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ product, quantity });
        }
        console.log(`Đã thêm ${product.name} vào giỏ hàng.`);
    }

    // Xóa sản phẩm khỏi giỏ hàng
    removeItem(productId) {
        this.items = this.items.filter(item => item.product.id !== productId);
        console.log(`Đã xóa sản phẩm có ID: ${productId} khỏi giỏ hàng.`);
    }

    // Làm trống toàn bộ giỏ hàng
    emptyCart() {
        this.items = [];
        console.log("Đã xóa tất cả sản phẩm khỏi giỏ hàng.");
    }

    // Tính tổng tiền
    getTotal() {
        return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }

    // Hiển thị giỏ hàng
    displayCart() {
        console.log("=== THÔNG TIN GIỎ HÀNG ===");
        if (this.items.length === 0) {
            console.log("Giỏ hàng đang trống.");
            return;
        }
        this.items.forEach(item => {
            console.log(`- ${item.product.name} (x${item.quantity}) : ${item.product.price * item.quantity} VNĐ`);
        });
        console.log(`=> Tổng cộng: ${this.getTotal()} VNĐ\n`);
    }
}

// Bỏ comment đoạn dưới đây để chạy thử:
/*
const myCart = new Cart();
myCart.addItem({ id: 1, name: "Áo Thun", price: 150000 }, 2);
myCart.addItem({ id: 2, name: "Quần Jeans", price: 300000 }, 1);

myCart.displayCart();

myCart.removeItem(1);
myCart.displayCart();
*/

module.exports = Cart;

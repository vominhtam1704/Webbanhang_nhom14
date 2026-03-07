# Webbanhang_nhom14
// cart.js


class CartItem {
    constructor(productId, name, price, quantity = 1) {
        this.productId = productId;
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
}

class ShoppingCart {
    constructor() {
        // Khởi tạo danh sách sản phẩm rỗng
        this.items = [];
    }

    // Thêm sản phẩm vào giỏ hàng
    addItem(item) {
        const existingItem = this.items.find(i => i.productId === item.productId);
        if (existingItem) {
            // Nếu đã có trong giỏ thì tăng số lượng
            existingItem.quantity += item.quantity;
        } else {
            // Nếu chưa có thì thêm mới
            this.items.push(item);
        }
    }

    // Lấy danh sách sản phẩm trong giỏ
    getItems() {
        return this.items;
    }

    // Tính tổng tiền của giỏ hàng
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Xóa sản phẩm khỏi giỏ hàng
    removeItem(productId) {
        this.items = this.items.filter(item => item.productId !== productId);
    }

    // Làm mới (xóa toàn bộ) giỏ hàng
    clearCart() {
        this.items = [];
    }

    // Cập nhật số lượng của một sản phẩm trong giỏ
    updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeItem(productId);
            return;
        }
        
        const item = this.items.find(i => i.productId === productId);
        if (item) {
            item.quantity = newQuantity;
        }
    }
}

// Có thể chạy thử chức năng:
/*
const myCart = new ShoppingCart();
myCart.addItem(new CartItem(1, "Áo thun", 150000, 2));
myCart.addItem(new CartItem(2, "Quần jean", 300000, 1));
console.log("Tổng tiền:", myCart.getTotalPrice());
*/

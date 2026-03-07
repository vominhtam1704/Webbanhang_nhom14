// Simple Coupon Example

class Coupon {
    constructor(code, discount, expireDate) {
        this.code = code;
        this.discount = discount;
        this.expireDate = expireDate;
    }

    checkValid() {
        const today = new Date();
        const expire = new Date(this.expireDate);

        if (today > expire) {
            return "Coupon expired";
        }
        return "Coupon valid";
    }

    applyCoupon(price) {
        const discountAmount = price * (this.discount / 100);
        return price - discountAmount;
    }
}

// Example usage
const coupon = new Coupon("SALE10", 10, "2026-12-31");

console.log("Status:", coupon.checkValid());

const price = 1000;
const finalPrice = coupon.applyCoupon(price);

console.log("Original price:", price);
console.log("Price after coupon:", finalPrice);
// update coupon validation
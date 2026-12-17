import { ref, computed } from "vue";

const cart = ref ([]);

export function useCart() {

    //When a costumer press one of the food items, it would default to 1

    const addToCart = (food, quantity = 1) => {

        console.log("Food received:", food); //temporarily//
        
        const existing = cart.value.find(
            item => item.id === food.id
        );

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.value.push({
                ...food,
                quantity: quantity
            });

            console.log("Cart now:", cart.value); //temporarily//
        }
    };

    const removeFromCart = (id) => {
        cart.value = cart.value.filter(
            item => item.id !== id
        );

    };

    const clearCart = () => {

        cart.value = [];

    };

    const total = computed(() => {
        return cart.value.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

    });

    return {
        cart,
        total,
        addToCart,
        removeFromCart,
        clearCart
    };
}
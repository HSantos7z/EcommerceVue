const { createApp, ref, computed } = Vue

        const app = createApp({
            setup() {
                // Método para contagem do numero do carrinho
                const cart = ref(0);
                const addToCart = () => {
                    cart.value += 1
                }
                return {
                    // método para o carrinho
                    cart,
                    addToCart,
                }
            }
        })
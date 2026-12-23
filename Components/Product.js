app.component('product-display', {
    setup() {
        const image = ref("./assets/images/t-shirt-blue.png");
        const changeImage = (variantImage) => {
            image.value = variantImage
        }

        // Propriedade computada - titulo e marca
        const product_title = "T-Shirt";
        const brand = "of Developers";
        const titleWithBrand = computed(() => {
            return product_title + " " + brand;
        });

        // Propriedade computada - Lógica de estoque
        const inStock = 100;
        const inStockComputed = computed(() => {
            if (inStock >= 10)
                return "In Stock"
            else if (inStock < 10 && inStock > 0)
                return "Almost of Stock"
            else
                return "Out of Stock"
        })
        return {
            // Imagem linkada por v-bind ou ':'
            image,
            details: ['50% Cotton', '30% Polyester', '20% Wool'],
            // Array para as cores
            variants: [
                { id: 1, color: 'Blue', image: "./assets/images/t-shirt-blue.png" },
                { id: 2, color: 'Green', image: "./assets/images/t-shirt-green.png" }
            ],
            // método para trocar a imagem
            changeImage,
            // método para titulo e marca
            titleWithBrand,
            // metodo para lógica de estoque
            inStockComputed,
            inStock
        }

    },
    template:
        `<div class="product-display">
            <div class="product-container">
                <div class="product-image">
                    <!-- IMAGEM DO PRODUTO -->
                    <!-- Linkada a imagem por v-bind ou ':' -->
                    <img :src="image" alt="img-product">
                </div>
                <div class="product-info">
                    <!-- INFO DO PRODUTO -->
                    <h1>{{ titleWithBrand }}</h1>
                    <p>{{inStockComputed}}</p>
                    <ul>
                        <li v-for="detail in details">
                            {{detail}}
                        </li>
                    </ul>
                    <div v-for="variant in variants" :key="variant.id" @mouseover="changeImage(variant.image)"
                        class="color-circle" :style="{ backgroundColor: variant.color }">
                    </div>
                    <button class="button" :class="{ disabledButton : inStock < 1 }" @click="$emit('add-to-cart')"
                        :disabled="inStock < 1">Add to cart</button>
                </div>
            </div>

        </div>`
})
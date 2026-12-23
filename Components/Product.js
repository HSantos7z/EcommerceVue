app.component('product-display', {
    setup(props, {emit}) {
        const image = ref("./assets/images/t-shirt-blue.png");
        const changeImage = (variantImage) => {
            image.value = variantImage
        }
        
        // Propriedade computada - titulo e marca
        const product_title = "Camiseta do Brasil";
        const brand = "Nike";
        const titleWithBrand = computed(() => {
            return product_title + " " + brand;
        });

        // Propriedade computada - Lógica de estoque
        const inStock = ref(15); // Quantidade em estoque
        const inStockComputed = computed(() => {
            if (inStock.value >= 10)
                return "Em estoque"
            else if (inStock.value > 0)
                return "Ultimas unidades!"
            else
                return "Esgotado"
        })

        const addToCart = () => {
            if(inStock.value > 0){
                inStock.value -= 1
                emit('add-to-cart')
            }
        }
        return {
            // Imagem linkada por v-bind ou ':'
            image,
            details: ['85% poliéster', '10% poliamida', '5% elastano'],
            // Array para as cores
            variants: [
                { id: 1, color: 'Blue', image: "./assets/images/t-shirt-blue.png" },
                { id: 2, color: 'Yellow', image: "./assets/images/t-shirt-yellow.png" }
            ],
            // método para trocar a imagem
            changeImage,
            // método para titulo e marca
            titleWithBrand,
            // metodo para lógica de estoque
            inStockComputed,
            inStock,
            addToCart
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
                    <p>{{inStockComputed}} - {{inStock }} disponíveis</p>
                    <ul>
                        <li v-for="detail in details">
                            {{detail}}
                        </li>
                    </ul>
                    <div v-for="variant in variants" :key="variant.id" @mouseover="changeImage(variant.image)"
                        class="color-circle" :style="{ backgroundColor: variant.color }">
                    </div>
                    <button class="button" :class="{ disabledButton : inStock < 1 }" @click="addToCart"
                        :disabled="inStock < 1">Comprar</button>
                </div>
            </div>

        </div>`
})
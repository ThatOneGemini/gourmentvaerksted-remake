<script setup>
import { onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';

import { useMenu } from '../composables/useMenu.js';
import CategoryCard from '../components/CategoryCard.vue';
import { useCategories } from '../components/useCategories.js';

import SearchBar from '../components/SearchBar.vue';
import FoodCard from '../components/FoodCard.vue';
import BackButton from '../components/BackButton.vue';
import CartBar from '../components/CartBar.vue';


const route = useRoute();

const selectedCategory = computed(() => {
  return categories.value.find(
    category => Number(category.id) === Number(route.params.category)
  ) ?? null;
});

const { categories, loadCategories } = useCategories();

function goToMenu(category) {
  router.push({
    name: 'menu',
    params: {
      category: category.id
    }
  });
}

const { foods, loadFoods } = useMenu();

onMounted(async() => {
    await loadCategories();
    await loadFoods();
});

setTimeout(() => {
    console.log(JSON.stringify(foods.value, null, 2));
}, 2000);

const categoryId = Number(route.params.category);

const filteredFoods = computed(() => {
    return foods.value.filter(
        foods => Number(foods.categoryId) === Number(route.params.category)
    );
});

</script>

<template>

    <div class="menu-container">
        <BackButton />
    
        <h2>Wok Pot Thai</h2>

        <section class="categories">
            <CategoryCard 
            
            v-for="category in categories"
            :key="category.id"
            :category="category"
            :selected="selectedCategory?.id === category.id"
            @select="goToMenu($event)"

            />
        </section>
    </div>

    <div class="menu">
        <SearchBar />

        <div class="food-list">
            <FoodCard 
            v-for="food in filteredFoods" 
            :key="food.id" 
            :food="food" 
            />
        </div>

        <CartBar />

    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import FoodCard from '../components/FoodCard.vue';
import CategoryCard from '../components/CategoryCard.vue';
import { useCategories } from '../components/useCategories.js';
import { useHomepageFoods } from '../composables/useHomepageFoods.js';
import { useCart } from '../composables/useCart.js';

const router = useRouter();

const selectedCategory = ref(null);

function goToMenu(category) {
  router.push({
    name: 'menu',
    params: {
      category: category.id
    }
  });
}

const user = JSON.parse(
  sessionStorage.getItem("currentUser")
);

const { categories, loadCategories } = useCategories();
const { recentBought, popularDishes, loadRecentBought, loadPopularDishes } = useHomepageFoods();

onMounted( async () => {
  await loadCategories();

  await loadRecentBought();
  await loadPopularDishes();
});
</script>

<template>
  <div class="home">
    <header>
      <div class="logo-and-profile">
        <img 
          src= "/images/logo.png"
          alt= "logo"
          class= "logo-icon"
        />

        <img 
          src= "/images/profile.png"
          alt= "profile picture"
          class= "profile"
        />
      </div>

      <h1 v-if="user" class="welcoming">
        Velkommen,
        <span class="user-name">
          {{ user?.firstName }} {{ user?.lastName }}
        </span>
      </h1>
    </header>

    <section class="categories">
      <CategoryCard 
      
      v-for="category in categories"
      :key="category.id"
      :category="category"
      :selected="selectedCategory?.id === category.id"
      @select="goToMenu($event)"

      />
    </section>

    <section class="food-items">

      <h3>Sidste bestilling</h3>

      <div class="food-row">
        <FoodCard 
          v-for="food in recentBought"
          :key="food.title"
          :food="food"
        />
      </div>


      <h3>Ugens favorit</h3>

      <div class="food-row">
        <FoodCard 
        v-for="food in popularDishes"
        :key="food.title"
        :food="food"
        />
      </div>

    </section>
    
  </div>
</template>

<style scoped>

</style>
<script setup>
import { ref } from 'vue';

import TakeawayForm from '../components/DeliveryFormList/TakeawayForm.vue';
import DeliverForm from '../components/DeliveryFormList/DeliverForm.vue';
import BackButton from '../components/BackButton.vue';

const selectedMethod = ref('takeaway');
</script>

<template>
    

    <div class = "delivery-method">
        <BackButton />
        <h1>Leveringsform</h1>

        <div class="delivery-tabs">
            <button
                :class="{ active : selectedMethod === 'takeaway' }"
                @click="selectedMethod = 'takeaway'"
                >
                Takeaway
            </button>

            <button
                :class="{ active : selectedMethod === 'delivery' }"
                @click="selectedMethod = 'delivery'"
                >
                Levering
            </button>
        </div>

        <div class="opening-hours">
            <span>Åbningstider:</span>
            <span>Onsdag - Søndag</span>

            <span>Tidspunkter:</span>
            <span>15:00 - 21:30</span>

            <a class= "address"
            href= "https://www.google.com/maps/place/Gourmet+Workshop/@55.3980239,10.3935622,617m/data=!3m2!1e3!4b1!4m6!3m5!1s0x464d2110b1b7ddab:0xc6049addfba9db82!8m2!3d55.3980209!4d10.3961371!16s%2Fg%2F11tgd5fg0c?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
            target= "_blank"
            rel="noopener noreferrer">
            Overgade 59A, 5000 Odense C
            </a>
        </div>

        <TakeawayForm
        v-if="selectedMethod === 'takeaway'"
        />

        <DeliverForm 
        v-if="selectedMethod === 'delivery'"
        />
    </div>
</template>
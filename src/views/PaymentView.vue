<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useCart } from '../composables/useCart'
import BackButton from '../components/BackButton.vue';

const router = useRouter();

const { cart } = useCart();

const firstName = ref("");
const lastName = ref("");
const phone = ref("");

const cardNumber = ref("");
const expiryDate = ref("");
const cvc = ref("");

// Card number: Only allow 16 digits and removes anything that isn't number ".replace(/\D/g, "")"
const formatCardNumber = () => {
  cardNumber.value = cardNumber.value
    .replace(/\D/g, "")
    .slice(0, 16);
};

// Expiry date: Automatically format MM/YY
const formatExpiryDate = () => {
  let value = expiryDate.value
    .replace(/\D/g, "")
    .slice(0, 4);

  if (value.length > 2) {
    value = value.slice(0, 2) + "/" + value.slice(2);
  }

  expiryDate.value = value;
};

// CVC: Only allow 3 digits
const formatCVC = () => {
  cvc.value = cvc.value
    .replace(/\D/g, "")
    .slice(0, 3);
};

const user = JSON.parse(
  sessionStorage.getItem("currentUser")
);

if (user) {
  firstName.value = user.firstName;
  lastName.value = user.lastName;
  phone.value = user.phone;
}

const showSuccessModal = ref(false);

// Retrieve selected pickup information
const pickupInfo = JSON.parse(
  sessionStorage.getItem("pickupInfo") || "null"
);

// Format the selected pickup date
const formattedPickupDate = computed(() => {
  if (!pickupInfo?.date) return "";

  const date = new Date(pickupInfo.date);

  return new Intl.DateTimeFormat("da-DK", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(date);
});

const backToMenu = () => {
  router.push("/home");
};


const canPay = computed(() => {
  return (
    firstName.value &&
    lastName.value &&
    phone.value &&
    cardNumber.value &&
    expiryDate.value &&
    cvc.value
  );
});

const submitPayment = () => {
  console.log({
    firstName: firstName.value,
    lastName: lastName.value,
    phone: phone.value,
  });

    showSuccessModal.value = true;
};
</script>

<template>
  <div class="payment-view">
    <BackButton /> 

    <h2>Betaling</h2>

    <div
    v-for="item in cart"
    :key="item.id"
    class="order-summary"
    >
      <div class="order-info">
        <h4> {{ item.title }}</h4>

        <div class="order-price">
          {{ item.price  * item.quantity}},00 kr.
        </div>
      </div>

      <div class="order-image-wrapper">
        <img
          :src="item.image"
          class="order-image"
        />

        <span class="item-count">
          {{ item.quantity }}
        </span>
      </div>
    </div>

    <label>Navn</label>
    <input
      type="text"
      v-model="firstName"
    />

    <label>Efternavn</label>
    <input
      type="text"
      v-model="lastName"
    />

    <label>Mobil nr.</label>
    <input
      type="tel"
      v-model="phone"
      placeholder="+45"
    />

    <h3>Betalingsmetode</h3>

    <label>Kortnummer</label>
    <input
      type="text"
      v-model="cardNumber"
      @input="formatCardNumber"
      inputmode="numeric"
      autocomplete="cc-number"
      maxlength="16"
      placeholder="1234 5678 9012 3456"
    />

    <div class="card-row">

      <div>
        <label>Udløbsdato</label>
        <input
          type="text"
          v-model="expiryDate"
          @input="formatExpiryDate"
          inputmode="numeric"
          autocomplete="cc-exp"
          maxlength="5"
          placeholder="MM/YY"
        />
      </div>

      <div>
        <label>CVC</label>
        <input
          type="text"
          v-model="cvc"
          @input="formatCVC"
          inputmode="numeric"
          autocomplete="cc-csc"
          maxlength="3"
          placeholder="123"
        />
      </div>

    </div>

    <button
      class="pay-btn"
      :disabled="!canPay"
      @click="submitPayment"
    >
      Betal
    </button>

    <transition name="slide-up">
    <div
        v-if="showSuccessModal"
        class="success-modal"
    >
    <h2>
      Mange tak for din bestilling!
    </h2>

    <div class="pickup-box">
      <p>Din mad vil være klar til afhentning:</p>

      <strong v-if= "pickupInfo?.date && pickupInfo.time">
        {{ formattedPickupDate }} kl. {{ pickupInfo.time }}
      </strong>

      <strong v-else>
        afhentningstidspunkt ikke valgt
      </strong>
    </div>

    <p class="pickup-note">
      Du kan altid finde flere oplysninger om din
      levering under din profil.
    </p>

    <button
      class="back-menu-btn"
      @click="backToMenu"
    >
      Tilbage til menuen
    </button>
    </div>
    </transition>

  </div>
</template>
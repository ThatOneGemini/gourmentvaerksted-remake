<script setup>
import { useRouter } from "vue-router";
import { ref, computed, watch } from "vue";
import { VueDatePicker } from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";

const router = useRouter();

const pickupDate = ref(null);
const pickupTime = ref("");
const today = ref(new Date());

const showTimeSelector = ref(false);

// Generate pickup times
const timeSlots = [];

for (let hour = 15; hour <= 21; hour++) {
  for (let minute = 0; minute < 60; minute += 15) {

    const time =
      `${String(hour).padStart(2, "0")}:` +
      `${String(minute).padStart(2, "0")}`;

    if (time <= "21:30") {
      timeSlots.push(time);
    }
  }
}

// Filter out past pickup times
const availableTimeSlots = computed(() => {
  if (!pickupDate.value) return [];

  const now = new Date();
  const selectedDate = new Date(pickupDate.value);

  const selectedDay = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate()
  );

  const todayDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  // Prevent past dates
  if (selectedDay < todayDate) {
    return [];
  }

  // Prevent Mondays and Tuesdays
  if ([1, 2].includes(selectedDate.getDay())) {
    return [];
  }

  const isToday =
    selectedDay.getTime() === todayDate.getTime();

  // Future dates have all time slots available
  if (!isToday) {
    return timeSlots;
  }

  // Only show future times when today is selected
  const currentTime =
    `${String(now.getHours()).padStart(2, "0")}:` +
    `${String(now.getMinutes()).padStart(2, "0")}`;

  return timeSlots.filter(time => time > currentTime);
});

// Reset selected time when the date changes
watch(pickupDate, () => {
  pickupTime.value = "";
  showTimeSelector.value = false;
});

// Navigate to payment
const goToPayment = () => {
  if (!pickupDate.value || !pickupTime.value) return;

  // Check that the selected time is still available
  if (!availableTimeSlots.value.includes(pickupTime.value)) {
    pickupTime.value = "";
    return;
  }

  // Save selected pickup information
  const pickupInfo = {
    date: pickupDate.value,
    time: pickupTime.value
  };

  sessionStorage.setItem(
    "pickupInfo",
    JSON.stringify(pickupInfo)
  );

  router.push("/payment");
};
</script>

<template>
  
  <div class="takeaway-form">

    <h3>Vælg dato</h3>

    <div class="calendar-card">
      <VueDatePicker
      v-model="pickupDate"
      inline
      auto-apply
      format="dd/MM/yyyy"
      :enable-time-picker="false"
      :min-date="today"
      :disabled-week-days="[1, 2]"
      :action-row="{ showSelect: false, showCancel: false}"
      />
    </div>

    <p 
    v-if="pickupTime"
    class="selected-time"
    >
      Valgt tidspunkt: {{ pickupTime }}
    </p>

    <p v-else>
      Du har ikke valgt et tidspunkt
    </p>

    <button
      class= "select-time-btn"
      :disabled= "!pickupDate || availableTimeSlots.length === 0"
      @click= "showTimeSelector = !showTimeSelector"
    >
      Vælg tidspunkt
    </button>

    <div v-if="showTimeSelector"
    class="time-selector"
    >
      <select
      v-model="pickupTime"
      @change="showTimeSelector = false">
        <option disabled value="">
          Vælg tidspunkt
        </option>

        <option
          v-for="time in availableTimeSlots"
          :key="time"
          :value="time"
        >
          {{ time }}
        </option>
      </select>
    </div>

    <button
      class="continue-btn"
      :disabled="!pickupDate || !pickupTime"
      @click="goToPayment"
    >
      Fortsæt
    </button>

  </div>
</template>
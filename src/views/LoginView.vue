<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { getUser } from "../services/userService";

const router = useRouter();

const email = ref("");
const password = ref("")

  

const login = async () => {
  const user = await getUser();
  
  console.log("Firebase user:", user);
  console.log("Email entered:", email.value);
  console.log("Password entered:", password.value);

  if (
    email.value.trim().toLowerCase() ===
      String(user.email).trim().toLowerCase() &&
    password.value.trim() ===
      String(user.password).trim()
  ) {
    sessionStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    router.push("/home");
  } else {
    alert("Forkert email eller password. Prøv at skrive Email: janedoe@gmail.com og Password: 1234.");
  }
};
</script>

<template>
  <div class="login-view">
    <h1>SIGN IN</h1>

    <p>Når du logger ind med din e-mail, kan du optjene <strong> loyalitetspoint </strong> for hvert køb.</p>
    
    <div class="login-form">
      <label for="email">Email</label>
      <input
        id="email"
        type="text"
        v-model="email"
        placeholder="janedoe@gmail.com"
      />

      <label for="password">Password</label>
      <input
        id="password"
        type="text"
        v-model="password"
        placeholder="1234"
      />

      <div class="remember-row">
        <span>Husk min account</span>
        <input type="checkbox" />
      </div>

      <button
      class="continue-btn"
      @click="login">
        Login
      </button>
    </div>

    <div class="extras">
      <p>Har du ikke en konto? <strong>Opret en her</strong></p>
      <hr>
      <p>Eller fortsæt via account:</p>

      <img
      src="/images/icons.png"
      alt="Login options"
      class="login-icons"
      />

    </div>
  </div>
</template>
<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import { authStore } from "../../stores/auth.js";
  import { showToast } from "../../stores/toast.js";

  const user = $authStore.user;

  onMount(() => {
    if (!$authStore.isAuthenticated) {
      showToast("Please login to access this page", "error");
      navigate("/login");
    }
  });
</script>

{#if $authStore.isAuthenticated}
  <div class="container">
    <div class="dashboard">
      <div class="dashboard-header">
        <div>
          <h1 class="dashboard-title">Dashboard</h1>
          <p class="dashboard-subtitle">Welcome back, {user.email}!</p>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="dashboard-card">
          <div class="dashboard-card-icon">👤</div>
          <h3 class="dashboard-card-title">Profile</h3>
          <p>Manage your account settings</p>
        </div>

        <div
          class="dashboard-card"
          style="background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);"
        >
          <div class="dashboard-card-icon">🛡️</div>
          <h3 class="dashboard-card-title">Security</h3>
          <p>Update password & 2FA</p>
        </div>

        <div
          class="dashboard-card"
          style="background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);"
        >
          <div class="dashboard-card-icon">📧</div>
          <h3 class="dashboard-card-title">Messages</h3>
          <p>Check your inbox</p>
        </div>
      </div>

      <div class="info-box">
        <h2 class="info-title">Account Information</h2>
        <div class="info-row">
          <span class="info-label">Name:</span>
          <span class="info-value">{user.name}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Email:</span>
          <span class="info-value">{user.email}</span>
        </div>
      </div>

      <div class="alert alert-info">
        <strong>🔒 Protected Route:</strong> This page is only accessible to authenticated
        users!
      </div>
    </div>
  </div>
{/if}

<style>
  /* Copy dashboard styles from the demo */
</style>

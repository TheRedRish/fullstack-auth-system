<script>
  import { fetchPost } from "../../util/fetchUtil";

  // import { goto } from '$app/navigation';
  // import { showToast } from '$lib/stores/toast';

  let email = "your@email.com";
  let password = "1234";
  let showPassword = false;

  async function handleLogin(event) {
    event.preventDefault();
    try {
      const response = await fetchPost("/api/auth/login", { email, password });

      const data = await response.json();

      console.log(data);

      if (response.ok) {
        // showToast(`Welcome back, ${data.user.name}!`, 'success');
        // goto('/dashboard');
      } else {
        // showToast(data.error, 'error');
      }
    } catch (error) {
      console.error(error);
    }
  }
</script>

<div class="center-page">
  <div class="card" style="width: 350px;">
    <h2 class="text-center mb-3">Login</h2>

    <form onsubmit={handleLogin}>
      <div class="form-group">
        <label for="email">Email</label>
        <input
          type="email"
          id="email"
          bind:value={email}
          placeholder="your@email.com"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>

        <div class="input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            bind:value={password}
            placeholder="••••••••"
          />

          <button
            type="button"
            onclick={() => (showPassword = !showPassword)}
            class="password-toggle"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button type="submit">Login</button>
    </form>

    <div class="links mt-3 text-center">
      <a href="/signup">Don't have an account? Sign up</a><br />
      <a href="/forgot-password">Forgot password?</a>
    </div>
  </div>
</div>

<style>
  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .input-wrapper {
    display: flex;
    align-items: center;
  }

  .input-wrapper input {
    flex: 1;
  }

  .password-toggle {
    margin-left: 0.5rem;
    padding: 0.5rem 0.75rem;
    background: #eee;
    border-radius: 6px;
    color: #333;
    border: 1px solid #ccc;
  }

  .password-toggle:hover {
    background: #ddd;
  }

  .links a {
    display: inline-block;
    margin-top: 0.3rem;
    color: #0070f3;
    text-decoration: none;
  }

  .links a:hover {
    text-decoration: underline;
  }
</style>

<script>
  import "./app.css";
  import { Router, Link, Route } from "svelte-routing";
  import Login from "./Pages/Login/Login.svelte";
  import { onMount } from "svelte";
  import { authStore } from "./stores/auth";
  import Dashboard from "./Pages/Dashboard/Dashboard.svelte";

  onMount(() => {
      authStore.checkSession();
  });

  function logout() {
    authStore.logout();
  }
</script>

<Router>
  <nav>
    <Link to="/">Home</Link>
    
    {#if $authStore.isAuthenticated}
      <Link to="/dashboard">Dashboard</Link>
      <button onclick={logout}>Logout</button>
    {:else} 
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    {/if}
  </nav>
  <div>
    <Route path="/">
      <h1>Home</h1>
    </Route>
    <Route path="/login">
      <Login />
    </Route>
    <Route path="/register">
      <h1>Register</h1>
    </Route>
    <Route path="/dashboard">
      <Dashboard />
    </Route>
  </div>
</Router>

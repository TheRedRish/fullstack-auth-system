<script>
  import "./app.css";
  import { Router, Link, Route } from "svelte-routing";
  import Login from "./Pages/Login/Login.svelte";
</script>

<Router>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/logout">Logout</Link>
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
      <h1>Dashboard</h1>
    </Route>
    <Route path="/logout">
      <h1>Logout</h1>
    </Route>
  </div>
</Router>

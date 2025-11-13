class LoginForm {
  constructor(authManager) {
    this.authManager = authManager
    this.createForm()
  }

  createForm() {
    console.log("[v0] Creating login form")

    const form = document.createElement("form")
    form.className = "auth-form"
    form.innerHTML = `
      <h2 class="auth-title">Login</h2>
      <p class="auth-subtitle">Welcome back to CTRL GAMES</p>

      <div class="form-group">
        <label for="loginUsername" class="form-label">Username</label>
        <input 
          type="text" 
          class="form-control auth-input" 
          id="loginUsername" 
          placeholder="Enter your username"
          required
        >
      </div>

      <div class="form-group">
        <label for="loginPassword" class="form-label">Password</label>
        <input 
          type="password" 
          class="form-control auth-input" 
          id="loginPassword" 
          placeholder="Enter your password"
          required
        >
      </div>

      <div id="loginError" class="auth-error" style="display: none;"></div>

      <button type="submit" class="btn auth-btn-primary w-100">
        <i class="fas fa-sign-in-alt"></i> Login
      </button>

      <p class="auth-footer">
        Don't have an account? 
        <a href="#" id="switchToSignup" class="auth-link">Sign Up</a>
      </p>
    `

    form.addEventListener("submit", (e) => this.handleLogin(e))

    const container = document.getElementById("loginFormContainer")
    container.innerHTML = ""
    container.appendChild(form)

    
    document.getElementById("switchToSignup").addEventListener("click", (e) => {
      e.preventDefault()
      this.switchToSignup()
    })
  }

  handleLogin(e) {
    e.preventDefault()
    console.log("[v0] Handling login submission")

    const username = document.getElementById("loginUsername").value.trim()
    const password = document.getElementById("loginPassword").value

    const result = this.authManager.login(username, password)

    if (result.success) {
      console.log("[v0] Login successful, updating UI")
      this.showSuccess("Login successful! Redirecting...")
      setTimeout(() => {
        window.dispatchEvent(new Event("userLoggedIn"))
        this.closeLoginModal()
      }, 1000)
    } else {
      this.showError(result.message)
    }
  }

  showError(message) {
    const errorDiv = document.getElementById("loginError")
    errorDiv.textContent = message
    errorDiv.style.display = "block"
    setTimeout(() => {
      errorDiv.style.display = "none"
    }, 4000)
  }

  showSuccess(message) {
    const errorDiv = document.getElementById("loginError")
    errorDiv.textContent = message
    errorDiv.style.color = "#00FF7F"
    errorDiv.style.display = "block"
  }

  switchToSignup() {
    console.log("[v0] Switching to signup form")
    document.getElementById("loginModal").classList.remove("show")
    document.getElementById("signupModal").classList.add("show")
  }

  closeLoginModal() {
    document.getElementById("loginModal").classList.remove("show")
  }
}

window.LoginForm = LoginForm

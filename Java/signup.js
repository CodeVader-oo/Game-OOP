
class SignupForm {
  constructor(authManager) {
    this.authManager = authManager
    this.createForm()
  }

  createForm() {
    console.log("[v0] Creating signup form")

    const form = document.createElement("form")
    form.className = "auth-form"
    form.innerHTML = `
      <h2 class="auth-title">Create Account</h2>
      <p class="auth-subtitle">Join CTRL GAMES today</p>

      <div class="form-group">
        <label for="signupUsername" class="form-label">Username</label>
        <input 
          type="text" 
          class="form-control auth-input" 
          id="signupUsername" 
          placeholder="Choose a username"
          required
        >
        <small class="form-text text-muted">At least 3 characters</small>
      </div>

      <div class="form-group">
        <label for="signupEmail" class="form-label">Email</label>
        <input 
          type="email" 
          class="form-control auth-input" 
          id="signupEmail" 
          placeholder="Enter your email"
          required
        >
      </div>

      <div class="form-group">
        <label for="signupPassword" class="form-label">Password</label>
        <input 
          type="password" 
          class="form-control auth-input" 
          id="signupPassword" 
          placeholder="Create a password"
          required
        >
        <small class="form-text text-muted">At least 6 characters</small>
      </div>

      <div class="form-group">
        <label for="signupConfirmPassword" class="form-label">Confirm Password</label>
        <input 
          type="password" 
          class="form-control auth-input" 
          id="signupConfirmPassword" 
          placeholder="Confirm your password"
          required
        >
      </div>

      <div id="signupError" class="auth-error" style="display: none;"></div>

      <button type="submit" class="btn auth-btn-primary w-100">
        <i class="fas fa-user-plus"></i> Sign Up
      </button>

      <p class="auth-footer">
        Already have an account? 
        <a href="#" id="switchToLogin" class="auth-link">Login</a>
      </p>
    `

    form.addEventListener("submit", (e) => this.handleSignup(e))

    const container = document.getElementById("signupFormContainer")
    container.innerHTML = ""
    container.appendChild(form)

    // Switch to login link
    document.getElementById("switchToLogin").addEventListener("click", (e) => {
      e.preventDefault()
      this.switchToLogin()
    })
  }

  handleSignup(e) {
    e.preventDefault()
    console.log("[v0] Handling signup submission")

    const username = document.getElementById("signupUsername").value.trim()
    const email = document.getElementById("signupEmail").value.trim()
    const password = document.getElementById("signupPassword").value
    const confirmPassword = document.getElementById("signupConfirmPassword").value

    // Validate passwords match
    if (password !== confirmPassword) {
      this.showError("Passwords do not match")
      return
    }

    const result = this.authManager.register(username, email, password)

    if (result.success) {
      console.log("[v0] Signup successful, logging in user")
      const loginResult = this.authManager.login(username, password)
      if (loginResult.success) {
        this.showSuccess("Account created successfully! Redirecting...")
        setTimeout(() => {
          window.dispatchEvent(new Event("userLoggedIn"))
          this.closeSignupModal()
        }, 1000)
      }
    } else {
      this.showError(result.message)
    }
  }

  showError(message) {
    const errorDiv = document.getElementById("signupError")
    errorDiv.textContent = message
    errorDiv.style.display = "block"
    setTimeout(() => {
      errorDiv.style.display = "none"
    }, 4000)
  }

  showSuccess(message) {
    const errorDiv = document.getElementById("signupError")
    errorDiv.textContent = message
    errorDiv.style.color = "#00FF7F"
    errorDiv.style.display = "block"
  }

  switchToLogin() {
    console.log("[v0] Switching to login form")
    document.getElementById("signupModal").classList.remove("show")
    document.getElementById("loginModal").classList.add("show")
  }

  closeSignupModal() {
    document.getElementById("signupModal").classList.remove("show")
  }
}

window.SignupForm = SignupForm

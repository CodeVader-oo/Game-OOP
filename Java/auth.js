
class AuthManager {
  constructor() {
    this.currentUser = this.loadUserFromStorage()
    this.users = this.loadUsersFromStorage() || {}
    console.log("[v0] AuthManager initialized")
  }

 
  register(username, email, password) {
    console.log("[v0] Registering new user:", username)

    
    if (!username || !email || !password) {
      return { success: false, message: "All fields are required" }
    }

    if (username.length < 3) {
      return { success: false, message: "Username must be at least 3 characters" }
    }

    if (password.length < 6) {
      return { success: false, message: "Password must be at least 6 characters" }
    }

    
    if (Object.values(this.users).some((user) => user.email === email)) {
      return { success: false, message: "Email already registered" }
    }

   
    if (this.users[username]) {
      return { success: false, message: "Username already taken" }
    }

    
    const user = {
      username,
      email,
      password: this.hashPassword(password),
      createdAt: new Date().toISOString(),
    }

    this.users[username] = user
    this.saveUsersToStorage()

    console.log("[v0] User registered successfully:", username)
    return { success: true, message: "Registration successful!" }
  }

 
  login(username, password) {
    console.log("[v0] Attempting login for user:", username)

    if (!username || !password) {
      return { success: false, message: "Username and password are required" }
    }

    const user = this.users[username]

    if (!user) {
      return { success: false, message: "User not found" }
    }

    if (user.password !== this.hashPassword(password)) {
      return { success: false, message: "Invalid password" }
    }

   
    this.currentUser = {
      username: user.username,
      email: user.email,
      loginTime: new Date().toISOString(),
    }

    this.saveUserToStorage()
    console.log("[v0] User logged in successfully:", username)
    return { success: true, message: "Login successful!", user: this.currentUser }
  }

  logout() {
    console.log("[v0] User logged out:", this.currentUser?.username)
    this.currentUser = null
    this.saveUserToStorage()
    return { success: true, message: "Logged out successfully" }
  }

  
  getCurrentUser() {
    return this.currentUser
  }

  
  isLoggedIn() {
    return this.currentUser !== null
  }

 
  hashPassword(password) {
    let hash = 0
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash 
    }
    return hash.toString()
  }

  saveUserToStorage() {
    if (this.currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(this.currentUser))
    } else {
      localStorage.removeItem("currentUser")
    }
  }

  loadUserFromStorage() {
    const stored = localStorage.getItem("currentUser")
    return stored ? JSON.parse(stored) : null
  }

  saveUsersToStorage() {
    localStorage.setItem("users", JSON.stringify(this.users))
  }

  loadUsersFromStorage() {
    const stored = localStorage.getItem("users")
    return stored ? JSON.parse(stored) : {}
  }

  getUserInitial(username) {
    return username ? username.charAt(0).toUpperCase() : "U"
  }
}

window.AuthManager = AuthManager

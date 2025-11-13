// Main App Initialization
class App {
  constructor() {
    this.ui = new window.UI(new window.Games())
    this.authManager = new window.AuthManager()
    this.loginForm = null
    this.signupForm = null
    this.initializeEventListeners()
    this.setupAuthForms()
    this.checkUserState()
    this.loadInitialData()
  }

  setupAuthForms() {
    console.log("[v0] Setting up authentication forms")
    this.loginForm = new window.LoginForm(this.authManager)
    this.signupForm = new window.SignupForm(this.authManager)
  }

  checkUserState() {
    console.log("[v0] Checking user state")
    if (this.authManager.isLoggedIn()) {
      this.updateNavbarForLoggedIn()
    } else {
      this.updateNavbarForLoggedOut()
    }
  }

  updateNavbarForLoggedIn() {
    console.log("[v0] Updating navbar for logged in user")
    const user = this.authManager.getCurrentUser()

    // Hide login/signup buttons
    document.getElementById("navbarButtonsContainer").style.display = "none"

    // Show user profile
    const profileContainer = document.getElementById("userProfileContainer")
    profileContainer.style.display = "flex"

    // Update avatar with user initial
    const initial = this.authManager.getUserInitial(user.username)
    document.getElementById("userAvatar").textContent = initial

    // Update username
    document.getElementById("userUsername").textContent = user.username
  }

  updateNavbarForLoggedOut() {
    console.log("[v0] Updating navbar for logged out user")

    // Show login/signup buttons
    document.getElementById("navbarButtonsContainer").style.display = "flex"

    // Hide user profile
    document.getElementById("userProfileContainer").style.display = "none"
  }

  initializeEventListeners() {
    console.log("[v0] Initializing event listeners")

    // Search functionality
    const searchInput = document.getElementById("searchInput")
    searchInput.addEventListener("input", (e) => {
      this.ui.updateGamesOnSearch(e.target.value)
    })

    document.getElementById("loginBtn").addEventListener("click", () => {
      document.getElementById("loginModal").classList.add("show")
    })

    document.getElementById("signupBtn").addEventListener("click", () => {
      document.getElementById("signupModal").classList.add("show")
    })

    // Close modals
    document.getElementById("closeLoginBtn").addEventListener("click", () => {
      document.getElementById("loginModal").classList.remove("show")
    })

    document.getElementById("closeSignupBtn").addEventListener("click", () => {
      document.getElementById("signupModal").classList.remove("show")
    })

    // Close modal on backdrop click
    document.getElementById("loginModal").addEventListener("click", (e) => {
      if (e.target.id === "loginModal") {
        document.getElementById("loginModal").classList.remove("show")
      }
    })

    document.getElementById("signupModal").addEventListener("click", (e) => {
      if (e.target.id === "signupModal") {
        document.getElementById("signupModal").classList.remove("show")
      }
    })

    // Logout button
    document.getElementById("logoutBtn").addEventListener("click", () => {
      this.authManager.logout()
      this.updateNavbarForLoggedOut()
      this.loginForm = new window.LoginForm(this.authManager)
      this.signupForm = new window.SignupForm(this.authManager)
    })

    // Download button
    document.getElementById("downloadBtn").addEventListener("click", () => {
      alert("Download functionality coming soon!")
    })

    // User logged in event
    window.addEventListener("userLoggedIn", () => {
      this.updateNavbarForLoggedIn()
    })

    document.getElementById("closeDetailsBtn").addEventListener("click", () => {
      this.ui.closeDetailsModal()
    })

    document.getElementById("detailsModal").addEventListener("click", (e) => {
      if (e.target.id === "detailsModal") {
        this.ui.closeDetailsModal()
      }
    })

    document.getElementById("carouselPrev").addEventListener("click", () => {
      this.ui.prevFeaturedGame()
    })

    document.getElementById("carouselNext").addEventListener("click", () => {
      this.ui.nextFeaturedGame()
    })

    document.addEventListener("click", (e) => {
      if (e.target.id === "detailsBtn" || e.target.closest("#detailsBtn")) {
        if (this.ui.currentFeaturedGame) {
          this.ui.showGameDetails(this.ui.currentFeaturedGame)
        }
      }
    })
  }

  async loadInitialData() {
    console.log("[v0] Loading initial data")
    try {
      // Load initial category games
      const games = await this.ui.getGamesManager().loadGamesByCategory("shooter")

      // Display categories
      this.ui.displayCategories(this.ui.getGamesManager().api.categories)

      // Display featured games
      const featured = this.ui.getGamesManager().getFeaturedGames(5)
      this.ui.displayFeaturedGamesList(featured)

      // Display first featured game
      this.ui.displayFeaturedGame(featured[0])

      // Display all games
      this.ui.displayGamesList(games)

      console.log("[v0] Initial data loaded successfully")
    } catch (error) {
      console.error("[v0] Error loading initial data:", error)
    }
  }
}

// Start the app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] DOM loaded, initializing app")
  new App()
})

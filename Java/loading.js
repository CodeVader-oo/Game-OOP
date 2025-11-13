
class LoadingManager {
  constructor() {
    this.loadingScreen = document.getElementById("loadingScreen")
    this.mainContent = document.getElementById("mainContent")
    this.logoContainer = this.loadingScreen.querySelector(".loading-logo-container")
    this.loadingContainer = this.loadingScreen.querySelector(".loading-container")
  }

  start() {
    console.log("[v0] Starting loading sequence")
    this.loadingScreen.style.display = "flex"
    this.mainContent.style.display = "none"

    setTimeout(() => {
      this.transitionToLogo()
    }, 2500)

    setTimeout(() => {
      this.completeLoading()
    }, 5000)
  }

  transitionToLogo() {
    console.log("[v0] Transitioning to logo")
    this.loadingContainer.style.display = "none"
    this.logoContainer.style.display = "block"
  }

  completeLoading() {
    console.log("[v0] Loading complete, showing main content")
    this.loadingScreen.style.display = "none"
    this.mainContent.style.display = "block"
  }
}


document.addEventListener("DOMContentLoaded", () => {
  const loadingManager = new LoadingManager()
  loadingManager.start()
})

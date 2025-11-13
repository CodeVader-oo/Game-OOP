// UI Management Class
class UI {
  constructor(gamesManager) {
    this.gamesManager = gamesManager
    this.currentFeaturedGame = null
    this.carouselInterval = null
    this.currentFeaturedIndex = 0
    this.featuredGames = []
  }

  // Display Featured Game
  displayFeaturedGame(game) {
    console.log("[v0] Displaying featured game:", game.title)
    this.currentFeaturedGame = game

    document.getElementById("featuredImage").src = game.thumbnail
    document.getElementById("featuredTitle").textContent = game.title
    document.getElementById("featuredDescription").textContent = game.short_description || "No description available"
    document.getElementById("featuredGenre").textContent = game.genre
    document.getElementById("featuredPlatform").textContent = game.platform
  }

  // Display Featured Games Sidebar (5 games)
  displayFeaturedGamesList(games) {
    console.log("[v0] Displaying featured games list")
    this.featuredGames = games
    this.currentFeaturedIndex = 0
    const container = document.getElementById("featuredGamesList")
    container.innerHTML = ""

    games.forEach((game, index) => {
      const gameElement = document.createElement("div")
      gameElement.className = "featured-game-item" + (index === 0 ? " active" : "")
      gameElement.innerHTML = `
                <img src="${game.thumbnail}" alt="${game.title}">
                <div style="flex: 1;">
                    <h6>${game.title}</h6>
                    <p>${game.genre}</p>
                </div>
            `
      gameElement.addEventListener("click", () => this.onFeaturedGameClick(game, gameElement, index))
      container.appendChild(gameElement)
    })

    this.createCarouselIndicators(games.length)

    this.startCarousel()
  }

  createCarouselIndicators(count) {
    const indicatorsContainer = document.getElementById("carouselIndicators")
    indicatorsContainer.innerHTML = ""

    for (let i = 0; i < count; i++) {
      const indicator = document.createElement("div")
      indicator.className = "carousel-indicator" + (i === 0 ? " active" : "")
      indicator.addEventListener("click", () => this.goToFeaturedGame(i))
      indicatorsContainer.appendChild(indicator)
    }
  }

  startCarousel() {
    // Clear existing interval
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval)
    }

    // Auto-rotate every 5 seconds
    this.carouselInterval = setInterval(() => {
      this.currentFeaturedIndex = (this.currentFeaturedIndex + 1) % this.featuredGames.length
      this.goToFeaturedGame(this.currentFeaturedIndex)
    }, 5000)
  }

  goToFeaturedGame(index) {
    if (index < 0 || index >= this.featuredGames.length) return

    this.currentFeaturedIndex = index
    const game = this.featuredGames[index]
    const items = document.querySelectorAll(".featured-game-item")

    // Update active state
    items.forEach((item, i) => {
      item.classList.toggle("active", i === index)
    })

    // Update carousel indicators
    const indicators = document.querySelectorAll(".carousel-indicator")
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index)
    })

    // Add loading effect to featured image
    const featuredImage = document.getElementById("featuredImage")
    featuredImage.classList.add("loading")

    // Display the featured game
    this.displayFeaturedGame(game)

    // Remove loading effect after transition
    setTimeout(() => {
      featuredImage.classList.remove("loading")
    }, 500)
  }

  // Handle Featured Game Item Click
  onFeaturedGameClick(game, element, index) {
    console.log("[v0] Featured game clicked:", game.title)
    // Stop auto-rotation when user clicks
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval)
    }
    this.goToFeaturedGame(index)
    // Resume auto-rotation after 8 seconds
    setTimeout(() => this.startCarousel(), 8000)
  }

  // Display Categories Filter
  displayCategories(categories) {
    console.log("[v0] Displaying categories")
    const container = document.getElementById("categoriesList")
    container.innerHTML = ""

    categories.forEach((category) => {
      const button = document.createElement("button")
      button.className = "category-btn" + (category === this.gamesManager.currentCategory ? " active" : "")
      button.textContent = category.charAt(0).toUpperCase() + category.slice(1)
      button.addEventListener("click", () => this.onCategoryClick(category, button))
      container.appendChild(button)
    })
  }

  // Handle Category Click
  async onCategoryClick(category, element) {
    console.log("[v0] Category clicked:", category)
    document.querySelectorAll(".category-btn").forEach((btn) => btn.classList.remove("active"))
    element.classList.add("active")

    const games = await this.gamesManager.loadGamesByCategory(category)
    this.displayGamesList(games)

    const featured = this.gamesManager.getFeaturedGames(5)
    this.displayFeaturedGamesList(featured)
    this.displayFeaturedGame(featured[0])

    document.getElementById("gamesTitle").textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Games`
  }

  // Display Games Grid
  displayGamesList(games) {
    console.log(`[v0] Displaying ${games.length} games in grid`)
    const container = document.getElementById("gamesList")
    container.innerHTML = ""

    if (games.length === 0) {
      container.innerHTML = '<p class="text-secondary text-center col-12">No games found</p>'
      return
    }

    games.forEach((game) => {
      const gameCard = document.createElement("div")
      gameCard.className = "game-card"

      const isInWishlist = window.app?.wishlistManager?.isInWishlist(game.id) || false
      const wishlistButtonClass = isInWishlist ? "wishlist-btn active" : "wishlist-btn"
      const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart"

      gameCard.innerHTML = `
                <div class="game-card-image-container">
                    <img src="${game.thumbnail}" alt="${game.title}" class="game-card-image">
                    <button class="${wishlistButtonClass}" data-game-id="${game.id}" title="Add to wishlist">
                        <i class="${wishlistIcon}"></i>
                    </button>
                    <div class="game-card-overlay">
                        <h5>${game.title}</h5>
                        <span class="game-card-category">${game.genre}</span>
                    </div>
                </div>
            `

      const wishlistBtn = gameCard.querySelector(".wishlist-btn")
      wishlistBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.onWishlistButtonClick(game, wishlistBtn)
      })

      gameCard.addEventListener("click", () => this.onGameCardClick(game))
      container.appendChild(gameCard)
    })
  }

  onWishlistButtonClick(game, button) {
    if (!window.app?.wishlistManager) {
      console.error("[v0] Wishlist manager not initialized")
      return
    }

    if (!window.app.authManager.isLoggedIn()) {
      alert("Please login to add games to your wishlist")
      return
    }

    const isCurrentlyInWishlist = window.app.wishlistManager.isInWishlist(game.id)

    if (isCurrentlyInWishlist) {
      window.app.wishlistManager.removeFromWishlist(game.id)
      button.classList.remove("active")
      button.querySelector("i").className = "far fa-heart"
    } else {
      window.app.wishlistManager.addToWishlist(game.id)
      button.classList.add("active")
      button.querySelector("i").className = "fas fa-heart"
    }
  }

  // Handle Game Card Click
  onGameCardClick(game) {
    console.log("[v0] Game card clicked:", game.title)
    this.showGameDetails(game)
  }

  // Scroll to Featured Section
  scrollToFeatured() {
    console.log("[v0] Scrolling to featured section")
    document.querySelector(".featured-card").scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Update Games on Search
  updateGamesOnSearch(query) {
    console.log(`[v0] Updating games for search: ${query}`)
    const games = this.gamesManager.searchGames(query)
    this.displayGamesList(games)
  }

  async showGameDetails(game) {
    console.log("[v0] Showing details for game:", game.title)

    const modal = document.getElementById("detailsModal")
    const loadingDiv = document.getElementById("detailsLoading")
    const contentDiv = document.getElementById("detailsContent")

    // Show modal with loading state
    modal.classList.add("show")
    loadingDiv.style.display = "flex"
    contentDiv.style.display = "none"

    // Fetch full game details from API
    const fullDetails = await this.gamesManager.api.fetchGameDetails(game.id)

    if (fullDetails) {
      console.log("[v0] Received full details:", fullDetails)
      this.displayDetailsContent(fullDetails)

      // Hide loading and show content
      loadingDiv.style.display = "none"
      contentDiv.style.display = "block"
    } else {
      console.error("[v0] Failed to fetch game details")
      loadingDiv.innerHTML = '<p class="text-danger">Failed to load game details</p>'
    }
  }

  displayDetailsContent(game) {
    console.log("[v0] Displaying details content")

    document.getElementById("detailsImage").src = game.thumbnail
    document.getElementById("detailsTitle").textContent = game.title
    document.getElementById("detailsDescription").textContent =
      game.description || game.short_description || "No description available"
    document.getElementById("detailsGenre").textContent = game.genre
    document.getElementById("detailsPlatform").textContent = game.platform
    document.getElementById("detailsReleaseDate").textContent = game.release_date || "Coming Soon"
    document.getElementById("detailsStatus").textContent = "Free to Play"

    // Populate screenshots if available
    const screenshotsContainer = document.getElementById("detailsScreenshots")
    screenshotsContainer.innerHTML = ""

    if (game.screenshots && game.screenshots.length > 0) {
      game.screenshots.forEach((screenshot) => {
        const screenshotDiv = document.createElement("div")
        screenshotDiv.className = "screenshot-item"
        screenshotDiv.innerHTML = `<img src="${screenshot.image}" alt="Screenshot">`
        screenshotsContainer.appendChild(screenshotDiv)
      })
    } else {
      screenshotsContainer.innerHTML = '<p class="text-secondary">No screenshots available</p>'
    }
  }

  closeDetailsModal() {
    console.log("[v0] Closing details modal")
    document.getElementById("detailsModal").classList.remove("show")
  }

  getGamesManager() {
    return this.gamesManager
  }

  nextFeaturedGame() {
    console.log("[v0] Moving to next featured game")
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval)
    }
    this.currentFeaturedIndex = (this.currentFeaturedIndex + 1) % this.featuredGames.length
    this.goToFeaturedGame(this.currentFeaturedIndex)
    setTimeout(() => this.startCarousel(), 8000)
  }

  prevFeaturedGame() {
    console.log("[v0] Moving to previous featured game")
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval)
    }
    this.currentFeaturedIndex = (this.currentFeaturedIndex - 1 + this.featuredGames.length) % this.featuredGames.length
    this.goToFeaturedGame(this.currentFeaturedIndex)
    setTimeout(() => this.startCarousel(), 8000)
  }
}

window.UI = UI

// eslint-disable-next-line no-undef
if (typeof module !== "undefined" && module.exports) {
  module.exports = UI
}


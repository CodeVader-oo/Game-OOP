// Import GameAPI directly without storing in const
class Games {
  constructor() {
    this.api = new window.GameAPI()
    this.allGames = []
    this.filteredGames = []
    this.currentCategory = "shooter"
  }

  async loadGamesByCategory(category) {
    console.log(`[v0] Loading games for category: ${category}`)
    this.currentCategory = category
    this.allGames = await this.api.fetchGamesByCategory(category)
    this.filteredGames = [...this.allGames]
    return this.filteredGames
  }

  searchGames(query) {
    console.log(`[v0] Searching games with query: ${query}`)
    if (!query.trim()) {
      this.filteredGames = [...this.allGames]
    } else {
      const lowerQuery = query.toLowerCase()
      this.filteredGames = this.allGames.filter(
        (game) => game.title.toLowerCase().includes(lowerQuery) || game.genre.toLowerCase().includes(lowerQuery),
      )
    }
    console.log(`[v0] Found ${this.filteredGames.length} matching games`)
    return this.filteredGames
  }

  getGameById(id) {
    return this.allGames.find((game) => game.id === id)
  }

  getFeaturedGames(limit = 5) {
    return this.allGames.slice(0, limit)
  }

  getAllGames() {
    return this.filteredGames
  }

  getCurrentCategory() {
    return this.currentCategory
  }
}

window.Games = Games

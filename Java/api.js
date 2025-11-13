// API Configuration & Methods
class GameAPI {
  constructor() {
    this.baseURL = "https://free-to-play-games-database.p.rapidapi.com/api/games"
    this.headers = {
      "x-rapidapi-key": "012a1f252fmsh1ff04dcce702ceep187cc0jsne11d2faa1a8b",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    }
    this.categories = ["shooter", "mmorpg", "sailing", "action", "strategy", "racing"]
  }

  async fetchGamesByCategory(category) {
    try {
      const url = `${this.baseURL}?category=${category}`
      const response = await fetch(url, {
        method: "GET",
        headers: this.headers,
      })
      const result = await response.json()
      console.log(`[v0] Fetched ${result.length} games for category: ${category}`)
      return result
    } catch (error) {
      console.error("[v0] Error fetching games:", error)
      return []
    }
  }

  async fetchGameDetails(gameId) {
    try {
      const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`
      const response = await fetch(url, {
        method: "GET",
        headers: this.headers,
      })
      const result = await response.json()
      console.log("[v0] Fetched game details for ID:", gameId)
      return result
    } catch (error) {
      console.error("[v0] Error fetching game details:", error)
      return null
    }
  }
}

// eslint-disable-next-line no-undef
if (typeof module !== "undefined" && module.exports) {
  module.exports = GameAPI
}

window.GameAPI = GameAPI

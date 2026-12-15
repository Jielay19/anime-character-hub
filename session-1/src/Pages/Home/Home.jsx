import { useState, useEffect, useRef } from "react"
import axios from "axios"
import Greetings from "../../Components/Greetings"
import Cards from "../../Components/Cards"

const ANIME_OPTIONS = [
  { id: "naruto", label: "Naruto" },
  { id: "dragonball", label: "Dragon Ball" },
  { id: "pokemon", label: "Pokémon" },
]

const ITEMS_PER_PAGE = 10

function Home() {
  const [selectedAnime, setSelectedAnime] = useState("naruto")
  const [characters, setCharacters] = useState([])
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const cacheRef = useRef({})

  const handleSelectAnime = (animeId) => {
    setSelectedAnime(animeId)
    setCurrentPage(1)
    setSearch("")
  }

  const getAnimeData = async (animeId) => {
    if (cacheRef.current[animeId]) {
      return cacheRef.current[animeId]
    }

    let result = []

    if (animeId === "dragonball") {
      const res = await axios.get("https://dragonball-api.com/api/characters?limit=30")
      const items = res.data.items || []
      result = items.map((char) => ({
        uid: `db-${char.id}`,
        name: char.name,
        image: char.image,
        info: char.ki ? `Ki: ${char.ki}` : "Fighter",
      }))
    } else if (animeId === "naruto") {
      const res = await axios.get("https://dattebayo-api.onrender.com/characters")
      const chars = res.data.characters || []
      result = chars.slice(0, 30).map((char) => ({
        uid: `naruto-${char.id}`,
        name: char.name,
        image:
          char.images && char.images.length > 0
            ? char.images[0]
            : "https://via.placeholder.com/200x220?text=No+Image",
        info: char.personal?.clan
          ? Array.isArray(char.personal.clan)
            ? char.personal.clan[0]
            : char.personal.clan
          : "Shinobi",
      }))
    } else if (animeId === "pokemon") {
      const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=30")
      const list = res.data.results || []
      result = list.map((poke, idx) => {
        const id = idx + 1
        const formattedName = poke.name.charAt(0).toUpperCase() + poke.name.slice(1)
        return {
          uid: `poke-${id}`,
          name: formattedName,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          info: `Pokédex #${String(id).padStart(3, "0")}`,
        }
      })
    }

    if (result.length > 0) {
      cacheRef.current[animeId] = result
    }
    return result
  }

  useEffect(() => {
    let active = true

    const loadAnime = async () => {
      if (cacheRef.current[selectedAnime]) {
        setCharacters(cacheRef.current[selectedAnime])
        setLoading(false)
        setError(null)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const data = await getAnimeData(selectedAnime)
        if (!active) return
        setCharacters(data)
      } catch (err) {
        if (!active) return
        console.error("Error fetching characters:", err)
        setError("Failed to load characters. Please try again.")
      } finally {
        if (active) setLoading(false)
      }
    }

    loadAnime()

    return () => {
      active = false
    }
  }, [selectedAnime])

  const filteredCharacters = characters.filter(
    (char) =>
      char.name.toLowerCase().includes(search.toLowerCase()) ||
      char.info.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.max(1, Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedCharacters = filteredCharacters.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  return (
    <>
      <Greetings pageTitle="Anime Character Hub" />

      <div className="anime-picker">
        <div className="anime-buttons">
          {ANIME_OPTIONS.map((anime) => {
            const isSelected = selectedAnime === anime.id
            return (
              <button
                key={anime.id}
                type="button"
                className={`anime-chip ${isSelected ? "active" : ""}`}
                onClick={() => handleSelectAnime(anime.id)}
              >
                {anime.label}
              </button>
            )
          })}
        </div>
      </div>

      <input
        type="text"
        className="search-bar"
        placeholder="Search character..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setCurrentPage(1)
        }}
      />

      {loading && <p>Loading characters...</p>}
      {error && <p className="notice-text">{error}</p>}

      {!loading && !error && filteredCharacters.length === 0 && (
        <p>No characters found for "{search}".</p>
      )}

      {!loading && !error && paginatedCharacters.length > 0 && (
        <>
          <Cards characterData={paginatedCharacters} />

          <div className="pagination">
            <button
              type="button"
              className="btn-pink"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            >
              ← Prev Page
            </button>

            <span className="page-indicator">
              Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
            </span>

            <button
              type="button"
              className="btn-pink"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            >
              Next Page →
            </button>
          </div>
        </>
      )}
    </>
  )
}

export default Home
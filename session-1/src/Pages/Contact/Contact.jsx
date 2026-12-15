import { useState } from "react"
import Greetings from "../../Components/Greetings"

function Contact() {
  const [senderName, setSenderName] = useState("")
  const [favoriteAnime, setFavoriteAnime] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (senderName.trim() !== "") {
      setSubmitted(true)
    }
  }

  return (
    <>
      <Greetings
        pageTitle="Contact & Anime Request"
        message="Send a message or suggest your favorite anime!"
      />

      {submitted ? (
        <div className="info-box">
          <h3>Thank you, {senderName}!</h3>
          <p>
            Your favorite anime <strong>{favoriteAnime || "Naruto"}</strong> has been noted.
          </p>
          <button
            className="btn-pink"
            onClick={() => {
              setSubmitted(false)
              setSenderName("")
              setFavoriteAnime("")
            }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Your Favorite Anime"
            value={favoriteAnime}
            onChange={(e) => setFavoriteAnime(e.target.value)}
          />
          <button type="submit" className="btn-pink">
            Submit
          </button>
        </form>
      )}
    </>
  )
}

export default Contact
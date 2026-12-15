import { useState } from "react"
import Greetings from "../../Components/Greetings"

function About() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <>
      <Greetings pageTitle="About This Project" />

      <div className="info-box">
        <p>
          This web app fetches character data from Naruto, Dragon Ball, and Pokémon,
          allowing users to browse and filter characters across pages.
        </p>

        <button className="btn-pink" onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide Tech Stack" : "Show Tech Stack"}
        </button>

        {showDetails && (
          <div style={{ marginTop: "15px", textAlign: "left" }}>
            <p><strong>Routing:</strong> React Router DOM (Home, About, Contact)</p>
            <p><strong>Hooks:</strong> useState & useEffect</p>
            <p><strong>APIs:</strong> Dattebayo API, Dragon Ball API, PokéAPI</p>
          </div>
        )}
      </div>
    </>
  )
}

export default About
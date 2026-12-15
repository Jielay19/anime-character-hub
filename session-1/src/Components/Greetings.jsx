import React from 'react'

const Greetings = ({ pageTitle, message }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h1>{pageTitle}</h1>
      {message && <p style={{ marginTop: '6px' }}>{message}</p>}
    </div>
  )
}

export default Greetings
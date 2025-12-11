import React from 'react'
import CtfCard from '../components/CtfCard'

const CtfPage = () => {
    const handleClick = () => {
        console.log('Register button clicked');
    }
  return (
    <div>
      <h1>Aurora CTF</h1>

      <CtfCard title="Task 1" value={1} />
      <CtfCard title="Task 2" value={2} />
      <CtfCard title="Task 3" value={3} />

      <button onClick={handleClick}>Register</button>
      <h2>Prize Pool: xxxxx </h2>
    </div>
  )
}

export default CtfPage

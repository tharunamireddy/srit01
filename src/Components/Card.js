import React from 'react'

function Card(props) {
    const {name,color} = props;
  return (
    <div className='card'>
      <li>{name}</li>
      <li>{color}</li>
      </div>
  )
}

export default Card
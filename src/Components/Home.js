import React from 'react'
import { useState, useEffect} from 'react';
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import './Home.css'
import Card from './Card';

function Home() {

  const arr = [{id:"1",name:"apple",color:"red"}, 
    {id:"2",name:"banana",color:"yellow"}, 
    {id:"3",name:"cherry",color:"red"}];

  return (
    <Fragment>
      {arr.map(i=>
      <Card key={i.id} name={i.name}
       color={i.color} />)}
       <Link className='button' to="/counter">Go to counter</Link>
    </Fragment>
  )
}

export default Home
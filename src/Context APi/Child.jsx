import React, { useContext } from 'react'
import { myContext } from './Context'

const Child = () => {
    const {value} = useContext(myContext)
  return (
    <div>{value}</div>
  )
}

export default Child
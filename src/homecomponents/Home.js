import React from 'react'
import Power from './Power'
import ForIcons from './ForIcons'
import RandomCol from './RandomCol'
import Build from './Build'
import RandomImages from './RandomImages'

export default function Home() {
  return (
    <div className='home'>
        <Power/>
        <ForIcons/>
        <RandomCol/>
        <Build/>
        <RandomImages/>
    </div>
  )
}

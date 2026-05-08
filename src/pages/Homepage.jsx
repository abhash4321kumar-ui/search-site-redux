import React from 'react'
import Searchbar from "../components/Searchbar";
import Tabs from '../components/Tabs';
import Resultscomponent from '../components/Resultscomponent';

const Homepage = () => {
  return (
    <div>
        <Searchbar />

      <Tabs />
      <Resultscomponent />
    </div>
  )
}

export default Homepage
import React, { useState } from 'react'
import Navigation from './components/Navigation'
import MovieList from './components/MovieList'
import FilterMovies from './components/FilterMovies'
import AddMovie from './components/AddMovie'
import {moviesData} from './Data.js'

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);


  const resetFilter = () => {
    setFilterTitle("")
    setFilterRate(0)
  }
  const add = (newMovie) => {
    setMovies([newMovie, ...movies])
  }

  return (
    <div>
      <Navigation />
      <AddMovie add={add} />
      <FilterMovies
        resetFilter={resetFilter}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
      />
      <MovieList
        movies={movies}
        filterRate={filterRate}
        filterTitle={filterTitle}
      />
    </div>
  );
}

export default App
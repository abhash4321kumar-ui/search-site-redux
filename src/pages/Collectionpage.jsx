import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { removefromcollection } from '../store/features/searchslice'

const Collectionpage = () => {
  let valuedispatch = useDispatch()
  let collection = useSelector(state => state.search.colresults)

  return (
    <div className='page-wrap'>

      <nav className='navbar'>
        <h1 className='nav-title'>My Collection <span className='count-badge'>{collection.length}</span></h1>
        <div className='nav-links'>
          <Link to='/' className='nav-btn'>Home</Link>
          <Link to='/viewall' className='nav-btn'>View All</Link>
        </div>
      </nav>

      {collection.length === 0 ? (
        <div className='empty-state'>
          <p>No items saved yet.</p>
          <Link to='/' className='nav-btn'>Browse Media</Link>
        </div>
      ) : (
        <div className='grid-wrap'>
          {collection.map((val) => (
            <div key={val.id} className='card-item'>

              <a target='_blank' href={val.links} rel='noreferrer'>
                <div className='media-wrap visible'>
                  {val.type === 'photos' && (
                    <img src={val.thumbnail} alt={val.title || 'image'} loading='lazy' />
                  )}
                  {val.type === 'videos' && (
                    <video autoPlay loop muted preload='metadata' src={val.media} />
                  )}
                  {val.type === 'gifs' && (
                    <img src={val.media} alt={val.title || 'gif'} loading='lazy' />
                  )}
                </div>
              </a>

              <div className='card-footer'>
                <span className='type-badge'>{val.type}</span>
                <button
                  onClick={() => valuedispatch(removefromcollection(val.id))}
                  className='remove-btn'
                >
                  ✕ Remove
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Collectionpage
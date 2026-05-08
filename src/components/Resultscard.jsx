import React, { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addtocollection } from '../store/features/searchslice'

const Resultscard = ({ val }) => {
    let valuedispatch = useDispatch()
    let colresults = useSelector(state => state.search.colresults)

    const [loaded, setloaded] = useState(false)
    const [inview, setinview] = useState(false)
    const cardref = useRef(null)

    // Ye item already saved hai?
    const issaved = colresults.some(item => item.id === val.id)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setinview(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1 }
        )
        if (cardref.current) observer.observe(cardref.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={cardref} className='card-item'>

            {!loaded && (
                <div className='skeleton'>
                    <div className='skeleton-img'></div>
                    <div className='skeleton-line'></div>
                </div>
            )}

            {inview && (
                <a target='_blank' href={val.links} rel='noreferrer'>
                    <div className={`media-wrap ${loaded ? 'visible' : 'hidden'}`}>
                        {val.type === 'photos' && (
                            <img src={val.thumbnail} alt={val.title || 'image'}
                                loading="lazy" onLoad={() => setloaded(true)} onError={() => setloaded(true)} />
                        )}
                        {val.type === 'videos' && (
                            <video autoPlay loop muted preload="metadata" src={val.media}
                                onLoadedData={() => setloaded(true)} onError={() => setloaded(true)} />
                        )}
                        {val.type === 'gifs' && (
                            <img src={val.media} alt={val.title || 'gif'}
                                loading="lazy" onLoad={() => setloaded(true)} onError={() => setloaded(true)} />
                        )}
                    </div>
                </a>
            )}

            <div className='card-footer'>
                <span className='type-badge'>{val.type}</span>
                <button
                    onClick={() => valuedispatch(addtocollection(val))}
                    disabled={issaved}
                    className={`save-btn ${issaved ? 'saved' : ''}`}
                >
                    {issaved ? '✓ Saved' : '+ Save'}
                </button>
            </div>
        </div>
    )
}


export default Resultscard
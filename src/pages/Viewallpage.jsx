import React, { useEffect, useState } from 'react'
import { gettinggif, gettingphotos, gettingvideos } from '../api/apimedia'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addtocollection } from '../store/features/searchslice'

const Viewallpage = () => {
    let valuedispatch = useDispatch()
    let colresults = useSelector(state => state.search.colresults)

    const [allcollection, setallcollection] = useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => {
        async function callingfnc() {
            try {
                let [photos, videos, gifs] = await Promise.all([
                    gettingphotos(), gettingvideos(), gettinggif()
                ])

                let p = photos.map(val => ({
                    id: val.id, title: val.alt_description,
                    thumbnail: val.urls.small, media: val.urls.full,
                    type: 'photos', links: val.links.html
                }))
                let v = videos.map(val => ({
                    id: val.id, title: val.user.name || 'video',
                    thumbnail: val.image, media: val.video_files[0].link,
                    type: 'videos', links: val.url
                }))
                let g = gifs.map(val => ({
                    id: val.id, title: val.content_description,
                    thumbnail: val.media[0].gif.preview, media: val.media[0].gif.url,
                    type: 'gifs', links: val.url
                }))

                setallcollection([...p, ...v, ...g])
            } catch (err) {
                console.log(err)
            } finally {
                setloading(false)
            }
        }
        callingfnc()
    }, [])

    return (
        <div className='page-wrap'>
            <nav className='navbar'>
                <h1 className='nav-title'>View All</h1>
                <div className='nav-links'>
                    <Link to='/' className='nav-btn'>Home</Link>
                    <Link to='/collection' className='nav-btn'>
                        Collection <span className='count-badge'>{colresults.length}</span>
                    </Link>
                </div>
            </nav>

            {loading ? (
                <div className='empty-state'><p>Loading...</p></div>
            ) : (
                <div className='grid-wrap'>
                    {allcollection.map(val => {
                        const issaved = colresults.some(item => item.id === val.id)
                        return (
                            <div key={val.id} className='card-item'>
                                <a target='_blank' href={val.links} rel='noreferrer'>
                                    <div className='media-wrap visible'>
                                        {val.type === 'photos' && <img src={val.thumbnail} alt={val.title || 'image'} loading='lazy' />}
                                        {val.type === 'videos' && <video autoPlay loop muted preload='metadata' src={val.media} />}
                                        {val.type === 'gifs' && <img src={val.media} alt={val.title || 'gif'} loading='lazy' />}
                                    </div>
                                </a>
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
                    })}
                </div>
            )}
        </div>
    )
}


export default Viewallpage
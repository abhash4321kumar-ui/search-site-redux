import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useractivetab } from '../store/features/searchslice'
import { Link } from 'react-router-dom'

const Tabs = () => {
    const [tabsvalue] = useState(['photos', 'videos', 'gifs'])
    let valuedispatch = useDispatch()
    let activetab = useSelector(state => state.search.activetab)
    let colcount = useSelector(state => state.search.colresults.length)

    return (
        <div className='tabs-wrap'>
            <div className='tab-btns'>
                {tabsvalue.map(val => (
                    <button key={val} onClick={() => valuedispatch(useractivetab(val))}
                        className={`tab-btn ${activetab === val ? 'active' : ''}`}>
                        {val}
                    </button>
                ))}
            </div>
            <div className='tab-links'>
                <Link to='/viewall' className='nav-btn'>View All</Link>
                <Link to='/collection' className='nav-btn'>
                    Collection <span className='count-badge'>{colcount}</span>
                </Link>
            </div>
        </div>
    )
}

export default Tabs
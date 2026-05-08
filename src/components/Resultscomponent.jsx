import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { gettinggif, gettingphotos, gettingvideos } from '../api/apimedia'
import { usererror, userloading, userresults } from '../store/features/searchslice'
import Resultscard from './Resultscard'

const Resultscomponent = () => {

    let valuedispatch = useDispatch()
    let { query, activetab, results, loading, error, colresults } = useSelector((state) => state.search)

    useEffect(() => {

        async function callingfnc() {
            try {

                valuedispatch(userloading())

                let alldata = []

                if (activetab === 'photos') {
                    console.log('getting photos!')
                    let returnval = await gettingphotos(query)



                    alldata = returnval.map((val, index) => {
                        return {
                            id: val.id,
                            title: val.alt_description,
                            thumbnail: val.urls.small,
                            media: val.urls.full,
                            type: 'photos',
                            links: val.links.html
                        }
                    })
                }
                if (activetab === 'videos') {
                    console.log('getting videos')
                    let returnval = await gettingvideos(query)
                    alldata = returnval.map((val, index) => {
                        return {
                            id: val.id,
                            title: val.user.name || 'video title',
                            thumbnail: val.image,
                            media: val.video_files[0].link,
                            type: 'videos',
                            links: val.url
                        }
                    })
                }
                if (activetab === 'gifs') {
                    console.log('getting gifs')
                    let returnval = await gettinggif(query)
                    alldata = returnval.map((val, index) => {
                        return {
                            id: val.id,
                            title: val.content_description,
                            thumbnail: val.media[0].gif.preview,
                            media: val.media[0].gif.url,
                            type: 'gifs',
                            links: val.url
                        }
                    })
                }


                valuedispatch(userresults(alldata))

            } catch (error) {
                valuedispatch(usererror(error.message))
            }
        }

        callingfnc()

    }, [query, activetab])

    return (
        <div className='w-full pt-10 pb-15  flex flex-wrap gap-5 justify-center items-center'>
            {loading ? <h2 className='text-3xl capitalize'>loading...</h2> : error ? <h2 className='text-3xl capitalize'>error...</h2> : results.map((val, index) => {
                return <Resultscard colresults={colresults} key={index} val={val} index={index} />
            })}
        </div>
    )
}

export default Resultscomponent
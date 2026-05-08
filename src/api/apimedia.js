import axios from "axios";

let imageskey = import.meta.env.VITE_IMAGES_KEY
let videoskey = import.meta.env.VITE_VIDEOS_KEY

export async function gettingphotos(category = 'shoes', page = 1, perpage = 20) {

    if (!category || category.trim() === '') category = 'shoes'

    try {
        let apidata = await axios.get('https://api.unsplash.com/search/photos', {
            params: { query: category, page, per_page: perpage },
            headers: { Authorization: `Client-ID ${imageskey}` }
        })

        return apidata.data.results

    } catch (error) {
        console.log(error)
        return []
    }
}

export async function gettingvideos(category = 'shoes', page = 1, perpage = 15) {

    if (!category || category.trim() === '') category = 'shoes'

    try {
        let apidata = await axios.get('https://api.pexels.com/videos/search', {
            params: {
                query: category,
                page,
                per_page: perpage
            },
            headers: {
                Authorization: videoskey
            }
        })

        return apidata.data.videos

    } catch (error) {
        console.log(error)
        return []
    }
}


export async function gettinggif(category = 'shoes', perpage = 10) {

    if (!category || category.trim() === '') category = 'shoes'

    try {
        let apidata = await axios.get(`https://g.tenor.com/v1/search?q=${category}&key=LIVDSRZULELA&limit=${perpage}`)

        return apidata.data.results

    } catch (error) {
        console.log(error)
        return []
    }
}
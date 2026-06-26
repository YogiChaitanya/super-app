import axios from "axios"

// standard HTTP configurations
const weatherClient = axios.create({
    baseURL: "[https://api.openweathermap.org/data/2.5](https://api.openweathermap.org/data/2.5)",
})

const newsClient = axios.create({
    baseURL: "[https://newsapi.org/v2](https://newsapi.org/v2)",
})

const movieClient = axios.create({
    baseURL: "[https://www.omdbapi.com/](https://www.omdbapi.com/)",
})

// weather fetcher method 
export const fetchCurrentWeather = async(city, apiKey)=>{
    try{
        const response = await weatherClient.get(`/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`);
        return response.data
    }catch(error){
        console.log("Weather service failure: ", error);
        throw error
    }
}

// news fetcher method 
export const fetchTopHeadlines = async (category="general", apiKey)=>{
    try{
        const response = await newsClient.get(`/top-headlines?category=${category}&language=en&apiKey=${apiKey}`)
        return response.data.articles || [];
    }catch(error){
        console.log("News service failures: ", error)
        throw error
    }
}

// movie fetcher method 
export const searchMovieByGenre = async(query, apiKey) =>{
    try{
        const response = await movieClient.get(`/?=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`);
        return response.data.search || [];
    }catch(error){
        console.log("Movie query service failure:", error);
        throw error
    }
}

// detailed movie fetcher method 
export const fetchMovieDetails = async(imdbID, apiKey) =>{
    try{
        const response = await movieClient.get(`/?i=${imdbID}&plot=full&apikey=${apiKey}`);
        return response.data;
    }catch(error){
        console.log("Movie detail payload query error:", error);
        throw error
    }
}



import React, { useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion"
import "./Weather.css"
import Search_icon from "../assets/Searchicon.webp"
import Sun_icon from "../assets/sunimage.png"
import Humidity_icon from "../assets/humidityicon.png"
import Wind_icon from "../assets/windIcon.png"

const Weather = () => {

  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(false)

  const allIcons = {
    "01d": Sun_icon,
    "01n": Sun_icon,
    "02d": Sun_icon,
    "02n": Sun_icon,
    "03d": Humidity_icon,
    "04d": Humidity_icon
  }

  const search = async (city) => {
    if (!city.trim()) {
      alert("Enter City Name")
      return
    }

    try {
        
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      const icon = allIcons[data.weather[0].icon] || Sun_icon

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })

    } catch (error) {
         setWeatherData(false)
      console.error("Error fetching weather data", error)
     
    }
  }

  useEffect(() => {
    search("London")
  }, [])

  return (
<>
        <section className="relative flex justify-center items-center h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 overflow-hidden">

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className=" w-52 opacity-40"
        animate={{ x: ["-250px", "120vw"] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear", delay: 10 }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute bottom-10 left-[-180px] w-36 opacity-60"
        animate={{ x: ["-180px", "120vw"] }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear", delay: 5 }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-20 left-[-200px] w-40 opacity-50"
        animate={{ x: ["-200px", "200vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/414/414825.png"
        alt="cloud"
        className="absolute top-50 left-[-200px] w-40 opacity-50"
        animate={{ x: ["200px", "150vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
    <div id="weather" className="relative z-10 backdrop-blur-md bg-white/10 shadow-2xl rounded-3xl p-10 w-[90%] max-w-md border border-white/20 text-center">
    <div>
      <h1 className="text-3xl font-extrabold text-white mb-6 drop-shadow-lg">⛅ Weather Forecast</h1>
    </div>
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder='Search' className="w-2/3 px-3 py-2 rounded-xl outline-none bg-white/20 text-white placeholder-gray-200 backdrop-blur-md focus:ring-2 focus:ring-yellow-400 transition-all duration-300" />
        <img className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-4 py-2 rounded-xl shadow-lg transition-all duration-300"
              src={Search_icon}
          alt="search"
          width="23px"
          onClick={() => search(inputRef.current.value)}
         />
      </div>

      {weatherData ? 
        <>
          <img src={weatherData.icon} alt="" className='weather-icon' width="200px"   />

          <p className='temperature'>{weatherData.temperature}°C</p>
          <p className='location'>{weatherData.location}</p>

          <div className="weather-data">

            <div className="col">
              <img src={Humidity_icon} alt="" width="40px" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={Wind_icon} alt="" width="60px" />
              <div>
                <p>{weatherData.windSpeed} Km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>

          </div>
        
        </>
      :<></>}

    </div>
    </section>
    </>
  )
}

export default Weather

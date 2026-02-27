'use client'

import { useEffect, useRef, useState } from "react"

interface Slide {
  id: number
  title: string
  description: string
  image: string
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Avatar 3",
    description: "Pandora dunyosiga qaytamiz...",
    image: "https://images.unsplash.com/photo-1608889175119-6c4d5f3f7f9e"
  },
  {
    id: 2,
    title: "Joker 2",
    description: "Yangi bosqich, yangi tartibsizlik...",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
  },
  {
    id: 3,
    title: "Interstellar",
    description: "Koinot sari sayohat...",
    image: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78"
  }
]

export default function AnonsSlider() {
  const [current, setCurrent] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [translateX, setTranslateX] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isDragging) {
        setCurrent((prev) => (prev + 1) % slides.length)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isDragging])

  const handleStart = (clientX: number) => {
    setIsDragging(true)
    setStartX(clientX)
  }

  const handleMove = (clientX: number) => {
    if (!isDragging) return
    setTranslateX(clientX - startX)
  }

  const handleEnd = () => {
    if (!isDragging) return

    if (translateX > 80) {
      setCurrent(prev => prev === 0 ? slides.length - 1 : prev - 1)
    } else if (translateX < -80) {
      setCurrent(prev => (prev + 1) % slides.length)
    }

    setTranslateX(0)
    setIsDragging(false)
  }

  return (
    <div
      ref={sliderRef}
      className="
        relative w-full overflow-hidden rounded-2xl
        cursor-grab active:cursor-grabbing
        aspect-[16/9] 
        sm:aspect-[16/8]
        md:aspect-[16/7]
        lg:aspect-[16/6]
      "
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{
          transform: `translateX(calc(-${current * 100}% + ${translateX}px))`
        }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />

            {/* Overlay */}
            <div className="
              absolute inset-0 
              bg-gradient-to-r from-black/80 via-black/50 to-transparent
              flex flex-col justify-center
              px-4 sm:px-8 md:px-12
            ">
              <h2 className="
                text-xl sm:text-3xl md:text-5xl lg:text-6xl 
                font-bold text-white mb-3
              ">
                {slide.title}
              </h2>

              <p className="
                text-sm sm:text-base md:text-lg 
                text-gray-300 max-w-xl mb-4
                hidden sm:block
              ">
                {slide.description}
              </p>

              <button className="
                bg-[#EE1B1E] 
                hover:scale-105 
                transition 
                px-4 sm:px-6 
                py-2 sm:py-3 
                rounded-xl 
                text-white 
                text-sm sm:text-base
                font-semibold 
                w-fit
              ">
                Watch Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer transition ${
              index === current
                ? "bg-[#EE1B1E] scale-110"
                : "bg-gray-400/70"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
"use client"
import Image from "next/image"
import StarRating from "@/src/ui/StarsCount"
import { useState } from "react"

interface ActorCardProps {
  name: string
  movieCount: number
  rating: number
  image: string
}

export default function ActorCard({ name, movieCount, rating, image }: ActorCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6
    setRotate({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <div style={{ perspective: "800px" }} className="aspect-[3/4] cursor-pointer">
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: isHovered
            ? "transform 0.1s ease-out, box-shadow 0.3s ease"
            : "transform 0.5s ease-out, box-shadow 0.3s ease",
          boxShadow: isHovered
            ? `
                0 0 12px rgba(238,27,30,0.35),
                0 0 35px rgba(238,27,30,0.12),
                0 25px 50px rgba(0,0,0,0.6)
              `
            : `
                0 0 6px rgba(238,27,30,0.12),
                0 4px 24px rgba(0,0,0,0.5)
              `,
        }}
        className="relative w-full h-full rounded-2xl overflow-hidden group"
      >
        {/* Image */}
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        {/* Base gradient — har doim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

        {/* Hover gradient — juda yengil qizil */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#EE1B1E]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Text */}
        <div
          className="absolute bottom-0 left-0 right-0 p-3"
          style={{
            transform: isHovered ? "translateY(-3px)" : "translateY(0)",
            transition: "transform 0.3s ease",
          }}
        >
          <p className="text-white font-bold text-sm leading-tight mb-0.5 truncate">
            {name}
          </p>
          <p className="text-white/60 text-xs mb-1.5">
            +{movieCount} Movies
          </p>
          <StarRating rating={rating} />
        </div>
      </div>
    </div>
  )
}
'use client'

import AnonsSlider from "@/src/components/Home/AnonsSlider/AnonsSlider";

import Header from "@/src/layout/Header/Header";
import ActorCard from "@/src/components/Home/ActorCard/ActorCard";
import SkeletonCard from "@/src/components/SkeletonCard";
import ImagesMovie from '../public/img/AAAAQTAE0MyGP2LdldFkd62NDyboMCiGkNkrJxU_jFvcYqFgk50z2wgL8EiTg5spXWbg9yzJgAzEYUvUowl3N3bx-D7YYEbg3IkbD4UwUu_bbXYbgGK1-EiJ-t95ACakANnqFDHo_hXZE1gn9GlrseXKn56VWCks3E5YpK76wNM7uVeLcIGE84Xm6my_xJSs5LOl.jpg';
const actorsData = [
  {
    id: 1,
    name: "Charlize Theron",
    movieCount: 12,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 2,
    name: "Tom Hanks",
    movieCount: 25,
    rating: 5,
    image: ImagesMovie,
  },
  {
    id: 3,
    name: "Scarlett Johansson",
    movieCount: 18,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 4,
    name: "Leonardo DiCaprio",
    movieCount: 20,
    rating: 5,
    image: ImagesMovie,
  },
  {
    id: 5,
    name: "Margot Robbie",
    movieCount: 10,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 6,
    name: "Keanu Reeves",
    movieCount: 22,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 7,
    name: "Natalie Portman",
    movieCount: 15,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 8,
    name: "Ryan Reynolds",
    movieCount: 17,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 9,
    name: "Angelina Jolie",
    movieCount: 19,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 10,
    name: "Chris Evans",
    movieCount: 14,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 11,
    name: "Zendaya",
    movieCount: 8,
    rating: 4.5,
    image: ImagesMovie,
  },
  {
    id: 12,
    name: "Brad Pitt",
    movieCount: 23,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 13,
    name: "Brad Pitt",
    movieCount: 23,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 14,
    name: "Brad Pitt",
    movieCount: 23,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 15,
    name: "Brad Pitt",
    movieCount: 23,
    rating: 4,
    image: ImagesMovie,
  },
  {
    id: 16,
    name: "Brad Pitt",
    movieCount: 23,
    rating: 4,
    image: ImagesMovie,
  }

]

// import { useTheme } from "@/src/providers/CustomTheme";
export default function Home() {
  // const { theme, toggleTheme } = useTheme();
  return (
    <div className="px-[30px] flex flex-col gap-4 w-full ">
      <Header />
      <AnonsSlider />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 w-full">
        {actorsData?.length === 0
          ? Array.from({ length: 12 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))
          : actorsData.map((actor) => (
            <ActorCard key={actor.id} {...actor} />
          ))
        }
      </div>
    </div>
  );
}

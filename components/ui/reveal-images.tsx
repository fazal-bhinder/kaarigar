"use client"
import { cn } from "@/lib/utils"

interface ImageSource {
  src: string
  alt: string
}

interface RevealImageListItemProps {
  text: string
  images: [ImageSource, ImageSource]
}

function RevealImageListItem({ text, images }: RevealImageListItemProps) {
  const container = "absolute right-8 -top-1 z-40 h-20 w-16"
  const effect =
    "relative duration-500 delay-100 shadow-none group-hover:shadow-2xl scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-full group-hover:h-full w-16 h-16 overflow-hidden transition-all rounded-sm"

  return (
    <div className="group relative h-fit w-fit overflow-visible py-6 cursor-pointer">
      <h2 className="font-playfair text-6xl md:text-7xl font-black text-ivory 
                     transition-all duration-500 group-hover:opacity-30 
                     select-none whitespace-nowrap">
        {text}
      </h2>
      <div className={container}>
        <div className={effect}>
          <img alt={images[1].alt} src={images[1].src} 
               className="h-full w-full object-cover" />
        </div>
      </div>
      <div className={cn(
        container,
        "translate-x-0 translate-y-0 rotate-0 transition-all delay-150 duration-500",
        "group-hover:translate-x-6 group-hover:translate-y-6 group-hover:rotate-12"
      )}>
        <div className={cn(effect, "duration-200")}>
          <img alt={images[0].alt} src={images[0].src} 
               className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  )
}

const carpetItems: RevealImageListItemProps[] = [
  {
    text: "Mughal Carpets",
    images: [
      { src: "https://i.pinimg.com/1200x/24/a9/72/24a9724ba976b1bdadbf5ba50f0e689c.jpg", alt: "Mughal carpet pattern" },
      { src: "https://i.pinimg.com/1200x/f4/a2/dd/f4a2ddff784fa05ac8bb8446dd38dd3b.jpg", alt: "Mughal carpet detail" },
    ],
  },
  {
    text: "Kashmiri Weaves",
    images: [
      { src: "https://i.pinimg.com/736x/82/84/00/82840069fde591d12a8b5b1a5c0dcb22.jpg", alt: "Kashmiri carpet" },
      { src: "https://i.pinimg.com/1200x/f0/74/65/f074654b8ce633974f51ffab529da292.jpg", alt: "Kashmir weave close-up" },
    ],
  },
  {
    text: "Rajasthani Dhurrie",
    images: [
      { src: "https://i.pinimg.com/736x/e1/4a/51/e14a512aaf30dba656e8acdc70300d47.jpg", alt: "Rajasthani carpet" },
      { src: "https://i.pinimg.com/1200x/75/d2/f7/75d2f70161d217e8d598a30a4b4793ee.jpg", alt: "Dhurrie pattern" },
    ],
  },
  {
    text: "Jaipur Rugs",
    images: [
      { src: "https://i.pinimg.com/1200x/29/21/c4/2921c4a85e9c8eff8d7930523dcea5a7.jpg", alt: "Jaipur carpet pattern" },
      { src: "https://i.pinimg.com/1200x/f4/a2/dd/f4a2ddff784fa05ac8bb8446dd38dd3b.jpg", alt: "Jaipur carpet detail" },
    ],
  },
]

function RevealImageList() {
  return (
    <div className="flex flex-col">
      {carpetItems.map((item, index) => (
        <RevealImageListItem key={index} text={item.text} images={item.images} />
      ))}
    </div>
  )
}

export { RevealImageList }

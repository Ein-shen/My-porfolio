import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Leave description as "" to hide it for that photo.
const initialGal = [
  { image: "13.jpg", folder: "Grad", title: "Graduation", description: "Graduated Cum laude with a BS in Information Technology from Southway College of Technology." },
  { image: "u3.jpg", folder: "Up", title: "UP Cebu Incubator", description: "" }, // TODO
  { image: "c2.jpg", folder: "Contest", title: "Cyber Excellence", description: "3rd place at the regional Cyber Defense Excellence contest." },
  { image: "c3.jpg", folder: "Contest", title: "Cyber Excellence", description: "3rd place at the regional Cyber Defense Excellence contest." },
  { image: "c4.jpg", folder: "Contest", title: "Cyber Excellence", description: "3rd place at the regional Cyber Defense Excellence contest." },
  { image: "c1.jpg", folder: "Contest", title: "Cyber Excellence", description: "3rd place at the regional Cyber Defense Excellence contest." },
  { image: "u1.jpg", folder: "Up", title: "UP Cebu Incubator", description: "" }, // TODO
  { image: "u2.jpg", folder: "Up", title: "UP Cebu Incubator", description: "" }, // TODO
  { image: "e1.jpg", folder: "epor", title: "Epormax", description: "" }, // TODO
  { image: "e2.jpg", folder: "epor", title: "Epormax", description: "" }, // TODO
  { image: "e3.jpg", folder: "epor", title: "Epormax", description: "" }, // TODO
]

export const Gallery = () => {
  const [gal, setGal] = useState(initialGal)

  const rotateRight = () => {
    setGal((prev) => {
      const last = prev[prev.length - 1]
      const rest = prev.slice(0, prev.length - 1)
      return [last, ...rest]
    })
  }

  // The card in the middle of the deck (index 1) is the one in front.
  const front = gal[1] ?? gal[0]

  return (
    <section className="py-2 relative overflow-hidden scroll-mt-20 pb-15">
      <div className="container mx-auto px-6 md:px-12 py-10 relative z-10 animate-fade-in">
        <div className="mx-auto max-w-[800px]">

          <div className='flex items-center justify-between mb-4'>
              <h1 className="font-mono text-xl lg:text-lg font-medium tracking-tight pt-1">
                Gallery
              </h1>
              <Link
                to="/view_gallery"
                className="ml-auto text-sm font-mono text-muted-foreground hover:text-foreground rounded-lg h-11 cursor-pointer flex items-center gap-1"
              >
                view all<span className="text-[15px]">↗</span>
              </Link>
          </div>

          {/* Photo deck */}
          <div className="deck relative flex items-center justify-center h-64">
            {gal.map((item, index) => {
              const rotation =
                index === 0 ? "-rotate-6 -translate-x-16 scale-90" :
                index === 1 ? "rotate-0 translate-x-0 scale-100 z-10" :
                "rotate-6 translate-x-16 scale-90"

              return (
                <img
                  key={`${item.folder}/${item.image}`}
                  src={`/files/${item.folder}/${item.image}`}
                  alt={item.description || item.title}
                  role="button"
                  tabIndex={0}
                  aria-label={`Show next photo (currently ${item.title})`}
                  onClick={rotateRight}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      rotateRight()
                    }
                  }}
                  className={`absolute w-48 h-56 object-cover rounded-2xl cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 ${rotation}`}
                />
              )
            })}
          </div>

          {/* Description for the photo in front */}
          <div className="mt-6 min-h-[4.5rem] text-center" aria-live="polite">
            <p className="font-mono text-sm font-medium">{front.title}</p>
            {front.description && (
              <p className="mx-auto mt-1 max-w-[52ch] text-sm text-muted-foreground">
                {front.description}
              </p>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
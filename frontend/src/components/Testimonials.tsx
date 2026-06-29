import { assets } from '../assets/assets'
import '../styles/Testimonials.css'
import TestimonialCard from './TestimonialCard'
import { useEffect, useRef, useState } from 'react'

export type Testimonial = {
    clientName: string,
    clientAvatar: string,
    dogBreed: string,
    dogAvatar: string,
    content: string,
    ratingCount: number
}

const Testimonials = () => {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)

  const testimonialList: Testimonial[] = [
    {
      clientName: 'Jane Doe',
      clientAvatar: assets.client_icon,
      dogAvatar: assets.dog_icon,
      dogBreed: 'Husky',
      content: 'I really like Tindog for my pet Huskier. Tindog really gave me an accurate and safe results. Will recommend this one!',
      ratingCount: 5
    },
    {
      clientName: 'Jane Doe',
      clientAvatar: assets.client_icon,
      dogAvatar: assets.dog_icon,
      dogBreed: 'Husky',
      content: 'I really like Tindog for my pet Huskier. Tindog really gave me an accurate and safe results. Will recommend this one!',
      ratingCount: 5
    },
    {
      clientName: 'Jane Doe',
      clientAvatar: assets.client_icon,
      dogAvatar: assets.dog_icon,
      dogBreed: 'Husky',
      content: 'I really like Tindog for my pet Huskier. Tindog really gave me an accurate and safe results. Will recommend this one!',
      ratingCount: 5
    },
  ]

  const syncPage = () => {
    const el = carouselRef.current
    if (!el) return

    const count = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth))
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth)
    setPages(count)
    setPage(Math.round((el.scrollLeft / maxScroll) * (count - 1)))
  }

  useEffect(() => {
    syncPage()
    window.addEventListener('resize', syncPage)
    return () => window.removeEventListener('resize', syncPage)
  }, [])

  const move = (direction: -1 | 1) => {
    carouselRef.current?.scrollBy({
      left: direction * (carouselRef.current.clientWidth * 0.9),
      behavior: 'smooth',
    })
  }

  return (
    <section id='testimonials' className='testimonials scroll-mt-12 flex flex-col items-center px-4 py-14 md:px-24.5 md:py-16'>
      <h2 className='testimonial-eyebrow'>Super Testimonials</h2>
      <h1 className='testimonial-heading'>See what they say about us</h1>

      <div className="testimonial-carousel flex items-center gap-3 md:gap-6 w-full mt-8">
        <button className='testimonial-arrow hidden md:inline-flex' type="button" aria-label="Previous testimonials" onClick={() => move(-1)}>
          <img src={assets.arrow_left} alt="" />
        </button>

        <div ref={carouselRef} className="testimonial-track flex gap-4 md:gap-8" onScroll={syncPage}>
          {testimonialList.map(t => (
            <div className="testimonial-slide pt-12" key={`${t.clientName}-${t.dogBreed}`}>
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>

        <button className='testimonial-arrow hidden testimonial-arrow--next md:inline-flex' type="button" aria-label="Next testimonials" onClick={() => move(1)}>
          <img src={assets.arrow_left} alt="" />
        </button>
      </div>

      <div className="flex gap-2 mt-4">
        {Array.from({ length: pages }).map((_, index) => (
          <button
            className={`testimonial-dot ${page === index ? 'is-active' : ''}`}
            key={index}
            type="button"
            aria-label={`Go to testimonial page ${index + 1}`}
            onClick={() => carouselRef.current?.scrollTo({
              left: index * carouselRef.current.clientWidth,
              behavior: 'smooth',
            })}
          />
        ))}
      </div>

    </section>
  )
}

export default Testimonials

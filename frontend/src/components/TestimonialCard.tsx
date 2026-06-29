import '../styles/TestimonialCard.css'
import { assets } from '../assets/assets'
import type { Testimonial } from './Testimonials'

type Props = {
    testimonial: Testimonial,
}


const TestimonialCard = ({testimonial}: Props) => {
  return (
    <article className='testimonial-card px-6 pb-6'>
        <div className="avatars-container flex -translate-y-1/2">
            <img className='client-avatar z-10 translate-x-1/5' src={testimonial.clientAvatar} alt="Client Avatar" />
            <img  className='dog-avatar -translate-x-1/5' src={testimonial.dogAvatar} alt="Dog Avatar" />
        </div>
        <h2>
            { testimonial.clientName }
        </h2>
        <h1>
            Pet: { testimonial.dogBreed }
        </h1>
        <div className="flex gap-1">
            {Array.from({ length: testimonial.ratingCount }).map((_, index) => (
                <img
                key={index}
                src={assets.star}
                alt="star"
                className="h-5 w-5"
                />
            ))}
        </div>
        <p className='mt-6'>
            { testimonial.content }
        </p>


    </article>
  )
}

export default TestimonialCard

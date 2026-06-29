import '../styles/Hero.css'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <header id="hero" className="hero flex flex-col pt-18 md:pt-23">
      <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-10 px-4 py-4 sm:px-8 md:px-24.5 w-full">
        <figure className='hero-dog mx-auto'>
          <p>100+ breeders</p>
          <p>1,000 dogs adopted</p>
          <img src={assets.dog_image} alt="Doggo" />
          <div className="dog-circle" />
        </figure>
         <section className="hero-text">
            <h2 className='hero-eyebrow'>Don't make your dog lonely</h2>
            <h1 className='hero-heading'>Get your dog a partner in life</h1>
            <p className='hero-paragraph'>
                Tindog assists dog owners whose pets are lonely. 
                Tindog also collaborated with veterinarians and a dog adoption project. 
                Be a part of this change
            </p>
            <h2 className='hero-download pt-8'>Download the app now</h2>
            <div className="flex flex-wrap gap-2">
                <button className='download-button'>
                  <img src={assets.google_download} alt="Download on Google Play" />
                </button>
                <button className='download-button'>
                  <img src={assets.apple_download} alt="Download on Apple" />
                </button>
            </div>
        </section>
      </div>
      <div className="col-span-2 h-10 md:h-20 bg-white text-black p-8">
        <a className='testimonial-link' href="#testimonials">
          Find out more
          <img src={assets.arrow_down} alt="Arrow Down" />
        </a>
      </div>
    </header>
  )
}

export default Hero

import '../styles/BottomSection.css'
import { assets } from '../assets/assets'

const BottomSection = () => {
  return (
    <article id="download" className='bottom-section flex flex-col md:flex-row-reverse items-center gap-8 px-4 py-12 md:px-24.5 md:pt-16 w-full'>
        <figure className='relative w-full max-w-[705px]'>
            <figcaption className='absolute top-0 left-1 -rotate-12'>Get me a partner, hooman!</figcaption>
            <img src={assets.funny_dog} alt="Funny Dog" />
        </figure>
        <section className='flex flex-col items-center md:items-start w-full'>
            <h2>Don't make your dog lonely</h2>
            <h1 className='text-start'>Get your dog a partner in life</h1>
            <button className='app-button px-8 py-2 rounded-full bg-[#F29D6A] text-white w-fit'>
                Get the app
            </button>
        </section>
     </article>
  )
}

export default BottomSection

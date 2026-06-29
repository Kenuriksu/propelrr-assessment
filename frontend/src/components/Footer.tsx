import '../styles/Footer.css'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='footer grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4 py-10 md:px-24.5 md:py-14'>
      <div className="flex flex-col items-start">
        <div className="flex items-center gap-4">
          <img src={assets.tindog_logo} alt="Tindog Logo" className='tindog-logo' />
          <h1>
            Tindog
          </h1>
        </div>
        <p className='text-start text-pretty'>
          Tindog assists dog owners whose pets are lonely. 
          Tindog also collaborated with veterinarians and a dog adoption project. 
          Be a part of this change
        </p>
        <div className="flex">

        </div>

        <p className='pt-8'>Tindog @ 2026 All Rights Reserved </p>
        <img src={assets.socials} alt="Tindog Socials" className='pt-4' />
      </div>

      <div className="flex flex-col items-start gap-4">
        <h3>Quick Links</h3>
        <ul className='flex flex-col text-start gap-4'>
          <li>
            <a href="">Guides</a>
          </li>
          <li>
            <a href="">Terms and Conditions</a>
          </li>
          <li>
            <a href="">Privacy Policy</a>
          </li>
        </ul>
      </div>

      <div className="flex flex-col items-start gap-4">
        <h3>Contact Us</h3>
        <ul className='flex flex-col text-start gap-4'>
          <li>
            <a href="">Local Sales: (632) 5324.8888</a>
          </li>
          <li>
            <a href="">Local Sales: (632) 5324.8888</a>
          </li>
          <li>
            <a href="">Local Sales: (632) 5324.8888</a>
          </li>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2 md:gap-x-8 h-min">
        <h2 className="col-span-2">Download the app now</h2>
        <button className='footer-download-button'>
          <img src={assets.google_download} alt="Download on Google Play" />
        </button>
        <button className='footer-download-button'>
          <img src={assets.apple_download} alt="Download on Apple" />
        </button>
      </div>
    </footer>
  )
}

export default Footer

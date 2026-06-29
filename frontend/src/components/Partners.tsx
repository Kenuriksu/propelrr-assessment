import '../styles/Partners.css'
import { assets } from '../assets/assets'

const partners = [
    { name: 'The Philippines Animal Welfare Society', logo: assets.PAWS_logo},
    { name: 'Bureau of Animal Industry', logo: assets.BOAI_logo},
    { name: 'Pawssion Project', logo: assets.pawssion_project_logo},
    { name: 'Animal House', logo: assets.animal_house_logo}
]

const Partners = () => {
  return (
    <section id="features" className='partners grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-10 md:px-34.75 md:py-12'>
        {
            partners.map((partner, index) => (
                <figure key={index}>
                    <img src={partner.logo} alt={partner.name} />
                </figure>

            ))
        }

    </section>
  )
}

export default Partners

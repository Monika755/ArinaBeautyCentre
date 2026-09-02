import { useState } from 'react'

import Img1 from './assets/image1.png'
import Img2 from './assets/image2.png'
import Img3 from './assets/image3.png'
import Img5 from './assets/image5.png'
import Img6 from './assets/image6.png'
import Img7 from './assets/image7.png'

import Premium from './assets/premium.png'
import Team from './assets/team.png'
import Soap from './assets/soap.png'
import Heart from './assets/heart.png'

import Makeup from './assets/makeup.png'
import Nail from './assets/nail.png'
import Cosmetolog from './assets/cosmetology.png'
import Diod from './assets/diod.png'
import Elos from './assets/elos.png'
import Needle from './assets/needle.png'
import Hair from './assets/hairdress.png'
import Botox from './assets/botox.png'
import Brows from './assets/brows.png'
import Sugaring from './assets/sugaring.png'

import Location from './assets/location.png'
import Phone from './assets/phone.png'
import Instagram from './assets/instagram.png'

import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAllServices, setShowAllServices] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  const phoneNumber = '+37477118690'

  // ================= CALL =================

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  // ================= SCROLL =================

  const scrollToSection = (id) => {
    const section = document.getElementById(id)

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }

    setMenuOpen(false)
  }

  const scrollToServices = () => {
    scrollToSection('services')
  }

  const scrollToAbout = () => {
    scrollToSection('about')
  }

  const scrollToSalon = () => {
    scrollToSection('salon')
  }

  const scrollToContact = () => {
    scrollToSection('contact')
  }

  // ================= SERVICE PRICES =================

  const servicePrices = {
    botox: {
      title: 'Ներարկումային կոսմետոլոգիա',
      prices: [ 
       
        { name: 'Բոտուլինոթերապիա', price: '' },
        { name: 'Լնդային ժպիտ', price: '15,000 ֏' },
        { name: 'Քթի շրջան', price: '15,000 ֏' }, 
        { name: 'Կզակի շրջան', price: '10,000 ֏' },
        { name: 'Մարիոնետային կնճիռներ', price: '10,000 ֏' },
        { name: 'Կիսետային կնճիռներ', price: '10,000 ֏' },
        { name: 'Ամբողջ դեմք', price: '80,000 ֏' },
        { name: '3 զոնա բոտոքս', price: '50,000 ֏' }, 

         { name: 'Քրտնարտադրության բուժում', price: '' },
        { name: 'Ներբաններ', price: '60 -70,000 ֏' },
        { name: 'Ափեր', price: '60 - 70,000 ֏' }, 
        { name: 'Թևատակեր', price: '50,000 ֏' },
        { name: 'Միգրենի բուժում', price: '40 - 60,000 ֏' },
 

        
         { name: 'Մեզոթերապիա + պիլինգ', price: '' },
        { name: 'Plurial + նշաթթվային պիլինգ', price: '25,600 ֏' },
        { name: 'Plurial + Tranexam', price: '26,400 ֏' }, 
        { name: 'Մեզոթերապիա 2 սրվակ + Prx T33', price: '34,400 ֏' },
        { name: 'Plurial + Prx T33 ', price: '38,000 ֏' }, 
        { name: 'Հակապիգմենտային մեզո + Tranexam ', price: '30,400 ֏' },
        { name: 'Մեզոթերապիա  + Peach peel ', price: '28,000 ֏' },
 
          { name: 'Պլազմոթերապիա', price: '' },
        { name: '1 սրվակ', price: '15,000 ֏' },
        { name: '2 սրվակ', price: '20,000 ֏' },
        { name: '3 սրվակ', price: '25,000 ֏' },

      ], 
      
    },

    needle: {
      title: 'Ասեղային մազահեռացում',
      prices: [
        { name: '15 րոպե', price: '3,000 ֏' },
        { name: '30 րոպե', price: '5,000 ֏' },
        { name: '45 րոպե', price: '8,000 ֏' },
        { name: '60 րոպե', price: '10,000 ֏' },
      ],
    },

    diode: {
      title: 'Դիոդային մազահեռացում',
      prices: [
        { name: 'Դեմք', price: '6,000 ֏' },
        { name: 'Ճակատ', price: '3,000 ֏' },
        { name: 'Կզակ', price: '3,000 ֏' },
        { name: 'Բակեր', price: '3,000 ֏' },
        { name: 'Այտեր', price: '3,000 ֏' },
        { name: 'Շրթունքի վերին հատված', price: '1 - 1,500 ֏' },
        { name: 'Պարանոց', price: '3,000 ֏' },
        { name: 'Ծոծրակ', price: '4,000 ֏' },
        { name: 'Թևատակեր', price: '3,000 ֏' },
        { name: 'Մեջք', price: '6,000 ֏' },
        { name: 'Որովայն', price: '5,000 ֏' },
        { name: 'Պորտային շրջան', price: '3,000 ֏' },
        { name: 'Բիկինի', price: '5,000 ֏' },
        { name: 'Բիկինի խորը', price: '7,000 ֏' },
        { name: 'Ոտքեր', price: '10,000 ֏' },
        { name: 'Ոտքեր մինչև ծունկ', price: '6,000 ֏' },
        { name: 'Ոտքեր ծնկից վերև', price: '6,000 ֏' },
        { name: 'Ձեռքեր', price: '7,000 ֏' },
        { name: 'Ձեռքեր մինչև արմունկ', price: '4,000 ֏' },
        { name: 'Ձեռքեր արմունկից վերև', price: '4,000 ֏' },
        { name: 'Դաստակ + մատներ', price: '2,000 ֏' },
        { name: 'Ամբողջ մարմին', price: '25,000 ֏' },
        { name: 'Ամբողջ մարմին + դեմք', price: '30,000 ֏' },
      ],
    },

    elos: {
      title: 'Էլոս մազահեռացում',
      prices: [
        { name: 'Դեմք', price: '3 - 5,000 ֏' },
        { name: 'Պարանոց', price: '2 - 4,000 ֏' },
        { name: 'Թևեր', price: '6,000 ֏' },
        { name: 'Թևեր (մինչև արմունկ)', price: '4,000 ֏' },
        { name: 'Թևատակ', price: '2,000 ֏' },
        { name: 'Կրծքավանդակ', price: '2 - 3,000 ֏' },
        { name: 'Որովայն', price: '3 - 4,000 ֏' },
        { name: 'Մեջք', price: '6,000 ֏' },
        { name: 'Մեջք (կես)', price: '3,000 ֏' },
        { name: 'Բիկինի (կլասիկ)', price: '4,000 ֏' },
        { name: 'Բիկինի (խորը)', price: '6,000 ֏' },
        { name: 'Բիկինի (նստատեղ)', price: '3,000 ֏' },
        { name: 'Ոտքեր', price: '10,000 ֏' },
        { name: 'Ոտքեր (մինչև ծունկ)', price: '6,000 ֏' },
        { name: 'Ամբողջ մարմին', price: '15 - 20,000 ֏' },
      ],
    },

    makeup: {
      title: 'Դիմահարդարում',
      prices: [
        { name: 'Առօրյա (բնական) դիմահարդարում', price: '7 - 8,000 ֏' },
        { name: 'Երեկոյան դիմահարդարում', price: '8 - 9,000 ֏' },
        { name: 'Հարսանեկան դիմահարդարում', price: '20,000 ֏' },
        { name: 'Դեկոլտե', price: '3,000 ֏' },
        { name: 'Թարթիչ տեղադրում', price: '2 - 3,000 ֏' },
        { name: 'Տոն', price: '6,000 ֏' },
        { name: 'Աչքեր', price: '4 - 5,000 ֏' },
      ],
    },

    nail: {
      title: 'Մատնահարդարում / Ոտնահարդարում',
      prices: [
        { name: 'Մատնահարդարում + Գելլաք', price: '4 - 5,000 ֏' },
        { name: 'Մատնահարդարում', price: '2,000 ֏' },
        { name: 'Գելլաքի հեռացում', price: '1,500 ֏' },
        { name: 'Եղունգների լիցք + գելլաք', price: '8 - 10,000 ֏' },
        { name: 'Կորեկցիա + գելլաք', price: '5 - 6,000 ֏' },
        { name: 'Ոտնաթաթի մաքրում', price: '3,000 ֏' },
        { name: 'Ոտնաթաթի մաքրում + գելլաք', price: '6,000 ֏' },
        { name: 'Ոտնահարդարում', price: '6,000 ֏' },
        { name: 'Կրունկների մաքրում', price: '3,000 ֏' },
        { name: 'Ոտնահարդարում + գելլաք', price: '8 - 10,000 ֏' },
        { name: 'Ամրեցում ակրիգելով', price: '+ 1,000 ֏' },
        { name: 'Ֆրենչ / օմբրե / վտիրկ', price: '+ 1,000 ֏' },
        { name: 'Սառը պարֆին', price: '2,000 ֏' },
        { name: 'Սկրաբով մերսում', price: '2,000 ֏' },
      ],
    },

    cosmetology: {
      title: 'Դեմքի խնամք',
      prices: [
        { name: 'Դեմքի մաքրում', price: '10,000 ֏' },
        { name: 'Խորը մաքրում', price: '15,000 ֏' },
        { name: 'Դեմքի խնամք', price: '12,000 ֏' },
      ],
    },

    brows: {
      title: 'Հոնքերի և թարթիչների Լամինացիա / Լիցք',
      prices: [
        { name: 'Հոնքերի լամինացիա', price: '6,000 ֏' },
        { name: 'Թարթիչների լամինացիա', price: '7,000 ֏' },
        { name: 'Հոնքերի շտկում', price: '1,000 ֏' },
        { name: 'Հոնքերի ներկում', price: '2,000 ֏' },
        { name: 'Հոնքերի գունաբացում', price: '2,000 ֏' },
        { name: 'Հոնքերի մեխանիկ գունաբացում', price: '2,000 ֏' },
        { name: 'Թարթիչների ներկում', price: '2,000 ֏' },
        { name: 'Բոտոքս խնամք', price: '2,000 ֏' },
        { name: 'Թարթչների լիցք (անկյունային)', price: '6 - 7,000 ֏' },
        { name: 'Թարթչների լիցք (կլասիկ)', price: '7 - 8,000 ֏' },
        { name: 'Թարթչների լիցք (2-3 Դ)', price: '8 - 10,000 ֏' },
        { name: 'Թարթչների լիցք (4-5 Դ)', price: '11 - 12,000 ֏' },
        { name: 'Թարթչների լիցք (թաց էֆֆեկտ)', price: '10 - 12,000 ֏' },
        { name: 'Թարթչների լիցք (գունավոր)', price: '+ 1 - 2,000 ֏' },
        { name: 'Թարթչների լիցք (Քիմ էֆֆեկտ)', price: '12,000 ֏' },
        { name: 'Թարթչների լիցք (L/M կորություն)', price: '12,000 ֏' },
        { name: 'Թարթչների լիցք (կորեկցիա)', price: '4 - 7,000 ֏' },
        { name: 'Թարթչների լիցք (հեռացում)', price: '1 - 2,000 ֏' },
      ],
    },

    hair: {
      title: 'Վարսահարդարում',
      prices: [
        { name: 'Կանացի կտրվածք', price: '2 - 4,000 ֏' },
        { name: 'Մազերի լվացում', price: '+ 500 ֏' },
        { name: 'Մազերի խնամք (Պլազմա)', price: '+ 2,000 ֏' },
        { name: 'Մազերի ուղիղ հարդարում', price: '1,500 - 3,000 ֏' },
        { name: 'Ծայրերի մաքրում ճյուղավորություն', price: '3 - 4,000 ֏' },
        { name: 'Մազերի ալիքավոր հարդարում / խառը ֆեն', price: '4 - 7,000 ֏' },
        { name: 'Շիպցիով հարդարում', price: '5 - 8,000 ֏' },
        { name: 'Եռակի շիպցիով հարդարում', price: '6 - 10,000 ֏' },
        { name: 'Սանրվածք միջին բարդության պոչեր', price: '5 - 8,000 ֏' },
        { name: 'Սանրվածք մազերի ամբողջական հավաքում', price: '6 - 9,000 ֏' },
        { name: 'Մազերի ներկում միայն աշխատանք', price: '2 - 3,000 ֏' },
        { name: 'Հարսանեկան սանրվածք', price: '18 - 20,000 ֏' },
      ],
    },

    sugaring: {
      title: 'Շուգարինգ և ոսկ',
      prices: [ 
      { name: 'Sugaring ', price: '' },

        { name: ' Դեմք', price: '4,000 ֏' },
        { name: ' Բակեր', price: '2,000 ֏' },
        { name: ' Վերին շուրթ', price: '1,000 ֏' },
        { name: ' Ճակատ', price: '2,000 ֏' },
        { name: ' Պարանոց', price: '2,000 ֏' },
        { name: ' Ծոծրակ', price: '2,000 ֏' },
        { name: ' Կզակ', price: '1,000 ֏' }, 
        { name: ' Մեջք', price: '4 - 5,000 ֏' }, 
        { name: ' Որովայն', price: '4 - 5,000 ֏' },
        { name: ' Բիկինի կլասիկ', price: '4,000 ֏' },  
        { name: ' Կրծքավանդակ', price: '3,000 ֏' },
        { name: ' Նստատեղ', price: '4,000 ֏' },
        { name: ' Թևատակեր', price: '2,000 ֏' },
        { name: ' Ձեռքեր', price: '4 -5,000 ֏' }, 
        { name: ' Ոտքեր', price: '5 - 6,000 ֏' }, 
         
        { name: 'Մազահեռացում ոսկով', price: '' },
        { name: 'Դեմք', price: '4,000 ֏' },
        { name: 'Բակեր', price: '1,000 ֏' },
        { name: 'Վերին շուրթ', price: '500 ֏' },
        { name: 'Ճակատ', price: '1,000 ֏' },
        { name: 'Պարանոց', price: '2,000 ֏' },
        { name: 'Ծոծրակ', price: '2,000 ֏' },
        { name: 'Կզակ', price: '1,000 ֏' }, 
        { name: 'Մեջք', price: '3 - 4,000 ֏' }, 
        { name: 'Որովայն', price: '3 - 4,000 ֏' },
        { name: 'Բիկինի կլասիկ', price: '4,000 ֏' },  
        { name: 'Կրծքավանդակ', price: '3,000 ֏' },
        { name: 'Նստատեղ', price: '3,000 ֏' },
        { name: 'Թևատակեր', price: '2,000 ֏' },
        { name: 'Ձեռքեր', price: '3 - 4,000 ֏' }, 
        { name: 'Ոտքեր', price: '5 - 6,000 ֏' },

      ],
    },
  }

  return (
    <div className="page">

      {/* ================= HEADER ================= */}

      <header className="header">

        <div className="logo">
          <div className="logo-name">
            Arina
          </div>

          <div className="logo-sub">
            BEAUTY CENTER
          </div>
        </div>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>

          <a
            href="#"
            className="active"
            onClick={(e) => {
              e.preventDefault()

              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })

              setMenuOpen(false)
            }}
          >
            Գլխավոր
          </a>

          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault()
              scrollToServices()
            }}
          >
            Ծառայություններ
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollToAbout()
            }}
          >
            Մեր մասին
          </a>

          <a
            href="#salon"
            onClick={(e) => {
              e.preventDefault()
              scrollToSalon()
            }}
          >
            Մեր սրահը
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToContact()
            }}
          >
            Կապ
          </a>

        </nav>

        <button
          className="booking-btn"
          onClick={handleCall}
        >
          Գրանցվել
        </button>

        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          ☰
        </button>

      </header>


      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <div className="small-title">
            ԳԵՂԵՑԿՈՒԹՅՈՒՆ ԵՎ ԽՆԱՄՔ
          </div>

          <h1>
            Arina

            <span>
              BEAUTY CENTER
            </span>
          </h1>

          <div className="line"></div>

          <p>
            Բացահայտեք ձեր գեղեցկությունը
            <br />
            մեր մասնագետների օգնությամբ
          </p>

          <div className="hero-buttons">

            <button
              className="main-btn"
              onClick={handleCall}
            >
              Գրանցվել
            </button>

            <button
              className="second-btn"
              onClick={scrollToServices}
            >
              Մեր ծառայությունները →
            </button>

          </div>

          <div className="features">

            <div className="feature">
              <div className="feature-icon">
                <img src={Premium} alt="Premium" />
              </div>

              <span>
                Բարձր
                <br />
                որակ
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img src={Team} alt="Team" />
              </div>

              <span>
                Փորձառու
                <br />
                մասնագետներ
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img src={Soap} alt="Soap" />
              </div>

              <span>
                Օգտագործում ենք միայն
                <br />
                պրոֆեսիոնալ նյութեր
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img src={Heart} alt="Heart" />
              </div>

              <span>
                Անհատական
                <br />
                մոտեցում
              </span>
            </div>

          </div>

        </div>

        <div className="hero-image">

          <img
            src={Img7}
            alt="Arina Beauty Center"
          />

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section
        id="services"
        className="services"
      >

        <div className="services-header">

          <h2>
            Մեր ծառայությունները
          </h2>

          <div className="services-line">
            <span></span>
            <span>✦</span>
            <span></span>
          </div>

        </div>

        <div
          className={`services-wrapper ${
            showAllServices ? 'show-all' : ''
          }`}
        >

          <div className="service-card">

            <div className="service-image">
              <img
                src={Botox}
                alt="Ներարկումային կոսմետոլոգիա"
              />
            </div>

            <div className="service-content">

              <h3>
                Ներարկումային կոսմետոլոգիա
              </h3>

              <p>
                Ժամանակակից խնամք
                <br />
                և գեղեցկության լուծումներ
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.botox)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Needle}
                alt="Ասեղային մազահեռացում"
              />
            </div>

            <div className="service-content">

              <h3>
                Ասեղային մազահեռացում
              </h3>

              <p>
                Ճշգրիտ և երկարատև
                <br />
                արդյունք
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.needle)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Diod}
                alt="Դիոդային մազահեռացում"
              />
            </div>

            <div className="service-content">

              <h3>
                Դիոդային մազահեռացում
              </h3>

              <p>
                Ժամանակակից և արդյունավետ
                <br />
                մազահեռացման մեթոդ
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.diode)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Elos}
                alt="Էլոս մազահեռացում"
              />
            </div>

            <div className="service-content">

              <h3>
                Էլոս մազահեռացում
              </h3>

              <p>
                Արդյունավետ խնամք
                <br />
                հարթ մաշկի համար
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.elos)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Makeup}
                alt="Դիմահարդարում"
              />
            </div>

            <div className="service-content">

              <h3>
                Դիմահարդարում
              </h3>

              <p>
                Առօրյա և երեկոյան
                <br />
                դիմահարդարում
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.makeup)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Nail}
                alt="Մատնահարդարում և ոտնահարդարում"
              />
            </div>

            <div className="service-content">

              <h3>
                Մատնահարդարում / Ոտնահարդարում
              </h3>

              <p>
                Խնամք և գեղեցիկ տեսք
                <br />
                ձեր ձեռքերի ու ոտքերի համար
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.nail)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Cosmetolog}
                alt="Դեմքի խնամք"
              />
            </div>

            <div className="service-content">

              <h3>
                Դեմքի խնամք
              </h3>

              <p>
                Մաշկի խորը խնամք
                <br />
                և վերականգնում
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.cosmetology)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Brows}
                alt="Հոնքերի և թարթիչների լամինացիա"
              />
            </div>

            <div className="service-content">

              <h3>
                Հոնքերի և թարթիչների Լամինացիա / Լիցք
              </h3>

              <p>
                Գեղեցիկ և խնամված
                <br />
                հոնքեր ու թարթիչներ
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.brows)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Hair}
                alt="Վարսահարդարում"
              />
            </div>

            <div className="service-content">

              <h3>
                Վարսահարդարում
              </h3>

              <p>
                Մազերի խնամք և
                <br />
                գեղեցիկ հարդարում
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.hair)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>


          <div className="service-card">

            <div className="service-image">
              <img
                src={Sugaring}
                alt="Շուգարինգ"
              />
            </div>

            <div className="service-content">

              <h3>
                Շուգարինգ և ոսկ
              </h3>

              <p>
                Նուրբ և արդյունավետ
                <br />
                մազահեռացում
              </p>

              <button
                className="service-details"
                onClick={() =>
                  setSelectedService(servicePrices.sugaring)
                }
              >
                Արժեքները →
              </button>

            </div>

          </div>

        </div>

        <button
          className="show-more-services"
          onClick={() =>
            setShowAllServices(!showAllServices)
          }
        >
          {showAllServices
            ? 'Փակել ↑'
            : 'Տեսնել ավելին →'}
        </button>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="about"
      >

        <div className="about-images">

          <div className="about-image about-image-main">
            <img
              src={Img5}
              alt="Arina Beauty Centre"
            />
          </div>

          <div className="about-image about-image-small">
            <img
              src={Img6}
              alt="Arina Beauty Centre"
            />
          </div>

        </div>


        <div className="about-content">

          <div className="about-label">
            ՄԵՐ ՄԱՍԻՆ
          </div>

          <h2>
            Գեղեցկությունը սկսվում է

            <span>
              հոգատարությունից
            </span>
          </h2>

          <div className="about-line"></div>

          <p>
            Arina Beauty Center-ը ստեղծված է,
            որպեսզի յուրաքանչյուր այց դառնա
            հաճելի և առանձնահատուկ։
          </p>

          <p>
            Մեզ համար կարևոր է ոչ միայն գեղեցիկ
            արդյունքը, այլև այն հարմարավետությունն
            ու հոգատարությունը, որը զգում եք
            մեր սրահում։
          </p>

          <p>
            Մեր փորձառու մասնագետները աշխատում են
            ժամանակակից տեխնոլոգիաներով և
            պրոֆեսիոնալ նյութերով՝ յուրաքանչյուր
            հաճախորդի նկատմամբ ցուցաբերելով
            անհատական մոտեցում։
          </p>

          <div className="about-stats">

            <div className="about-stat">
              <strong>11+</strong>

              <span>
                Տարի
                <br />
                փորձ
              </span>
            </div>

            <div className="about-stat">
              <strong>20+</strong>

              <span>
                Մասնագետ
              </span>
            </div>

            <div className="about-stat">
              <strong>12.000+</strong>

              <span>
                Տարեկան գոհ
                <br />
                հաճախորդ
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= OUR SALON ================= */}

      <section
        id="salon"
        className="salon"
      >

        <div className="salon-header">

          <div className="salon-label">
            ARINA BEAUTY CENTER
          </div>

          <h2>
            Մեր <span>սրահը</span>
          </h2>

          <div className="salon-line">
            <span></span>

            <i>
              ✦
            </i>

            <span></span>
          </div>

          <p>
            Ջերմ, հարմարավետ և նրբաճաշակ միջավայր,
            որտեղ գեղեցկությունն ու հոգատարությունը
            հանդիպում են մեկ վայրում։
          </p>

        </div>


        <div className="salon-gallery">

          <div className="salon-card salon-card-large">

            <img
              src={Img1}
              alt="Arina Beauty Centre սրահ"
            />

            <div className="salon-overlay">

              <span>
                Մեր միջավայրը
              </span>

              <strong>
                Հարմարավետություն և գեղեցկություն
              </strong>

            </div>

          </div>


          <div className="salon-right">

            <div className="salon-card salon-card-top">

              <img
                src={Img2}
                alt="Arina Beauty Centre ինտերիեր"
              />

              <div className="salon-overlay">

                <span>
                  Մանրուքներ
                </span>

                <strong>
                  Խնամքով ստեղծված միջավայր
                </strong>

              </div>

            </div>


            <div className="salon-card salon-card-bottom">

              <img
                src={Img3}
                alt="Arina Beauty Centre սրահի ինտերիեր"
              />

              <div className="salon-overlay">

                <span>
                  Arina
                </span>

                <strong>
                  Ձեր գեղեցկության տարածքը
                </strong>

              </div>

            </div>

          </div>

        </div>


        <div className="salon-bottom">

          <div className="salon-bottom-item">

            <span className="salon-number">
              01
            </span>

            <div>

              <strong>
                Էսթետիկ միջավայր
              </strong>

              <p>
                Ամեն մանրուք ստեղծված է
                Ձեր հարմարավետության համար։
              </p>

            </div>

          </div>


          <div className="salon-bottom-item">

            <span className="salon-number">
              02
            </span>

            <div>

              <strong>
                Ժամանակակից մոտեցում
              </strong>

              <p>
                Ժամանակակից սարքավորումներ
                և պրոֆեսիոնալ ծառայություններ։
              </p>

            </div>

          </div>


          <div className="salon-bottom-item">

            <span className="salon-number">
              03
            </span>

            <div>

              <strong>
                Հոգատարություն
              </strong>

              <p>
                Ձեր այցը մեզ համար
                պարզապես ծառայություն չէ։
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        className="contact-section"
      >

        <div className="contact-heading">

          <div className="contact-label">
            ARINA BEAUTY CENTER
          </div>

          <h2>
            Կապ <span>կամ գտնել մեզ</span>
          </h2>

          <div className="contact-heading-line">

            <span></span>

            <i>
              ✦
            </i>

            <span></span>

          </div>

          <p>
            Մենք սիրով սպասում ենք Ձեզ
            Arina Beauty Center-ում։
          </p>

        </div>


        <div className="contact-info">

          {/* LOCATION */}

          <div className="contact-item">

            <a
              href="https://yandex.com/maps/?text=Ք․%20Արմավիր%2C%20Հանրապետության%2033"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >

              <div className="contact-icon">

                <img
                  src={Location}
                  alt="Location"
                />

              </div>

              <div className="contact-text">

                <span>
                  Հասցե
                </span>

                <strong>
                  Ք․ Արմավիր, Հանրապետության 33
                </strong>

              </div>

            </a>

          </div>


          {/* PHONE */}

          <div className="contact-item">

            <a
              href="tel:+37477118690"
              className="contact-link"
            >

              <div className="contact-icon">

                <img
                  src={Phone}
                  alt="Phone"
                />

              </div>

              <div className="contact-text">

                <span>
                  Հեռախոս
                </span>

                <strong>
                  +374 77 118690
                </strong>

              </div>

            </a>

          </div>


          {/* INSTAGRAM */}

          <div className="contact-item">

            <a
              href="https://www.instagram.com/arina_beauty_center/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >

              <div className="contact-icon">

                <img
                  src={Instagram}
                  alt="Instagram"
                />

              </div>

              <div className="contact-text">

                <span>
                  Instagram
                </span>

                <strong>
                  arina_beauty_center
                </strong>

              </div>

            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAP
      ===================================================== */}

      <section className="map-section">

        <div className="map-container">

          <iframe
            title="Arina Beauty Centre location"
            src="https://yandex.com/map-widget/v1/?text=Ք․%20Արմավիր%2C%20Հանրապետության%2033&z=17"
            allowFullScreen
          ></iframe>


          <div className="map-label">

            <div className="map-label-small">
              ARINA BEAUTY CENTER
            </div>

            <h3>
              Ձեր գեղեցկության
              <br />
              անկյունը
            </h3>

            <div className="map-label-line"></div>

            <p>
              Ք․ Արմավիր, Հանրապետության 33
            </p>

            <a
              href="https://yandex.com/maps/?text=Ք․%20Արմավիր%2C%20Հանրապետության%2033"
              target="_blank"
              rel="noopener noreferrer"
            >
              Բացել քարտեզը →
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="footer-inner">

          <div className="footer-brand">

            <div className="footer-logo">
              Arina
            </div>

            <div className="footer-sub">
              BEAUTY CENTER
            </div>

          </div>

          <div className="footer-copy">
            © 2026 Arina Beauty Center
          </div>

        </div>

      </footer>


      {/* =====================================================
          PRICE MODAL
      ===================================================== */}

      {selectedService && (

        <div
          className="price-overlay"
          onClick={() => setSelectedService(null)}
        >

          <div
            className="price-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-modal"
              onClick={() => setSelectedService(null)}
            >
              ×
            </button>

            <h2>
              {selectedService.title}
            </h2>

            <div className="price-line"></div>

            <div className="price-list">

              {selectedService.prices.map(
                (item, index) => (

                  <div
                    className="price-item"
                    key={index}
                  >

                    <span>
                      {item.name}
                    </span>

                    <strong>
                      {item.price}
                    </strong>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default App

import { useState } from 'react'

import Img5 from './assets/image5.png'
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

import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAllServices, setShowAllServices] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  // Սրահի հեռախոսահամար
  const phoneNumber = '077118690'

  // Զանգ կատարելու ֆունկցիա
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  // Ծառայությունների բաժին տեղափոխվելու ֆունկցիա
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services')

    if (servicesSection) {
      servicesSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }

    // Mobile menu-ը փակում ենք
    setMenuOpen(false)
  }

  const servicePrices = {
    botox: {
      title: 'Ներարկումային կոսմետոլոգիա',
      prices: [
        { name: 'Botox', price: 'ըստ գոտու' },
        { name: 'Մեզոթերապիա', price: '15,000 ֏-ից' },
        { name: 'Բիոռեվիտալիզացիա', price: '20,000 ֏-ից' },
      ],
    },

    needle: {
      title: 'Ասեղային մազահեռացում',
      prices: [
        { name: '15 րոպե', price: '3000 ֏' },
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
        { name: 'Ամբողջ մարմին', price: '20 - 25,000 ֏' },
      ],
    },

    makeup: {
      title: 'Դիմահարդարում',
      prices: [
        { name: 'Առօրյա(բնական) դիմահարդարում', price: '7 - 8,000 ֏' },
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
      title: 'Շուգարինգ',
      prices: [
        { name: 'Դեմք', price: '2,000 ֏' },
        { name: 'Բեղիկներ', price: '1,000 ֏' },
        { name: 'Կզակ', price: '1,500 ֏' },
        { name: 'Թևատակեր', price: '2,500 ֏' },
        { name: 'Ձեռքեր մինչև արմունկ', price: '3,000 ֏' },
        { name: 'Ամբողջ ձեռք', price: '5,000 ֏' },
        { name: 'Ոտքեր մինչև ծունկ', price: '4,000 ֏' },
        { name: 'Ամբողջ ոտքեր', price: '7,000 ֏' },
        { name: 'Բիկինի կլասիկ', price: '4,000 ֏' },
        { name: 'Բիկինի խորը', price: '6,000 ֏' },
        { name: 'Որովայն', price: '3,000 ֏' },
        { name: 'Մեջք', price: '6,000 ֏' },
        { name: 'Ամբողջ մարմին', price: '20,000 ֏' },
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
            BEAUTY CENTRE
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

          <a href="#">
            Մեր մասին
          </a>

          <a href="#">
            Մեր աշխատանքները
          </a>

          <a href="#">
            Մեր թիմը
          </a>

          <a href="#">
            Կապ
          </a>

        </nav>

        {/* HEADER - ԳՐԱՆՑՎԵԼ */}

        <button
          className="booking-btn"
          onClick={handleCall}
        >
          Գրանցվել
        </button>

        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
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
              BEAUTY CENTRE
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

            {/* ՀԵՆՑ ԱՅՍ ԿՈՃԱԿԸ ՏԱՆՈՒՄ Է ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐ */}

            <button
              className="second-btn"
              onClick={scrollToServices}
            >
              Մեր ծառայությունները →
            </button>

          </div>


          {/* ================= FEATURES ================= */}

          <div className="features">

            <div className="feature">
              <div className="feature-icon">
                <img
                  src={Premium}
                  alt="Premium"
                />
              </div>

              <span>
                Բարձր
                <br />
                որակ
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img
                  src={Team}
                  alt="Team"
                />
              </div>

              <span>
                Փորձառու
                <br />
                մասնագետներ
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img
                  src={Soap}
                  alt="Soap"
                />
              </div>

              <span>
                Օգտագործում ենք միայն
                <br />
                պրոֆեսիոնալ նյութեր
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <img
                  src={Heart}
                  alt="Heart"
                />
              </div>

              <span>
                Անհատական
                <br />
                մոտեցում
              </span>
            </div>

          </div>

        </div>


        {/* ================= HERO IMAGE ================= */}

        <div className="hero-image">

          <img
            src={Img7}
            alt="Arina Beauty Centre"
          />

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      {/* ԱՅՍ ID-Ն Է ՊԵՏՔ, ՈՐ NAVBAR-Ը ԵՎ BUTTON-Ը ՀԱՍՑՆԵՆ ԱՅՍՏԵՂ */}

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


        {/* ================= SERVICES CARDS ================= */}

        <div
          className={`services-wrapper ${
            showAllServices ? 'show-all' : ''
          }`}
        >

          {/* CARD 1 - BOTOX */}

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


          {/* CARD 2 - NEEDLE */}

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


          {/* CARD 3 - DIODE */}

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


          {/* CARD 4 - ELOS */}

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


          {/* CARD 5 - MAKEUP */}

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
                Օրվա և երեկոյան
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


          {/* CARD 6 - NAIL */}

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


          {/* CARD 7 - COSMETOLOGY */}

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


          {/* CARD 8 - BROWS */}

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


          {/* CARD 9 - HAIR */}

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


          {/* CARD 10 - SUGARING */}

          <div className="service-card">

            <div className="service-image">
              <img
                src={Sugaring}
                alt="Շուգարինգ"
              />
            </div>

            <div className="service-content">

              <h3>
                Շուգարինգ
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


        {/* ================= SHOW MORE ================= */}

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


      {/* ================= PRICE MODAL ================= */}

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

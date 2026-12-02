// import { useState } from 'react'
// import Ticker from './components/Ticker'
// import Header from './components/Header'
// import Hero from './components/Hero'
// import Pillars from './components/Pillars'
// import About from './components/About'
// import Stats from './components/Stats'
// import Courses from './components/Courses'
// import Gallery from './components/Gallery'
// import Footer from './components/Footer'
// import Modal from './components/Modal'         // 👈 ADD
// import Results from './components/Results'     // 👈 ADD
// import NotificationModal from './components/NotificationModal'

// function App() {
//   const [isResultsOpen, setIsResultsOpen] = useState(false)  // 👈 ADD

//   return (
//     <>
//        <NotificationModal />
//       <Ticker />
//       <Header onOpenResults={() => setIsResultsOpen(true)} />   {/* 👈 MODIFY */}
//       <main>
//         <Hero />
//         <About />
//         <Stats />
//         <Courses />
//         <Pillars />
//         <Gallery />
//       </main>
//       <Footer />

//       {/* 👇 ADD: Results Modal */}
//       <Modal isOpen={isResultsOpen} onClose={() => setIsResultsOpen(false)}>
//         <Results onClose={() => setIsResultsOpen(false)} />
//       </Modal>
//     </>
//   )
// }

// export default App

//--------------------------------------------------------------------------------------------------

// import { useState, useEffect } from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Ticker from './components/Ticker'
// import Header from './components/Header'
// import Hero from './components/Hero'
// import Pillars from './components/Pillars'
// import About from './components/About'
// import Stats from './components/Stats'
// import Courses from './components/Courses'
// import Gallery from './components/Gallery'
// import Footer from './components/Footer'
// import Modal from './components/Modal'
// import Results from './components/Results'
// import NotificationModal from './components/NotificationModal'

// function App() {
//   const [isResultsOpen, setIsResultsOpen] = useState(false)

//   // Shared layout: every page gets Ticker, Header, Footer, and the modals.
//   // This keeps your existing look & feel on every route.
//   const Layout = ({ children }) => (
//     <>
//       <NotificationModal />
//       <Ticker />
//       <Header onOpenResults={() => setIsResultsOpen(true)} />
//       <main>{children}</main>
//       <Footer />

//       <Modal isOpen={isResultsOpen} onClose={() => setIsResultsOpen(false)}>
//         <Results onClose={() => setIsResultsOpen(false)} />
//       </Modal>
//     </>
//   )

//   return (
//     <Routes>
//       {/*
//         Homepage keeps the full single-page experience:
//         all sections rendered in order.
//       */}
//       <Route
//         path="/"
//         element={
//           <Layout>
//             <Hero />
//             <About />
//             <Stats />
//             <Courses />
//             <Pillars />
//             <Gallery />
//           </Layout>
//         }
//       />

//       {/*
//         Each section ALSO has its own URL so Google can index it
//         as a separate page. Add more as you build new pages
//         (admissions, faq, contact, etc.).
//       */}
//       <Route path="/about"    element={<Layout><About /></Layout>} />
//       <Route path="/stats"    element={<Layout><Stats /></Layout>} />
//       <Route path="/courses"  element={<Layout><Courses /></Layout>} />
//       <Route path="/pillars"  element={<Layout><Pillars /></Layout>} />
//       <Route path="/gallery"  element={<Layout><Gallery /></Layout>} />
//     </Routes>
//   )
// }

// export default App

//-----------------------------------------------------------------------------------------------

import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Ticker from './components/Ticker'
import Header from './components/Header'
import Hero from './components/Hero'
import Pillars from './components/Pillars'
import About from './components/About'
import Stats from './components/Stats'
import Courses from './components/Courses'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import Modal from './components/Modal'
import Results from './components/Results'
import NotificationModal from './components/NotificationModal'

const ROUTE_SEO = {
  '/': {
    title: 'Jamia Darul Iman Lilbanat Pirkalay Peshawar - جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: 'جامعہ دارالایمان للبنات پیرکلے پشاور - معاشرے کو ایک بہترین بیٹی، بہترین ماں، بہترین بہن اور بہترین بیوی دینا ہے۔',
  },
  '/about': {
    title: 'ہمارے بارے میں | جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: 'جامعہ دارالایمان للبنات پیرکلے پشاور کا قیام 2014، ہمارا نصب العین، اور شریعہ کے مطابق خواتین کی دینی و اخلاقی تعلیم۔',
  },
  '/courses': {
    title: 'تعلیمی نظام اور کورسز | جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: 'درسِ نظامی (عالمہ کورس)، تفسیر القرآن، تجوید القرآن، حفظِ قرآن اور ناظرہ قرآن کے مکمل کورسز کی تفصیلات۔',
  },
  '/pillars': {
    title: 'سہولیات اور وسائل | جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: 'جامعہ دارالایمان للبنات کی جدید تعلیمی سہولیات، مستند اساتذہ، اخلاقی تربیت اور جامع نصاب۔',
  },
  '/gallery': {
    title: 'گیلری اور تعلیمی ماحول | جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: 'جامعہ دارالایمان للبنات پیرکلے پشاور کی عمارت، کلاس رومز، لائبریری اور تقریبات کی جھلکیاں۔',
  },
  '/stats': {
    title: 'اعداد و شمار اور قیادت | جامعہ دارالایمان للبنات پیرکلے پشاور',
    description: '250 سے زائد طالبات، مستند معلمات اور 13 سالہ تعلیمی خدمات کی تفصیلات۔',
  },
}

function Layout({ children, onOpenResults, showNotification }) {
  return (
    <>
      {showNotification && <NotificationModal />}
      <Ticker />
      <Header onOpenResults={onOpenResults} />
      <main>{children}</main>
      <Footer />
    </>
  )
}

function App() {
  const [isResultsOpen, setIsResultsOpen] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const location = useLocation()

  // Delay announcement modal by 6 seconds so Googlebot indexes page content unobstructed
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true)
    }, 6000)
    return () => clearTimeout(timer)
  }, [])

  // Update <title>, <meta name="description">, and canonical URL per route
  useEffect(() => {
    const currentPath = location.pathname
    const seo = ROUTE_SEO[currentPath] || ROUTE_SEO['/']

    document.title = seo.title

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', seo.description)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute(
        'href',
        `https://jamia-darul-iman-lilbanat-pirkalay.vercel.app${currentPath}`
      )
    }
  }, [location.pathname])

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <Hero />
              <About />
              <Stats />
              <Courses />
              <Pillars />
              <Gallery />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <About />
            </Layout>
          }
        />
        <Route
          path="/stats"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <Stats />
            </Layout>
          }
        />
        <Route
          path="/courses"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <Courses />
            </Layout>
          }
        />
        <Route
          path="/pillars"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <Pillars />
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout
              onOpenResults={() => setIsResultsOpen(true)}
              showNotification={showNotification}
            >
              <Gallery />
            </Layout>
          }
        />
      </Routes>

      <Modal isOpen={isResultsOpen} onClose={() => setIsResultsOpen(false)}>
        <Results onClose={() => setIsResultsOpen(false)} />
      </Modal>
    </>
  )
}

export default App

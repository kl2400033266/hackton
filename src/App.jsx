import React, { useEffect, useState } from 'react'
import './App.css'

const USERS = [
  { username: 'Mohankrishna', password: 'Mohan2006@', display: 'Mohan Krishna' },
  { username: 'Akhil', password: 'Akhil@2222', display: 'Akhil' }
]

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [view, setView] = useState('home')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setModalOpen(true), 500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && modalOpen) setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])

  function openLogin() {
    setModalOpen(true)
  }
  function closeLogin() {
    setModalOpen(false)
  }
  function handleLogin(e) {
    e.preventDefault()
    const user = USERS.find(u => u.username === username && u.password === password)
    if (user) {
      setCurrentUser(user)
      setUsername('')
      setPassword('')
      setModalOpen(false)
      alert(`✅ Welcome ${user.display}! Complete platform access granted!`)
    } else {
      alert('❌ Invalid credentials! Use demo accounts.')
    }
  }

  function showRole(role) {
    if (!currentUser) {
      alert('⚠️ Please login first!')
      setModalOpen(true)
      return
    }
    setView(role)
    window.scrollTo(0, 0)
  }
  function goHome() {
    setView('home')
    window.scrollTo(0, 0)
  }

  return (
    <div>
      {/* LOGIN MODAL */}
      <div id="loginModal" className={modalOpen ? 'active' : ''} aria-hidden={!modalOpen} role="dialog" aria-modal="true">
        <div className="login-container">
          <button className="close-login" onClick={closeLogin}>×</button>
          <h2>🔐 Farmer Login</h2>
          <div className="demo-info">
            <strong>Demo Accounts:</strong><br />
            Mohankrishna / Mohan2006@<br />
            Akhil / Akhil@2222
          </div>
          <form className="login-form" onSubmit={handleLogin}>
            <input value={username} onChange={e => setUsername(e.target.value)} type="text" id="username" placeholder="Username" required />
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" id="password" placeholder="Password" required />
            <button type="submit" className="login-btn">Login to Platform</button>
          </form>
        </div>
      </div>

      {/* USER INFO DISPLAY */}
      <div id="userInfo" className="user-info" style={{ display: currentUser ? 'block' : 'none' }}>{currentUser ? `Welcome, ${currentUser.display}!` : ''}</div>

      <header>
        <h1>🌾 Farming Support & Awareness Platform</h1>
        <p>Inspire society about farming and help farmers connect with various sectors</p>
        {!currentUser && (
          <button className="login-btn" style={{ position: 'absolute', top: 25, left: 25, padding: '12px 25px', fontSize: 16 }} onClick={openLogin}>Login Required</button>
        )}
      </header>

      <div className="scrolling-links-container">
        <div className="scrolling-links-content">
          <a href="https://pmkisan.gov.in/" target="_blank" rel="noopener noreferrer">PM-Kisan</a>
          <a href="https://agricoop.gov.in/" target="_blank" rel="noopener noreferrer">Ministry of Agriculture</a>
          <a href="https://soilhealth.dac.gov.in/" target="_blank" rel="noopener noreferrer">Soil Health Card</a>
          <a href="https://agmarknet.gov.in/" target="_blank" rel="noopener noreferrer">Agmarknet</a>
          <a href="https://enam.gov.in/" target="_blank" rel="noopener noreferrer">eNAM</a>
          <a href="https://pmkisan.gov.in/" target="_blank" rel="noopener noreferrer">PM-Kisan</a>
          <a href="https://agricoop.gov.in/" target="_blank" rel="noopener noreferrer">Ministry of Agriculture</a>
        </div>
      </div>

      <div className="main-content-wrapper">
        <div id="home" style={{ display: view === 'home' ? 'block' : 'none' }}>
          <h2>👥 User Roles & Services</h2>
          <div className="container">
            <div className="role pesticide-role">
              <h3>🛡️ Pesticide Information</h3>
              <p>Comprehensive guide to pesticides, fungicides for major crops with images.</p>
              <button className="btn unique-pesticide-btn" onClick={() => showRole('pesticides')}>View Pesticide Guide</button>
            </div>
            <div className="role">
              <h3>📊 Crop Calendar</h3>
              <p>Complete crop growing seasons, suitable locations across India.</p>
              <button className="btn unique-pesticide-btn" onClick={() => showRole('crops')}>View Crop Calendar</button>
            </div>
            <div className="role">
              <h3>🏛️ Admin</h3>
              <p>Platform management, content oversight, and data accuracy control.</p>
              <button className="btn" onClick={() => showRole('admin')}>Admin Dashboard</button>
            </div>
            <div className="role">
              <h3>🌱 Farmer</h3>
              <p>Resources, schemes, market info, and farming initiative connections.</p>
              <button className="btn" onClick={() => showRole('farmer')}>Farmer Resources</button>
            </div>
            <div className="role">
              <h3>🔬 Expert</h3>
              <p>Share knowledge, create content, provide technical guidance.</p>
              <button className="btn" onClick={() => showRole('expert')}>Expert Portal</button>
            </div>
            <div className="role">
              <h3>🌐 Public</h3>
              <p>Learn about farming, explore content, join community discussions.</p>
              <button className="btn" onClick={() => showRole('public')}>Public Learning</button>
            </div>
          </div>
        </div>
      </div>

      {/* CROP CALENDAR SECTION */}
      <div id="crops" className="role-section" style={{ display: view === 'crops' ? 'block' : 'none' }}>
        <h1>📊 Complete Crop Calendar</h1>
        <p>Detailed information on crop types, growing seasons, and suitable locations across India</p>

        <div className="crop-tables">
          <h4>🌾 Kharif Season (June–October)</h4>
          <table className="crop-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Type</th>
                <th>Growing Season</th>
                <th>Suitable Locations</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Paddy (Rice)</td><td>Cereal/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>West Bengal, Punjab, UP, Assam, coastal</td></tr>
              <tr><td>Maize (Corn)</td><td>Cereal/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>Karnataka, MP, Bihar, UP</td></tr>
              <tr><td>Jowar (Sorghum)</td><td>Cereal/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>Maharashtra, Karnataka, MP</td></tr>
              <tr><td>Bajra (Pearl Millet)</td><td>Cereal/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>Rajasthan, Gujarat, Haryana</td></tr>
              <tr><td>Groundnut</td><td>Oilseed/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>Gujarat, AP, Tamil Nadu</td></tr>
              <tr><td>Tur (Pigeon Pea)</td><td>Pulse/Kharif</td><td>June–July (sowing), winter harvest</td><td>UP, Maharashtra</td></tr>
              <tr><td>Urad (Black Gram)</td><td>Pulse/Kharif</td><td>June–July (sowing), Sep–Oct (harvest)</td><td>MP, Tamil Nadu</td></tr>
              <tr><td>Okra</td><td>Vegetable/Kharif</td><td>June–July (sowing), monsoon harvest</td><td>Across India (warm/humid)</td></tr>
              <tr><td>Brinjal (Eggplant)</td><td>Vegetable/Kharif</td><td>June–July (sowing), monsoon harvest</td><td>Across India (warm/humid)</td></tr>
              <tr><td>Bitter Gourd</td><td>Vegetable/Kharif</td><td>June–July (sowing), monsoon harvest</td><td>Across India (warm/humid)</td></tr>
              <tr><td>Mango</td><td>Fruit/Kharif</td><td>Harvest Apr–July</td><td>UP, AP, Karnataka</td></tr>
            </tbody>
          </table>

          <h4>❄️ Rabi Season (Oct–March)</h4>
          <table className="crop-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Type</th>
                <th>Growing Season</th>
                <th>Suitable Locations</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Wheat</td><td>Cereal/Rabi</td><td>Oct–Dec (sowing), Apr–Jun (harvest)</td><td>Punjab, Haryana, UP, MP</td></tr>
              <tr><td>Barley</td><td>Cereal/Rabi</td><td>Oct–Dec (sowing), Apr–Jun (harvest)</td><td>Rajasthan, UP, Haryana, Punjab</td></tr>
              <tr><td>Gram (Chickpea)</td><td>Pulse/Rabi</td><td>Oct–Dec (sowing), Apr–Jun (harvest)</td><td>MP, Rajasthan, UP, Haryana</td></tr>
              <tr><td>Peas</td><td>Vegetable/Rabi</td><td>Oct–Dec (sowing), spring harvest</td><td>UP, MP, Punjab</td></tr>
              <tr><td>Mustard</td><td>Oilseed/Rabi</td><td>Oct–Dec (sowing), Mar–Apr (harvest)</td><td>Rajasthan, UP, Haryana, MP</td></tr>
              <tr><td>Onion</td><td>Vegetable/Rabi</td><td>Oct–Nov (sowing), spring harvest</td><td>Maharashtra, MP, Gujarat, Karnataka</td></tr>
              <tr><td>Carrot</td><td>Vegetable/Rabi</td><td>Oct–Feb (sowing), winter harvest</td><td>Northern regions</td></tr>
              <tr><td>Spinach</td><td>Vegetable/Rabi</td><td>Oct–Mar (sowing), winter harvest</td><td>Cooler climates</td></tr>
              <tr><td>Potato</td><td>Vegetable/Rabi</td><td>Oct–Nov (sowing), winter harvest</td><td>UP, Punjab, West Bengal</td></tr>
              <tr><td>Garlic</td><td>Vegetable/Rabi</td><td>Oct–Nov (sowing), spring harvest</td><td>MP, Rajasthan, Gujarat</td></tr>
            </tbody>
          </table>

          <h4>☀️ Zaid Season (Mar–Jun)</h4>
          <table className="crop-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Type</th>
                <th>Growing Season</th>
                <th>Suitable Locations</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Watermelon</td><td>Fruit/Zaid</td><td>Mar–Jun</td><td>Good irrigation areas</td></tr>
              <tr><td>Muskmelon</td><td>Fruit/Zaid</td><td>Mar–Jun</td><td>Good irrigation areas</td></tr>
              <tr><td>Cucumber</td><td>Vegetable/Zaid</td><td>Mar–Jun</td><td>Good irrigation areas</td></tr>
              <tr><td>Pumpkin</td><td>Vegetable/Zaid</td><td>Mar–Jun</td><td>Good irrigation areas</td></tr>
              <tr><td>Moong (Green Gram)</td><td>Pulse/Zaid</td><td>Summer with irrigation</td><td>Various regions</td></tr>
            </tbody>
          </table>

          <h4>🌴 Perennial Crops</h4>
          <table className="crop-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Type</th>
                <th>Growing Season</th>
                <th>Suitable Locations</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Banana</td><td>Perennial</td><td>Year-round (plant Jun–Jul)</td><td>Maharashtra, Gujarat, AP</td></tr>
              <tr><td>Guava</td><td>Perennial</td><td>Year-round</td><td>UP, MP, Bihar</td></tr>
              <tr><td>Coconut</td><td>Perennial</td><td>Year-round</td><td>Coastal regions</td></tr>
              <tr><td>Papaya</td><td>Perennial</td><td>Year-round (warm climates)</td><td>AP, Gujarat, Karnataka</td></tr>
              <tr><td>Grapes</td><td>Perennial</td><td>Feb–Mar (sowing)</td><td>Maharashtra, Karnataka, TN</td></tr>
              <tr><td>Lemon</td><td>Perennial</td><td>Year-round</td><td>Tropical/subtropical</td></tr>
            </tbody>
          </table>
        </div>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      {/* OTHER ROLE SECTIONS */}
      <div id="admin" className="role-section" style={{ display: view === 'admin' ? 'block' : 'none' }}>
        <h1>🏛️ Admin Dashboard</h1>
        <p>Platform management tools and analytics</p>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      <div id="farmer" className="role-section" style={{ display: view === 'farmer' ? 'block' : 'none' }}>
        <h1>🌾 Farmer Portal</h1>
        <p>Government schemes, market prices, and resources</p>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      <div id="expert" className="role-section" style={{ display: view === 'expert' ? 'block' : 'none' }}>
        <h1>🔬 Expert Portal</h1>
        <p>Share knowledge and advisory services</p>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      <div id="public" className="role-section" style={{ display: view === 'public' ? 'block' : 'none' }}>
        <h1>🌐 Public Learning</h1>
        <p>Educational content for agriculture enthusiasts</p>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      <div id="pesticides" className="role-section" style={{ display: view === 'pesticides' ? 'block' : 'none' }}>
        <h1>🛡️ Pesticide Guide</h1>
        <h4>🌾 Rice - Stem Borer</h4>
        <div className="pesticide-item">
          <img src="https://via.placeholder.com/120x120/4CAF50/white?text=Cartap" alt="Cartap" />
          <p><b>Cartap Hydrochloride 4G</b><br />Chlorantraniliprole</p>
        </div>
        <button className="back-btn" onClick={goHome}>← Back to Home</button>
      </div>

      <footer>
        <p>© 2025 Farming Support Platform | Complete Crop Database & Advisory</p>
      </footer>
    </div>
  )
}

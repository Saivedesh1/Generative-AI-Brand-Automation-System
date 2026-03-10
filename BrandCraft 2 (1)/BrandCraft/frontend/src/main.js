import './styles/global.css'
import { Navbar } from './components/Navbar.js'
import { initFishBackground } from './components/FishBackground.js'

const app = document.querySelector('#app')

function init() {
  initFishBackground()
  renderHome()
}

function renderHome() {
  app.innerHTML = `
    ${Navbar()}
    <main class="container">
      <section class="hero animate">
        <h1>BrandCraft AI</h1>
        <p>The ultimate generative toolset for your brand identity. Names, logos, content, and strategy—all powered by state-of-the-art AI.</p>
        <button class="btn btn-primary" onclick="window.location.hash='#generator'">Get Started</button>
      </section>

      <div class="features-grid">
        <div class="feature-card glass animate" onclick="window.location.hash='#generator'">
          <h3>Brand Name Generator</h3>
          <p>Generate catchy, memorable names for your startup in seconds.</p>
        </div>
        <div class="feature-card glass animate" style="animation-delay: 0.1s" onclick="window.location.hash='#logo'">
          <h3>Logo Creator</h3>
          <p>Describe your vision and let AI craft professional logos for you.</p>
        </div>
        <div class="feature-card glass animate" style="animation-delay: 0.2s" onclick="window.location.hash='#content'">
          <h3>Content Automation</h3>
          <p>High-converting social media posts and blog content on demand.</p>
        </div>
        <div class="feature-card glass animate" style="animation-delay: 0.3s" onclick="window.location.hash='#sentiment'">
          <h3>Sentiment Analysis</h3>
          <p>Analyze feedback and understand the emotional pulse of your brand.</p>
        </div>
        <div class="feature-card glass animate" style="animation-delay: 0.4s" onclick="window.location.hash='#assistant'">
          <h3>AI Branding Assistant</h3>
          <p>Personalized brand strategy and consulting available 24/7.</p>
        </div>
      </div>
    </main>
    <footer>
      <p>&copy; 2026 BrandCraft AI. Built for the future of branding.</p>
    </footer>
  `
}

window.addEventListener('hashchange', () => {
  const hash = window.location.hash
  if (hash === '#generator') renderGenerator('Name Generator', 'Describe your business to get started.')
  else if (hash === '#logo') renderGenerator('Logo Creator', 'What kind of logo do you envision?')
  else if (hash === '#content') renderGenerator('Content Automation', 'What topic do you want to write about?')
  else if (hash === '#sentiment') renderGenerator('Sentiment Analysis', 'Paste feedback here to analyze.')
  else if (hash === '#assistant') renderGenerator('Branding Assistant', 'How can I help you with your brand today?')
  else renderHome()
})

function renderGenerator(title, placeholder) {
  app.innerHTML = `
    ${Navbar()}
    <main class="container animate">
      <div style="padding: 4rem 0;">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${title}</h2>
        <div class="glass" style="padding: 2rem;">
          <textarea id="prompt-input" class="glass input-area" placeholder="${placeholder}"></textarea>
          <button class="btn btn-primary" id="generate-btn">Generate</button>
          
          <div id="result-container" style="display: none;">
            <h3>Result:</h3>
            <div id="result-content" class="glass result-box animate"></div>
          </div>
        </div>
      </div>
    </main>
    <footer>
      <p>&copy; 2026 BrandCraft AI</p>
    </footer>
  `

  document.getElementById('generate-btn').addEventListener('click', async () => {
    const input = document.getElementById('prompt-input').value
    const content = document.getElementById('result-content')
    const container = document.getElementById('result-container')

    if (!input) return

    container.style.display = 'block'
    content.innerHTML = '<p class="animate">Processing with AI...</p>'

    // Logic for different endpoints based on title
    let endpoint = '/api/brand-name/'
    let body = { description: input }

    if (title.includes('Logo')) {
      endpoint = '/api/logo/generate'
      body = { brand_name: input, style: 'Modern' }
    } else if (title.includes('Content')) {
      endpoint = '/api/content/'
      body = { brand_name: 'Your Brand', topic: input, platform: 'Twitter' }
    } else if (title.includes('Sentiment')) {
      endpoint = '/api/sentiment/'
      body = { text: input }
    } else if (title.includes('Assistant')) {
      endpoint = '/api/assistant/'
      body = { messages: [{ role: 'user', content: input }] }
    }

    try {
      const response = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (title.includes('Logo')) {
        if (response.ok) {
          const blob = await response.blob()
          const url = URL.createObjectURL(blob)
          content.innerHTML = `<img src="${url}" style="width: 100%; border-radius: 12px; border: 1px solid var(--glass-border);" class="animate" alt="Generated Logo">`
        } else {
          const data = await response.json()
          content.innerText = data.error || data.detail || 'Logo generation failed.'
        }
      } else {
        const data = await response.json()
        content.innerText = data.names || data.content || data.analysis || data.reply || data.error || 'Error!'
      }
    } catch (e) {
      console.error('Fetch error:', e)
      content.innerText = "Error connecting to backend. Make sure FastAPI server is running."
    }
  })
}

init()

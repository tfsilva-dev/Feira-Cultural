import './App.css'
import heroIllustration from './assets/hero-germany.svg'
import { Footer } from './components/Footer'
import { FoodCard } from './components/FoodCard'
import { GermanWordCard } from './components/GermanWordCard'
import { PlaceCard } from './components/PlaceCard'
import { Quiz } from './components/Quiz'
import { SectionTitle } from './components/SectionTitle'
import { CuriosityCard } from './components/CuriosityCard'
import { CultureCard } from './components/CultureCard'
import { visibleFairName } from './config/siteConfig'
import { cultureItems } from './data/culture'
import { curiosities } from './data/curiosities'
import { foods } from './data/foods'
import { germanWords } from './data/germanWords'
import { places } from './data/places'
import { quizQuestions } from './data/quizQuestions'

const explorationMenu = [
  { emoji: '🏰', label: 'Lugares incríveis', href: '#places' },
  { emoji: '🥨', label: 'Comidas típicas', href: '#foods' },
  { emoji: '🎭', label: 'Cultura e tradições', href: '#culture' },
  { emoji: '🔎', label: 'Você sabia?', href: '#curiosities' },
  { emoji: '💬', label: 'Palavras em alemão', href: '#words' },
  { emoji: '🎮', label: 'Quiz rápido', href: '#quiz' },
]

function App() {
  return (
    <div className="page-shell">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo
      </a>

      <header className="hero-section">
        <nav className="topbar" aria-label="Navegação principal">
          <div className="brand" aria-label="Alemanha">
            <span aria-hidden="true">🇩🇪</span>
            Alemanha
          </div>
          <a href="#explore" className="topbar__link">
            Explorar
          </a>
        </nav>

        <div className="hero-panel" id="conteudo-principal">
          <div className="hero-copy">
            <p className="eyebrow">Willkommen! Bem-vindo à Alemanha.</p>
            <h1>Uma viagem pela Alemanha 🇩🇪</h1>
            <p className="subtitle">
              Conheça lugares, comidas, tradições e curiosidades desse país. Escolha por onde deseja começar!
            </p>

            <div className="hero-actions">
              <a href="#explore" className="primary-button">
                Começar a viagem
              </a>
            </div>

            {visibleFairName ? <p className="hero-fair">{visibleFairName}</p> : null}
          </div>

          <div className="hero-visual">
            <img
              src={heroIllustration}
              alt="Ilustração com elementos culturais e paisagens da Alemanha."
              width="860"
              height="640"
            />
          </div>
        </div>
      </header>

      <main>
        <section id="explore" className="content-section">
          <SectionTitle eyebrow="Menu de exploração" title="Por onde começar?" />
          <div className="exploration-grid">
            {explorationMenu.map((item) => (
              <a key={item.href} href={item.href} className="exploration-card">
                <span className="exploration-card__emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="places" className="content-section">
          <SectionTitle eyebrow="Lugares incríveis" title="Pontos que encantam" />
          <div className="places-grid">
            {places.map((place) => (
              <PlaceCard key={place.name} place={place} />
            ))}
          </div>
        </section>

        <section id="foods" className="content-section">
          <SectionTitle eyebrow="Comidas típicas" title="Sabores da Alemanha" />
          <p className="section-note">
            A culinária alemã muda bastante de uma região para outra. Existem muitos outros pratos além destes!
          </p>
          <div className="foods-grid">
            {foods.map((food) => (
              <FoodCard key={food.name} food={food} />
            ))}
          </div>
        </section>

        <section id="culture" className="content-section">
          <SectionTitle eyebrow="Cultura e tradições" title="Uma Alemanha diversa" />
          <p className="section-intro">
            A Alemanha possui diferentes regiões, costumes e tradições. Sua cultura aparece na música, nas histórias,
            nos esportes, na arte, na tecnologia e nas festas populares.
          </p>
          <div className="culture-grid">
            {cultureItems.map((item) => (
              <CultureCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="curiosities" className="content-section">
          <SectionTitle eyebrow="Você sabia?" title="Curiosidades rápidas" />
          <div className="curiosities-grid">
            {curiosities.map((curiosity) => (
              <CuriosityCard key={curiosity.title} curiosity={curiosity} />
            ))}
          </div>
        </section>

        <section id="words" className="content-section">
          <SectionTitle eyebrow="Palavras em alemão" title="Frases úteis" />
          <div className="words-grid">
            {germanWords.map((word) => (
              <GermanWordCard key={word.word} word={word} />
            ))}
          </div>
        </section>

        <section id="quiz" className="content-section">
          <SectionTitle eyebrow="Quiz rápido" title="Vamos testar o que você aprendeu?" />
          <Quiz questions={quizQuestions} />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App

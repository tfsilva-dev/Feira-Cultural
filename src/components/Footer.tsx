import { visibleFairName } from '../config/siteConfig'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Obrigado por visitar nosso espaço na feira cultural!</p>
      <p>Bis bald! Até breve! 🇩🇪</p>
      <p className="footer-meta">{visibleFairName}</p>
      <p className="credit-line">Fotos licenciadas do Wikimedia Commons; créditos e licenças junto às imagens.</p>
    </footer>
  )
}

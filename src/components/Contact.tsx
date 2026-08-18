import { personalInfo } from '../data/portfolio'
import FadeIn from './FadeIn'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact__wrapper">
        <FadeIn type="blur" delay={0}>
          <h2 className="contact__title">Interested in working together?</h2>
        </FadeIn>

        <FadeIn type="up" delay={0.15}>
          <p className="contact__subtitle">Let's Talk Now!</p>
        </FadeIn>

        <FadeIn type="up" delay={0.25}>
          <form
            className="contact__form"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.target as HTMLFormElement
              const data = new FormData(form)
              const name = data.get('name') as string
              const message = data.get('message') as string
              window.location.href = `mailto:${personalInfo.email}?subject=Hello from ${name}&body=${encodeURIComponent(message)}`
            }}
          >
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="name">Your Name</label>
                <input id="name" name="name" type="text" placeholder="John Doe" required />
              </div>
              <div className="contact__field">
                <label htmlFor="email">Your Email</label>
                <input id="email" name="email" type="email" placeholder="john@email.com" required />
              </div>
            </div>
            <div className="contact__field">
              <label htmlFor="message">Tell me about your project</label>
              <textarea id="message" name="message" rows={4} placeholder="I'd like to discuss..." required />
            </div>
            <button type="submit" className="btn btn--primary btn--wide">Send Message →</button>
          </form>
        </FadeIn>

        <FadeIn type="up" delay={0.35}>
          <div className="contact__details-row">
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <span>·</span>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a>
            <span>·</span>
            <span>{personalInfo.location}</span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

import { personalInfo } from '../data/portfolio'
import FadeIn from './FadeIn'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <FadeIn className="contact__wrapper">
        <div className="contact__intro">
          <h2 className="contact__title">Let&apos;s create something beautiful.</h2>
          <p className="contact__subtitle">
            Open to full-time roles, freelance projects, and collaborations.
          </p>
        </div>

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
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@email.com" required />
            </div>
          </div>
          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} placeholder="Tell me about your project..." required />
          </div>
          <button type="submit" className="btn btn--primary btn--wide">Send message</button>
        </form>

        <div className="contact__info">
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a>
          <span>{personalInfo.location}</span>
        </div>
      </FadeIn>
    </section>
  )
}

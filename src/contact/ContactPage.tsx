import { chapters, getLink } from '../content'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { ContactForm } from './ContactForm'
import { ContactInfo, EmailCard } from './ContactInfo'

const chapter = chapters.find(({ path }) => path === '/contact')

export function ContactPage() {
  const email = getLink('email')

  return (
    <div className="page site-width contact-page">
      <PageHeader title={chapter?.title ?? 'Contact'} eyebrow={chapter?.eyebrow} intro={chapter?.intro} />
      <div className="contact-grid">
        {email && <EmailCard email={email} />}
        <Reveal className="contact-form-col">
          <ContactForm />
        </Reveal>
        <Reveal className="contact-info-col" delay={0.08}>
          <ContactInfo />
        </Reveal>
      </div>
    </div>
  )
}

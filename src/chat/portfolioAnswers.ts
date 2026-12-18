import { education, experience, experienceLabel, getLink, profile, projects } from '../content.ts'
import { fixedReplies } from './fixedReplies.ts'

type AnswerLink = { label: string; to: string; download?: boolean }

export type PortfolioAnswer = {
  text: string
  link?: AnswerLink
  projectSlug?: string
  tryAi?: boolean
}

const contactLink = { label: 'Contact Abhishek', to: '/contact' }
const experienceLink = { label: 'View experience', to: '/experience' }
const workLink = { label: 'Browse case studies', to: '/work' }

export function answerQuestion(question: string, lastProjectSlug?: string): PortfolioAnswer {
  const query = question.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z\d\s]/g, ' ').replace(/\s+/g, ' ').trim()
  if (/^(?:hi|hello|hey)(?: there)?(?: how are you)?$/.test(query)) {
    return { text: fixedReplies.greeting }
  }

  const phrase = ` ${query} `
  const selected = projects.find(({ title, slug }) =>
    phrase.includes(` ${title.toLowerCase()} `)
    || (slug !== 'portfolio' && phrase.includes(` ${slug} `))
    || (slug === 'quantumbus' && /\b(?:quantum bus|qbus)\b/.test(query))
    || (slug === 'mtmx' && /\bmt mx\b/.test(query)),
  )
  const asksTech = /\b(?:tech(?:nology|nologies)?|stack|frameworks?|tools|skills?|skillset|expertise|languages?)\b/.test(query)
  const asksProjectTech = asksTech && /\b(?:did (?:you|he|abhishek) use|this project|that project|it use)\b/.test(query)
  const mentionedProject = selected ?? (asksProjectTech ? projects.find(({ slug }) => slug === lastProjectSlug) : undefined)
  const asksForAnalysis = /\b(?:which|compare|comparison|best|strongest|recommend\w*|why|explain|summari[sz]e|demonstrate\w*|example|difference|showcase\w*|suited|suitable|fit)\b/.test(query)

  if (/\b(?:notice|join(?:ing)?|start date|when can (?:he|you|abhishek) start|how soon|immediate(?:ly)?)\b/.test(query)) {
    return {
      text: profile.noticePeriod
        ? fixedReplies.noticePeriod(profile.noticePeriod)
        : fixedReplies.noticePeriodUnlisted,
      link: contactLink,
    }
  }

  if ((!selected || selected.slug === 'quantumbus') && /\b(?:maker checker|self approval|approve (?:their|your|his) own)\b/.test(query)) {
    return { text: fixedReplies.quantumBusApprovals, link: { label: 'Read the QuantumBus case study', to: '/work/quantumbus' }, projectSlug: 'quantumbus' }
  }

  if ((!selected || selected.slug === 'kuber') && /\b(?:reconcil\w*|message counts?|message totals?)\b/.test(query)) {
    return { text: fixedReplies.kuberReconciliation, link: { label: 'Read the Kuber case study', to: '/work/kuber' }, projectSlug: 'kuber' }
  }

  if (mentionedProject) {
    return {
      text: asksTech
        ? `${mentionedProject.title} uses ${mentionedProject.tech.join(', ')}.`
        : mentionedProject.summary.replace(/^I /, 'Abhishek '),
      link: { label: `Read the ${mentionedProject.title} case study`, to: `/work/${mentionedProject.slug}` },
      projectSlug: mentionedProject.slug,
      tryAi: asksForAnalysis,
    }
  }

  if (/\b(?:cv|resume|download)\b/.test(query)) {
    const resume = getLink('resume')
    const tryAi = asksForAnalysis && !/\bdownload\b/.test(query)
    return resume
      ? { text: fixedReplies.cv, link: { label: 'Download CV', to: resume, download: true }, tryAi }
      : { text: fixedReplies.cvUnlisted, link: contactLink }
  }

  if (asksForAnalysis && /\b(?:projects?|case stud(?:y|ies))\b/.test(query)) {
    return { text: 'The featured case studies show Abhishek’s contributions, tools and design decisions.', link: workLink, tryAi: true }
  }

  if (asksTech || /\b(?:front ?end|back ?end|react|typescript|javascript|next ?js|sql|node(?: ?js)?|git ?hub)\b/.test(query)) {
    return { text: fixedReplies.skills, link: { label: 'Explore skills', to: '/about' }, tryAi: asksForAnalysis }
  }

  if (/\b(?:current|finonyx|role|employer|work for|work at|working at|company|job title)\b/.test(query)) {
    const current = experience.find(({ end }) => end === null)
    if (current) return {
      text: `Abhishek is a ${current.role} at ${current.company}, focused on ${current.focus.toLowerCase()}. His work includes banking interfaces, payments and reconciliation.`,
      link: experienceLink,
      tryAi: asksForAnalysis,
    }
  }

  if (/\b(?:experience\w*|years?|career|work history|jk tech|previous role)\b/.test(query)) {
    return { text: `Abhishek has ${experienceLabel()} of professional software development experience across ${experience.map(({ company }) => company).join(' and ')}.`, link: experienceLink, tryAi: asksForAnalysis && !/\b(?:how many|how much|years?)\b/.test(query) }
  }

  if (/\b(?:available|availability|hiring|hire|opportunities|contact|email|reach|recruiter|linkedin)\b/.test(query)) {
    return {
      text: profile.available ? fixedReplies.available : fixedReplies.contact,
      link: contactLink,
    }
  }

  if (/\b(?:projects?|portfolio|case stud(?:y|ies)|banking|work samples|built)\b/.test(query)) {
    const featured = projects.filter(({ featured, category }) => featured && (!query.includes('banking') || category === 'Banking'))
    return { text: `Start with ${featured.map(({ title }) => title).join(', ')}. Each case study explains what Abhishek contributed and which tools he used.`, link: workLink, tryAi: asksForAnalysis }
  }

  if (/\b(?:based|location|where.*live|bengaluru|bangalore)\b/.test(query)) {
    return { text: `Abhishek is based in ${profile.location}.`, link: { label: 'About Abhishek', to: '/about' } }
  }

  if (/\b(?:education|degree|college|studied)\b/.test(query)) {
    return { text: `Abhishek earned a ${education.degree} at ${education.school}.`, link: experienceLink }
  }

  if (/\b(?:about|who)\b/.test(query)) {
    return { text: `Abhishek Patil is a full stack engineer in ${profile.location}. Try asking about his projects, experience, or how to contact him.`, tryAi: true }
  }

  return { text: fixedReplies.fallback, link: contactLink, tryAi: true }
}

import { chapters, notFound, profile, projects, site } from './content.ts'

type PageMetadata = { title: string; description: string }

const chapterDescriptions: Record<string, string> = {
  '/work': 'Explore Abhishek Patil’s case studies in banking APIs, cross-border payments, knowledge graphs and recruitment software.',
  '/experience': 'See Abhishek Patil’s engineering experience at Finonyx Software Solutions and JK Tech, from frontend delivery to production support.',
  '/about': 'Learn how Abhishek Patil moved from frontend development to full stack banking software, and explore his skills and interests.',
  '/contact': 'Contact Abhishek Patil about engineering roles, freelance projects and questions. Find his email, social links and CV.',
}

const pages = new Map<string, PageMetadata>([
  ['/', {
    title: `${profile.fullName} | ${profile.role}`,
    description: 'Abhishek Patil builds React and TypeScript interfaces and Node.js services for enterprise and banking software.',
  }],
  ...chapters.map(({ path, title, intro }) => [path, {
    title: `${title} | ${profile.fullName}`,
    description: chapterDescriptions[path] ?? intro,
  }] as const),
  ...projects.map(({ slug, title, summary }) => [`/work/${slug}`, {
    title: `${title} | ${profile.fullName}`,
    description: summary,
  }] as const),
])

export const publicPaths = [...pages.keys()]

export function getPageMetadata(pathname: string) {
  const path = (pathname.replace(/\/+$/, '') || '/').toLowerCase()
  const page = pages.get(path)
  const title = page?.title ?? `${notFound.title} | ${profile.fullName}`
  const description = page?.description ?? notFound.message
  const canonical = page ? site.url + path : null

  return {
    title,
    canonical,
    names: {
      description,
      robots: page ? 'index, follow' : 'noindex',
      'twitter:title': title,
      'twitter:description': description,
    },
    properties: {
      'og:title': title,
      'og:description': description,
      'og:url': canonical,
    },
  }
}

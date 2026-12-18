import { education, experience, experienceLabel, formatPeriod, getLink, mtmxChapters, profile, projects, recognition, skills } from '../src/content.ts'

export function portfolioSources() {
  const resume = getLink('resume')
  return [
    {
      id: 'about',
      label: 'About Abhishek',
      to: '/about',
      text: `${profile.fullName} is a ${profile.role} in ${profile.location}. Skills: ${skills.map(({ name, items }) => `${name}: ${items.join(', ')}`).join('. ')}. Education: ${education.degree}, ${education.school}.`,
    },
    {
      id: 'experience',
      label: 'View experience',
      to: '/experience',
      text: `Professional experience: ${experienceLabel()}. ${experience.map((entry) => [
        `${entry.role} at ${entry.company} (${formatPeriod(entry.start, entry.end)})`,
        ...entry.highlights,
      ].join('. ')).join('\n')} Recognition: ${recognition.map(({ title, org, year }) => `${title}, ${org} (${year})`).join(', ')}.`,
    },
    ...projects.map((project) => ({
      id: project.slug,
      label: `Read the ${project.title} case study`,
      to: `/work/${project.slug}`,
      text: [
        `${project.title}: ${project.subtitle}`,
        project.summary,
        project.overview,
        ...project.contributions.map(({ title, text }) => `${title}: ${text}`),
        ...(project.slug === 'mtmx' ? mtmxChapters.map(({ contribution }) => contribution) : []),
        project.outcome?.text,
        project.inProgress && `In progress: ${project.inProgress}`,
        `Technologies: ${project.tech.join(', ')}.`,
      ].filter(Boolean).join('\n'),
    })),
    ...(resume ? [{
      id: 'resume',
      label: 'Download CV',
      to: resume,
      download: true,
      // Supplement the case studies with selected details from the public PDF.
      text: 'The public CV lists Chakra UI to Material UI migrations, installer packaging using Docker, NGINX and PM2, API integration work spanning frontend validation, backend processing and database operations, and mentoring on development and version-control issues. At JK Tech, Abhishek used Angular services and RxJS alongside React Hooks, Context API and React Router to manage UI behaviour and data flow. He integrated REST APIs and SQL/MySQL operations with application services.',
    }] : []),
  ]
}

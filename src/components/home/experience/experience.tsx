// Component Imports
import Eyebrow from '@/components/shared/eyebrow/eyebrow'
import Timeline from '@/components/ui/timeline'
import ActivityCard from './activity-card'
import ExperienceTimelineItem from './experience-timeline-item'

const EXPERIENCES = [
  {
    index: '01',
    logo: '/images/features/logo-01.webp',
    company: 'Encord',
    role: 'Data Annotator',
    period: 'Experience',
    status: { text: 'Present', tone: 'positive' as const },
    stack: ['Data Annotation', 'Quality Control', 'Structured Workflows'],
    achievement: 'Maintained annotation quality and consistency',
    description:
      'Performed episode-based annotation tasks, followed project guidelines, and monitored output quality and consistency.'
  },
  {
    index: '02',
    logo: '/images/features/logo-02.webp',
    company: 'ETurismo',
    role: 'Mobile Application Project',
    period: 'Hands-on experience',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
    achievement: 'Built QR-based artifact exploration',
    description:
      'Developed digital museum exploration with QR identification, audio narration, 3D presentation, offline access, and admin modules.'
  },
  {
    index: '03',
    logo: '/images/features/logo-03.webp',
    company: 'Couples Mobile Application',
    role: 'Mobile Application Project',
    period: 'Hands-on experience',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    achievement: 'Built real-time sharing and media features',
    description:
      'Designed partner pairing, shared calendar, messaging, activity status, anniversaries, and synchronized photo and video memories.'
  },
  {
    index: '04',
    logo: '/images/features/logo-04.webp',
    company: 'Pamantasan ng Lungsod ng San Pablo',
    role: 'BS Information Technology - 4E',
    period: 'Ongoing',
    status: { text: 'Ongoing · Personal', tone: 'accent' as const },
    stack: ['JavaScript', 'TypeScript', 'React Native', 'Supabase'],
    achievement: 'Applied new concepts through practical projects',
    description:
      'Build and refine personal projects to strengthen software fundamentals, solve practical problems, and learn new technologies.'
  }
]

const Experience = () => {
  return (
    <section id='experience' className='min-w-0 border-b py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:space-y-16 lg:px-10.5'>
        <div className='space-y-2'>
          <Eyebrow>Stacks & Experience</Eyebrow>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>
            Where i&apos;m good and where i learned from
          </h2>
        </div>

        <ActivityCard />

        <Timeline
          data={EXPERIENCES.map(({ index, ...experience }) => ({
            index,
            content: <ExperienceTimelineItem {...experience} />
          }))}
        />
      </div>
    </section>
  )
}

export default Experience

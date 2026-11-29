// Component Imports
import Eyebrow from '@/components/shared/eyebrow/eyebrow'
import Timeline from '@/components/ui/timeline'
import ActivityCard from './activity-card'
import ExperienceTimelineItem from './experience-timeline-item'

type ExperienceEntry = {
  index: string
  logo: string
  company: string
  role: string
  period: string
  status?: { text: string; tone: 'positive' | 'accent' }
  stack: string[]
  achievement: string
  description: string
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    index: '01',
    logo: '/images/icons/ring_logo_nobg.png',
    company: 'Lysto',
    role: 'Game Tester',
    period: 'Work experience',
    stack: ['Game Testing', 'Bug Reporting', 'Regression Testing', 'Gameplay Feedback'],
    achievement: 'Identified and documented gameplay and UI issues',
    description:
      'Tested builds for bugs, crashes, and gameplay or UI issues; create a video gameplay feedback and wrote actionable reports with reproduction steps and evidence, retested fixes for regressions, and shared player-focused feedback on gameplay, balance, and user experience.'
  },
  {
    index: '02',
    logo: '/images/icons/star_icon_nobg.png',
    company: 'Atlas Capture',
    role: 'Data Annotator',
    period: 'Experience',
    status: { text: 'Present', tone: 'positive' as const },
    stack: ['Data Annotation', 'Quality Control', 'Structured Workflows'],
    achievement: 'Maintained annotation quality and consistency',
    description:
      'Performed episode-based annotation tasks, followed project guidelines, and monitored output quality and consistency.'
  },
  {
    index: '03',
    logo: '/images/icons/church_pin_nobg.png',
    company: 'ETurismo',
    role: 'Mobile Application Project',
    period: 'Hands-on experience',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
    achievement: 'Built QR-based artifact exploration',
    description:
      'Developed digital museum exploration with QR identification, audio narration, 3D presentation, offline access, and admin modules.'
  },
  {
    index: '04',
    logo: '/images/icons/moon_hearts_nobg.png',
    company: 'Couples Mobile Application',
    role: 'Mobile Application Project',
    period: 'Hands-on experience',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    achievement: 'Built real-time sharing and media features',
    description:
      'Designed partner pairing, shared calendar, messaging, activity status, anniversaries, and synchronized photo and video memories.'
  },
  {
    index: '05',
    logo: '/images/icons/people_ring_nobg.png',
    company: 'CommUnity',
    role: 'Mobile Application Project',
    period: 'Hands-on experience',
    stack: ['React Native', 'Expo', 'TypeScript'],
    achievement: 'Built a community engagement mobile interface',
    description:
      'Designed and developed community feeds, tasks, posts, profiles, organization information, and contact request experiences.'
  },
  {
    index: '06',
    logo: '/images/icons/itso_seal_nobg.png',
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

// Component Imports
import { Card, CardContent } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

// Util Imports
import { cn } from '@/lib/utils'

const CONTRIBUTION_LEVEL_STYLES = [
  'bg-background',
  'bg-neutral-200 dark:bg-neutral-800',
  'bg-neutral-400 dark:bg-neutral-600',
  'bg-neutral-600 dark:bg-neutral-400',
  'bg-neutral-900 dark:bg-neutral-100'
]

const CONTRIBUTION_LEVEL_COUNTS = [0, 1, 3, 5, 8]

type ContributionCell = {
  date: Date
  level: number
}

const fetchGitHubContributions = async (year: number): Promise<ContributionCell[]> => {
  try {
    const response = await fetch(
      `https://github.com/users/ronianpelagio/contributions?from=${year}-01-01&to=${year}-12-31`,
      { next: { revalidate: 3600 } }
    )

    if (!response.ok) return []

    const html = await response.text()
    const cells: ContributionCell[] = []

    const cellPattern =
      /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*role="gridcell"/g

    for (const match of html.matchAll(cellPattern)) {
      cells.push({
        date: new Date(`${match[1]}T00:00:00`),
        level: Number(match[2])
      })
    }

    return cells
  } catch {
    return []
  }
}

const buildContributionGrid = (cells: ContributionCell[]) => {
  const year = 2026
  const firstDay = new Date(year, 0, 1)
  const firstSunday = new Date(firstDay)

  firstSunday.setDate(firstDay.getDate() - firstDay.getDay())

  const grid = Array.from({ length: 7 }, () =>
    Array.from({ length: 53 }, () => null as ContributionCell | null)
  )

  for (const cell of cells) {
    const dayOffset = Math.floor((cell.date.getTime() - firstSunday.getTime()) / 86400000)
    const columnIndex = Math.floor(dayOffset / 7)
    const rowIndex = dayOffset % 7

    if (rowIndex >= 0 && columnIndex >= 0 && columnIndex < 53) {
      grid[rowIndex][columnIndex] = cell
    }
  }

  return grid
}

const BRAND_LOGOS = Array.from({ length: 20 }, (_, index) => {
  const position = String(index + 1).padStart(2, '0')

  return {
    src: `/images/experience/img-${position}.webp`,
    alt: `Tech stack logo ${position}`,
    isProjectLogo: false
  }
})

const EXPERIENCE_LOGOS = [
  { src: '/images/icons/ring_logo_bw_nobg.png', alt: 'Lysto logo', isProjectLogo: true },
  { src: '/images/icons/star_icon_bw_nobg.png', alt: 'Atlas Capture logo', isProjectLogo: true },
  { src: '/images/icons/moon_hearts_bw_nobg.png', alt: 'Moonari app logo', isProjectLogo: true },
  { src: '/images/icons/church_pin_bw_nobg.png', alt: 'ETurismo app logo', isProjectLogo: true },
  { src: '/images/icons/people_ring_bw_nobg.png', alt: 'CommUnity app logo', isProjectLogo: true },
  { src: '/images/icons/itso_seal_bw_nobg.png', alt: 'Pamantasan ng Lungsod ng San Pablo logo', isProjectLogo: true }
]

const LOGO_ROWS = [
  [...BRAND_LOGOS.slice(0, 10), ...EXPERIENCE_LOGOS.slice(0, 3)],
  [...BRAND_LOGOS.slice(10), ...EXPERIENCE_LOGOS.slice(3)]
]

const ActivityCard = async () => {
  const contributionCells = await fetchGitHubContributions(2026)
  const contributionGrid = buildContributionGrid(contributionCells)

  return (
    <Card className='ring-border gap-6 rounded-3xl p-6 shadow-lg'>
      <CardContent className='space-y-4 p-0'>
        <div>
          <p className='text-sm font-semibold'>@ronianpelagio</p>
          <p className='text-muted-foreground text-xs opacity-75'>Development activity</p>
        </div>

        <div className='overflow-x-auto max-md:pr-6'>
          <div className='space-y-1'>
            {contributionGrid.map((row, rowIndex) => (
              <div key={rowIndex} className='flex gap-[3px]'>
                {row.map((cell, columnIndex) => {
                  if (!cell) {
                    return (
                      <span
                        key={columnIndex}
                        className='size-3.5 shrink-0 rounded-xs bg-neutral-100 dark:bg-neutral-900'
                      />
                    )
                  }

                  const dateLabel = cell.date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
                  const count = CONTRIBUTION_LEVEL_COUNTS[cell.level]

                  return (
                    <Tooltip key={columnIndex}>
                      <TooltipTrigger
                        render={
                          <span
                            className={cn(
                              'size-3.5 shrink-0 rounded-xs transition-transform duration-150 hover:scale-125',
                              CONTRIBUTION_LEVEL_STYLES[cell.level]
                            )}
                          />
                        }
                      />
                      <TooltipContent className='dark:text-primary bg-black font-medium [&>*:last-child]:hidden'>
                        <span className='font-semibold'>
                          {count === 0 ? 'No contributions' : `Contribution level ${cell.level}`}
                        </span>{' '}
                        on {dateLabel}
                      </TooltipContent>
                    </Tooltip>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      <div className='border-border -mx-6 border-t' />

      <div className='min-w-0 space-y-8'>
        {LOGO_ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className='overflow-hidden mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]'
          >
            <div
              className={cn(
                'flex w-max animate-[marquee_25s_linear_infinite] gap-8',
                rowIndex % 2 === 1 && 'direction-reverse'
              )}
            >
              {[...row, ...row].map((logo, logoIndex) => (
                <div
                  key={`${logo.src}-${logoIndex}`}
                  className='bg-background flex size-16 shrink-0 items-center justify-center rounded-md'
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={cn('size-10', !logo.isProjectLogo && 'grayscale')}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ActivityCard

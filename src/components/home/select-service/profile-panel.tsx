'use client'

// React Imports
import { useRef, useState } from 'react'

import GithubIcon from '@/assets/svg/github-icon'
import LinkedinIcon from '@/assets/svg/linkedin-icon'

// Component Imports
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const SOCIALS = [
  { label: 'Github', icon: GithubIcon, href: 'https://github.com/ronianpelagio' },
  { label: 'LinkedIn', icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ronian-pelagio-a42623392/' }
]

const ProfilePanel = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef   = useRef<HTMLDivElement>(null)
  const [isInside, setIsInside] = useState(false)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !overlayRef.current) return
    const { left, top } = containerRef.current.getBoundingClientRect()
    const x = event.clientX - left
    const y = event.clientY - top

    // Reveal the overlay only under the cursor — sharp centre, soft fade outward
    overlayRef.current.style.maskImage =
      `radial-gradient(circle 200px at ${x}px ${y}px, black 30%, transparent 90%)`
  }

  const handleMouseEnter = () => setIsInside(true)

  const handleMouseLeave = () => {
    setIsInside(false)
    if (overlayRef.current) overlayRef.current.style.maskImage = ''
  }

  return (
    <div className='flex h-full flex-col justify-end overflow-hidden'>
      <div
        ref={containerRef}
        className='relative h-full w-full overflow-hidden rounded-3xl cursor-crosshair'
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
       

        {/* Base profile photo — always sharp, never touched */}
        <div className='absolute bottom-0 max-lg:left-1/2 max-lg:-translate-x-1/2'>
          <img
            src='/images/services/services-profile.webp'
            alt='Ronian Pelagio'
            className='max-w-120 object-cover'
          />
        </div>

        {/* Puzzle overlay — only visible under the cursor via radial mask */}
        <div
          ref={overlayRef}
          className='absolute bottom-0 max-lg:left-1/2 max-lg:-translate-x-1/2 pointer-events-none'
          style={{
            opacity: isInside ? 1 : 0,
            transition: 'opacity 0.3s ease',
            maskImage: 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 0%)',
          }}
        >
          <img
            src='/images/hire-me/profile_overlay.png'
            alt='Profile overlay'
            className='max-w-120 object-cover'
            draggable={false}
          />
        </div>

        <div className='absolute inset-x-0 bottom-0 flex justify-center'>
          <Badge
            variant='outline'
            className='bg-card h-7.5 gap-1.5 rounded-[12px] rounded-b-none border-0 px-3 py-1 text-sm text-foreground uppercase shadow-sm'
          >
            <span className='relative inline-flex size-1.5'>
              <span className='absolute -inset-0.5 animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-foreground/20 opacity-75' />
              <span className='relative inline-flex size-1.5 rounded-full bg-foreground' />
            </span>
            Available
          </Badge>
        </div>
      </div>

      <div className='flex flex-col items-center justify-between gap-1.5 px-5 py-4'>
        <p className='flex items-center gap-2 font-medium'>
          Ronian Pelagio
          <span className='bg-muted-foreground inline-block size-2 rounded-full' />
          <span className='text-muted-foreground font-normal'>Developer</span>
        </p>

        <div className='flex items-center gap-1'>
          {SOCIALS.map(({ label, icon: Icon, href }) => (
            <Button
              key={label}
              variant='ghost'
              size='icon-sm'
              aria-label={label}
              className='text-muted-foreground/80 hover:bg-transparent dark:hover:bg-transparent'
              render={<a href={href} target='_blank' rel='noreferrer' />}
              nativeButton={false}
            >
              <Icon className='size-4.5' />
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProfilePanel

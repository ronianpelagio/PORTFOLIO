// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const ProfileAvailabilityCard = () => {
  return (
    <div className='flex items-center gap-3 py-2 pr-4 pl-2'>
      <span className='group/avatar relative size-10 shrink-0'>
        <Avatar size='lg'>
          <AvatarImage src='/images/hire-me/profile.webp' alt='Ronian Pelagio' />
          <AvatarFallback>RP</AvatarFallback>
        </Avatar>
        <img
          src='/images/hire-me/profile_overlay.png'
          alt=''
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 z-10 size-10 rounded-full object-cover opacity-0 transition-opacity duration-200 group-hover/avatar:opacity-100'
        />
      </span>

      <div className='text-left'>
        <p className='text-sm font-medium'>Ronian Pelagio</p>
        <p className='text-muted-foreground text-xs'>Developer</p>
      </div>

      <span className='ml-2 flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-foreground'>
        <span className='relative inline-flex size-1.5'>
          <span className='absolute -inset-0.5 animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-foreground/20 opacity-75' />
          <span className='relative inline-flex size-1.5 rounded-full bg-foreground' />
        </span>
        Available
      </span>
    </div>
  )
}

export default ProfileAvailabilityCard

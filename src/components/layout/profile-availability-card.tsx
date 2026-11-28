// Component Imports
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const ProfileAvailabilityCard = () => {
  return (
    <div className='flex items-center gap-3 py-2 pr-4 pl-2'>
      <Avatar size='lg'>
        <AvatarImage src='/images/hire-me/profile.webp' alt='Ronian Pelagio' />
        <AvatarFallback>RP</AvatarFallback>
      </Avatar>

      <div className='text-left'>
        <p className='text-sm font-medium'>Ronian Pelagio</p>
        <p className='text-muted-foreground text-xs'>Developer | Data Annotator</p>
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

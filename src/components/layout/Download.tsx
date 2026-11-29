// Next Imports
// Component Imports
import { Button } from '@/components/ui/button'

const BuyNowButton = () => {
  return (
    <Button
      render={<a href='/Ronian_Pelagio_CV.pdf' download='Ronian_Pelagio_CV.pdf' />}
      className='animate-heartbeat fixed right-15 bottom-8 z-70 max-lg:hidden'
      nativeButton={false}
    >
      Download CV
    </Button>
  )
}

export default BuyNowButton

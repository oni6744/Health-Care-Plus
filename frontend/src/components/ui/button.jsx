import { cva } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  `inline-flex items-center justify-center
   gap-2 shrink-0 whitespace-nowrap
   rounded-xl font-semibold
   transition-all duration-200
   cursor-pointer
   focus-visible:outline-none
   focus-visible:ring-2
   focus-visible:ring-teal-500
   focus-visible:ring-offset-2
   dark:focus-visible:ring-offset-slate-950
   disabled:pointer-events-none
   disabled:opacity-50
   [&_svg]:pointer-events-none
   [&_svg]:shrink-0
   [&_svg]:size-4`,
  {
    variants: {
      variant: {
        default:
          `bg-teal-700 text-white
           hover:bg-teal-800
           shadow-sm hover:shadow-md
           dark:bg-teal-400
           dark:text-slate-950
           dark:hover:bg-teal-300`,

        secondary:
          `bg-blue-700 text-white
           hover:bg-blue-800
           dark:bg-blue-400
           dark:text-slate-950
           dark:hover:bg-blue-300`,

        outline:
          `border border-slate-300
           bg-transparent text-slate-800
           hover:bg-slate-100
           dark:border-slate-700
           dark:text-slate-100
           dark:hover:bg-slate-800`,

        ghost:
          `bg-transparent text-slate-700
           hover:bg-slate-100
           dark:text-slate-200
           dark:hover:bg-slate-800`,

        destructive:
          `bg-red-600 text-white
           hover:bg-red-700
           dark:bg-red-700
           dark:hover:bg-red-800`,

        link:
          `text-teal-700 underline-offset-4
           hover:underline
           dark:text-teal-400`,
      },

      size: {
        default: 'h-11 px-5 text-sm',
        sm: 'h-9 px-4 text-sm rounded-lg',
        lg: 'h-13 px-7 text-base',
        icon: 'size-11',
        'icon-sm': 'size-9',
        'icon-lg': 'size-13',
      },
    },

    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  type,
  ...props
}) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      type={asChild ? type : type ?? 'button'}
      className={cn(
        buttonVariants({ variant, size }),
        className
      )}
      {...props}
    />
  )
}

export { Button }
import * as React from "react"
import { cn } from "../../lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      default: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 shadow-lg hover:shadow-xl",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/50 shadow-lg hover:shadow-xl",
      outline: "border-2 border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring/50",
      ghost: "text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50",
      link: "text-primary underline-offset-4 hover:underline focus-visible:ring-primary/50",
    }
    
    const sizes = {
      default: "h-11 px-6 py-3",
      sm: "h-9 rounded-md px-4 py-2 text-xs",
      lg: "h-12 rounded-lg px-8 py-4 text-base",
      icon: "h-11 w-11",
    }

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

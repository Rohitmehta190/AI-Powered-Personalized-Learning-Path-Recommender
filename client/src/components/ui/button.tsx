import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      default: "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-md hover:shadow-lg hover:from-primary/95 hover:to-primary/85 transition-all duration-300 transform hover:scale-[1.02]",
      destructive: "bg-gradient-to-r from-destructive to-destructive/90 text-destructive-foreground shadow-md hover:shadow-lg hover:from-destructive/95 hover:to-destructive/85 transition-all duration-300 transform hover:scale-[1.02]",
      outline: "border-2 border-input bg-background/50 backdrop-blur-sm shadow-sm hover:bg-accent/50 hover:text-accent-foreground hover:shadow-md transition-all duration-300 transform hover:scale-[1.02]",
      secondary: "bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground shadow-md hover:shadow-lg hover:from-secondary/95 hover:to-secondary/85 transition-all duration-300 transform hover:scale-[1.02]",
      ghost: "hover:bg-accent/50 hover:text-accent-foreground transition-all duration-200",
      link: "text-primary underline-offset-4 hover:underline transition-all duration-200",
    }
    
    const sizes = {
      default: "h-10 px-5 py-2.5 rounded-xl text-sm font-medium",
      sm: "h-8 rounded-lg px-3 text-xs font-medium",
      lg: "h-12 rounded-xl px-8 text-base font-medium",
      icon: "h-10 w-10 rounded-xl",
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

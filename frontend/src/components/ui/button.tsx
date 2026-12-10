import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        faqCategory: "bg-faq-category text-foreground hover:bg-faq-category/80 rounded-md whitespace-normal text-left font-semibold",
        faqQuestion: "bg-transparent text-foreground hover:bg-faq-category/30 rounded-md whitespace-normal text-left font-normal",
        favoriteRemove: "rounded-full bg-favorite-accent text-primary-foreground hover:bg-favorite-accent/90",
        libraryTool: "border border-muted-foreground bg-muted text-foreground hover:bg-muted/70 h-8 px-3 shadow-none",
        libraryView: "rounded-none bg-muted text-muted-foreground hover:bg-primary/10 aria-pressed:bg-primary aria-pressed:text-primary-foreground",
        bookBack: "rounded-full bg-muted text-foreground hover:bg-muted/80 font-semibold",
        favorite: "bg-transparent text-foreground hover:bg-subject/10 px-0 font-semibold",
        subject: "rounded-full bg-subject text-subject-foreground hover:bg-subject/90 h-auto min-h-10 whitespace-normal text-left",
        search: "bg-primary text-primary-foreground rounded-full hover:bg-primary/90",
        showMore: "bg-highlight text-primary-foreground rounded-full hover:bg-highlight/90 font-semibold",
        searchIcon: "text-primary hover:bg-primary/10 rounded-full",
        navigation: "text-primary-foreground hover:bg-primary-foreground/10 text-xl font-semibold",
        libraryLink: "text-highlight hover:text-highlight/80 bg-transparent px-0 text-base font-semibold",
        carousel: "text-highlight hover:bg-highlight/10 bg-transparent [&_svg]:size-9",
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

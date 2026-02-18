import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
    "relative isolate all-unset cursor-pointer rounded-full transition-all",
    {
        variants: {
            size: {
                default: "text-base font-medium",
                sm: "text-sm font-medium",
                lg: "text-lg font-medium",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            size: "default",
        },
    }
);

const glassButtonTextVariants = cva(
    "glass-button-text relative block select-none tracking-tighter",
    {
        variants: {
            size: {
                default: "px-6 py-3.5",
                sm: "px-4 py-2",
                lg: "px-8 py-4",
                icon: "flex h-10 w-10 items-center justify-center",
            },
        },
        defaultVariants: {
            size: "default",
        },
    }
);

export interface GlassButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
    contentClassName?: string;
    asChild?: boolean;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
    ({ className, children, size, contentClassName, asChild = false, ...props }, ref) => {
        // Note: To truly support asChild properly with the complex web of helper divs, 
        // we might need to rethink the structure or use Slot. 
        // For now, we'll assume this is primarily a button or we treat it as a styled wrapper.

        // Since the prompt provided specific code structure (wrapper div + button + shadow div),
        // implementing 'asChild' to replace the inner <button> might break the "glass-button" class chain
        // if not careful.

        // However, for Next.js Link integration, we typically want the <a> to be the interactive element.
        // Given the complexity of the provided HTML structure (wrapper -> button -> span, + shadow),
        // standard Slot composition is tricky.

        // Strategy: We will proceed with the provided structure. 
        // Usage in Link will likely need to wrap this or be wrapped by it. 
        // Since <Link> renders <a> and this renders <button>, it's invalid HTML.
        // I will add a 'component' prop or just use it as is and let the user wrap it, 
        // BUT I will modify FloatingNav to use this correctly (e.g. use router.push or make this a div if needed).

        return (
            <div
                className={cn(
                    "glass-button-wrap cursor-pointer rounded-full group",
                    className
                )}
            >
                <button
                    className={cn("glass-button", glassButtonVariants({ size }))}
                    ref={ref}
                    {...props}
                >
                    <span
                        className={cn(
                            "glass-button-text transition-transform duration-300 group-hover:scale-105",
                            glassButtonTextVariants({ size }),
                            contentClassName
                        )}
                    >
                        {children}
                    </span>
                </button>
                <div className="glass-button-shadow rounded-full"></div>
            </div>
        );
    }
);
GlassButton.displayName = "GlassButton";

export { GlassButton, glassButtonVariants };

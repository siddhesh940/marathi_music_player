import { cn } from "@/lib/utils";

interface AnimatedGradientTextProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function AnimatedGradientText({
  children,
  className,
  ...props
}: AnimatedGradientTextProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-3 py-1 text-sm font-medium backdrop-blur-3xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
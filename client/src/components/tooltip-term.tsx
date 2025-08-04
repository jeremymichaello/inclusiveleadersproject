import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TooltipTermProps {
  children: React.ReactNode;
  content: string;
  className?: string;
}

export function TooltipTerm({ children, content, className = "" }: TooltipTermProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className={`cursor-help underline decoration-dotted decoration-1 underline-offset-2 hover:decoration-solid transition-all ${className}`}>
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent 
          side="top" 
          align="center" 
          sideOffset={8}
          className="max-w-sm p-3 text-sm bg-slate-800 border border-slate-600 text-slate-100 shadow-xl"
          avoidCollisions={true}
          collisionPadding={24}
          style={{ zIndex: 9999 }}
        >
          <p>{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
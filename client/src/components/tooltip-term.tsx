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
        <TooltipContent className="max-w-xs p-3 text-sm bg-slate-800 border border-slate-600 text-slate-100">
          <p>{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export interface BaseNodeProps {
  id: string;
  data: {
    label: string;
    description?: string;
  };
  selected?: boolean;
  icon?: LucideIcon;
  children?: React.ReactNode;
  iconBgColor?: string;
  hasInputs?: boolean;
  hasOutputs?: boolean;
}

export const BaseNode = memo(({ 
  id, 
  data, 
  selected, 
  children, 
  icon: Icon,
  iconBgColor = "bg-primary/10 text-primary",
  hasInputs = true,
  hasOutputs = true
}: BaseNodeProps) => {
  return (
    <div className={cn(
      "w-[300px] rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-200",
      selected ? "ring-2 ring-primary border-primary shadow-md" : "border-border hover:shadow-md"
    )}>
      {hasInputs && (
        <Handle
          type="target"
          position={Position.Left}
          className="w-3 h-3 bg-muted-foreground border-2 border-card"
        />
      )}
      
      <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-muted/20 rounded-t-xl">
        {Icon && (
          <div className={cn("flex items-center justify-center w-8 h-8 rounded-lg", iconBgColor)}>
            <Icon className="w-4 h-4" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate">{data.label}</p>
          {data.description && (
            <p className="text-xs text-muted-foreground truncate">{data.description}</p>
          )}
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        {children}
      </div>

      {hasOutputs && (
        <Handle
          type="source"
          position={Position.Right}
          className="w-3 h-3 bg-primary border-2 border-card"
        />
      )}
    </div>
  );
});

BaseNode.displayName = "BaseNode";

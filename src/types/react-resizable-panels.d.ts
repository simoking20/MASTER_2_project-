declare module "react-resizable-panels" {
    import * as React from "react";
  
    export interface PanelGroupProps {
      className?: string;
      direction: "horizontal" | "vertical";
      children?: React.ReactNode;
      [key: string]: any;
    }
  
    export interface PanelProps {
      className?: string;
      defaultSize?: number;
      minSize?: number;
      maxSize?: number;
      children?: React.ReactNode;
      [key: string]: any;
    }
  
    export interface PanelResizeHandleProps {
      className?: string;
      children?: React.ReactNode;
      [key: string]: any;
    }
  
    export const PanelGroup: React.FC<PanelGroupProps>;
    export const Panel: React.FC<PanelProps>;
    export const PanelResizeHandle: React.FC<PanelResizeHandleProps>;
  }
import type { HTMLAttributes } from "react";
import MineralHeading from "../atoms/MineralHeading";

interface MineralHeadingBoxProps extends HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function MineralHeadingBox({
  level,
  className = "",
  children,
  ...props
}: MineralHeadingBoxProps) {
  if (level === 1) {
    return (
      <div className="bg-m-inverted-bg border-l-8 border-m-accent rounded-2xl p-6 md:p-8 mb-10">
        <MineralHeading
          level={1}
          className={`my-0! text-m-inverted-text! ${className}`}
          {...props}
        >
          {children}
        </MineralHeading>
      </div>
    );
  }

  if (level === 2) {
    return (
      <div className="bg-m-panel border border-m-border rounded-xl px-6 py-4 mb-6 mt-12">
        <MineralHeading
          level={2}
          className={`m-0! border-none! ${className}`}
          {...props}
        >
          {children}
        </MineralHeading>
      </div>
    );
  }

  if (level === 3) {
    return (
      <div className="bg-m-panel border border-m-border rounded-lg px-5 py-3 mb-4 mt-8">
        <MineralHeading level={3} className={`m-0! ${className}`} {...props}>
          {children}
        </MineralHeading>
      </div>
    );
  }

  return (
    <MineralHeading level={level} className={className} {...props}>
      {children}
    </MineralHeading>
  );
}

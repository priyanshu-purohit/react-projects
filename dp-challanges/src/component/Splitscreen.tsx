import type { ReactNode } from "react"


interface SplitscreenProps {
    children: [ReactNode, ReactNode];
    leftWeight: number;
    rightWeight: number;
};

const Splitscreen = ({ children, leftWeight = 1, rightWeight = 1 }: SplitscreenProps) => {

    const [left, right] = children;

    const leftWidth = `${leftWeight}rem`;
    const rightWidth = `${rightWeight}rem`;

  return (
    <section className="flex flex-1">
        <div style={{ width: leftWidth}}>
            {left}
        </div>
        <div style={{ width: rightWidth}}>
            {right}
        </div>
    </section>
  )
}

export default Splitscreen
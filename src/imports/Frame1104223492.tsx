import svgPaths from "./svg-3yhryjbwlf";

function Frame() {
  return (
    <div className="absolute left-[10px] size-[12px] top-[8px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Frame">
          <path d={svgPaths.p3c088c00} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.99982 1.00115V3.00115Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.99982 1.00115V3.00115" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
          </g>
          <g id="Vector_3">
            <path d="M11 2.00018H9Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M11 2.00018H9" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.75" />
          </g>
          <path d={svgPaths.p35125500} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white relative rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] size-[30px]">
      <div aria-hidden="true" className="absolute border border-[#ffc9c6] border-solid inset-0 pointer-events-none rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px]" />
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "30" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Frame1 />
        </div>
      </div>
      <div className="flex flex-col font-['Futura_PT:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[10px] text-center text-nowrap tracking-[1.2px]">
        <p className="leading-[14px] whitespace-pre">BETA</p>
      </div>
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-center relative size-full">
      <Frame2 />
    </div>
  );
}
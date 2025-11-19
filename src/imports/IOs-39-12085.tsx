import svgPaths from "./svg-9st6crwrk7";
import imgProductImage from "figma:asset/b297c3773cfd1d54b78e9c010844db96ed12f0e6.png";
import imgProductImage1 from "figma:asset/72922691728e4b11f0f8b419717f88e33ad8a7e6.png";
import imgProductImage2 from "figma:asset/57bcbfd5320a3460407eab84c684ae35662984eb.png";
import imgProductImage3 from "figma:asset/f6455aea8e04361f4dc910342c649dbbade2b6c9.png";
import imgProductImage4 from "figma:asset/5cd2d828c7175888c44ca1fbec677357d3873af4.png";
import imgProductImage5 from "figma:asset/32d5095e1cfec8d3088108b6d20191a32617ffbe.png";
import imgProductImage6 from "figma:asset/2684cdeadf4ea3a8de2438ed41c11a59c1e941ab.png";
import imgProductImage7 from "figma:asset/944bce403c9ebe496f0fc633f851f51b68405306.png";
import imgProductImage8 from "figma:asset/2fe733c968caf8414922a3615c0501abb0a32121.png";
import imgProductImage9 from "figma:asset/096b3ab1cd86929a485ad35def7d2d65424b45c3.png";
import imgProductImage10 from "figma:asset/0a58c59229ceaaa8aba48b40dd67cbf1d9eb5cf7.png";
import imgProductImage11 from "figma:asset/9ac46f0ad4ba671463500ff860cc46b64fb02d8f.png";
import img2085827061Burgundycheck from "figma:asset/3e032a14e435c67b1633ad3d73b982d109b70a90.png";
import img2085827061Burgundycheck1 from "figma:asset/72ad613fff77d73ae8d1833141fc1524a030675d.png";
import img2085827061Burgundycheck2 from "figma:asset/cdd9a8607c5b07423cc1a3eececee02d6639d6ad.png";
import imgRectangle3469916 from "figma:asset/5f5145984a3c7bc2c41fd193616df238853e8996.png";
import imgRectangle3469917 from "figma:asset/b2782fdd274661c906da8613566810260b540056.png";
import imgRectangle3469919 from "figma:asset/85c996851b5a4f3dd54f36c37cfa219e5c7a4d98.png";

function StatusBarTime() {
  return (
    <div className="absolute h-[21.84px] left-[20.8px] rounded-[24.96px] top-[14.56px] w-[56.16px]" data-name="_StatusBar-time">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] h-[20.8px] leading-[22px] left-0 not-italic text-[17px] text-black top-[1.04px] tracking-[-0.408px] w-[56.16px]">9:41</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="absolute contents left-[20.8px] top-[14.56px]" data-name="Left Side">
      <StatusBarTime />
    </div>
  );
}

function RightSide() {
  return (
    <div className="absolute h-[13.52px] right-[19.34px] top-[19.76px] w-[80.497px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 14">
        <g id="Right Side">
          <g id="_StatusBar-battery">
            <path d={svgPaths.p3eecd340} id="Outline" opacity="0.35" stroke="var(--stroke-0, black)" strokeWidth="1.04" />
            <path d={svgPaths.p7c9edc0} fill="var(--fill-0, black)" id="Battery End" opacity="0.4" />
            <path d={svgPaths.p13798400} fill="var(--fill-0, black)" id="Fill" />
          </g>
          <path d={svgPaths.p254aff00} fill="var(--fill-0, black)" id="Wifi" />
          <g id="Icon / Mobile Signal">
            <path d={svgPaths.p3d81e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38471200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p58e4ff2} fill="var(--fill-0, black)" />
            <path d={svgPaths.p233acf00} fill="var(--fill-0, black)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IOsStatusBar() {
  return (
    <div className="bg-white h-[48.88px] overflow-clip relative shrink-0 w-[390px]" data-name="iOS/status-bar">
      <LeftSide />
      <RightSide />
    </div>
  );
}

function GeneralArrow() {
  return (
    <div className="h-[43.476px] relative shrink-0 w-[44px]" data-name="general/arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/arrow">
          <path clipRule="evenodd" d={svgPaths.p31fa2100} fill="var(--fill-0, #2D2D2D)" fillRule="evenodd" id="web/icons/general/arrow-left" />
        </g>
      </svg>
    </div>
  );
}

function NavigationIosTitleBarIphone() {
  return (
    <div className="relative shrink-0 w-full" data-name="navigation/ios/title-bar/iphone/">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-center pl-0 pr-[48px] py-0 relative w-full">
          <GeneralArrow />
          <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[22px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[16px] text-center tracking-[0.6px]">JEANS</p>
        </div>
      </div>
    </div>
  );
}

function IOsTitleBar() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[44px] items-start relative shrink-0 w-full" data-name="iOS/title-bar">
      <NavigationIosTitleBarIphone />
    </div>
  );
}

function GeneralDropdown() {
  return (
    <div className="mr-[-12px] relative shrink-0 size-[44px]" data-name="general/dropdown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/dropdown">
          <path d={svgPaths.p3166e300} fill="var(--fill-0, #666666)" id="web/icons/general/dropdown-chevron-closed" />
        </g>
      </svg>
    </div>
  );
}

function Sort() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="sort">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center pl-[32px] pr-[12px] py-0 relative size-full">
          <p className="font-['Futura_PT:Heavy',sans-serif] leading-[20px] mr-[-12px] not-italic relative shrink-0 text-[#666666] text-[14px] text-nowrap tracking-[0.8px] whitespace-pre">SORT</p>
          <GeneralDropdown />
        </div>
      </div>
    </div>
  );
}

function Filter() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[10px] grow items-center justify-center min-h-px min-w-px px-0 py-[16px] relative shrink-0" data-name="filter">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-nowrap tracking-[0.8px] whitespace-pre">FILTER</p>
    </div>
  );
}

function SortAndFilterMobile() {
  return (
    <div className="bg-white content-stretch flex items-center relative shrink-0 w-full" data-name="sort-and-filter-mobile">
      <div aria-hidden="true" className="absolute border-[#eeeeee] border-[1px_0px] border-solid inset-0 pointer-events-none" />
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Sort />
      </div>
      <Filter />
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[calc(50%-1px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "20", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 1">
                <line id="Line 3" stroke="var(--stroke-0, #EEEEEE)" x2="20" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  );
}

function ProductImage() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage} />
      <FixedAspectRatioSpacerVariants />
    </div>
  );
}

function ProductImage1() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame21 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater />
        </div>
      </div>
    </div>
  );
}

function IOsPlp() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage1 />
      <Frame6 />
    </div>
  );
}

function AspectRatioLock1() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock1 />
        </div>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer1 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component1 key={i} />
      ))}
    </div>
  );
}

function ProductImage2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage1} />
      <FixedAspectRatioSpacerVariants1 />
    </div>
  );
}

function ProductImage3() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage2 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater1() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame22 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater1 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage3 />
      <Frame7 />
    </div>
  );
}

function Row() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp />
          <IOsPlp1 />
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock2() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock2 />
        </div>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer2 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component2 key={i} />
      ))}
    </div>
  );
}

function ProductImage4() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage2} />
      <FixedAspectRatioSpacerVariants2 />
    </div>
  );
}

function ProductImage5() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage4 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater2() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame23 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater2 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage5 />
      <Frame8 />
    </div>
  );
}

function AspectRatioLock3() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock3 />
        </div>
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer3 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component3 key={i} />
      ))}
    </div>
  );
}

function ProductImage6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage3} />
      <FixedAspectRatioSpacerVariants3 />
    </div>
  );
}

function ProductImage7() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage6 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater3() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame24 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater3 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage7 />
      <Frame9 />
    </div>
  );
}

function Row1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp2 />
          <IOsPlp3 />
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock4() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock4 />
        </div>
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer4 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component4 key={i} />
      ))}
    </div>
  );
}

function ProductImage8() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage4} />
      <FixedAspectRatioSpacerVariants4 />
    </div>
  );
}

function ProductImage9() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage8 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater4() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame25 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater4 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage9 />
      <Frame10 />
    </div>
  );
}

function AspectRatioLock5() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer5() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock5 />
        </div>
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer5 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component5 key={i} />
      ))}
    </div>
  );
}

function ProductImage10() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage5} />
      <FixedAspectRatioSpacerVariants5 />
    </div>
  );
}

function ProductImage11() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage10 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater5() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame26 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater5 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage11 />
      <Frame11 />
    </div>
  );
}

function Row2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp4 />
          <IOsPlp5 />
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock6() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock6 />
        </div>
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer6 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component6 key={i} />
      ))}
    </div>
  );
}

function ProductImage12() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage6} />
      <FixedAspectRatioSpacerVariants6 />
    </div>
  );
}

function ProductImage13() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage12 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater6() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame27 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater6 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage13 />
      <Frame12 />
    </div>
  );
}

function AspectRatioLock7() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer7() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock7 />
        </div>
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer7 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component7 key={i} />
      ))}
    </div>
  );
}

function ProductImage14() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage7} />
      <FixedAspectRatioSpacerVariants7 />
    </div>
  );
}

function ProductImage15() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage14 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater7() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame28 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater7 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage15 />
      <Frame13 />
    </div>
  );
}

function Row3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp6 />
          <IOsPlp7 />
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock8() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer8() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock8 />
        </div>
      </div>
    </div>
  );
}

function Component8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer8 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component8 key={i} />
      ))}
    </div>
  );
}

function ProductImage16() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage8} />
      <FixedAspectRatioSpacerVariants8 />
    </div>
  );
}

function ProductImage17() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage16 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater8() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame29 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater8 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp8() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage17 />
      <Frame14 />
    </div>
  );
}

function AspectRatioLock9() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer9() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock9 />
        </div>
      </div>
    </div>
  );
}

function Component9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer9 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component9 key={i} />
      ))}
    </div>
  );
}

function ProductImage18() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage9} />
      <FixedAspectRatioSpacerVariants9 />
    </div>
  );
}

function ProductImage19() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage18 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater9() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame30 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater9 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp9() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage19 />
      <Frame15 />
    </div>
  );
}

function Row4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp8 />
          <IOsPlp9 />
        </div>
      </div>
    </div>
  );
}

function AspectRatioLock10() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer10() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock10 />
        </div>
      </div>
    </div>
  );
}

function Component10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer10 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component10 key={i} />
      ))}
    </div>
  );
}

function ProductImage20() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage10} />
      <FixedAspectRatioSpacerVariants10 />
    </div>
  );
}

function ProductImage21() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage20 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater10() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame31 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater10 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp10() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage21 />
      <Frame16 />
    </div>
  );
}

function AspectRatioLock11() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer11() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "298.5", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock11 />
        </div>
      </div>
    </div>
  );
}

function Component11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer11 key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component11 key={i} />
      ))}
    </div>
  );
}

function ProductImage22() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage11} />
      <FixedAspectRatioSpacerVariants11 />
    </div>
  );
}

function ProductImage23() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-full" data-name="product-image">
      <ProductImage22 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-['Futura_PT:Heavy',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function ProductSaveForLater11() {
  return (
    <div className="absolute right-0 size-[44px] top-[-14px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame32 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater11 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp11() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage23 />
      <Frame17 />
    </div>
  );
}

function Row5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <IOsPlp10 />
          <IOsPlp11 />
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start px-[8px] py-0 relative w-full">
          <p className="font-['Futura_PT:Heavy',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d2d2d] text-[18px] tracking-[0.8px] w-[334px]">Modern Denim Moves</p>
        </div>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex h-[44px] items-center relative shrink-0 w-full">
      <Frame39 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative w-full">
          <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black tracking-[0.5442px] w-[326px]">
            <p className="leading-[normal]">Straight, flared, or barrel all about balance right now. Relaxed fits, sharp lines, and that quietly cool finish.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[346px]">
      <Frame38 />
      <Frame46 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[44px] items-center justify-center left-[16px] p-[8px] rounded-[24px] top-[297px] w-[248px]">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.8px]">Straight leg</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="absolute h-[357px] left-0 top-0 w-[280px]">
      <div className="absolute h-[357px] left-0 top-0 w-[280px]" data-name="208582706-1-burgundycheck">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={img2085827061Burgundycheck} />
      </div>
      <Frame48 />
    </div>
  );
}

function ProductTile() {
  return (
    <div className="h-[356px] relative shrink-0 w-[280px]" data-name="Product tile 4">
      <Frame34 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[44px] items-center justify-center left-[16px] p-[8px] rounded-[24px] top-[297px] w-[248px]">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.8px]">Flair jeans</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute h-[357px] left-0 top-0 w-[280px]">
      <div className="absolute h-[357px] left-0 top-0 w-[280px]" data-name="208582706-1-burgundycheck">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={img2085827061Burgundycheck1} />
      </div>
      <Frame49 />
    </div>
  );
}

function ProductTile1() {
  return (
    <div className="h-[356px] relative shrink-0 w-[280px]" data-name="Product tile 5">
      <Frame35 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[44px] items-center justify-center left-[16px] p-[8px] rounded-[24px] top-[297px] w-[248px]">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.8px]">Barrel jeans</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute h-[357px] left-0 top-0 w-[280px]">
      <div className="absolute h-[357px] left-0 top-0 w-[280px]" data-name="208582706-1-burgundycheck">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={img2085827061Burgundycheck2} />
      </div>
      <Frame51 />
    </div>
  );
}

function ProductTile2() {
  return (
    <div className="h-[356px] relative shrink-0 w-[280px]" data-name="Product tile 6">
      <Frame36 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 top-[110px] w-[333px]">
      <ProductTile />
      <ProductTile1 />
      <ProductTile2 />
    </div>
  );
}

function StylistInline() {
  return (
    <div className="h-[491px] overflow-clip relative shrink-0 w-[386px]" data-name="StylistInline">
      <Frame47 />
      <Frame52 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start px-[8px] py-0 relative w-full">
          <p className="font-['Futura_PT:Heavy',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d2d2d] text-[18px] tracking-[0.8px] w-[334px]">Modern Denim Moves</p>
        </div>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex h-[44px] items-center relative shrink-0 w-full">
      <Frame40 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative w-full">
          <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black tracking-[0.5442px] w-[326px]">
            <p className="leading-[normal]">Straight, flared, or barrel all about balance right now. Relaxed fits, sharp lines, and that quietly cool finish.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-col h-[10px] items-start relative shrink-0 w-full">
      <Frame41 />
      <Frame53 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 overflow-clip relative shrink-0 w-[346px]">
      <Frame54 />
    </div>
  );
}

function Products() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[16px] h-[621px] items-center overflow-x-clip overflow-y-auto px-0 py-[16px] relative shrink-0 w-full" data-name="Products">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] min-w-full not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-[min-content]">2,913 items found</p>
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
      <Row4 />
      <Row5 />
      <StylistInline />
      <Frame50 />
    </div>
  );
}

function GeneralAsos() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/asos">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/asos">
          <path d={svgPaths.p38a22c80} fill="var(--fill-0, #8D8D8D)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function GeneralBrowse() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/browse">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/browse">
          <path d={svgPaths.p1e0e3980} fill="var(--fill-0, #2D2D2D)" id="web/icons/general/browse" />
        </g>
      </svg>
    </div>
  );
}

function GeneralBag() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/bag">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/bag">
          <path clipRule="evenodd" d={svgPaths.pfa7b000} fill="var(--fill-0, #8D8D8D)" fillRule="evenodd" id="web/icons/general/bag" />
        </g>
      </svg>
    </div>
  );
}

function ProductSaveForLater12() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #8D8D8D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MyAccountMyAccount() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="my-account/my-account">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="my-account/my-account">
          <path clipRule="evenodd" d={svgPaths.p4866a80} fill="var(--fill-0, #8D8D8D)" fillRule="evenodd" id="web/icons/my-account/my-account" />
        </g>
      </svg>
    </div>
  );
}

function IOsTabBar() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[44px] items-center justify-between left-0 px-[12px] py-0 top-0 w-[390px]" data-name="iOS/tab-bar">
      <div aria-hidden="true" className="absolute border-[#dddddd] border-[1px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-0 top-[-1px]" />
      <GeneralAsos />
      <GeneralBrowse />
      <GeneralBag />
      <ProductSaveForLater12 />
      <MyAccountMyAccount />
    </div>
  );
}

function IOsHomeIndicator() {
  return (
    <div className="absolute bg-white h-[34px] left-0 top-[44px] w-[390px]" data-name="iOS/home-indicator">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] translate-x-[-50%] w-[134px]" data-name="Home Indicator" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[78px] pointer-events-auto sticky top-0 translate-x-[-50%] w-[390px]">
      <IOsTabBar />
      <IOsHomeIndicator />
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute h-[203px] left-0 top-0 w-[159px]">
      <div className="absolute h-[203px] left-0 top-0 w-[159px]" data-name="208582706-1-burgundycheck">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={img2085827061Burgundycheck} />
      </div>
    </div>
  );
}

function ProductTile3() {
  return (
    <div className="h-[203px] relative shrink-0 w-[159px]" data-name="Product tile 4">
      <Frame37 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[8px] items-start left-[15px] p-[10px] rounded-[6px] top-[125px] w-[359px]">
      <ProductTile3 />
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] min-w-full not-italic relative shrink-0 text-[14px] text-black tracking-[0.6px] w-[min-content]">Straight-leg? Great pick clean, easy, and timeless. Want me to pull a few in your size from your go-to brands?</p>
    </div>
  );
}

function ProductSaveForLater13() {
  return (
    <div className="absolute right-[127px] size-[44px] top-[267px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <rect fill="var(--fill-0, white)" fillOpacity="0.3" height="44" rx="22" width="44" />
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ProductSaveForLater14() {
  return (
    <div className="absolute right-[-349px] size-[44px] top-[267px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <rect fill="var(--fill-0, white)" fillOpacity="0.3" height="44" rx="22" width="44" />
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ProductSaveForLater15() {
  return (
    <div className="absolute right-[-111px] size-[44px] top-[267px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <rect fill="var(--fill-0, white)" fillOpacity="0.3" height="44" rx="22" width="44" />
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[349px]">
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469916} />
      </div>
      <ProductSaveForLater13 />
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469917} />
      </div>
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469919} />
      </div>
      <ProductSaveForLater14 />
      <ProductSaveForLater15 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[24px] items-start left-[15px] opacity-0 top-[628px] w-[358px]">
      <Frame33 />
    </div>
  );
}

function GeneralAsos1() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/asos">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/asos">
          <path d={svgPaths.p38a22c80} fill="var(--fill-0, #8D8D8D)" id="Combined Shape" />
        </g>
      </svg>
    </div>
  );
}

function GeneralBrowse1() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/browse">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/browse">
          <path d={svgPaths.p1e0e3980} fill="var(--fill-0, #2D2D2D)" id="web/icons/general/browse" />
        </g>
      </svg>
    </div>
  );
}

function GeneralBag1() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="general/bag">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/bag">
          <path clipRule="evenodd" d={svgPaths.pfa7b000} fill="var(--fill-0, #8D8D8D)" fillRule="evenodd" id="web/icons/general/bag" />
        </g>
      </svg>
    </div>
  );
}

function ProductSaveForLater16() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #8D8D8D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MyAccountMyAccount1() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="my-account/my-account">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="my-account/my-account">
          <path clipRule="evenodd" d={svgPaths.p4866a80} fill="var(--fill-0, #8D8D8D)" fillRule="evenodd" id="web/icons/my-account/my-account" />
        </g>
      </svg>
    </div>
  );
}

function IOsTabBar1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[44px] items-center justify-between left-0 px-[12px] py-0 top-0 w-[390px]" data-name="iOS/tab-bar">
      <div aria-hidden="true" className="absolute border-[#dddddd] border-[1px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-0 top-[-1px]" />
      <GeneralAsos1 />
      <GeneralBrowse1 />
      <GeneralBag1 />
      <ProductSaveForLater16 />
      <MyAccountMyAccount1 />
    </div>
  );
}

function IOsHomeIndicator1() {
  return (
    <div className="absolute bg-white h-[34px] left-0 top-[44px] w-[390px]" data-name="iOS/home-indicator">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] translate-x-[-50%] w-[134px]" data-name="Home Indicator" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[78px] pointer-events-auto sticky top-0 translate-x-[-50%] w-[390px]">
      <IOsTabBar1 />
      <IOsHomeIndicator1 />
    </div>
  );
}

function GeneralArrow1() {
  return (
    <div className="h-[43.476px] relative shrink-0 w-[44px]" data-name="general/arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/arrow">
          <path clipRule="evenodd" d={svgPaths.p31fa2100} fill="var(--fill-0, #2D2D2D)" fillRule="evenodd" id="web/icons/general/arrow-left" />
        </g>
      </svg>
    </div>
  );
}

function NavigationIosTitleBarIphone1() {
  return (
    <div className="relative shrink-0 w-full" data-name="navigation/ios/title-bar/iphone/">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-center pl-0 pr-[48px] py-0 relative w-full">
          <GeneralArrow1 />
          <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[22px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[16px] text-center tracking-[0.6px]">STYLIST</p>
        </div>
      </div>
    </div>
  );
}

function IOsTitleBar1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[44px] items-start left-0 top-[48.88px] w-[390px]" data-name="iOS/title-bar">
      <NavigationIosTitleBarIphone1 />
    </div>
  );
}

function StatusBarTime1() {
  return (
    <div className="absolute h-[21.84px] left-[20.8px] rounded-[24.96px] top-[14.56px] w-[56.16px]" data-name="_StatusBar-time">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] h-[20.8px] leading-[22px] left-0 not-italic text-[17px] text-black top-[1.04px] tracking-[-0.408px] w-[56.16px]">9:41</p>
    </div>
  );
}

function LeftSide1() {
  return (
    <div className="absolute contents left-[20.8px] top-[14.56px]" data-name="Left Side">
      <StatusBarTime1 />
    </div>
  );
}

function RightSide1() {
  return (
    <div className="absolute h-[13.52px] right-[19.34px] top-[19.76px] w-[80.497px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 14">
        <g id="Right Side">
          <g id="_StatusBar-battery">
            <path d={svgPaths.p3eecd340} id="Outline" opacity="0.35" stroke="var(--stroke-0, black)" strokeWidth="1.04" />
            <path d={svgPaths.p7c9edc0} fill="var(--fill-0, black)" id="Battery End" opacity="0.4" />
            <path d={svgPaths.p13798400} fill="var(--fill-0, black)" id="Fill" />
          </g>
          <path d={svgPaths.p254aff00} fill="var(--fill-0, black)" id="Wifi" />
          <g id="Icon / Mobile Signal">
            <path d={svgPaths.p3d81e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38471200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p58e4ff2} fill="var(--fill-0, black)" />
            <path d={svgPaths.p233acf00} fill="var(--fill-0, black)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IOsStatusBar1() {
  return (
    <div className="absolute bg-white h-[48.88px] left-0 overflow-clip top-0 w-[390px]" data-name="iOS/status-bar">
      <LeftSide1 />
      <RightSide1 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute bg-[#eeeeee] box-border content-stretch flex flex-col gap-[24px] items-start left-[205px] p-[10px] rounded-[6px] top-[420px]">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap text-right tracking-[0.6px] whitespace-pre">Yes, that would be great!</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative w-full">
          <p className="basis-0 font-['Futura_PT:Book',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px]">{`Here are few options that are available in your size & from the brands you love.`}</p>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_39_13898)" id="Frame">
          <path d="M4.66667 6.66667V14.6667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p11f53400} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_39_13898">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_39_13894)" id="Frame">
          <path d="M11.3333 9.33333V1.33333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3c86f700} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_39_13894">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame44() {
  return (
    <div className="box-border content-stretch flex gap-[16px] items-center justify-center p-[8px] relative shrink-0">
      <Frame />
      <Frame1 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame45 />
      <Frame44 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[16px] top-[484px] w-[358px]">
      <Frame42 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[44px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="Frame 3">
          <rect fill="var(--fill-0, #EEEEEE)" height="44" rx="22" width="44" />
          <path clipRule="evenodd" d={svgPaths.p2db1330} fill="var(--fill-0, #2D2D2D)" fillRule="evenodd" id="restart-icon" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center left-0 px-[15px] py-[11px] top-0">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] h-full justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] tracking-[0.4px] w-[120px]">
        <p className="leading-[22px]">Ask me anything...</p>
      </div>
    </div>
  );
}

function SearchBar() {
  return (
    <div className="basis-0 bg-[#eeeeee] grow h-[44px] min-h-px min-w-px relative rounded-[22px] shrink-0" data-name="Search Bar">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[44px] items-center justify-end pl-0 pr-[8px] py-[8px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Send() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="send">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="send">
          <rect fill="var(--fill-0, #EEEEEE)" height="44" rx="22" width="44" />
          <path d={svgPaths.p1dcf1280} fill="var(--fill-0, black)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function InputArea() {
  return (
    <div className="absolute bg-white bottom-[73px] box-border content-stretch flex gap-[10px] items-start left-0 p-[10px] w-[390px]" data-name="Input area">
      <Frame3 />
      <SearchBar />
      <Send />
    </div>
  );
}

function Component51AiChat() {
  return (
    <div className="absolute bg-white h-[844px] left-0 overflow-clip top-0 w-[390px]" data-name="5.1 AI Chat">
      <InputArea />
      <Frame18 />
      <Frame20 />
      <div className="absolute bottom-0 h-[844px] left-1/2 pointer-events-none">
        <Frame4 />
      </div>
      <IOsTitleBar1 />
      <IOsStatusBar1 />
      <Frame19 />
      <Frame43 />
    </div>
  );
}

export default function IOs() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="iOS">
      <IOsStatusBar />
      <IOsTitleBar />
      <SortAndFilterMobile />
      <Products />
      <div className="absolute bottom-0 h-[844px] left-1/2 pointer-events-none">
        <Frame2 />
      </div>
      <Component51AiChat />
    </div>
  );
}
import svgPaths from "./svg-nfmy3n9hug";
import imgRectangle3469955 from "figma:asset/ad8199e09552674ef7df99b3940f712ba4ddd250.png";
import imgRectangle3469956 from "figma:asset/72922691728e4b11f0f8b419717f88e33ad8a7e6.png";
import imgRectangle3469957 from "figma:asset/9ac46f0ad4ba671463500ff860cc46b64fb02d8f.png";
import imgRectangle3469958 from "figma:asset/5cd2d828c7175888c44ca1fbec677357d3873af4.png";
import imgRectangle3469959 from "figma:asset/2684cdeadf4ea3a8de2438ed41c11a59c1e941ab.png";
import imgRectangle3469960 from "figma:asset/944bce403c9ebe496f0fc633f851f51b68405306.png";
import imgRectangle3469961 from "figma:asset/0a58c59229ceaaa8aba48b40dd67cbf1d9eb5cf7.png";
import imgRectangle3469962 from "figma:asset/2fe733c968caf8414922a3615c0501abb0a32121.png";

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
    <div className="absolute h-[13.521px] right-[19.34px] top-[19.76px] w-[80.497px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 14">
        <g id="Right Side">
          <g id="_StatusBar-battery">
            <path d={svgPaths.p2e691780} id="Outline" opacity="0.35" stroke="var(--stroke-0, black)" strokeWidth="1.04" />
            <path d={svgPaths.p2aca880} fill="var(--fill-0, black)" id="Battery End" opacity="0.4" />
            <path d={svgPaths.pe053872} fill="var(--fill-0, black)" id="Fill" />
          </g>
          <path d={svgPaths.p3b174200} fill="var(--fill-0, black)" id="Wifi" />
          <g id="Icon / Mobile Signal">
            <path d={svgPaths.p21d7aa00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3d024f80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3118f100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p30214100} fill="var(--fill-0, black)" />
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
    <div className="absolute h-[43.476px] left-0 top-[calc(50%-0.26px)] translate-y-[-50%] w-[44px]" data-name="general/arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/arrow">
          <path clipRule="evenodd" d={svgPaths.p31fa2100} fill="var(--fill-0, #2D2D2D)" fillRule="evenodd" id="web/icons/general/arrow-left" />
        </g>
      </svg>
    </div>
  );
}

function DevicesCamera() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="devices/camera">
      <GeneralArrow />
    </div>
  );
}

function Frame23() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-black text-center tracking-[0.6px] uppercase">Jeans</p>
    </div>
  );
}

function DevicesCamera1() {
  return (
    <div className="h-[43.453px] relative shrink-0 w-[44px]" data-name="devices/camera">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="devices/camera">
          <path d={svgPaths.p2dbc1e00} fill="var(--fill-0, #2D2D2D)" id="web/icons/devices/camera" />
        </g>
      </svg>
    </div>
  );
}

function BiggerSearch() {
  return (
    <div className="basis-0 bg-[#eeeeee] grow h-[48px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Bigger Search">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[48px] items-center justify-center px-[8px] py-0 relative w-full">
          <DevicesCamera />
          <Frame23 />
          <DevicesCamera1 />
        </div>
      </div>
    </div>
  );
}

function ProductSaveForLater() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="product/save-for-later">
          <path d={svgPaths.p1760a680} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#eeeeee] content-stretch flex gap-[10.909px] items-center justify-center relative rounded-[32px] shrink-0">
      <ProductSaveForLater />
    </div>
  );
}

function IOs() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative shrink-0 w-[390px]" data-name="iOS">
      <BiggerSearch />
      <Frame25 />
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

function Frame() {
  return (
    <div className="absolute left-1/2 size-[23px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
        <g id="Frame">
          <path d={svgPaths.p127e6000} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M19.1667 1.91854V5.75187Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M19.1667 1.91854V5.75187" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
          </g>
          <g id="Vector_3">
            <path d="M21.0833 3.83333H17.25Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M21.0833 3.83333H17.25" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
          </g>
          <path d={svgPaths.p2d531400} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function MyAccountMyAccount1() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="my-account/my-account">
      <Frame />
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
      <MyAccountMyAccount />
      <MyAccountMyAccount1 />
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

function NavStylist() {
  return (
    <div className="h-[78px] pointer-events-auto sticky top-0 translate-x-[-50%] w-[390px]" data-name="Nav+Stylist">
      <IOsTabBar />
      <IOsHomeIndicator />
    </div>
  );
}

function Frame13() {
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

function Frame5() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame13 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater1 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame5 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469955} />
      </div>
      <IOsPlp />
    </div>
  );
}

function Frame14() {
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

function Frame6() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame14 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater2 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame6 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469956} />
      </div>
      <IOsPlp1 />
    </div>
  );
}

function Row() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame30 />
          <Frame29 />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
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

function Frame7() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame15 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater3 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame7 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469957} />
      </div>
      <IOsPlp2 />
    </div>
  );
}

function Frame16() {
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

function Frame8() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame16 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater4 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame8 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469958} />
      </div>
      <IOsPlp3 />
    </div>
  );
}

function Row1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame31 />
          <Frame32 />
        </div>
      </div>
    </div>
  );
}

function Frame17() {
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

function Frame9() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame17 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater5 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp4() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame9 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469959} />
      </div>
      <IOsPlp4 />
    </div>
  );
}

function Frame18() {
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

function Frame10() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame18 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater6 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp5() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame10 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469960} />
      </div>
      <IOsPlp5 />
    </div>
  );
}

function Row2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame33 />
          <Frame34 />
        </div>
      </div>
    </div>
  );
}

function Frame19() {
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

function Frame11() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame19 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater7 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp6() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame11 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469961} />
      </div>
      <IOsPlp6 />
    </div>
  );
}

function Frame20() {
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

function Frame12() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame20 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater8 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp7() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame12 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469962} />
      </div>
      <IOsPlp7 />
    </div>
  );
}

function Row3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame35 />
          <Frame36 />
        </div>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[16px] h-[601px] items-center overflow-x-clip overflow-y-auto px-0 py-[16px] relative shrink-0 w-full" data-name="Products">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-full">2,913 items found</p>
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center leading-[0] not-italic relative shrink-0 w-full">
      <div className="flex flex-col font-['Futura_PT:Heavy',sans-serif] justify-end min-w-full relative shrink-0 text-[28px] text-black tracking-[1.2px] w-[min-content]">
        <p className="leading-[36px]">Hi, Numi!</p>
      </div>
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end min-w-full relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.4px] w-[min-content]">
        <p className="leading-[22px]">What kind of look are you after today?</p>
      </div>
    </div>
  );
}

function SuggestionPrompts() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Find me an outfit for the weekend</p>
      </div>
    </div>
  );
}

function SuggestionPrompts1() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Help me find an outfit for a night out</p>
      </div>
    </div>
  );
}

function SuggestionPrompts2() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Pick me something minimal and clean</p>
      </div>
    </div>
  );
}

function SuggestionPrompts3() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Find me new styles I might like</p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0">
      <SuggestionPrompts />
      <SuggestionPrompts1 />
      <SuggestionPrompts2 />
      <SuggestionPrompts3 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[16px] top-[calc(50%+1px)] translate-y-[-50%] w-[358px]">
      <Frame21 />
      <Frame24 />
    </div>
  );
}

function Frame2() {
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

function Frame3() {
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
          <Frame3 />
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
          <path d={svgPaths.p187da120} fill="var(--fill-0, white)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function InputArea() {
  return (
    <div className="absolute bg-white bottom-px box-border content-stretch flex gap-[10px] items-start left-1/2 p-[10px] translate-x-[-50%] w-[390px]" data-name="Input area">
      <Frame2 />
      <SearchBar />
      <Send />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d="M18 6L6 18" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M6 6L18 18" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-[#dddddd] box-border content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[4px] shrink-0">
      <div className="flex flex-col font-['Futura_PT:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[10px] text-center text-nowrap tracking-[1.2px]">
        <p className="leading-[14px] whitespace-pre">BETA</p>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[28px] w-[358px]">
      <Frame1 />
      <div className="flex flex-col font-['Futura_PT:Heavy',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Stylist</p>
      </div>
      <Frame22 />
    </div>
  );
}

function Frame4() {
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

function Frame28() {
  return (
    <div className="relative rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] size-[30px]">
      <Frame4 />
    </div>
  );
}

function GeneralArrow1() {
  return (
    <div className="absolute h-[43.476px] left-0 top-[47px] w-[44px]" data-name="general/arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="general/arrow">
          <g id="web/icons/general/arrow-left"></g>
        </g>
      </svg>
    </div>
  );
}

function Component511Ai() {
  return (
    <div className="absolute bg-white h-[707px] left-[-1px] overflow-x-clip overflow-y-auto rounded-tl-[32px] rounded-tr-[32px] top-[59px] w-[390px]" data-name="5.1.1 AI">
      <Frame26 />
      <InputArea />
      <div className="absolute flex h-[5px] items-center justify-center left-1/2 top-[8.5px] translate-x-[-50%] w-[40px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-[#dddddd] h-[5px] rounded-[100px] w-[40px]" data-name="SheetIndicator" />
        </div>
      </div>
      <Frame27 />
      <div className="absolute h-0 left-[-1px] top-[65.5px] w-[390px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(238, 238, 238, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 390 1">
            <line id="Line 4" stroke="var(--stroke-0, #EEEEEE)" x2="390" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[129px] top-[16px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "30" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Frame28 />
        </div>
      </div>
      <GeneralArrow1 />
    </div>
  );
}

export default function IOs1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="iOS">
      <IOsStatusBar />
      <IOs />
      <SortAndFilterMobile />
      <div className="absolute bottom-0 h-[844px] left-1/2 pointer-events-none">
        <NavStylist />
      </div>
      <Products />
      <div className="absolute bg-[rgba(0,0,0,0.3)] h-[210px] left-0 top-0 w-[390px]" />
      <Component511Ai />
    </div>
  );
}
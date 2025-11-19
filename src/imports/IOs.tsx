import svgPaths from "./svg-6dwrm6ryhl";
import imgProductImage from "figma:asset/87347de720d70e9623f5d9b18dba076f0faee13c.png";
import imgProductImage1 from "figma:asset/16fcf763a46e018636ab3dfe24d743ca0e8af0a8.png";
import imgProductImage2 from "figma:asset/5d40c17488768404d2adfe48d691b6bbb4c8af14.png";
import imgProductImage3 from "figma:asset/56a95dcdd41f78f83a9868a5a4328a0eaee72164.png";
import imgRectangle3469895 from "figma:asset/011bd6f951a50c6cd0f2dbb8f4a3fc95162cb319.png";
import imgRectangle3469914 from "figma:asset/e903628735d643a81bf3deae4eee67764df6ce6d.png";
import imgRectangle3469915 from "figma:asset/1187c15055e148dd42f37d031eeac9e6f127b1ba.png";
import imgRectangle3469916 from "figma:asset/176d013a321c96d57868a47ca080c4aeb5055472.png";
import imgRectangle3469917 from "figma:asset/4d53dd8294ad8a92af9db42d69750f0c7c86613e.png";
import imgRectangle3469896 from "figma:asset/4b8849ecce2c6a550ae735a322c6b0ade418fa57.png";
import imgRectangle3469918 from "figma:asset/8af674a1bd03c903605fa26fd3c1c844291e23df.png";
import imgRectangle3469919 from "figma:asset/b745563b5656d59688e4651c01e9b14d232fc7c7.png";
import imgRectangle3469920 from "figma:asset/49d346d57193f0ad4faa33b2df47f79aaf379dab.png";
import imgRectangle3469897 from "figma:asset/4473fca6c2331d3f6cacc460c2602f2a62155b4c.png";
import imgRectangle3469921 from "figma:asset/77795ef59428030c8d6116e263be6c7e5a8082ef.png";
import imgRectangle3469922 from "figma:asset/e4c975a9e1757ff497925ea0bcee057cf26c8836.png";
import imgRectangle3469923 from "figma:asset/d95e1c8fa04cf2e40a27c291408f36dc6f74a1b2.png";
import imgProductImage4 from "figma:asset/62641e96a03ab14b2a7051919b58eeffabe32549.png";
import imgProductImage5 from "figma:asset/c32636e939212730fc1346b0f5e28ef16c08800f.png";
import imgProductImage6 from "figma:asset/a80b812a31c0a8dd9557758df4674a72838ca6c5.png";
import imgProductImage7 from "figma:asset/5f1f72783eeb882d516830333f022db7ab861bc1.png";
import imgRectangle3469924 from "figma:asset/a518d5b69612a1e17066534a35774bd251577280.png";
import imgRectangle3469925 from "figma:asset/12af9349143fa4ab6cee3366cad518f01fad6590.png";
import imgRectangle3469926 from "figma:asset/f5003fa9f5a143ccd614e7b837463068ff66d072.png";
import imgRectangle3469927 from "figma:asset/8b08bad5eafadff492d0c9c1e70fe346df1d39fa.png";

function StatusBarTime() {
  return (
    <div className="absolute h-[21.84px] left-[20.8px] rounded-[24.96px] top-[14.56px] w-[56.16px]" data-name="_StatusBar-time">
      <p className="absolute font-['Futura_PT:Heavy',sans-serif] h-[20.8px] leading-[22px] left-0 not-italic text-[17px] text-black top-[1.04px] tracking-[-0.408px] w-[56.16px]">9:41</p>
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

function Frame43() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-black text-center tracking-[0.6px] uppercase">ADIDAS</p>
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
          <Frame43 />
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

function Frame53() {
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
      <Frame53 />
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

function AspectRatioLock() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame27() {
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

function Frame13() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame27 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater1 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage1 />
      <Frame13 />
    </div>
  );
}

function AspectRatioLock1() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame28() {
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

function Frame14() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame28 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater2 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage3 />
      <Frame14 />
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
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame29() {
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

function Frame15() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame29 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater3 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage5 />
      <Frame15 />
    </div>
  );
}

function AspectRatioLock3() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame30() {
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

function Frame16() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame30 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater4 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage7 />
      <Frame16 />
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

function Frame1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Frame">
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

function Frame49() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[6px] items-center justify-center p-[6px] relative rounded-[8px] shrink-0 size-[24px]">
      <Frame1 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-0 py-[7.256px] relative shrink-0 w-full">
      <p className="basis-0 font-['Futura_PT:Heavy',sans-serif] grow leading-[21.767px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.7256px]">Adidas Is Having a Moment</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[7.256px] grow items-start justify-center min-h-px min-w-px relative shrink-0">
      <Frame32 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full">
      <Frame49 />
      <Frame41 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex gap-[7.256px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-col font-['Futura_PT:Book',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#525050] text-[14px] tracking-[0.5442px]">
        <p className="leading-[normal]">From street-classic Sambas to cosy track vibes here’s how everyone’s wearing Adidas right now.</p>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col h-[70.512px] items-start justify-center relative shrink-0 w-full">
      <Frame79 />
      <Frame44 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="basis-0 grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <div className="absolute h-[372px] left-0 top-0 w-[248px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469895} />
      </div>
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[4px] h-[100px] items-center justify-center relative shrink-0 w-full">
      <div className="basis-0 grow h-full min-h-px min-w-px mix-blend-darken relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469914} />
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469915} />
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px mix-blend-darken relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469916} />
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469917} />
        </div>
      </div>
    </div>
  );
}

function Frame78() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-center justify-center p-[8px] relative self-stretch shrink-0 w-[248px]">
      <div aria-hidden="true" className="absolute border border-[#eeeeee] border-solid inset-0 pointer-events-none" />
      <Frame73 />
      <Frame70 />
    </div>
  );
}

function Frame76() {
  return (
    <div className="basis-0 grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <div className="absolute h-[372px] left-0 top-0 w-[248px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469896} />
      </div>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[4px] h-[100px] items-center justify-center relative shrink-0 w-full">
      <div className="basis-0 grow h-full min-h-px min-w-px mix-blend-darken relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469918} />
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px mix-blend-darken relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469919} />
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-contain size-full" src={imgRectangle3469920} />
        </div>
      </div>
    </div>
  );
}

function Frame80() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-center justify-center p-[8px] relative self-stretch shrink-0 w-[248px]">
      <div aria-hidden="true" className="absolute border border-[#eeeeee] border-solid inset-0 pointer-events-none" />
      <Frame76 />
      <Frame71 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="h-[372px] overflow-clip relative shrink-0 w-full">
      <div className="absolute h-[372px] left-0 top-0 w-[248px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgRectangle3469897} />
        </div>
      </div>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex gap-[4px] h-[100px] items-center relative shrink-0 w-full">
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[90.45%] left-[11.4%] max-w-none top-[5.21%] w-[78.86%]" src={imgRectangle3469921} />
          </div>
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[78.66%] left-[25.55%] max-w-none top-[10.93%] w-[49.55%]" src={imgRectangle3469922} />
          </div>
        </div>
      </div>
      <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#f8f8f8] inset-0" />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[36.93%] left-[7.6%] max-w-none top-[32.57%] w-[82.5%]" src={imgRectangle3469923} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[4px] items-center justify-center p-[8px] relative shrink-0 w-[248px]">
      <div aria-hidden="true" className="absolute border border-[#eeeeee] border-solid inset-0 pointer-events-none" />
      <Frame77 />
      <Frame72 />
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[16px] items-start overflow-x-auto overflow-y-clip relative shrink-0 w-full">
      <Frame78 />
      <Frame80 />
      <Frame81 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_26800)" id="Frame">
          <path d={svgPaths.p32d43860} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.06964 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.06964 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97662 1.81436H8.16267Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97662 1.81436H8.16267" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p61d1380} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_26800">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame50() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame2 />
    </div>
  );
}

function SuggestionPrompts() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame50 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">Retro streetwear</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_26800)" id="Frame">
          <path d={svgPaths.p32d43860} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.06964 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.06964 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97662 1.81436H8.16267Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97662 1.81436H8.16267" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p61d1380} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_26800">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame51() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame4 />
    </div>
  );
}

function SuggestionPrompts1() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame51 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">Sport-luxe layers</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_26800)" id="Frame">
          <path d={svgPaths.p32d43860} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.06964 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.06964 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97662 1.81436H8.16267Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97662 1.81436H8.16267" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p61d1380} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_26800">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame52() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame5 />
    </div>
  );
}

function SuggestionPrompts2() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame52 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">Comfy but cool</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_27224)" id="Frame">
          <path d={svgPaths.p1b556800} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.07013 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.07013 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97711 1.81436H8.16315Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97711 1.81436H8.16315" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p2ca76600} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_27224">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame54() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame6 />
    </div>
  );
}

function SuggestionPrompts3() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame54 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">Neutral tones only</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_27224)" id="Frame">
          <path d={svgPaths.p1b556800} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.07013 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.07013 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97711 1.81436H8.16315Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97711 1.81436H8.16315" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p2ca76600} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_27224">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame55() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame7 />
    </div>
  );
}

function SuggestionPrompts4() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame55 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">{`Effortless & minimal`}</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 size-[10.884px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
        <g clipPath="url(#clip0_4_27224)" id="Frame">
          <path d={svgPaths.p1b556800} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2">
            <path d="M9.07013 0.909157V2.72311Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.07013 0.909157V2.72311" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <g id="Vector_3">
            <path d="M9.97711 1.81436H8.16315Z" fill="var(--fill-0, #D9D9D9)" />
            <path d="M9.97711 1.81436H8.16315" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.680233" />
          </g>
          <path d={svgPaths.p2ca76600} fill="var(--fill-0, black)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_4_27224">
            <rect fill="white" height="10.8837" width="10.8837" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame57() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.442px] items-center justify-center p-[5.442px] relative rounded-[36.279px] shrink-0 size-[21.767px]">
      <Frame8 />
    </div>
  );
}

function SuggestionPrompts5() {
  return (
    <div className="box-border content-stretch flex items-center px-[14.512px] py-[7.256px] relative rounded-[25.395px] shrink-0" data-name="Suggestion prompts">
      <div aria-hidden="true" className="absolute border-[#666666] border-[0.907px] border-solid inset-0 pointer-events-none rounded-[25.395px]" />
      <Frame57 />
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.7256px]">
        <p className="leading-[18.14px] whitespace-pre">Adidas x Denim</p>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-x-auto overflow-y-clip relative shrink-0 w-full">
      <SuggestionPrompts />
      <SuggestionPrompts1 />
      <SuggestionPrompts2 />
      <SuggestionPrompts3 />
      <SuggestionPrompts4 />
      <SuggestionPrompts5 />
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[358px]">
      <Frame42 />
      <Frame75 />
      <Frame59 />
    </div>
  );
}

function Carousel() {
  return (
    <div className="bg-[#f8f8f8] box-border content-stretch flex gap-[16px] items-center px-[16px] py-[24px] relative shrink-0 w-[390px]" data-name="Carousel">
      <Frame74 />
    </div>
  );
}

function AspectRatioLock4() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame31() {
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

function Frame17() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame31 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater5 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage9 />
      <Frame17 />
    </div>
  );
}

function AspectRatioLock5() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer5() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame33() {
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

function Frame18() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame33 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater6 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage11 />
      <Frame18 />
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
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame34() {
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

function Frame19() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame34 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater7 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage13 />
      <Frame19 />
    </div>
  );
}

function AspectRatioLock7() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer7() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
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

function Frame35() {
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

function Frame20() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame35 />
          <p className="-webkit-box font-['Futura_PT:Book',sans-serif] h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <ProductSaveForLater8 />
        </div>
      </div>
    </div>
  );
}

function IOsPlp7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="iOS/PLP">
      <ProductImage15 />
      <Frame20 />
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

function Products() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[16px] h-[601px] items-center overflow-x-clip overflow-y-auto px-0 py-[16px] relative shrink-0 w-full" data-name="Products">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] min-w-full not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-[min-content]">2,913 items found</p>
      <Row />
      <Row1 />
      <Carousel />
      <Row2 />
      <Row3 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute bg-[#eeeeee] box-border content-stretch flex flex-col gap-[24px] items-start left-[131px] p-[10px] rounded-[6px] top-0 w-[228px]">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black tracking-[0.6px] w-full">I’m looking for a midi dress for a night out with the girls</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative w-full">
          <p className="basis-0 font-['Futura_PT:Book',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px]">For a summer wedding, go for a dress that is elegant and light, with a touch of floral or pastel colours to match the season</p>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4_27216)" id="Frame">
          <path d="M4.66667 6.66667V14.6667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p11f53400} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_4_27216">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4_27212)" id="Frame">
          <path d="M11.3333 9.33333V1.33333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3c86f700} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_4_27212">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame63() {
  return (
    <div className="box-border content-stretch flex gap-[16px] items-center justify-center p-[8px] relative shrink-0">
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame56 />
      <Frame63 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-[84px] w-[358px]">
      <Frame45 />
    </div>
  );
}

function ProductSaveForLater9() {
  return (
    <div className="absolute right-[127px] size-[44px] top-[266px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <rect fill="var(--fill-0, white)" fillOpacity="0.3" height="44" rx="22" width="44" />
          <path d={svgPaths.p3717cf00} id="web/icons/product/save-for-later" stroke="var(--stroke-0, #2D2D2D)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame38() {
  return <div className="h-[204.375px] shrink-0 w-[350px]" />;
}

function Frame36() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[349px]">
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469924} />
      </div>
      <ProductSaveForLater9 />
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469925} />
      </div>
      <div className="bg-[#ed1919] h-[319px] opacity-50 shrink-0 w-[230px]" />
      <Frame38 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[24px] items-start left-0 overflow-clip top-[216px] w-[358px]">
      <Frame36 />
    </div>
  );
}

function SuggestionPrompts6() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Keep it chill but cute</p>
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 top-[551px] w-[359px]">
      {[...Array(3).keys()].map((_, i) => (
        <SuggestionPrompts6 key={i} />
      ))}
    </div>
  );
}

function Frame60() {
  return (
    <div className="h-[595px] overflow-clip relative shrink-0 w-full">
      <Frame24 />
      <Frame46 />
      <Frame25 />
      <Frame58 />
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-[#eeeeee] box-border content-stretch flex flex-col gap-[24px] items-start p-[10px] relative rounded-[6px] shrink-0 w-[228px]">
      <p className="font-['Futura_PT:Book',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black tracking-[0.6px] w-full">{`I’m looking for a summer dress for `}</p>
    </div>
  );
}

function Frame65() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative w-full">
          <p className="basis-0 font-['Futura_PT:Book',sans-serif] grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px]">For a summer wedding, go for a dress that is elegant and light, with a touch of floral or pastel colours to match the season</p>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4_27216)" id="Frame">
          <path d="M4.66667 6.66667V14.6667" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p11f53400} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_4_27216">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_4_27212)" id="Frame">
          <path d="M11.3333 9.33333V1.33333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3c86f700} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_4_27212">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame66() {
  return (
    <div className="box-border content-stretch flex gap-[16px] items-center justify-center p-[8px] relative shrink-0">
      <Frame11 />
      <Frame12 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame65 />
      <Frame66 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[358px]">
      <Frame47 />
    </div>
  );
}

function Frame39() {
  return <div className="h-[204.375px] shrink-0 w-[350px]" />;
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[349px]">
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469926} />
      </div>
      <div className="h-[319px] relative shrink-0 w-[230px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469927} />
      </div>
      <div className="bg-[#ed1919] h-[319px] opacity-50 shrink-0 w-[230px]" />
      <Frame39 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[358px]">
      <Frame37 />
    </div>
  );
}

function SuggestionPrompts7() {
  return (
    <div className="bg-black box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Keep it chill but cute</p>
      </div>
    </div>
  );
}

function SuggestionPrompts8() {
  return (
    <div className="bg-black box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">show me in black</p>
      </div>
    </div>
  );
}

function SuggestionPrompts9() {
  return (
    <div className="bg-black box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative rounded-[36px] shrink-0" data-name="Suggestion prompts">
      <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Date night outfit</p>
      </div>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <SuggestionPrompts7 />
      <SuggestionPrompts8 />
      <SuggestionPrompts9 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame48 />
      <Frame26 />
      <Frame67 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-end overflow-clip relative shrink-0 w-full">
      <Frame64 />
      <Frame68 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[-1px] top-[-240px] w-[359px]">
      <Frame60 />
      <Frame61 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[16px] top-[calc(50%+1px)] translate-y-[-50%] w-[358px]">
      <Frame62 />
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

function Frame21() {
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
          <Frame21 />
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
      <Frame3 />
      <SearchBar />
      <Send />
    </div>
  );
}

function Frame22() {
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

function Frame40() {
  return (
    <div className="bg-[#dddddd] box-border content-stretch flex gap-[8px] items-center justify-center p-[4px] relative rounded-[4px] shrink-0">
      <div className="flex flex-col font-['Futura_PT:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d2d2d] text-[10px] text-center text-nowrap tracking-[1.2px]">
        <p className="leading-[14px] whitespace-pre">BETA</p>
      </div>
    </div>
  );
}

function Frame83() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[15px] top-[27.5px] w-[358px]">
      <Frame22 />
      <div className="flex flex-col font-['Futura_PT:Demi',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.8px]">
        <p className="leading-[20px] whitespace-pre">Stylist</p>
      </div>
      <Frame40 />
    </div>
  );
}

function Frame23() {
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

function Frame82() {
  return (
    <div className="relative rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] size-[30px]">
      <Frame23 />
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
    <div className="absolute bg-white h-[707px] left-0 overflow-x-clip overflow-y-auto rounded-tl-[32px] rounded-tr-[32px] top-[58.88px] w-[390px]" data-name="5.1.1 AI">
      <Frame69 />
      <InputArea />
      <div className="absolute flex h-[5px] items-center justify-center left-[calc(50%-1px)] top-[8px] translate-x-[-50%] w-[40px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-[#dddddd] h-[5px] rounded-[100px] w-[40px]" data-name="SheetIndicator" />
        </div>
      </div>
      <Frame83 />
      <div className="absolute h-0 left-[-1px] top-[65.5px] w-[390px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(238, 238, 238, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 390 1">
            <line id="Line 4" stroke="var(--stroke-0, #EEEEEE)" x2="390" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[129px] top-[16px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "30" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Frame82 />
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
import svgPaths from "./svg-09r19nmwgu";
// Jeans images
import jeans1 from "../assets/jeans/Capture-2025-11-10-121023.png";
import jeans2 from "../assets/jeans/Capture-2025-11-10-121055.png";
import jeans3 from "../assets/jeans/Capture-2025-11-10-121138.png";
import jeans4 from "../assets/jeans/Capture-2025-11-10-121242.png";
import jeans5 from "../assets/jeans/Capture-2025-11-10-121343.png";
import jeans6 from "../assets/jeans/Capture-2025-11-10-121514.png";
import jeans7 from "../assets/jeans/Capture-2025-11-10-145911.png";
import jeans8 from "../assets/jeans/Capture-2025-11-10-184451.png";
import jeans9 from "../assets/jeans/Capture-2025-11-10-184518.png";
import jeans10 from "../assets/jeans/Capture-2025-11-10-184554.png";
import jeans11 from "../assets/jeans/Capture-2025-11-10-184640.png";
import jeans12 from "../assets/jeans/Capture-2025-11-10-184926.png";
import jeans13 from "../assets/jeans/Capture-2025-11-10-185230.png";
import jeans14 from "../assets/jeans/Capture-2025-11-13-133741.png";
import jeans15 from "../assets/jeans/Capture-2025-11-13-133928.png";
import jeans16 from "../assets/jeans/Capture-2025-11-13-134239.png";
import jeans17 from "../assets/jeans/Capture-2025-11-13-134436.png";
import jeans18 from "../assets/jeans/Capture-2025-11-14-093906.png";
import jeans19 from "../assets/jeans/Capture-2025-11-14-094346.png";
import jeans20 from "../assets/jeans/Capture-2025-11-14-095027.png";
import jeans21 from "../assets/jeans/Capture-2025-11-14-095311.png";
// Party images
import party1 from "../assets/party/Capture-2025-11-03-150753.png";
import party2 from "../assets/party/Capture-2025-11-03-151104.png";
import party3 from "../assets/party/Capture-2025-11-03-151201.png";
import party4 from "../assets/party/Capture-2025-11-03-151304.png";
import party5 from "../assets/party/Capture-2025-11-03-151335.png";
import party6 from "../assets/party/Capture-2025-11-03-151422.png";
import party7 from "../assets/party/Capture-2025-11-03-151558.png";
import svgPathsStylist from "./svg-0ljj0anxft";
import svgPathsBottomNav from "./svg-nfmy3n9hug";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

// Product images array - only jeans for PLP (20 products = 10 rows)
const productImages = [
  jeans1, jeans2, jeans3, jeans4, jeans5, jeans6, jeans7,
  jeans8, jeans9, jeans10, jeans11, jeans12, jeans13, jeans14,
  jeans15, jeans16, jeans17, jeans18, jeans19, jeans20
];

// Dynamic ProductCard component
function ProductCard({
  image,
  productId,
  price = "£28.05",
  description = "ASOS product descriptions are written here and if they get really long they truncate with three dots",
  heartedProducts,
  onToggleHeart
}: {
  image: string;
  productId: number;
  price?: string;
  description?: string;
  heartedProducts: Set<number>;
  onToggleHeart: (id: number) => void;
}) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      {/* Product Image */}
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={image} />
      </div>
      {/* Product Details */}
      <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full">
        <div className="relative shrink-0 w-full">
          <div className="size-full">
            <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
              {/* Price */}
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">
                  {price}
                </p>
              </div>
              {/* Description */}
              <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">
                {description}
              </p>
              {/* Heart Button */}
              <HeartButton productId={productId} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared HeartButton component with animation
function HeartButton({ productId, heartedProducts, onToggle }: { productId: number; heartedProducts: Set<number>; onToggle: (id: number) => void }) {
  const isHearted = heartedProducts.has(productId);
  
  return (
    <motion.button 
      onClick={() => onToggle(productId)}
      className="absolute right-0 size-[44px] top-[-14px] cursor-pointer"
      whileTap={{ scale: 0.85 }}
      data-name="product/save-for-later"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="product/save-for-later">
          <motion.path 
            d={svgPaths.p3717cf00} 
            id="web/icons/product/save-for-later" 
            stroke="#2D2D2D" 
            strokeWidth="2"
            fill={isHearted ? "#000000" : "none"}
            initial={false}
            animate={isHearted ? {
              scale: [1, 1.3, 1],
              rotate: [0, -12, 12, 0],
            } : {
              scale: 1,
              rotate: 0
            }}
            transition={{
              type: 'spring',
              damping: 10,
              stiffness: 400,
              mass: 0.5
            }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
        </g>
      </svg>
      {isHearted && (
        <>
          {/* Particle effects */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-1 h-1 bg-black rounded-full"
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1.5, 0],
                x: Math.cos((i * 60) * Math.PI / 180) * 20,
                y: Math.sin((i * 60) * Math.PI / 180) * 20,
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 0.6,
                ease: "easeOut"
              }}
            />
          ))}
        </>
      )}
    </motion.button>
  );
}

function StatusBarTime() {
  return (
    <div className="absolute h-[21.84px] left-[20.8px] rounded-[24.96px] top-[14.56px] w-[56.16px]" data-name="_StatusBar-time">
      <p className="absolute font-futura font-extrabold h-[20.8px] leading-[22px] left-0 not-italic text-[17px] text-black top-[1.04px] tracking-[-0.408px] w-[56.16px]">9:41</p>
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

function Frame17() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0">
      <p className="basis-0 font-futura font-extrabold grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-black text-center tracking-[0.6px] uppercase bg-transparent outline-none">
        Jeans
      </p>
    </div>
  );
}

function Frame17WithSearch({ searchQuery, onSearch }: { searchQuery: string; onSearch?: (query: string) => void }) {
  const [inputValue, setInputValue] = useState(searchQuery);
  
  const handleSubmit = () => {
    if (onSearch && inputValue.trim()) {
      onSearch(inputValue);
    }
  };

  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0">
      <input 
        type="text" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleSubmit();
            e.currentTarget.blur(); // Blur the input after submit
          }
        }}
        onBlur={handleSubmit}
        className="basis-0 font-futura font-extrabold grow leading-[18px] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-black text-center tracking-[0.6px] uppercase bg-transparent outline-none"
      />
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
          <Frame17 />
          <DevicesCamera1 />
        </div>
      </div>
    </div>
  );
}

function BiggerSearchWithQuery({ searchQuery, onSearch }: { searchQuery?: string; onSearch?: (query: string) => void }) {
  return (
    <div className="basis-0 bg-[#eeeeee] grow h-[48px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Bigger Search">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[48px] items-center justify-center px-[8px] py-0 relative w-full">
          <DevicesCamera />
          <Frame17WithSearch searchQuery={searchQuery || 'Jeans'} onSearch={onSearch} />
          <DevicesCamera1 />
        </div>
      </div>
    </div>
  );
}

function ProductSaveForLater({ heartedCount }: { heartedCount?: number }) {
  const [prevCount, setPrevCount] = useState(0);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (heartedCount && heartedCount > prevCount) {
      setShouldAnimate(true);
      const timer = setTimeout(() => setShouldAnimate(false), 600);
      setPrevCount(heartedCount);
      return () => clearTimeout(timer);
    }
    setPrevCount(heartedCount || 0);
  }, [heartedCount, prevCount]);

  const isFilled = (heartedCount || 0) > 0;

  return (
    <div className="relative shrink-0 size-[48px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="product/save-for-later">
          <motion.path 
            d={svgPaths.p1760a680} 
            id="web/icons/product/save-for-later" 
            stroke="#2D2D2D" 
            strokeWidth="1.6"
            fill={isFilled ? "#000000" : "none"}
            initial={false}
            animate={shouldAnimate ? {
              scale: [1, 1.3, 1],
              rotate: [0, -12, 12, 0],
            } : {
              scale: 1,
              rotate: 0
            }}
            transition={{
              type: 'spring',
              damping: 10,
              stiffness: 400,
              mass: 0.5
            }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
        </g>
      </svg>
      {shouldAnimate && (
        <>
          {/* Particle effects */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`particle-${i}-${heartedCount}`}
              className="absolute top-1/2 left-1/2 w-1 h-1 bg-black rounded-full"
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{
                scale: [0, 1.5, 0],
                x: Math.cos((i * 60) * Math.PI / 180) * 20,
                y: Math.sin((i * 60) * Math.PI / 180) * 20,
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 0.6,
                ease: "easeOut"
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}

function Frame18({ heartedCount }: { heartedCount?: number }) {
  return (
    <div className="bg-[#eeeeee] content-stretch flex gap-[10.909px] items-center justify-center relative rounded-[32px] shrink-0">
      <ProductSaveForLater heartedCount={heartedCount} />
    </div>
  );
}

function IOs() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative shrink-0 w-[390px]" data-name="iOS">
      <BiggerSearch />
      <Frame18 />
    </div>
  );
}

function IOsWithQuery({ searchQuery, onSearch, heartedCount }: { searchQuery?: string; onSearch?: (query: string) => void; heartedCount?: number }) {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] relative shrink-0 w-[390px]" data-name="iOS">
      <BiggerSearchWithQuery searchQuery={searchQuery} onSearch={onSearch} />
      <Frame18 heartedCount={heartedCount} />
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
          <p className="font-futura font-extrabold leading-[20px] mr-[-12px] not-italic relative shrink-0 text-[#666666] text-[14px] text-nowrap tracking-[0.8px] whitespace-pre">SORT</p>
          <GeneralDropdown />
        </div>
      </div>
    </div>
  );
}

function Filter() {
  return (
    <div className="basis-0 box-border content-stretch flex gap-[10px] grow items-center justify-center min-h-px min-w-px px-0 py-[16px] relative shrink-0" data-name="filter">
      <p className="font-futura font-extrabold leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-nowrap tracking-[0.8px] whitespace-pre">FILTER</p>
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
          <path d={svgPaths.p38a22c80} fill="#2D2D2D" id="Combined Shape" />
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
          <path d={svgPaths.p1e0e3980} fill="#2D2D2D" id="web/icons/general/browse" />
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
          <path clipRule="evenodd" d={svgPaths.pfa7b000} fill="#2D2D2D" fillRule="evenodd" id="web/icons/general/bag" />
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
          <path clipRule="evenodd" d={svgPaths.p4866a80} fill="#2D2D2D" fillRule="evenodd" id="web/icons/my-account/my-account" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[23px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
        <path d={svgPathsBottomNav.p127e6000} fill="#2D2D2D" />
        <g>
          <path d="M19.1667 1.91854V5.75187Z" fill="#D9D9D9" />
          <path d="M19.1667 1.91854V5.75187" stroke="#2D2D2D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
        </g>
        <g>
          <path d="M21.0833 3.83333H17.25Z" fill="#D9D9D9" />
          <path d="M21.0833 3.83333H17.25" stroke="#2D2D2D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
        </g>
        <path d={svgPathsBottomNav.p2d531400} fill="#2D2D2D" />
      </svg>
    </div>
  );
}

function MyAccountMyAccount1() {
  return (
    <div className="relative shrink-0 size-[44px] flex items-center justify-center" data-name="my-account/my-account">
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
    <div className="h-[78px] w-[390px]" data-name="Nav+Stylist">
      <IOsTabBar />
      <IOsHomeIndicator />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame1({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame9 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={1} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame1 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame20({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469955} />
      </div>
      <IOsPlp heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame2({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame10 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={2} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp1({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame2 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame19({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469956} />
      </div>
      <IOsPlp1 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Row() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame20 />
          <Frame19 />
        </div>
      </div>
    </div>
  );
}

function RowWithState({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame20 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
          <Frame19 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame3({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame11 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={3} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp2({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame3 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame21({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469957} />
      </div>
      <IOsPlp2 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame4({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame12 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={4} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp3({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame4 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame22({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469958} />
      </div>
      <IOsPlp3 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Row1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame21 />
          <Frame22 />
        </div>
      </div>
    </div>
  );
}

function Row1WithState({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame21 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
          <Frame22 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame6({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame14 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={6} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp5({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame6 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame24({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469960} />
      </div>
      <IOsPlp5 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame7({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame15 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={7} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp6({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame7 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame25({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469961} />
      </div>
      <IOsPlp6 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Row2WithState({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame24 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
          <Frame25 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame5({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame13 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={5} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp4({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame5 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame23({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469959} />
      </div>
      <IOsPlp4 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <p className="font-futura font-extrabold leading-[22px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.6px] w-[92px]">£28.05</p>
    </div>
  );
}

function Frame8({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[8px] py-0 relative w-full">
          <Frame16 />
          <p className="-webkit-box font-futura font-normal h-[40px] leading-[20px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#2d2d2d] text-[14px] tracking-[0.6px] w-full">{`ASOS product descriptions are written here and if they get really long they truncate with three dots `}</p>
          <HeartButton productId={8} heartedProducts={heartedProducts} onToggle={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

function IOsPlp7({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[72px] items-start relative shrink-0 w-full" data-name="iOS/PLP">
      <Frame8 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Frame26({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[192px]">
      <div className="h-[240px] relative shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle3469962} />
      </div>
      <IOsPlp7 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
    </div>
  );
}

function Row3WithState({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          <Frame23 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
          <Frame26 heartedProducts={heartedProducts} onToggleHeart={onToggleHeart} />
        </div>
      </div>
    </div>
  );
}

// Stylist Inline Component - simplified lazy-load trigger
function StylistInlineAnimated({ onTileClick, onLazyClick }: { onTileClick?: (fit: string, image: string) => void; onLazyClick?: () => void }) {
  const productImages = [
    { img: img2085827061Burgundycheck, label: 'Straight leg', fit: 'straight' },
    { img: img2085827061Burgundycheck1, label: 'Flair jeans', fit: 'flair' },
    { img: img2085827061Burgundycheck2, label: 'Barrel jeans', fit: 'barrel' },
  ];

  return (
    <div className="relative shrink-0 w-full overflow-hidden pb-[100px]">
      <div className="box-border content-stretch flex flex-col gap-[0px] items-start px-[2px] py-[16px] w-full">
        {/* Header with animated halo, sparkle icon badge, title, and trending pill */}
        <motion.button
          onClick={onLazyClick}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.4,
            delay: 0,
            ease: [0.4, 0.0, 0.2, 1]
          }}
          whileTap={{ scale: 0.98 }}
          className="content-stretch flex items-center px-[8px] pb-[8px] relative w-full cursor-pointer"
        >
          {/* Animated gradient halo (container with overflow) */}
          <div className="relative mr-[8px]">
            {/* Rotating gradient halo behind */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-[-6px] rounded-full opacity-60 blur-md"
              style={{
                background: 'conic-gradient(from 0deg, #FFD1CC, #FFE5E0, #D4F0E8, #FFE0F0, #FFD1CC)'
              }}
            />
            
            {/* White circular badge with sparkle */}
            <div className="relative bg-white rounded-full size-[32px] flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
              <div className="size-[18px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
                  <path d={svgPathsBottomNav.p127e6000} fill="#2D2D2D" />
                  <g>
                    <path d="M19.1667 1.91854V5.75187Z" fill="#D9D9D9" />
                    <path d="M19.1667 1.91854V5.75187" stroke="#2D2D2D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
                  </g>
                  <g>
                    <path d="M21.0833 3.83333H17.25Z" fill="#D9D9D9" />
                    <path d="M21.0833 3.83333H17.25" stroke="#2D2D2D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4375" />
                  </g>
                  <path d={svgPathsBottomNav.p2d531400} fill="#2D2D2D" />
                </svg>
              </div>
            </div>
          </div>

          <p className="font-futura font-extrabold leading-[24px] not-italic relative shrink-0 text-[#2d2d2d] text-[16px] tracking-[0.8px] flex-1">
            Your stylist's ready to help 👀
          </p>
          
          {/* Trending now pill - fades in after header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.25,
              delay: 0.1,
              ease: [0.4, 0.0, 0.2, 1]
            }}
            className="bg-[#f8f8f8] border border-[#e0e0e0] rounded-full px-[10px] py-[4px] ml-[8px] shrink-0"
          >
            <p className="font-futura font-extrabold text-[10px] text-[#2d2d2d] tracking-[0.8px] uppercase leading-[14px]">
              Tap to chat
            </p>
          </motion.div>
        </motion.button>

        {/* Paragraph */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.4,
            delay: 0.06,
            ease: [0.4, 0.0, 0.2, 1]
          }}
          className="box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] relative w-full"
        >
          <p className="font-futura font-normal leading-[normal] not-italic text-[14px] text-black tracking-[0.5442px]">
            Straight, flared or barrel — the fits everyone's backing this week. Clean lines, relaxed shapes, and that 'I didn't even try' finish. Pick one and pretend it was your idea.
          </p>
        </motion.div>

        {/* Image Carousel with enhanced card styling */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.4,
            delay: 0.12,
            ease: [0.4, 0.0, 0.2, 1]
          }}
          className="content-stretch flex gap-[16px] items-center overflow-x-auto px-[8px] py-[16px] relative w-full"
        >
          {productImages.map((product, index) => (
            <motion.button 
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: 0.18 + (index * 0.08),
                ease: [0.4, 0.0, 0.2, 1]
              }}
              whileTap={{ scale: 0.98 }}
              whileHover={{ 
                y: -4,
                transition: { duration: 0.2 }
              }}
              onClick={() => onTileClick && onTileClick(product.fit, product.img)}
              className="relative h-[356px] shrink-0 w-[280px] cursor-pointer transition-all"
            >
              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={product.img} />
              
              {/* Enhanced pill CTA with stronger shadow */}
              <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[44px] items-center justify-center left-[16px] p-[8px] rounded-[24px] top-[297px] w-[248px] shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
                <p className="basis-0 font-futura font-extrabold grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-black text-center tracking-[1.2px] uppercase">
                  {product.label}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// Dynamic ProductRow component - renders 2 products side by side
function ProductRow({
  startIndex,
  heartedProducts,
  onToggleHeart
}: {
  startIndex: number;
  heartedProducts: Set<number>;
  onToggleHeart: (id: number) => void;
}) {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-start justify-center px-[2px] py-0 relative w-full">
          {productImages[startIndex] && (
            <ProductCard
              image={productImages[startIndex]}
              productId={startIndex}
              heartedProducts={heartedProducts}
              onToggleHeart={onToggleHeart}
            />
          )}
          {productImages[startIndex + 1] && (
            <ProductCard
              image={productImages[startIndex + 1]}
              productId={startIndex + 1}
              heartedProducts={heartedProducts}
              onToggleHeart={onToggleHeart}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Products({ heartedProducts, onToggleHeart }: { heartedProducts: Set<number>; onToggleHeart: (id: number) => void }) {
  // Calculate number of rows needed (2 products per row)
  const numRows = Math.ceil(productImages.length / 2);

  return (
    <div className="box-border content-stretch flex flex-col gap-[16px] h-[601px] items-center overflow-x-clip overflow-y-auto px-0 py-[16px] relative shrink-0 w-full" data-name="Products">
      <p className="font-futura font-normal leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-full">
        {productImages.length} items found
      </p>

      {/* Dynamically render rows based on productImages array */}
      {Array.from({ length: numRows }).map((_, rowIndex) => (
        <ProductRow
          key={rowIndex}
          startIndex={rowIndex * 2}
          heartedProducts={heartedProducts}
          onToggleHeart={onToggleHeart}
        />
      ))}

      <StylistInlineAnimated />
    </div>
  );
}

export default function IOs1() {
  const [showSortFilter, setShowSortFilter] = useState(true);
  const lastScrollY = useRef(0);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!productsRef.current) return;
      
      const currentScrollY = productsRef.current.scrollTop;
      
      // Show when scrolling up, hide when scrolling down
      if (currentScrollY > lastScrollY.current && currentScrollY > 10) {
        setShowSortFilter(false);
      } else if (currentScrollY < lastScrollY.current) {
        setShowSortFilter(true);
      }
      
      // Show at the very top
      if (currentScrollY < 10) {
        setShowSortFilter(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    const productsElement = productsRef.current;
    if (productsElement) {
      productsElement.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (productsElement) {
        productsElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="iOS">
      <IOsStatusBar />
      <IOs />
      <div 
        style={{
          transform: showSortFilter ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease-out',
        }}
        className="w-full"
      >
        <SortAndFilterMobile />
      </div>
      <div
        ref={productsRef}
        className="box-border content-stretch flex flex-col gap-[16px] items-center overflow-x-clip overflow-y-auto px-0 py-[16px] relative shrink-0 w-full flex-1"
        data-name="Products"
      >
        <p className="font-futura font-normal leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-full">
          {productImages.length} items found
        </p>

        {/* Dynamically render rows based on productImages array */}
        {Array.from({ length: Math.ceil(productImages.length / 2) }).map((_, rowIndex) => (
          <ProductRow
            key={rowIndex}
            startIndex={rowIndex * 2}
            heartedProducts={new Set()}
            onToggleHeart={() => {}}
          />
        ))}

        <StylistInlineAnimated />
      </div>
      <div className="absolute bottom-0 left-0 w-full">
        <NavStylist />
      </div>
    </div>
  );
}

export function IOs1WithProps({ searchQuery, onSearch, onStylistTileClick, heartedProducts: externalHeartedProducts, onToggleHeart: externalOnToggleHeart, onLazyLoadTrigger }: { 
  searchQuery?: string; 
  onSearch?: (query: string) => void; 
  onStylistTileClick?: (fit: string, image: string) => void;
  heartedProducts?: Set<number>;
  onToggleHeart?: (id: number) => void;
  onLazyLoadTrigger?: () => void;
}) {
  // Prototype variables
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showSortFilter, setShowSortFilter] = useState(true);
  
  // Use external hearted products state if provided, otherwise use internal state
  const [internalHeartedProducts, setInternalHeartedProducts] = useState<Set<number>>(new Set());
  const heartedProducts = externalHeartedProducts || internalHeartedProducts;
  const [showStylistSection, setShowStylistSection] = useState(false);
  const lastScrollY = useRef(0);
  const productsRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const reappearTimeout = useRef<NodeJS.Timeout | null>(null);
  const lazyTriggeredRef = useRef(false);

  const handleToggleHeart = (productId: number) => {
    if (externalOnToggleHeart) {
      externalOnToggleHeart(productId);
    } else {
      setInternalHeartedProducts(prev => {
        const newSet = new Set(prev);
        if (newSet.has(productId)) {
          newSet.delete(productId);
        } else {
          newSet.add(productId);
        }
        return newSet;
      });
    }
  };

  const handleStylistLazyClick = () => {
    if (onLazyLoadTrigger) {
      onLazyLoadTrigger();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!productsRef.current) return;
      
      const currentScrollY = productsRef.current.scrollTop;
      const scrollHeight = productsRef.current.scrollHeight;
      const clientHeight = productsRef.current.clientHeight;
      setScrollY(currentScrollY);
      
      // Check if user has scrolled to the very bottom (100%)
      const scrollBottom = currentScrollY + clientHeight;
      const isAtBottom = scrollBottom >= scrollHeight - 5; // 5px threshold for precision
      if (isAtBottom && !lazyTriggeredRef.current) {
        lazyTriggeredRef.current = true;
        setShowStylistSection(true);
        // Trigger the bottom sheet to open in peek mode
        if (onLazyLoadTrigger) {
          onLazyLoadTrigger();
        }
      }
      
      // Detect scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 10) {
        setScrollDirection('down');
        setShowSortFilter(false);
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection('up');
      }
      
      // Set isScrolling to true
      setIsScrolling(true);
      
      // Clear existing timeouts
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      if (reappearTimeout.current) {
        clearTimeout(reappearTimeout.current);
      }
      
      // After 300ms of no scroll activity, set isScrolling to false
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
        
        // Add 40ms delay before reappearing
        reappearTimeout.current = setTimeout(() => {
          if (scrollDirection === 'up' || currentScrollY < 10) {
            setShowSortFilter(true);
          }
        }, 40);
      }, 300);
      
      // Show at the very top
      if (currentScrollY < 10) {
        setShowSortFilter(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    const productsElement = productsRef.current;
    if (productsElement) {
      productsElement.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (productsElement) {
        productsElement.removeEventListener('scroll', handleScroll);
      }
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      if (reappearTimeout.current) {
        clearTimeout(reappearTimeout.current);
      }
    };
  }, [scrollDirection]);

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full overflow-hidden" data-name="iOS">
      <IOsStatusBar />
      <IOsWithQuery searchQuery={searchQuery} onSearch={onSearch} heartedCount={heartedProducts.size} />
      <div 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
        className="w-full"
      >
        <SortAndFilterMobile />
      </div>
      <div
        ref={productsRef}
        className="box-border content-stretch flex flex-col gap-[16px] items-center overflow-x-clip overflow-y-auto px-[0px] py-[16px] relative shrink-0 w-full flex-1"
        data-name="Products"
      >
        <p className="font-futura font-normal leading-[20px] not-italic relative shrink-0 text-[#666666] text-[14px] text-center tracking-[0.6px] w-full">
          {productImages.length} items found
        </p>

        {/* Dynamically render rows based on productImages array */}
        {Array.from({ length: Math.ceil(productImages.length / 2) }).map((_, rowIndex) => (
          <ProductRow
            key={rowIndex}
            startIndex={rowIndex * 2}
            heartedProducts={heartedProducts}
            onToggleHeart={handleToggleHeart}
          />
        ))}

        {showStylistSection && (
          <motion.button
            onClick={handleStylistLazyClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.4,
              ease: [0.4, 0.0, 0.2, 1]
            }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center py-[32px] cursor-pointer mb-[100px]"
          >
            <div className="flex flex-col items-center gap-[12px]">
              <div className="flex gap-[8px]">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut"
                    }}
                    className="w-[8px] h-[8px] bg-[#666] rounded-full"
                  />
                ))}
              </div>
              <p className="font-futura font-normal text-[14px] text-[#666] tracking-[0.5px]">
                Loading more...
              </p>
            </div>
          </motion.button>
        )}
      </div>
      <div className="absolute bottom-0 left-0 w-full">
        <NavStylist />
      </div>
    </div>
  );
}
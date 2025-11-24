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
// Hero image
import heroImage from "../assets/Hero/Capture-2025-11-13-133928.png";
// VTO hero looks - for auto-rotation
import look1 from "../assets/VTO/Capture-2025-11-13-133928 4.png";
import look2 from "../assets/VTO/Capture-2025-11-13-133928 5.png";
import look3 from "../assets/VTO/Capture-2025-11-13-133928 6.png";
import look4 from "../assets/VTO/Capture-2025-11-13-133928 7.png";
import look5 from "../assets/VTO/Capture-2025-11-13-133928 9.png";
import look6 from "../assets/VTO/Capture-2025-11-13-133928 10.png";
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
import React, { useState, useEffect, useRef, CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";

// Product images array - only jeans for PLP (36 products = 18 rows for testing scroll)
const productImages = [
  jeans1, jeans2, jeans3, jeans4, jeans5, jeans6, jeans7,
  jeans8, jeans9, jeans10, jeans11, jeans12, jeans13, jeans14,
  jeans15, jeans16, jeans17, jeans18, jeans19, jeans20,
  // Duplicated for more scroll content
  jeans1, jeans2, jeans3, jeans4, jeans5, jeans6, jeans7,
  jeans8, jeans9, jeans10, jeans11, jeans12, jeans13, jeans14,
  jeans15, jeans16
];

// Realistic product descriptions for jeans
const productDescriptions = [
  "ASOS DESIGN baggy jeans in vintage mid wash blue",
  "Topshop straight leg jeans in black wash",
  "Pull&Bear wide leg jeans in dark blue denim",
  "New Look high waist mom jeans in light blue",
  "ASOS DESIGN slim fit jeans with rips in mid wash",
  "Stradivarius flare jeans in ecru with contrast stitching",
  "Bershka cargo jeans with pockets in washed black",
  "Monki Kimomo high waist straight leg jeans in blue",
  "Weekday Row organic cotton straight jeans blue",
  "COLLUSION x014 dad jeans in vintage mid wash",
  "Levi's 501 original fit jeans in light indigo flat finish",
  "Dr Denim Nora high rise straight leg jeans in retro sky blue",
  "Noisy May Petite mom jeans with stretch in light blue",
  "Missguided high waist wide leg jeans in blue",
  "Urban Bliss ripped mom jeans in vintage wash",
  "Pieces high waisted tapered jeans in mid blue wash",
  "River Island Molly mid rise jeans in dark auth blue",
  "Mango straight leg jeans with organic cotton in black",
  "JDY high waist wide leg jeans in light blue",
  "Vero Moda straight leg jeans in medium blue denim"
];

// Realistic price variations
const productPrices = [
  "£32.00", "£28.00", "£35.00", "£25.00", "£38.00",
  "£30.00", "£42.00", "£36.00", "£29.00", "£33.00",
  "£45.00", "£40.00", "£27.00", "£31.00", "£34.00",
  "£26.00", "£39.00", "£35.00", "£28.00", "£30.00"
];

// Rotating CTA text for input pills
const ctaLines = [
  "Pick my date-night outfit…",
  "Sort my going-out look…",
  "Find me something effortlessly good…",
  "Fix my jeans crisis…",
  "Give me today's main-character fit…"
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
    <div
      className="box-border content-stretch flex gap-[8px] items-center justify-center px-[8px] py-[16px] relative w-full"
      style={{ backgroundColor: '#ffffff' }}
      data-name="search-bar"
    >
      {/* Search Bar with back arrow */}
      <div
        className="basis-0 box-border content-stretch flex gap-[8px] grow h-[44px] items-center min-h-px min-w-px p-[4px] relative rounded-[24px] shrink-0"
        style={{ backgroundColor: '#eeeeee' }}
        data-name="Search Bar"
      >
        {/* Back Arrow */}
        <div className="flex items-center justify-center shrink-0" style={{ width: '36px', height: '36px', marginLeft: '8px' }}>
          <svg width="17" height="14" viewBox="0 0 17 14" fill="none">
            <path d="M16 7H1M1 7L7 1M1 7L7 13" stroke="#2D2D2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Search Text */}
        <div className="flex-1 flex items-center">
          <input
            type="text"
            value={searchQuery || 'Jeans'}
            onChange={(e) => {}}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && onSearch) {
                onSearch(e.currentTarget.value);
                e.currentTarget.blur();
              }
            }}
            className="w-full bg-transparent outline-none"
            style={{
              fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '22px',
              letterSpacing: '0.4px',
              color: '#666666'
            }}
          />
        </div>
      </div>

      {/* AI Sparkle Button - 44px circle */}
      <div
        className="content-stretch flex items-center justify-center relative shrink-0 cursor-pointer"
        style={{
          backgroundColor: '#eeeeee',
          borderRadius: '50%',
          width: '44px',
          height: '44px'
        }}
        data-name="AI Button"
      >
        {/* Sparkle icon - main star with smaller stars */}
        <svg width="24" height="24" viewBox="0 0 16 16" fill="none">
          {/* Main 4-pointed star */}
          <path d="M8 2L8.89443 6.10557L13 7L8.89443 7.89443L8 12L7.10557 7.89443L3 7L7.10557 6.10557L8 2Z" fill="#6F5CFF"/>
          {/* Top right small star */}
          <path d="M12 1L12.4472 2.55279L14 3L12.4472 3.44721L12 5L11.5528 3.44721L10 3L11.5528 2.55279L12 1Z" fill="#6F5CFF"/>
          {/* Bottom right small star */}
          <path d="M13 10L13.4472 11.5528L15 12L13.4472 12.4472L13 14L12.5528 12.4472L11 12L12.5528 11.5528L13 10Z" fill="#6F5CFF"/>
        </svg>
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
    <div className="box-border content-stretch flex items-center justify-center relative shrink-0 w-[390px]" data-name="iOS">
      <BiggerSearchWithQuery searchQuery={searchQuery} onSearch={onSearch} />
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
          <path d={svgPaths.p38a22c80} fill="#8D8D8D" id="Combined Shape" />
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
          <path clipRule="evenodd" d={svgPaths.pfa7b000} fill="#8D8D8D" fillRule="evenodd" id="web/icons/general/bag" />
        </g>
      </svg>
    </div>
  );
}

function TabBarHeart() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="product/save-for-later">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <path
          d={svgPaths.p3717cf00}
          stroke="#8D8D8D"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  );
}

function MyAccountMyAccount() {
  return (
    <div className="relative shrink-0 size-[44px]" data-name="my-account/my-account">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="my-account/my-account">
          <path clipRule="evenodd" d={svgPaths.p4866a80} fill="#8D8D8D" fillRule="evenodd" id="web/icons/my-account/my-account" />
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
    <div className="absolute bg-white box-border content-stretch flex h-[44px] items-center justify-between left-0 px-[12px] py-0 top-0 w-[390px]" style={{ zIndex: 50 }} data-name="iOS/tab-bar">
      <div aria-hidden="true" className="absolute border-[#dddddd] border-[1px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-0 top-[-1px]" />
      <GeneralAsos />
      <GeneralBrowse />
      <GeneralBag />
      <TabBarHeart />
      <MyAccountMyAccount />
    </div>
  );
}

function IOsHomeIndicator() {
  return (
    <div className="absolute bg-white h-[34px] left-0 top-[44px] w-[390px]" style={{ zIndex: 50 }} data-name="iOS/home-indicator">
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

// ============================================
// AI THINKING SEQUENCE COMPONENTS
// ============================================

// Array of thinking lines for the fake AI
const THINKING_LINES = [
  "Hold on… fixing your denim crisis.",
  "One sec — rescuing you from bad jeans.",
  "Scrolling past the mistakes so you don't have to."
];

// Inline styles for the thinking bubble
const thinkingBubbleStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "10px 16px",
  borderTopLeftRadius: "16px",
  borderTopRightRadius: "16px",
  borderBottomRightRadius: "0px",
  borderBottomLeftRadius: "16px",
  backgroundColor: "#000000",
  color: "#FFFFFF",
  fontSize: "13px",
  fontWeight: 400,
  boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
  fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
  letterSpacing: "0.3px"
};

// ThinkingSequence Component - Shows typewriter effect for AI thinking with delete
function ThinkingSequence({
  lines,
  onComplete
}: {
  lines: string[];
  onComplete: () => void;
}) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // All lines complete
    if (currentLineIndex >= lines.length) {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 400);
      return () => clearTimeout(completeTimer);
    }

    const currentLine = lines[currentLineIndex];

    // State 1: Typing characters
    if (!isDeleting && displayedText.length < currentLine.length) {
      const typingTimer = setTimeout(() => {
        setDisplayedText(currentLine.slice(0, displayedText.length + 1));
      }, 50); // 50ms per character
      return () => clearTimeout(typingTimer);
    }

    // State 2: Typing complete, hold before deleting
    if (!isDeleting && displayedText.length === currentLine.length) {
      const holdTimer = setTimeout(() => {
        setIsDeleting(true);
      }, 500); // Hold for 500ms after typing
      return () => clearTimeout(holdTimer);
    }

    // State 3: Deleting characters
    if (isDeleting && displayedText.length > 0) {
      const deleteTimer = setTimeout(() => {
        setDisplayedText(displayedText.slice(0, -1));
      }, 30); // 30ms per character (faster delete)
      return () => clearTimeout(deleteTimer);
    }

    // State 4: Deleted, move to next line
    if (isDeleting && displayedText.length === 0) {
      const nextLineTimer = setTimeout(() => {
        setCurrentLineIndex(currentLineIndex + 1);
        setIsDeleting(false);
      }, 200); // Brief pause before next line
      return () => clearTimeout(nextLineTimer);
    }

  }, [currentLineIndex, displayedText, isDeleting, lines, onComplete]);

  if (currentLineIndex >= lines.length) {
    return null;
  }

  const showCursor = displayedText.length > 0;

  return (
    <div style={thinkingBubbleStyle}>
      {displayedText}
      {showCursor && (
        <span style={{
          opacity: 0.7,
          marginLeft: '2px'
        }}>|</span>
      )}
    </div>
  );
}

// DenimEraEntry Component - Manages the thinking -> hero transition
function DenimEraEntry({
  onTileClick,
  onLazyClick,
  onThinkingStart,
  onThinkingComplete,
  showInputBar = true
}: {
  onTileClick?: (fit: string, image: string) => void;
  onLazyClick?: () => void;
  onThinkingStart?: () => void;
  onThinkingComplete?: () => void;
  showInputBar?: boolean;
}) {
  const [phase, setPhase] = useState<"thinking" | "ready">("thinking");

  // Notify parent when thinking starts
  useEffect(() => {
    if (phase === "thinking" && onThinkingStart) {
      onThinkingStart();
    } else if (phase === "ready" && onThinkingComplete) {
      onThinkingComplete();
    }
  }, [phase, onThinkingStart, onThinkingComplete]);

  return (
    <>
      {/* Floating thinking bubble - positioned above tab bar */}
      <AnimatePresence>
        {phase === "thinking" && (
          <>
            {/* NEW: Fake loading bar */}
            <div
              style={{
                position: 'fixed',
                bottom: '180px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '200px',
                zIndex: 101
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                style={{
                  width: '100%',
                  height: '4px',
                  backgroundColor: '#EEEEEE',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}
              >
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{
                    duration: 13,
                    ease: 'linear'
                  }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #2D2D2D 0%, #666666 100%)',
                    borderRadius: '2px'
                  }}
                />
              </motion.div>
            </div>

            <div
              style={{
                position: 'fixed',
                bottom: '100px',
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                zIndex: 101
              }}
            >
              <motion.div
                key="thinking-toast"
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                style={{
                  transformOrigin: 'center'
                }}
              >
                <ThinkingSequence
                  lines={THINKING_LINES}
                  onComplete={() => setPhase("ready")}
                />
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Hero content - shows after thinking completes */}
      {phase === "ready" && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.4, 0.0, 0.2, 1]
          }}
          onAnimationStart={() => {
            // Scroll to inline stylist section when it appears
            setTimeout(() => {
              const element = document.querySelector('[data-stylist-hero]');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 150);
          }}
          data-stylist-hero
        >
          <StylistInlineAnimated
            onTileClick={onTileClick}
            onLazyClick={onLazyClick}
            showInputBar={showInputBar}
          />
        </motion.div>
      )}
    </>
  );
}

// ============================================
// END AI THINKING SEQUENCE COMPONENTS
// ============================================

// NEW: Docked Input Pill Component - floats above bottom nav
function DockedInputPill({ onLazyClick }: { onLazyClick?: () => void }) {
  const [ctaIndex, setCtaIndex] = useState(0);
  const [isFirstRender, setIsFirstRender] = useState(true);

  useEffect(() => {
    // Mark first render complete after mount
    setIsFirstRender(false);

    const intervalId = window.setInterval(() => {
      setCtaIndex(prev => (prev + 1) % ctaLines.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0.0, 0.2, 1]
      }}
      style={{
        position: 'fixed',
        left: '9px',
        right: '9px',
        bottom: '100px', // 78px nav + 22px spacing
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none' // Allows scroll to pass through
      }}
    >
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (onLazyClick) {
            onLazyClick();
          }
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#000000',
          borderRadius: '64px',
          paddingLeft: '24px',
          paddingRight: '8px',
          paddingTop: '8px',
          paddingBottom: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
          cursor: 'pointer',
          pointerEvents: 'auto', // CTA itself is tappable
          width: '100%',
          maxWidth: '372px' // 390px - 18px (9px per side)
        }}
      >
        {/* Rotating CTA text */}
        <div style={{
          flex: '1 1 auto',
          minWidth: 0,
          position: 'relative',
          height: '22px'
        }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={ctaIndex}
              initial={{ opacity: isFirstRender ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
                fontWeight: 400,
                fontSize: '16px',
                letterSpacing: '0.4px',
                lineHeight: '22px',
                color: '#999999',
                cursor: 'pointer',
                pointerEvents: 'none',
                position: 'absolute',
                width: '100%',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              {ctaLines[ctaIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            background: 'linear-gradient(254deg, #FFC9C6 -19.2%, #FFE3C6 49.04%, #B2A8FF 111.02%)',
            borderRadius: '32px',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            pointerEvents: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D2D2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
            <path d="m5 12 7-7 7 7"/>
            <path d="M12 19V5"/>
          </svg>
        </div>
      </motion.div>
      <style>{`
        input::placeholder {
          color: #999999 !important;
          opacity: 1 !important;
        }
      `}</style>
    </motion.div>
  );
}

// Stylist Inline Component - "Denim era activated" design
function StylistInlineAnimated({ onTileClick, onLazyClick, showInputBar = true }: { onTileClick?: (fit: string, image: string) => void; onLazyClick?: () => void; showInputBar?: boolean }) {
  const chips = [
    'Going out (again?)',
    'Chill day… sure',
    'Straight heat',
    'Topshop fix',
    'Baggy cute',
    'Date night panic',
    'ASOS DESIGN fav',
    'Wide-leg win',
    'Pull&Bear vibe',
    'Comfy but fit',
    'Work-ish (good luck)',
    'Snatched pls',
    'Weekend chaos',
    'New Look pick',
    'Good denim only'
  ];

  // NEW: auto-rotate hero looks
  const looks = [look1, look2, look3, look4, look5, look6];
  const [currentLookIndex, setCurrentLookIndex] = useState(0);

  // NEW: auto-rotation timer (0.5 seconds per look, runs continuously)
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentLookIndex(prev => (prev + 1) % looks.length);
    }, 500); // 0.5 seconds per look

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: [0.4, 0.0, 0.2, 1]
      }}
      className="relative shrink-0 w-full"
      style={{
        paddingTop: '40px',
        paddingBottom: '40px',
        paddingLeft: '16px',
        paddingRight: '16px',
        marginBottom: '40px'
      }}
    >
      <div className="flex flex-col gap-[8px] items-center w-full">
        {/* Title - bounce animation */}
        <motion.h2
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.35,
            delay: 0,
            ease: [0.34, 1.56, 0.64, 1]
          }}
          style={{
            fontFamily: '"Futura PT", sans-serif',
            fontWeight: 800,
            fontSize: '24px',
            color: '#000000',
            letterSpacing: '0.8px',
            textAlign: 'center'
          }}
        >
          Your thumb is tired.
        </motion.h2>

        {/* Subtitle - bounce animation */}
        <motion.p
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.35,
            delay: 0.15,
            ease: [0.34, 1.56, 0.64, 1]
          }}
          style={{
            fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
            fontWeight: 400,
            fontSize: '14px',
            color: '#666666',
            letterSpacing: '0.4px',
            lineHeight: '20px',
            textAlign: 'center'
          }}
        >
          The Stylist isn't.
        </motion.p>

        {/* Animated gradient background - edge to edge with fade to white */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: 1,
            scale: 1,
            backgroundPosition: ['0% 0%', '50% 100%', '100% 50%', '50% 0%', '0% 50%', '0% 0%']
          }}
          transition={{
            opacity: { duration: 0.35, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] },
            scale: { duration: 0.35, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] },
            backgroundPosition: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          className="relative w-full overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #FFE5E0 0%, #FFF5F0 25%, #FFFFFF 50%, #FFE0F0 75%, #FFE5E0 100%)',
            backgroundSize: '400% 400%',
            minHeight: '300px',
            marginLeft: '-16px',
            marginRight: '-16px',
            width: 'calc(100% + 32px)'
          }}
        >
          {/* Hero image centered on gradient - NEW: auto-rotating looks */}
          <div
            style={{
              width: '280px',
              height: '400px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 10
            }}
          >
            <img
              src={looks[currentLookIndex]}
              alt="Denim stylist"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
                display: 'block'
              }}
            />
          </div>
          {/* Top fade overlay - white to transparent */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '60px',
              background: 'linear-gradient(to bottom, #FFFFFF 0%, transparent 100%)',
              pointerEvents: 'none'
            }}
          />
          {/* Bottom fade overlay - transparent to white */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '60px',
              background: 'linear-gradient(to top, #FFFFFF 0%, transparent 100%)',
              pointerEvents: 'none'
            }}
          />
        </motion.div>


        {/* Chips - bounce in then scroll */}
        <div
          style={{
            width: '100%',
            overflow: 'hidden',
            marginLeft: '-16px',
            marginRight: '-16px',
            width: 'calc(100% + 32px)'
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              x: [0, '-50%']
            }}
            transition={{
              opacity: { duration: 0.3, delay: 0.7 },
              x: {
                duration: 180,
                repeat: Infinity,
                ease: 'linear',
                repeatType: 'loop',
                delay: 2.5
              }
            }}
            style={{
              display: 'flex',
              gap: '8px',
              paddingLeft: '16px',
              paddingRight: '16px',
              width: 'max-content'
            }}
          >
            {[...chips, ...chips, ...chips, ...chips].map((chip, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.35,
                  delay: 0.7 + index * 0.04,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                whileTap={{ scale: 0.98 }}
                onClick={onLazyClick}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#2D2D2D',
                  borderTopLeftRadius: '16px',
                  borderTopRightRadius: '16px',
                  borderBottomRightRadius: '0px',
                  borderBottomLeftRadius: '16px',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontFamily: '"Futura PT", sans-serif',
                  fontWeight: 400,
                  letterSpacing: '0.8px',
                  cursor: 'pointer',
                  border: 'none',
                  flexShrink: 0
                }}
              >
                {chip}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Input Bar - below chips (only shown when pill is not docked) */}
        {showInputBar && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.35,
                delay: 1.5,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onLazyClick) {
                  onLazyClick();
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#000000',
                borderRadius: '46px',
                paddingLeft: '20px',
                paddingRight: '8px',
                paddingTop: '8px',
                paddingBottom: '8px',
                marginTop: '16px',
                marginLeft: '16px',
                marginRight: '16px',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              {/* Static placeholder text */}
              <div style={{
                flex: '1 1 auto',
                minWidth: 0,
                fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
                fontWeight: 400,
                fontSize: '16px',
                letterSpacing: '0.4px',
                lineHeight: '22px',
                color: '#999999',
                cursor: 'pointer',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                Pick my date-night outfit…
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  background: 'linear-gradient(254deg, #FFC9C6 -19.2%, #FFE3C6 49.04%, #B2A8FF 111.02%)',
                  borderRadius: '32px',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  pointerEvents: 'none'
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D2D2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
                  <path d="m5 12 7-7 7 7"/>
                  <path d="M12 19V5"/>
                </svg>
              </div>
            </motion.div>
            <style>{`
              input::placeholder {
                color: #999999 !important;
                opacity: 1 !important;
              }
            `}</style>
          </>
        )}
      </div>
    </motion.div>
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
              price={productPrices[startIndex % productPrices.length]}
              description={productDescriptions[startIndex % productDescriptions.length]}
              heartedProducts={heartedProducts}
              onToggleHeart={onToggleHeart}
            />
          )}
          {productImages[startIndex + 1] && (
            <ProductCard
              image={productImages[startIndex + 1]}
              productId={startIndex + 1}
              price={productPrices[(startIndex + 1) % productPrices.length]}
              description={productDescriptions[(startIndex + 1) % productDescriptions.length]}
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
  // Scroll state
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showSortFilter, setShowSortFilter] = useState(true);

  // Use external hearted products state if provided, otherwise use internal state
  const [internalHeartedProducts, setInternalHeartedProducts] = useState<Set<number>>(new Set());
  const heartedProducts = externalHeartedProducts || internalHeartedProducts;
  const [showStylistSection, setShowStylistSection] = useState(false); // Triggers halfway down
  const [showDockedPill, setShowDockedPill] = useState(false); // NEW: only show when inline is out of view
  const [inlineSectionFullyVisible, setInlineSectionFullyVisible] = useState(false); // Track if section has been fully visible
  const [isThinkingActive, setIsThinkingActive] = useState(false); // NEW: locks scroll during thinking animation
  const [hasPillLockedDocked, setHasPillLockedDocked] = useState(false); // NEW: session lock - once docked, stays docked forever
  const lastScrollY = useRef(0);
  const productsRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const reappearTimeout = useRef<NodeJS.Timeout | null>(null);
  const stylistSectionRef = useRef<HTMLDivElement>(null); // NEW: ref for intersection observer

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

      // NEW: Trigger stylist section halfway down
      const scrollPercentage = (currentScrollY / (scrollHeight - clientHeight)) * 100;
      if (scrollPercentage > 50 && !showStylistSection) {
        setShowStylistSection(true);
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
  }, [scrollDirection, showStylistSection]);

  // NEW: Intersection observer to detect when inline section scrolls out of view
  useEffect(() => {
    if (!stylistSectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Track if section has been fully visible
        if (entry.isIntersecting && entry.intersectionRatio > 0.8) {
          setInlineSectionFullyVisible(true);
        }

        // NEW: Session lock behavior - once docked, stays docked
        // Only lock docked AFTER section has been fully visible once AND it scrolls out of view
        if (inlineSectionFullyVisible && !entry.isIntersecting && !hasPillLockedDocked) {
          setHasPillLockedDocked(true); // Permanent lock
          setShowDockedPill(true);
        }

        // If already locked, ignore intersection changes (stays docked forever)
        if (!hasPillLockedDocked && entry.isIntersecting) {
          setShowDockedPill(false);
        }
      },
      {
        root: productsRef.current,
        threshold: [0, 0.8] // Check at 0% and 80% visibility
      }
    );

    observer.observe(stylistSectionRef.current);

    return () => observer.disconnect();
  }, [showStylistSection, inlineSectionFullyVisible, hasPillLockedDocked]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden'
      }}
      data-name="iOS"
    >
      {/* NEW: White gradient overlay during witty thinking - white at bottom, fades to transparent at top */}
      <AnimatePresence>
        {isThinkingActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to top, #FFFFFF 0%, #FFFFFF 60%, rgba(255,255,255,0) 100%)',
              zIndex: 100,
              pointerEvents: 'none'
            }}
          />
        )}
      </AnimatePresence>

      <IOsStatusBar />
      <IOsWithQuery searchQuery={searchQuery} onSearch={onSearch} heartedCount={heartedProducts.size} />
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          width: '100%'
        }}
      >
        <SortAndFilterMobile />
      </div>

      {/* NEW: Scrollable container using inline styles */}
      <div
        ref={productsRef}
        style={{
          flex: 1,
          overflowY: isThinkingActive ? 'hidden' : 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center',
          padding: '16px 0',
          position: 'relative',
          width: '100%'
        }}
        data-name="Products"
      >
        <p style={{
          fontFamily: '"Futura PT", sans-serif',
          fontWeight: 400,
          fontSize: '14px',
          lineHeight: '20px',
          color: '#666666',
          letterSpacing: '0.6px',
          textAlign: 'center',
          width: '100%'
        }}>
          {productImages.length} items found
        </p>

        {/* Dynamically render rows based on productImages array */}
        {Array.from({ length: Math.ceil(productImages.length / 2) }).map((_, rowIndex) => {
          const totalRows = Math.ceil(productImages.length / 2);
          const midPoint = Math.floor(totalRows / 2); // Insert at middle of product grid

          return (
            <React.Fragment key={rowIndex}>
              <ProductRow
                startIndex={rowIndex * 2}
                heartedProducts={heartedProducts}
                onToggleHeart={handleToggleHeart}
              />

              {/* NEW: Inline stylist section - appears after midpoint row */}
              {rowIndex === midPoint && showStylistSection && (
                <div
                  ref={stylistSectionRef}
                  style={{ width: '100%' }}
                >
                  <DenimEraEntry
                    onTileClick={onStylistTileClick}
                    onLazyClick={handleStylistLazyClick}
                    onThinkingStart={() => setIsThinkingActive(true)}
                    onThinkingComplete={() => setIsThinkingActive(false)}
                    showInputBar={!hasPillLockedDocked}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* NEW: Docked input pill - permanently shows after inline section scrolls out once */}
      <AnimatePresence>
        {hasPillLockedDocked && <DockedInputPill onLazyClick={handleStylistLazyClick} />}
      </AnimatePresence>

      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%' }}>
        <NavStylist />
      </div>
    </div>
  );
}
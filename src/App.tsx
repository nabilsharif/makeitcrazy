import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IOs1WithProps } from "./imports/IOs-21-742";
import svgPaths from "./imports/svg-nfmy3n9hug";
import svgPathsStylist from "./imports/svg-zkubmlyhpj";
import svgPathsSparkle from "./imports/svg-3yhryjbwlf";
import imgRectangle3469955 from "figma:asset/ad8199e09552674ef7df99b3940f712ba4ddd250.png";
import imgRectangle3469956 from "figma:asset/72922691728e4b11f0f8b419717f88e33ad8a7e6.png";
import imgRectangle3469957 from "figma:asset/9ac46f0ad4ba671463500ff860cc46b64fb02d8f.png";
import imgRectangle3469958 from "figma:asset/5cd2d828c7175888c44ca1fbec677357d3873af4.png";
import imgRectangle3469959 from "figma:asset/2684cdeadf4ea3a8de2438ed41c11a59c1e941ab.png";
import imgRectangle3469960 from "figma:asset/944bce403c9ebe496f0fc633f851f51b68405306.png";
import { flows, getNextFlow, getWelcomeFlow } from "./components/StylistFlows";

export default function App() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('Jeans');
  const [isSearching, setIsSearching] = useState(false);
  const [plpKey, setPlpKey] = useState(0); // Key to force re-render
  const [stylistFit, setStylistFit] = useState('');
  const [stylistHeroImage, setStylistHeroImage] = useState('');
  const [heartedProducts, setHeartedProducts] = useState<Set<number>>(new Set());
  const [entryPoint, setEntryPoint] = useState<'nav' | 'plp-scroll' | 'tile'>('nav');

  const handleToggleHeart = (productId: number) => {
    setHeartedProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setIsSearching(true);
      setSearchQuery(query);
      
      // Simulate loading and reload
      setTimeout(() => {
        setPlpKey(prev => prev + 1); // Force PLP to reload
        setIsSearching(false);
      }, 600);
    }
  };

  const handleStylistTileClick = (fit: string, image: string) => {
    setStylistFit(fit);
    setStylistHeroImage(image);
    setEntryPoint('tile');
    setIsSheetOpen(true);
  };

  const handleStylistLazyClick = () => {
    setEntryPoint('plp-scroll');
    setIsSheetOpen(true);
  };

  const handleSheetClose = () => {
    setIsSheetOpen(false);
    // Reset stylist data after sheet closes
    setTimeout(() => {
      setStylistFit('');
      setStylistHeroImage('');
      setEntryPoint('nav');
    }, 300);
  };

  return (
    <div className="relative w-[390px] h-[844px] mx-auto bg-white overflow-hidden flex flex-col" style={{ touchAction: 'pan-y' }}>
      {/* Base PLP Design - takes up full height with reload animation */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={plpKey}
          initial={isSearching ? { opacity: 0.5, scale: 0.98 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            type: 'spring',
            damping: 28,
            stiffness: 240,
            mass: 0.6
          }}
          className="absolute inset-0"
          style={{ WebkitTransform: 'translateZ(0)' }}
        >
          <PLPWithSearch 
            searchQuery={searchQuery} 
            onSearch={handleSearch} 
            onStylistTileClick={handleStylistTileClick}
            heartedProducts={heartedProducts}
            onToggleHeart={handleToggleHeart}
            onLazyLoadTrigger={handleStylistLazyClick}
          />
        </motion.div>
      </AnimatePresence>

      {/* Clickable AI Sparkle Button Overlay - positioned over the sparkle icon in bottom nav */}
      {!isSheetOpen && (
        <button
          onClick={() => {
            setEntryPoint('nav');
            setIsSheetOpen(true);
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            setEntryPoint('nav');
            setIsSheetOpen(true);
          }}
          className="absolute bottom-[42px] right-[12px] w-[44px] h-[44px] z-40 cursor-pointer"
          aria-label="Open AI Stylist"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          {/* Transparent clickable area - the icon below shows through */}
        </button>
      )}

      {/* Bottom Sheet Animation */}
      <AnimatePresence>
        {isSheetOpen && (
          <>
            {/* Dark Overlay - iOS style with reduced opacity */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0.0, 0.2, 1] }}
              className="absolute inset-0 bg-black/30 z-50"
              onClick={handleSheetClose}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleSheetClose();
              }}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            />
            
            {/* Bottom Sheet */}
            <BottomSheet 
              onClose={handleSheetClose} 
              stylistFit={stylistFit} 
              stylistHeroImage={stylistHeroImage}
              heartedProducts={heartedProducts}
              onToggleHeart={handleToggleHeart}
              entryPoint={entryPoint}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// PLP Component with functional search
function PLPWithSearch({ searchQuery, onSearch, onStylistTileClick, heartedProducts, onToggleHeart, onLazyLoadTrigger }: { 
  searchQuery: string; 
  onSearch: (query: string) => void; 
  onStylistTileClick: (fit: string, image: string) => void;
  heartedProducts: Set<number>;
  onToggleHeart: (id: number) => void;
  onLazyLoadTrigger?: () => void;
}) {
  return <IOs1WithProps 
    searchQuery={searchQuery} 
    onSearch={onSearch} 
    onStylistTileClick={onStylistTileClick}
    heartedProducts={heartedProducts}
    onToggleHeart={onToggleHeart}
    onLazyLoadTrigger={onLazyLoadTrigger}
  />;
}

// "Why" notes for each product
const productWhyNotes: Record<number, string> = {
  0: "Effortless elevated: clean-line denim with that minimal-chic energy.",
  1: "Cool-girl unlocked: slouchy wide-legs in that perfect light wash.",
  2: "Trend mode: high-waisted slim denim that does all the shaping.",
  3: "Soft, snatched, sorted: high-waisted black skinnies you can live in.",
  4: "Easy casual wins: laid-back fits that bring the cool-girl vibe.",
  5: "Timeless classic: versatile denim that works for literally everything."
};

function BottomSheet({ onClose, stylistFit, stylistHeroImage, heartedProducts, onToggleHeart, entryPoint }: { 
  onClose: () => void; 
  stylistFit: string; 
  stylistHeroImage: string;
  heartedProducts: Set<number>;
  onToggleHeart: (id: number) => void;
  entryPoint: 'nav' | 'plp-scroll' | 'tile';
}) {
  const [inputValue, setInputValue] = useState('');
  const [sheetHeight, setSheetHeight] = useState<'peek' | 'partial' | 'fullscreen'>('peek'); // Three-state system
  
  // Initialize messages based on entry point
  const getInitialMessages = () => {
    if (stylistFit && stylistHeroImage) {
      return [{
        type: 'ai' as const,
        text: 'Straight-leg? Great pick — clean, easy, and timeless. Want me to pull a few in your size from your go-to brands?',
        heroImage: stylistHeroImage
      }];
    } else if (entryPoint !== 'tile') {
      const welcomeFlowKey = getWelcomeFlow(entryPoint);
      if (welcomeFlowKey && flows[welcomeFlowKey]) {
        const flow = flows[welcomeFlowKey];
        return [{
          type: 'ai' as const,
          text: flow.text,
          chips: flow.chips,
          hasCarousel: flow.hasCarousel,
          images: flow.images
        }];
      }
    }
    return [];
  };
  
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'ai', text: string, hasCarousel?: boolean, chips?: string[], images?: number[], heroImage?: string }>>(getInitialMessages());
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const suggestionPrompts = [
    'I need a pair of jeans for date night',
    'Show me jeans in different washes',
    'What jeans are trending right now?',
    'Find me the perfect fit for my body type'
  ];

  const quickChips = [
    'Dark wash only',
    'Show me high-waisted', 
    'Need a looser fit'
  ];

  const productImages = [
    imgRectangle3469955,
    imgRectangle3469956,
    imgRectangle3469957,
    imgRectangle3469958,
    imgRectangle3469959,
    imgRectangle3469960
  ];
  
  // Auto-scroll to carousel when results appear
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.hasCarousel && carouselRef.current && scrollRef.current) {
      // Auto-expand to full when carousel appears
      setSheetHeight('partial');

      // Wait for expansion animation, then scroll
      setTimeout(() => {
        if (carouselRef.current && scrollRef.current) {
          const carouselTop = carouselRef.current.offsetTop;
          scrollRef.current.scrollTo({
            top: carouselTop - 100, // Offset for better visibility
            behavior: 'smooth'
          });
        }
      }, 400);
    }
  }, [messages]);
  
  const scrollToBottom = () => {
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const getBotResponse = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    // Jeans-specific responses based on keywords
    if (input.includes('going out') || input.includes('night out') || input.includes('perfect')) {
      return {
        text: 'Love it! For going out, I\'d go with these darker wash jeans. They\'re sleek, flattering, and perfect for dressing up with heels or keeping it casual with sneakers. Want me to show you how to style them?',
        hasCarousel: true,
        chips: ['Add a blazer', 'Show with boots', 'Night out accessories'],
        images: [0, 1, 2]
      };
    } else if (input.includes('style') || input.includes('help')) {
      return {
        text: 'Great question! These jeans are super versatile. You can dress them up with a crop top and heels, or keep it relaxed with an oversized tee. Want me to pull some outfit ideas?',
        hasCarousel: true,
        chips: ['Show crop tops', 'Oversized fits', 'Add accessories'],
        images: [3, 4, 5]
      };
    } else if (input.includes('wash') || input.includes('color') || input.includes('different')) {
      return {
        text: 'Here are the same styles in different washes! From light blue to deep indigo, each wash brings its own vibe. Which one speaks to you?',
        hasCarousel: true,
        chips: ['Dark wash only', 'Light wash vibes', 'Show black denim'],
        images: [0, 3, 4]
      };
    } else if (input.includes('dark')) {
      return {
        text: 'Classic choice! Dark wash jeans are so versatile – dress them up or down. They\'re perfect for literally any occasion. Want to build a complete outfit?',
        hasCarousel: true,
        chips: ['Add a leather jacket', 'Show with boots', 'Evening look'],
        images: [1, 2, 5]
      };
    } else if (input.includes('trend') || input.includes('new') || input.includes('right now')) {
      return {
        text: 'Right now, we\'re seeing high-waisted straight leg and wide leg jeans taking over! These fits are flattering, comfortable, and super on-trend. Want to see more like these?',
        hasCarousel: true,
        chips: ['Love these!', 'Show wide leg', 'More high-waisted'],
        images: [2, 3, 1]
      };
    } else if (input.includes('high') || input.includes('waist')) {
      return {
        text: 'High-waisted jeans are everything! They elongate your legs and are super flattering. These are my top picks for you. Want me to show you styling options?',
        hasCarousel: true,
        chips: ['Tuck in a tee', 'Add a belt', 'Show crop tops'],
        images: [4, 0, 5]
      };
    } else if (input.includes('loose') || input.includes('relaxed') || input.includes('baggy')) {
      return {
        text: 'Loose fits are so in right now! These relaxed jeans are comfortable without sacrificing style. Perfect for that effortless cool-girl vibe. Should I show you how to style them?',
        hasCarousel: true,
        chips: ['Show with sneakers', 'Oversized tops', 'Belt it'],
        images: [3, 4, 1]
      };
    } else if (input.includes('skinny') || input.includes('tight') || input.includes('fitted')) {
      return {
        text: 'Fitted jeans are classic for a reason! These will hug you in all the right places and work with basically everything in your closet. Want outfit inspo?',
        hasCarousel: true,
        chips: ['Add heels', 'Show with boots', 'Dressy tops'],
        images: [0, 1, 2]
      };
    } else {
      return {
        text: 'Let me show you some denim I think you\'ll love! These are my top picks based on what\'s trending and what works for your style. Which one catches your eye?',
        hasCarousel: true,
        chips: ['Love the first one', 'Show more', 'Different style'],
        images: [0, 1, 2]
      };
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim()) {
      // Add user message
      const userMessage = { type: 'user' as const, text: inputValue };
      const userInput = inputValue;
      setMessages(prev => [...prev, userMessage]);
      setInputValue('');
      scrollToBottom();
      
      // Show typing indicator
      setTimeout(() => {
        setIsTyping(true);
        scrollToBottom();
      }, 400);
      
      // Try to find a scripted flow response
      const flowKey = getNextFlow(userInput, entryPoint);
      
      setTimeout(() => {
        setIsTyping(false);
        
        let aiMessage;
        
        if (flowKey && flows[flowKey]) {
          // Use scripted flow
          const flow = flows[flowKey];
          aiMessage = {
            type: 'ai' as const,
            text: flow.text,
            hasCarousel: flow.hasCarousel,
            chips: flow.chips,
            images: flow.images
          };
          
          // Handle special case for "under-75-dinner" flow
          if (flowKey === 'under-75-dinner') {
            // First show the "Give me a sec" message
            setMessages(prev => [...prev, aiMessage]);
            scrollToBottom();
            
            // Then show results after delay
            setTimeout(() => {
              setIsTyping(true);
              scrollToBottom();
            }, 800);
            
            setTimeout(() => {
              setIsTyping(false);
              const resultsFlow = flows['under-75-results'];
              const resultsMessage = {
                type: 'ai' as const,
                text: resultsFlow.text,
                hasCarousel: resultsFlow.hasCarousel,
                chips: resultsFlow.chips,
                images: resultsFlow.images
              };
              setMessages(prev => [...prev, resultsMessage]);
              scrollToBottom();
            }, 2400);
            
            return; // Exit early to prevent adding duplicate message
          }
        } else {
          // Fallback to keyword-based response for jeans queries
          const botResponse = getBotResponse(userInput);
          aiMessage = {
            type: 'ai' as const,
            text: botResponse.text,
            hasCarousel: botResponse.hasCarousel,
            chips: botResponse.chips,
            images: botResponse.images
          };
        }
        
        setMessages(prev => [...prev, aiMessage]);
        scrollToBottom();
      }, 1800);
    }
  };

  const handleSuggestionClick = (text: string) => {
    // Auto-expand when any interaction happens
    setSheetHeight('partial');

    // Don't use setInputValue for chip clicks, directly submit
    const userMessage = { type: 'user' as const, text: text };
    setMessages(prev => [...prev, userMessage]);
    scrollToBottom();
    
    // Show typing indicator
    setTimeout(() => {
      setIsTyping(true);
      scrollToBottom();
    }, 400);
    
    // Find scripted flow response
    const flowKey = getNextFlow(text, entryPoint);
    
    setTimeout(() => {
      setIsTyping(false);
      
      if (flowKey && flows[flowKey]) {
        const flow = flows[flowKey];
        const aiMessage = {
          type: 'ai' as const,
          text: flow.text,
          hasCarousel: flow.hasCarousel,
          chips: flow.chips,
          images: flow.images
        };
        
        // Handle special case for "under-75-dinner" flow  
        if (flowKey === 'under-75-dinner') {
          setMessages(prev => [...prev, aiMessage]);
          scrollToBottom();
          
          setTimeout(() => {
            setIsTyping(true);
            scrollToBottom();
          }, 800);
          
          setTimeout(() => {
            setIsTyping(false);
            const resultsFlow = flows['under-75-results'];
            const resultsMessage = {
              type: 'ai' as const,
              text: resultsFlow.text,
              hasCarousel: resultsFlow.hasCarousel,
              chips: resultsFlow.chips,
              images: resultsFlow.images
            };
            setMessages(prev => [...prev, resultsMessage]);
            scrollToBottom();
          }, 2400);
          
          return;
        }
        
        setMessages(prev => [...prev, aiMessage]);
        scrollToBottom();
      } else {
        // Fallback to keyword-based response
        const botResponse = getBotResponse(text);
        const aiMessage = {
          type: 'ai' as const,
          text: botResponse.text,
          hasCarousel: botResponse.hasCarousel,
          chips: botResponse.chips,
          images: botResponse.images
        };
        setMessages(prev => [...prev, aiMessage]);
        scrollToBottom();
      }
    }, 1800);
  };

  // Calculate dynamic height based on three-state system
  const heightValue = sheetHeight === 'fullscreen' ? 820 : sheetHeight === 'partial' ? 717 : 300;

  return (
    <>
      {/* Placeholder styling for input */}
      <style>
        {`
          .stylist-input::placeholder {
            color: #999999;
          }
        `}
      </style>

      <motion.div
        initial={{ y: '100%' }}
        animate={{
          y: 0,
          height: heightValue
        }}
        exit={{ y: '100%' }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.05, bottom: 0.15 }}
        onDragEnd={(event, info) => {
          const velocity = info.velocity.y;
          const offset = info.offset.y;

          // Drag up gestures
          if (offset < -40 || velocity < -400) {
            if (sheetHeight === 'peek') {
              setSheetHeight('partial');
            } else if (sheetHeight === 'partial') {
              setSheetHeight('fullscreen');
            }
            // Already at fullscreen, do nothing
          }
          // Drag down gestures
          else if (offset > 40 || velocity > 400) {
            if (sheetHeight === 'fullscreen') {
              setSheetHeight('partial');
            } else if (sheetHeight === 'partial') {
              setSheetHeight('peek');
            } else {
              onClose();
            }
          }
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 400,
          mass: 0.8,
          restDelta: 0.001,
          restSpeed: 0.001
        }}
        className="absolute left-0 bottom-0 bg-white overflow-hidden rounded-tl-[16px] rounded-tr-[16px] w-[390px] z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.15)] flex flex-col"
        style={{ touchAction: 'none', paddingTop: '8px' }}
      >
      {/* Fixed Header Section - top area */}
      <div
        className="flex-shrink-0 flex flex-col gap-[16px] px-[16px]"
        style={{
          borderRadius: '16px 16px 0 0',
          borderBottom: '1px solid #EEEEEE',
          background: '#FFF',
          paddingBottom: '16px'
        }}
      >
        {/* Sheet Indicator - draggable handle */}
        <div className="flex items-center justify-center relative shrink-0">
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <div className="bg-[#dddddd] h-[5px] rounded-[100px] w-[40px]" />
          </div>
        </div>

        {/* Header with BETA, STYLIST, X */}
        <div className="flex items-center relative shrink-0 w-full">
          {/* Left section - BETA Badge */}
          <div className="flex items-center" style={{ width: '34px', flexShrink: 0 }}>
            <div
              className="border border-[#ffe5d2] border-solid flex items-center justify-center p-[4px] rounded-[4px]"
              style={{
                background: 'radial-gradient(circle at 150% 120%, rgba(255,218,216,1) 0%, rgba(255,232,208,1) 35%, rgba(255,255,255,1) 100%)'
              }}
            >
              <p className="font-futura font-extrabold text-[#2d2d2d] text-[10px] leading-[14px] tracking-[1.2px]">BETA</p>
            </div>
          </div>

          {/* Center - STYLIST Title */}
          <div className="flex-1 flex items-center justify-center">
            <p className="font-futura font-extrabold text-[16px] leading-[20px] text-black tracking-[0.8px]">STYLIST</p>
          </div>

          {/* Right section - Close Button */}
          <div className="flex items-center justify-end" style={{ width: '34px', flexShrink: 0 }}>
            <button
              onClick={onClose}
              className="shrink-0 size-[24px] cursor-pointer active:opacity-40 transition-opacity"
              aria-label="Close"
            >
              <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M6 6L18 18" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-hidden px-[16px]"
      >
        {messages.length > 0 ? (
          /* Conversation View */
          <div className="flex flex-col gap-[40px] pt-[24px] pb-[24px]">
            {messages.map((msg, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ 
                  duration: 0.3,
                  ease: [0.4, 0.0, 0.2, 1]
                }}
                className={msg.type === 'user' ? 'flex justify-end w-full' : 'flex flex-col gap-[16px] w-full'}
              >
                {msg.type === 'user' ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: [0.4, 0.0, 0.2, 1]
                    }}
                    className="bg-black box-border content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] max-w-[228px]"
                    style={{
                      borderTopLeftRadius: '16px',
                      borderTopRightRadius: '16px',
                      borderBottomRightRadius: '0px',
                      borderBottomLeftRadius: '16px'
                    }}
                  >
                    <p className="font-futura font-normal leading-[20px] not-italic text-[14px] tracking-[0.6px]" style={{ color: '#ffffff' }}>
                      {msg.text}
                    </p>
                  </motion.div>
                ) : (
                  <>
                    {/* AI Message with Hero Image (Figma Layout) */}
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        duration: 0.35,
                        ease: [0.4, 0.0, 0.2, 1]
                      }}
                      className="content-stretch flex flex-col gap-[8px] items-start w-full"
                    >
                      {msg.heroImage && (
                        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[10px] relative rounded-[6px] shrink-0 w-full">
                          <div className="h-[203px] relative shrink-0 w-[159px]">
                            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={msg.heroImage} />
                          </div>
                          <p className="font-futura font-normal leading-[20px] not-italic text-[14px] text-black tracking-[0.6px]">
                            {msg.text}
                          </p>
                        </div>
                      )}
                      
                      {!msg.heroImage && (
                        <>
                          <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[8px] w-full">
                            <p className="font-futura font-normal leading-[20px] not-italic text-[#2d2d2d] text-[14px] tracking-[0.6px]">
                              {msg.text}
                            </p>
                          </div>
                        </>
                      )}
                    </motion.div>

                    {/* Product Carousel */}
                    {msg.hasCarousel && (
                      <div ref={index === messages.length - 1 ? carouselRef : null}>
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2, duration: 0.4 }}
                          className="bg-white content-stretch flex flex-col gap-[16px] items-start overflow-clip w-full"
                        >
                          <div className="content-stretch flex gap-[8px] items-start overflow-x-auto overflow-y-clip w-full">
                            {msg.images?.map((imgIndex, arrayIndex) => (
                              <motion.div 
                                key={imgIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ 
                                  duration: 0.4,
                                  delay: 0.3 + (arrayIndex * 0.15),
                                  ease: [0.4, 0.0, 0.2, 1]
                                }}
                                className="flex flex-col gap-[8px]"
                              >
                                <div className="relative h-[319px] shrink-0 w-[230px]">
                                  <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={productImages[imgIndex]} />
                                  {/* Heart icon overlay */}
                                  <motion.button 
                                    onClick={() => onToggleHeart(imgIndex)}
                                    className="absolute right-[8px] size-[44px] top-[267px] cursor-pointer"
                                    whileTap={{ scale: 0.85 }}
                                  >
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                                      <rect fill="white" fillOpacity="0.3" height="44" rx="22" width="44" />
                                      <motion.path 
                                        d={svgPaths.p3717cf00} 
                                        stroke="#2D2D2D" 
                                        strokeWidth="2"
                                        fill={heartedProducts.has(imgIndex) ? "#000000" : "none"}
                                        initial={false}
                                        animate={heartedProducts.has(imgIndex) ? {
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
                                    </svg>
                                    {heartedProducts.has(imgIndex) && (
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
                                </div>
                                {/* Why Note */}
                                <p
                                  style={{
                                    fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
                                    fontWeight: 400,
                                    fontSize: '12px',
                                    color: '#666666',
                                    letterSpacing: '0.4px',
                                    lineHeight: '16px',
                                    padding: '0 4px'
                                  }}
                                >
                                  {productWhyNotes[imgIndex]}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                          
                          {/* Thumbs up/down - below carousel */}
                          <div className="box-border content-stretch flex gap-[16px] items-center justify-start p-[8px] relative shrink-0">
                            <button className="relative shrink-0 size-[16px] cursor-pointer active:opacity-50 transition-opacity">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                <path d="M4.66667 6.66667V14.6667" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                                <path d="M4.66667 6.66667H2.66667C1.93333 6.66667 1.33333 7.26667 1.33333 8V13.3333C1.33333 14.0667 1.93333 14.6667 2.66667 14.6667H11.3333C12.0667 14.6667 12.6667 14.0667 12.6667 13.3333V8.66667C12.6667 8.31305 12.5262 7.97391 12.2761 7.72386C12.0261 7.47381 11.687 7.33333 11.3333 7.33333H9.33333L8.66667 1.33333C8.66667 1.33333 4.66667 2.66667 4.66667 6.66667Z" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              </svg>
                            </button>
                            <button className="relative shrink-0 size-[16px] cursor-pointer active:opacity-50 transition-opacity">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                <path d="M11.3333 9.33333V1.33333" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                                <path d="M11.3333 9.33333H13.3333C14.0667 9.33333 14.6667 8.73333 14.6667 8V2.66667C14.6667 1.93333 14.0667 1.33333 13.3333 1.33333H4.66667C3.93333 1.33333 3.33333 1.93333 3.33333 2.66667V7.33333C3.33333 7.68696 3.47381 8.02609 3.72386 8.27614C3.97391 8.52619 4.31305 8.66667 4.66667 8.66667H6.66667L7.33333 14.6667C7.33333 14.6667 11.3333 13.3333 11.3333 9.33333Z" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              </svg>
                            </button>
                          </div>
                        </motion.div>
                      </div>
                    )}

                    {/* Quick Action Chips */}
                    {msg.chips && (
                      <div className="content-stretch flex gap-[8px] items-center w-full overflow-x-auto overflow-y-hidden pb-[24px] pt-[4px]">
                        {msg.chips.map((text, chipIndex) => (
                          <motion.button
                            key={chipIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: chipIndex * 0.03,
                              duration: 0.25,
                              ease: [0.25, 0.1, 0.25, 1]
                            }}
                            onClick={() => handleSuggestionClick(text)}
                            className="bg-[#dddddd] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] shrink-0 active:bg-[#cccccc] active:scale-[0.98] transition-all"
                            style={{
                              borderTopLeftRadius: '16px',
                              borderTopRightRadius: '16px',
                              borderBottomRightRadius: '0px',
                              borderBottomLeftRadius: '16px'
                            }}
                          >
                            <div className="flex flex-col font-futura font-normal justify-end leading-[0] not-italic shrink-0 text-[14px] text-nowrap tracking-[0.8px]">
                              <p className="leading-[20px] whitespace-pre text-[#282828]">{text}</p>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            ))}
            
            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    type: 'spring',
                    damping: 20,
                    stiffness: 300
                  }}
                  className="flex w-full"
                >
                  <div className="bg-[#f5f5f5] rounded-[18px] px-[16px] py-[12px] flex gap-[6px] items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          y: [0, -8, 0],
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: i * 0.15,
                          ease: "easeInOut"
                        }}
                        className="w-[8px] h-[8px] bg-[#999] rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* Welcome View */
          <div className="content-stretch flex flex-col gap-[24px] items-start pt-[16px]">
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.4,
                delay: 0.1,
                ease: [0.4, 0.0, 0.2, 1]
              }}
              className="content-stretch flex flex-col gap-[8px] items-start justify-center leading-[0] not-italic w-full"
            >
              <div className="flex flex-col font-futura font-extrabold justify-end min-w-full text-[28px] text-black tracking-[1.2px] w-[min-content]">
                <p className="leading-[36px]">Hi, Numi!</p>
              </div>
              <div className="flex flex-col font-futura font-normal justify-end min-w-full text-[#2d2d2d] text-[16px] tracking-[0.4px] w-[min-content]">
                <p className="leading-[22px]">What kind of look are you after today?</p>
              </div>
            </motion.div>

            {/* Suggestion Prompts with Staggered Animation */}
            <div className="content-stretch flex flex-col gap-[10px] items-start pb-[24px] pt-[4px]">
              {suggestionPrompts.map((text, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.03,
                    duration: 0.25,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  onClick={() => handleSuggestionClick(text)}
                  className="bg-[#dddddd] box-border content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] py-[8px] shrink-0 active:bg-[#cccccc] active:scale-[0.98] transition-all"
                  style={{
                    borderTopLeftRadius: '16px',
                    borderTopRightRadius: '16px',
                    borderBottomRightRadius: '0px',
                    borderBottomLeftRadius: '16px'
                  }}
                >
                  <div className="flex flex-col font-['Futura_PT:Book',sans-serif] justify-end leading-[0] not-italic shrink-0 text-[14px] text-nowrap tracking-[0.8px]">
                    <p className="leading-[20px] whitespace-pre font-['Futura_PT_Book',sans-serif] font-[Futura_PT] text-[#282828]">{text}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Area - Exact Figma match */}
      <div className="flex-shrink-0 bg-white border-[#f2f2f2] border-t border-solid box-border flex gap-[10px] items-center px-[8px] py-[16px]">
        {/* Refresh Button - 40px circle */}
        <button
          onClick={() => setMessages([])}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#EEEEEE',
            border: 'none',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'opacity 0.2s'
          }}
          onMouseDown={(e) => e.currentTarget.style.opacity = '0.7'}
          onMouseUp={(e) => e.currentTarget.style.opacity = '1'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M13.65 2.35C12.2 0.9 10.21 0 8 0C3.58 0 0.01 3.58 0.01 8C0.01 12.42 3.58 16 8 16C11.73 16 14.84 13.45 15.73 10H13.65C12.83 12.33 10.61 14 8 14C4.69 14 2 11.31 2 8C2 4.69 4.69 2 8 2C9.66 2 11.14 2.69 12.22 3.78L9 7H16V0L13.65 2.35Z" fill="#2D2D2D"/>
          </svg>
        </button>

        {/* Search Bar - Exact Figma structure */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '8px',
            backgroundColor: '#000000',
            borderRadius: '46px',
            paddingLeft: '0',
            paddingRight: '8px',
            paddingTop: '8px',
            paddingBottom: '8px',
            flexGrow: 1,
            position: 'relative'
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setSheetHeight('partial')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSubmit();
              }
            }}
            placeholder="Ask me anything..."
            className="stylist-input"
            style={{
              flex: 1,
              fontFamily: '"Futura PT Book", "Futura PT", sans-serif',
              fontWeight: 400,
              background: 'transparent',
              outline: 'none',
              border: 'none',
              fontSize: '16px',
              letterSpacing: '0.4px',
              lineHeight: '22px',
              paddingLeft: '15px',
              paddingRight: '15px',
              color: '#FFFFFF'
            }}
          />
          {/* Send Button - 40px with 8px padding */}
          <button
            onClick={handleSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              background: 'linear-gradient(254deg, #FFC9C6 -19.2%, #FFE3C6 49.04%, #B2A8FF 111.02%)',
              borderRadius: '32px',
              width: '40px',
              height: '40px',
              padding: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
            onMouseDown={(e) => e.currentTarget.style.opacity = '0.7'}
            onMouseUp={(e) => e.currentTarget.style.opacity = '1'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D2D2D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 7-7 7 7"/>
              <path d="M12 19V5"/>
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
    </>
  );
}

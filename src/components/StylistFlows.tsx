// Stylist Conversation Flows and Logic
// This file contains all the scripted conversation flows for the AI Stylist

export type FlowState = {
  text: string;
  chips?: string[];
  hasCarousel?: boolean;
  images?: number[];
};

export type ConversationFlows = {
  [key: string]: FlowState;
};

// Define all conversation flows
export const flows: ConversationFlows = {
  // ==== PLP SCROLL TRIGGER FLOWS ====
  'plp-scroll-intro': {
    text: "You've been scrolling a bit 👀 Want me to help you find something that actually fits your vibe?",
    chips: ['Yes please', 'Just browsing', 'Show me what\'s trending']
  },

  // Branch: "Yes please"
  'yes-please': {
    text: "Cool. What's the plan for this outfit — something for going out, everyday, or a 'just because I deserve it' look?",
    chips: ['Going out', 'Everyday', 'Treat yourself']
  },

  // Branch: Going out
  'going-out': {
    text: "Love it. What's the setting — rooftop drinks, lowkey dinner, or full-on night out?",
    chips: ['Rooftop drinks', 'Dinner', 'Night out']
  },

  'dinner': {
    text: "Chic but not trying too hard. Here's what's hitting right now — slip dresses, tailored jumpsuits, and metallic skirts. Want me to show looks under £75 or go premium?",
    chips: ['Under £75', 'Premium', 'Surprise me']
  },

  'under-75-dinner': {
    text: "Got you. I'll pull three looks that'll turn heads without emptying the wallet 💅 Give me a sec...",
    chips: []
  },

  'under-75-results': {
    text: "Here you go — which one's more your mood?",
    hasCarousel: true,
    images: [0, 1, 2],
    chips: ['Option 1', 'Option 2', 'Option 3']
  },

  'option-1': {
    text: "Good choice. That one's versatile — you can dress it up with a cropped blazer or down with chunky sneakers. Want me to build the outfit for you?",
    chips: ['Yes, build it', 'Add to bag', 'Show more like this']
  },

  'yes-build-it': {
    text: "Let me pull together the full look — jacket, shoes, and accessories that'll tie it all together.",
    hasCarousel: true,
    images: [0, 3, 4],
    chips: ['Love this', 'Try another style', 'Add all to bag']
  },

  'add-to-bag': {
    text: "Added! Want me to help you find anything else?",
    chips: ['Yes, keep shopping', 'Show my bag', 'I\'m good']
  },

  // Branch: Everyday
  'everyday': {
    text: "Everyday but still put-together? Think relaxed jeans, a great knit, and a solid pair of trainers. Want me to keep it under £75 or mix in some premium pieces?",
    chips: ['Under £75', 'Premium', 'Surprise me']
  },

  'under-75-everyday': {
    text: "Perfect. Here are three looks that work for literally everything — errands, coffee runs, casual hangs.",
    hasCarousel: true,
    images: [1, 3, 5],
    chips: ['Love the first one', 'Option 2', 'Option 3']
  },

  // Branch: Treat yourself
  'treat-yourself': {
    text: "Love that energy. Let's lean into premium fabrics and standout silhouettes. Want me to keep it mostly neutral or add a bit of colour?",
    chips: ['Neutrals', 'Add colour', 'Surprise me']
  },

  'neutrals': {
    text: "Here's a few that match that vibe. Which one's more you?",
    hasCarousel: true,
    images: [2, 4, 5],
    chips: ['Option 1', 'Option 2', 'Option 3']
  },

  'add-colour': {
    text: "Let's add some life! These pieces bring colour without being overwhelming.",
    hasCarousel: true,
    images: [0, 2, 4],
    chips: ['Love this', 'Show more', 'Different vibe']
  },

  // Branch: Just browsing
  'just-browsing': {
    text: "Love a good scroll. If you change your mind, I can help you narrow things down by occasion, budget, or vibe.",
    chips: ['Show me what\'s trending', 'Help with an outfit', 'I\'m good for now']
  },

  'help-with-outfit': {
    text: "Let's build something! What's the occasion?",
    chips: ['Casual day out', 'Date night', 'Work meeting']
  },

  // Branch: Show me what's trending (from first message)
  'show-trending-from-start': {
    text: "Right now it's all about wide-leg jeans, cropped jackets, and metallic skirts. Want me to show you the full looks or just key pieces?",
    chips: ['Full looks', 'Just jeans', 'Just tops']
  },

  'full-looks': {
    text: "Here are three complete outfits pulling from what's trending. Which vibe speaks to you?",
    hasCarousel: true,
    images: [0, 1, 2],
    chips: ['First one', 'Second one', 'Third one']
  },

  'just-jeans': {
    text: "Wide-leg is the move right now. These are my top picks.",
    hasCarousel: true,
    images: [1, 3, 5],
    chips: ['Love these', 'Show more', 'Different style']
  },

  'just-tops': {
    text: "Cropped and boxy fits are everywhere. Here's what's working.",
    hasCarousel: true,
    images: [0, 2, 4],
    chips: ['Perfect', 'Show more', 'Different cut']
  },

  // ==== NAV ICON TRIGGER FLOWS ====
  'nav-intro': {
    text: "Hey you 👋 what are we hunting for today — an outfit, a vibe, or a quick recommendation?",
    chips: ['Party look', 'Everyday wear', 'Something on sale', 'Surprise me']
  },

  // Branch: Party look
  'party-look': {
    text: "Let's make it stand out. What's the setting — rooftop drinks, warehouse rave, or dinner chic?",
    chips: ['Rooftop drinks', 'Warehouse rave', 'Dinner chic']
  },

  'dinner-chic': {
    text: "Got it — elevated but effortless. Here's a combo: slip dress, cropped blazer, statement earrings. Want me to shop this look for you?",
    chips: ['Yes, shop it', 'Show me options', 'Not now']
  },

  'yes-shop-it': {
    text: "Here's the full look ready to go. Want to add it all to your bag?",
    hasCarousel: true,
    images: [0, 3, 4],
    chips: ['Add all to bag', 'Just the dress', 'Show alternatives']
  },

  'show-me-options': {
    text: "Here are three takes on that dinner chic vibe. Which one's calling you?",
    hasCarousel: true,
    images: [1, 2, 5],
    chips: ['Option 1', 'Option 2', 'Option 3']
  },

  'warehouse-rave': {
    text: "Okay, we're going bold. Metallics, chunky boots, and statement pieces. Ready?",
    hasCarousel: true,
    images: [0, 1, 2],
    chips: ['Let\'s go', 'Tone it down a bit', 'Show more']
  },

  'rooftop-drinks': {
    text: "Chic but relaxed. These pieces work for drinks and beyond.",
    hasCarousel: true,
    images: [2, 3, 4],
    chips: ['Love this', 'More casual', 'More dressed up']
  },

  // Branch: Everyday wear from nav
  'everyday-wear-nav': {
    text: "Everyday but still pulled together? I can help with jeans, knits, or full outfits. What do you want to start with?",
    chips: ['Jeans', 'Tops', 'Whole outfit']
  },

  'jeans-nav': {
    text: "Jeans are the foundation. Here's what's working right now — straight, wide, and barrel fits.",
    hasCarousel: true,
    images: [0, 1, 2],
    chips: ['Show me straight', 'Wide leg please', 'Barrel jeans']
  },

  'tops-nav': {
    text: "Great tops make everything easier. Here are my picks.",
    hasCarousel: true,
    images: [3, 4, 5],
    chips: ['Love these', 'More fitted', 'Oversized']
  },

  'whole-outfit-nav': {
    text: "Let's build a complete everyday look. Here are three ready-to-go outfits.",
    hasCarousel: true,
    images: [0, 2, 4],
    chips: ['First one', 'Second one', 'Third one']
  },

  // Branch: Something on sale
  'something-on-sale': {
    text: "Say less. I'll keep it budget-friendly but still on vibe. Want under £50, under £75, or just the best deals?",
    chips: ['Under £50', 'Under £75', 'Best deals']
  },

  'under-50': {
    text: "Here's what's on sale and actually worth it. Under £50 but still looks premium.",
    hasCarousel: true,
    images: [1, 3, 5],
    chips: ['Love this', 'Show more', 'What else?']
  },

  'under-75-sale': {
    text: "These are all under £75 and currently on sale. Great quality, great price.",
    hasCarousel: true,
    images: [0, 2, 4],
    chips: ['Add to bag', 'Show more', 'Different style']
  },

  'best-deals': {
    text: "Here are the best deals happening right now — biggest discounts on pieces I'd actually wear.",
    hasCarousel: true,
    images: [1, 2, 3],
    chips: ['Show me all', 'Just tops', 'Just bottoms']
  },

  // Branch: Surprise me from nav
  'surprise-me-nav': {
    text: "I got you. I'll mix trend pieces with stuff you can actually wear more than once. Tap anything you like and I'll build around it.",
    hasCarousel: true,
    images: [0, 1, 2],
    chips: ['Love this', 'Show more', 'Different vibe']
  },

  // Generic fallback
  'im-good': {
    text: "Sounds good! I'm here if you need me. Happy shopping! ✨",
    chips: []
  }
};

// Helper function to get the next flow state based on user input
export function getNextFlow(userInput: string, currentContext: 'plp-scroll' | 'nav' | 'tile' | ''): string {
  const input = userInput.toLowerCase();

  // Map user inputs to flow keys
  if (input === 'yes please') return 'yes-please';
  if (input === 'just browsing') return 'just-browsing';
  if (input === 'show me what\'s trending') return 'show-trending-from-start';
  
  if (input === 'going out') return 'going-out';
  if (input === 'everyday') return currentContext === 'nav' ? 'everyday-wear-nav' : 'everyday';
  if (input === 'treat yourself') return 'treat-yourself';
  
  if (input === 'rooftop drinks') return currentContext === 'nav' ? 'rooftop-drinks' : 'rooftop-drinks';
  if (input === 'dinner') return 'dinner';
  if (input === 'night out') return 'dinner';
  if (input === 'warehouse rave') return 'warehouse-rave';
  if (input === 'dinner chic') return 'dinner-chic';
  
  if (input === 'under £75') {
    // Context-aware routing
    return 'under-75-dinner';
  }
  if (input === 'premium') return 'neutrals';
  if (input === 'surprise me') return currentContext === 'nav' ? 'surprise-me-nav' : 'under-75-results';
  
  if (input === 'option 1') return 'option-1';
  if (input === 'option 2') return 'option-1'; // Same response for demo
  if (input === 'option 3') return 'option-1'; // Same response for demo
  
  if (input === 'yes, build it') return 'yes-build-it';
  if (input === 'add to bag') return 'add-to-bag';
  if (input === 'show more like this') return 'under-75-results';
  
  if (input === 'neutrals') return 'neutrals';
  if (input === 'add colour') return 'add-colour';
  
  if (input === 'help with an outfit') return 'help-with-outfit';
  if (input === 'i\'m good for now') return 'im-good';
  if (input === 'i\'m good') return 'im-good';
  
  if (input === 'full looks') return 'full-looks';
  if (input === 'just jeans') return 'just-jeans';
  if (input === 'just tops') return 'just-tops';
  
  // Nav-specific flows
  if (input === 'party look') return 'party-look';
  if (input === 'everyday wear') return 'everyday-wear-nav';
  if (input === 'something on sale') return 'something-on-sale';
  
  if (input === 'yes, shop it') return 'yes-shop-it';
  if (input === 'show me options') return 'show-me-options';
  if (input === 'not now') return 'im-good';
  
  if (input === 'jeans') return 'jeans-nav';
  if (input === 'tops') return 'tops-nav';
  if (input === 'whole outfit') return 'whole-outfit-nav';
  
  if (input === 'under £50') return 'under-50';
  if (input === 'best deals') return 'best-deals';
  
  if (input === 'first one' || input === 'second one' || input === 'third one') return 'option-1';
  if (input === 'love this' || input === 'love these' || input === 'perfect') return 'add-to-bag';
  if (input === 'show more') return 'under-75-results';
  
  // Default fallback
  return '';
}

// Get initial welcome message based on entry point
export function getWelcomeFlow(entryPoint: 'plp-scroll' | 'nav' | 'tile'): string {
  if (entryPoint === 'plp-scroll') return 'plp-scroll-intro';
  if (entryPoint === 'nav') return 'nav-intro';
  return ''; // tile entry uses hero image flow
}

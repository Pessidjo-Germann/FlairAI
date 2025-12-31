export type FlyerTemplate = {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  prefilledData: {
    title: string;
    keywords: string;
    eventDetails: string;
    style: string;
    aspectRatio: string;
  };
  promptStructure: {
    subject: string;
    composition: string;
    action: string;
    setting: string;
    style: string;
    editingInstructions: string;
  };
};

export const flyerTemplates: FlyerTemplate[] = [
  {
    id: "event-concert",
    name: "Concert/Événement Musical",
    description: "Poster d'événement avec mise en page dynamique et texte bien visible",
    icon: "🎵",
    category: "Event",
    prefilledData: {
      title: "Nom de l'artiste - Concert Live",
      keywords: "musique, concert, live, événement",
      eventDetails: "Date: [Date]\nLieu: [Nom du lieu]\nHeure: [Heure]\nBillets: [Prix/Lien]",
      style: "vibrant",
      aspectRatio: "3:4"
    },
    promptStructure: {
      subject: "Concert poster featuring bold typography for artist name and event details",
      composition: "Centered layout with artist name at top, vibrant background with music-themed elements, event details clearly visible in organized sections",
      action: "Dynamic energy radiating from center, sound waves or musical notes flowing",
      setting: "Modern concert venue atmosphere with stage lighting effects",
      style: "Vibrant colors (purple, electric blue, neon pink), bold sans-serif fonts for headings, professional event poster aesthetic",
      editingInstructions: "Ensure all text is perfectly legible, high contrast between text and background, professional print-ready quality at 300 DPI"
    }
  },
  {
    id: "business-promo",
    name: "Promotion d'Entreprise",
    description: "Flyer professionnel pour promotions et offres spéciales",
    icon: "💼",
    category: "Business",
    prefilledData: {
      title: "Offre Spéciale - [Votre Entreprise]",
      keywords: "promotion, business, offre, réduction",
      eventDetails: "Profitez de -[X]% sur [Produit/Service]\nValable jusqu'au: [Date]\nCode promo: [CODE]",
      style: "professional",
      aspectRatio: "4:3"
    },
    promptStructure: {
      subject: "Professional business promotional flyer with clear offer presentation",
      composition: "Clean layout with company branding at top, prominent discount/offer in center, terms and conditions at bottom, organized grid structure",
      action: "Call-to-action button or badge highlighting the special offer",
      setting: "Corporate professional environment, subtle background patterns",
      style: "Professional corporate colors (navy blue, gold accents), clean sans-serif typography, elegant and trustworthy design",
      editingInstructions: "Sharp text rendering for all promotional details, ensure readability at various sizes, maintain professional brand consistency"
    }
  },
  {
    id: "product-launch",
    name: "Lancement de Produit",
    description: "Annonce de nouveau produit avec visuels attractifs",
    icon: "🚀",
    category: "Product",
    prefilledData: {
      title: "Nouveau: [Nom du Produit]",
      keywords: "nouveau produit, innovation, lancement",
      eventDetails: "Caractéristiques principales:\n• [Feature 1]\n• [Feature 2]\n• [Feature 3]\nDisponible dès le: [Date]",
      style: "modern",
      aspectRatio: "1:1"
    },
    promptStructure: {
      subject: "Product launch announcement featuring the new product prominently",
      composition: "Hero product image in center or right third, bold 'NEW' or 'NOUVEAU' badge, feature list with icons, clean modern grid layout",
      action: "Product emerging or being unveiled, sense of innovation and excitement",
      setting: "Clean studio backdrop or contextual usage environment, professional product photography lighting",
      style: "Modern sleek design with gradient accents (tech blue to purple), contemporary fonts, innovative and fresh aesthetic",
      editingInstructions: "Photo-realistic product rendering, crisp text for features, ensure brand colors are accurate, high-quality finish"
    }
  },
  {
    id: "social-media",
    name: "Post Réseaux Sociaux",
    description: "Contenu optimisé pour Instagram, Facebook, etc.",
    icon: "📱",
    category: "Social",
    prefilledData: {
      title: "[Votre Message Principal]",
      keywords: "social media, engagement, partage",
      eventDetails: "Hashtags: #[tag1] #[tag2] #[tag3]\nAppel à l'action: [CTA]",
      style: "creative",
      aspectRatio: "1:1"
    },
    promptStructure: {
      subject: "Social media post with eye-catching visual and engaging message",
      composition: "Square format optimized for Instagram feed, message in upper or center area, visual interest throughout, space for captions",
      action: "Engaging, shareable, encourages interaction and stopping scroll",
      setting: "Trendy aesthetic background, lifestyle context or abstract modern design",
      style: "Creative and colorful with current social media trends, playful typography mix, authentic and relatable vibe",
      editingInstructions: "Optimized for mobile viewing, text size readable on small screens, vibrant colors that pop in feeds, thumb-stopping design"
    }
  },
  {
    id: "restaurant-menu",
    name: "Promotion Restaurant/Food",
    description: "Menu spécial ou promotion culinaire",
    icon: "🍽️",
    category: "Food",
    prefilledData: {
      title: "Menu Spécial - [Nom du Restaurant]",
      keywords: "restaurant, food, gastronomie, menu",
      eventDetails: "Entrée: [Plat]\nPlat principal: [Plat]\nDessert: [Plat]\nPrix: [Prix]€",
      style: "elegant",
      aspectRatio: "3:4"
    },
    promptStructure: {
      subject: "Restaurant menu or food promotion with appetizing presentation",
      composition: "Elegant menu layout with sections clearly separated, restaurant name/logo at top, pricing clearly visible, appetizing food imagery",
      action: "Dishes presented in mouth-watering appeal, steam rising, fresh ingredients visible",
      setting: "Upscale restaurant ambiance or rustic kitchen setting depending on cuisine type",
      style: "Elegant design with sophisticated fonts (serif for headers), warm inviting colors (deep burgundy, cream, gold), high-end dining aesthetic",
      editingInstructions: "Food photography with professional lighting, rich colors that enhance appetite appeal, legible pricing and menu items"
    }
  },
  {
    id: "real-estate",
    name: "Immobilier",
    description: "Annonce immobilière professionnelle",
    icon: "🏠",
    category: "Real Estate",
    prefilledData: {
      title: "À Vendre/Louer - [Type de bien]",
      keywords: "immobilier, maison, appartement, vente",
      eventDetails: "Surface: [X]m²\nPièces: [X]\nPrix: [Prix]€\nLocalisation: [Quartier/Ville]\nContact: [Téléphone]",
      style: "professional",
      aspectRatio: "4:3"
    },
    promptStructure: {
      subject: "Real estate listing flyer showcasing property features",
      composition: "Main property photo as hero image, key details in organized info boxes, agent/agency branding, floor plan or additional photos in grid",
      action: "Inviting, welcoming property presentation that highlights best features",
      setting: "Well-lit property exterior or interior showing best angle, professional architectural photography",
      style: "Professional real estate design with clean fonts, trustworthy blue or green color scheme, modern and credible aesthetic",
      editingInstructions: "Crystal clear property photos, accurate color representation, all text details perfectly legible, professional agency standards"
    }
  },
  {
    id: "workshop-education",
    name: "Formation/Workshop",
    description: "Annonce de cours, atelier ou formation",
    icon: "📚",
    category: "Education",
    prefilledData: {
      title: "Workshop: [Nom de la formation]",
      keywords: "formation, atelier, apprentissage, éducation",
      eventDetails: "Formateur: [Nom]\nDate: [Date]\nDurée: [X] heures\nNiveau: [Débutant/Intermédiaire/Avancé]\nInscription: [Lien/Email]",
      style: "minimal",
      aspectRatio: "16:9"
    },
    promptStructure: {
      subject: "Educational workshop or training session promotional flyer",
      composition: "Horizontal layout with workshop title prominently displayed, instructor credentials highlighted, schedule and topics in organized list format",
      action: "Learning and growth visualization, knowledge transfer symbolism",
      setting: "Modern classroom or professional training environment, clean educational setting",
      style: "Minimal and clean design with educational blues and greens, clear hierarchy with readable fonts, professional learning aesthetic",
      editingInstructions: "All session details clearly readable, professional and approachable tone, information architecture prioritizes key details"
    }
  },
  {
    id: "fitness-sports",
    name: "Fitness/Sports",
    description: "Événement sportif ou promotion fitness",
    icon: "💪",
    category: "Sports",
    prefilledData: {
      title: "[Nom de l'événement sportif]",
      keywords: "sport, fitness, santé, entraînement",
      eventDetails: "Date: [Date]\nLieu: [Adresse]\nInscription: [Prix/Lien]\nNiveau: [Tous niveaux/Spécifique]",
      style: "vibrant",
      aspectRatio: "9:16"
    },
    promptStructure: {
      subject: "Dynamic fitness or sports event promotional poster",
      composition: "Vertical story format with energetic athlete imagery, event name in bold impact font, motivational tagline, registration details visible",
      action: "Dynamic movement captured mid-action, energy and motivation radiating, active lifestyle depicted",
      setting: "Gym, outdoor sports venue, or fitness studio with energetic atmosphere",
      style: "Vibrant energetic colors (orange, red, electric yellow), bold impactful typography, motivational and powerful aesthetic",
      editingInstructions: "High energy visual impact, motion blur or action frozen dramatically, text overlays with high contrast for readability over dynamic backgrounds"
    }
  }
];

export const getTemplateById = (id: string): FlyerTemplate | undefined => {
  return flyerTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string): FlyerTemplate[] => {
  return flyerTemplates.filter(template => template.category === category);
};

export const categories = Array.from(new Set(flyerTemplates.map(t => t.category)));

import React from 'react';

/**
 * Botanical Leaf Border Illustrations matching the reference design
 */
export function BotanicalHeader() {
  return (
    <div className="botanical-header flex justify-between items-start p-2 pointer-events-none z-10">
      {/* Top Left Leaf Pattern */}
      <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 20C30 5 60 15 80 50C40 60 20 40 10 20Z" fill="#7a9a60" opacity="0.6"/>
        <path d="M5 40C25 30 55 45 70 85C35 85 15 65 5 40Z" fill="#587843" opacity="0.5"/>
        <circle cx="25" cy="15" r="3" fill="#e57373"/>
        <circle cx="45" cy="25" r="2.5" fill="#e57373"/>
        <circle cx="65" cy="40" r="3" fill="#e57373"/>
      </svg>

      {/* Top Right Leaf Pattern */}
      <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}>
        <path d="M10 20C30 5 60 15 80 50C40 60 20 40 10 20Z" fill="#7a9a60" opacity="0.6"/>
        <path d="M5 40C25 30 55 45 70 85C35 85 15 65 5 40Z" fill="#587843" opacity="0.5"/>
        <circle cx="25" cy="15" r="3" fill="#e57373"/>
        <circle cx="45" cy="25" r="2.5" fill="#e57373"/>
      </svg>
    </div>
  );
}

export function BotanicalFooter() {
  return (
    <div className="botanical-footer flex justify-between items-end p-2 pointer-events-none z-10">
      {/* Bottom Left Leaf Pattern */}
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 90C10 60 30 30 70 20C60 60 40 80 20 90Z" fill="#7a9a60" opacity="0.5"/>
        <circle cx="35" cy="70" r="3" fill="#e57373"/>
      </svg>

      {/* Bottom Right Leaf Pattern */}
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}>
        <path d="M20 90C10 60 30 30 70 20C60 60 40 80 20 90Z" fill="#7a9a60" opacity="0.5"/>
        <circle cx="35" cy="70" r="3" fill="#e57373"/>
      </svg>
    </div>
  );
}

export function BrainArtwork() {
  return (
    <div className="relative flex items-center justify-center my-4">
      {/* Glowing light bulb & gear graphics from reference image */}
      <svg width="220" height="200" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Lightbulb (top left) */}
        <path d="M50 45C50 35 58 27 68 27C78 27 86 35 86 45C86 52 82 58 76 61V68H60V61C54 58 50 52 50 45Z" fill="#facc15"/>
        <rect x="62" y="70" width="12" height="6" fill="#eab308" rx="2"/>

        {/* Gears (top right) */}
        <circle cx="170" cy="40" r="16" stroke="#4b5563" strokeWidth="4" strokeDasharray="4 4"/>
        <circle cx="170" cy="40" r="6" fill="#4b5563"/>
        <circle cx="190" cy="65" r="12" stroke="#6b7280" strokeWidth="3" strokeDasharray="3 3"/>

        {/* Brain Main Shape */}
        <path d="M70 120C55 110 50 90 65 75C80 60 105 65 120 75C135 65 160 60 175 75C190 90 185 110 170 120C185 135 180 160 165 170C150 180 130 170 120 160C110 170 90 180 75 170C60 160 55 135 70 120Z" fill="#f87171" opacity="0.85"/>
        
        {/* Brain Folding Details */}
        <path d="M90 95C100 110 115 100 120 115C125 100 140 110 150 95" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
        <path d="M80 130C95 140 105 130 120 145C135 130 145 140 160 130" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>

        {/* Plant leaves surrounding brain base */}
        <path d="M40 155C60 145 90 165 105 190C70 190 50 175 40 155Z" fill="#587843" opacity="0.6"/>
        <path d="M200 155C180 145 150 165 135 190C170 190 190 175 200 155Z" fill="#587843" opacity="0.6"/>
      </svg>
    </div>
  );
}

export function QuizArtwork() {
  return (
    <div className="relative flex items-center justify-center my-4">
      <svg width="220" height="190" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Paper Document */}
        <rect x="40" y="20" width="110" height="150" rx="12" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2"/>
        <line x1="55" y1="40" x2="135" y2="40" stroke="#818cf8" strokeWidth="4" strokeLinecap="round"/>
        <line x1="55" y1="60" x2="115" y2="60" stroke="#c7d2fe" strokeWidth="4" strokeLinecap="round"/>
        <line x1="55" y1="80" x2="130" y2="80" stroke="#c7d2fe" strokeWidth="4" strokeLinecap="round"/>
        <line x1="55" y1="100" x2="105" y2="100" stroke="#c7d2fe" strokeWidth="4" strokeLinecap="round"/>

        {/* Student Character from image */}
        <circle cx="190" cy="55" r="14" fill="#312e81"/>
        <path d="M175 75C175 75 190 70 205 75L215 120H170L175 75Z" fill="#0d9488"/>
        <path d="M180 120L175 180H190L195 120" fill="#312e81"/>
        <path d="M200 120L205 180H220L215 120" fill="#312e81"/>

        {/* Potted Plant */}
        <rect x="15" y="140" width="20" height="25" rx="4" fill="#fb923c"/>
        <path d="M25 140C20 125 10 120 5 125C15 135 20 140 25 140Z" fill="#4d7c0f"/>
        <path d="M25 140C30 125 40 120 45 125C35 135 30 140 25 140Z" fill="#4d7c0f"/>
      </svg>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Zap, Crown, Shield, 
  Sparkles, Medal, Dumbbell, Calendar, Apple, 
  Lock, X, Award, Check, Activity, TrendingUp,
  Compass
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/BottomNav';

interface Criterion {
  name: string;
  target: string;
  current: string;
  completed: boolean;
}

interface Badge {
  id: string;
  name: string;
  category: 'camera' | 'streak' | 'habits' | 'diet' | 'onboarding';
  desc: string;
  unlocked: boolean;
  xp: number;
  tier: 'DIAMOND' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE';
  unlockedAt?: string;
  criteria: Criterion[];
}

interface Tier {
  name: 'DIAMOND' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE';
  desc: string;
  colorClass: string;
  glowClass: string;
  borderClass: string;
  textClass: string;
  accentColor: string;
  bgColor: string;
  badges: Badge[];
}

// Premium SVG Medal Renderer (Athletic Trophies Style with Metallic Shimmer)
const BadgeVisual = ({ id, tier, unlocked, isHovered }: { id: string; tier: string; unlocked: boolean; isHovered?: boolean }) => {
  const colors = {
    DIAMOND: {
      primary: '#A855F7',
      secondary: '#6366F1',
      glow: 'rgba(168, 85, 247, 0.45)',
      bg: 'rgba(168, 85, 247, 0.12)'
    },
    PLATINUM: {
      primary: '#06B6D4',
      secondary: '#3B82F6',
      glow: 'rgba(6, 182, 212, 0.45)',
      bg: 'rgba(6, 182, 212, 0.12)'
    },
    GOLD: {
      primary: '#FBBF24',
      secondary: '#EA580C',
      glow: 'rgba(251, 191, 36, 0.45)',
      bg: 'rgba(251, 191, 36, 0.12)'
    },
    SILVER: {
      primary: '#CBD5E1',
      secondary: '#64748B',
      glow: 'rgba(203, 213, 225, 0.35)',
      bg: 'rgba(203, 213, 225, 0.1)'
    },
    BRONZE: {
      primary: '#F97316',
      secondary: '#7C2D12',
      glow: 'rgba(249, 115, 22, 0.35)',
      bg: 'rgba(249, 115, 22, 0.1)'
    }
  }[tier as 'DIAMOND' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE'] || {
    primary: '#FFF',
    secondary: '#888',
    glow: 'rgba(255,255,255,0.1)',
    bg: 'rgba(255,255,255,0.05)'
  };

  const renderIconContent = () => {
    switch (id) {
      // DIAMOND
      case 'd1': // Diamond Legend (3D Faceted Diamond & Crown)
        return (
          <g>
            {/* Top crown */}
            <path d="M42 22 L45 28 L50 25 L55 28 L58 22 L53 24 L50 20 L47 24 Z" fill="url(#grad-GOLD-inner)" stroke="#FFF" strokeWidth="0.5" />
            <circle cx="50" cy="19" r="1" fill="#FEF08A" />
            
            {/* 3D Faceted Diamond */}
            {/* Top facets */}
            <polygon points="50,30 34,42 42,42" fill="#D8B4FE" opacity="0.95" />
            <polygon points="50,30 42,42 50,42" fill="#A855F7" />
            <polygon points="50,30 50,42 58,42" fill="#9333EA" />
            <polygon points="50,30 58,42 66,42" fill="#7E22CE" opacity="0.95" />
            
            {/* Bottom facets */}
            <polygon points="34,42 50,68 42,42" fill="#701A75" />
            <polygon points="42,42 50,68 50,42" fill="#4C1D95" />
            <polygon points="50,42 50,68 58,42" fill="#3B0764" />
            <polygon points="58,42 50,68 66,42" fill="#581C87" />
            
            {/* Shiny highlights */}
            <circle cx="34" cy="42" r="1.2" fill="#FFF" />
            <circle cx="66" cy="42" r="1.2" fill="#FFF" />
            <circle cx="50" cy="30" r="1" fill="#FFF" />
            <polygon points="50,26 51,28 53,28 51,29 50,31 49,29 47,28 49,28" fill="#FFF" />
          </g>
        );
      case 'd2': // Diamond Beast (3D Zap)
        return (
          <g>
            {/* Extruded Side Shadow */}
            <polygon points="53,25 39,47 48,47 43,67 45,68 51,49 42,49 55,27" fill="#3B0764" />
            {/* Front lightning face */}
            <polygon points="55,25 37,48 47,48 42,68 58,45 49,45" fill="url(#grad-lightning)" stroke="#E9D5FF" strokeWidth="0.75" />
            {/* Glowing sparkle details */}
            <path d="M30 35 L32 37 L30 39 L28 37 Z" fill="#F472B6" />
            <path d="M68 52 L70 54 L68 56 L66 54 Z" fill="#F472B6" />
          </g>
        );
      case 'd3': // Ultimate Athlete (Winged Medal)
        return (
          <g>
            {/* Wings */}
            {/* Left wing feathers */}
            <path d="M38 46 C28 38, 22 43, 22 53 C22 56, 26 60, 32 58 C30 54, 32 48, 38 46 Z" fill="url(#grad-wing)" opacity="0.85" />
            <path d="M36 50 C26 44, 24 48, 24 56 C24 58, 28 61, 32 59" fill="none" stroke="url(#grad-wing-stroke)" strokeWidth="1" />
            
            {/* Right wing feathers */}
            <path d="M62 46 C72 38, 78 43, 78 53 C78 56, 74 60, 68 58 C70 54, 68 48, 62 46 Z" fill="url(#grad-wing)" opacity="0.85" />
            <path d="M64 50 C74 44, 76 48, 76 56 C76 58, 72 61, 68 59" fill="none" stroke="url(#grad-wing-stroke)" strokeWidth="1" />
            
            {/* Main Crest Shield */}
            <path d="M50 33 L63 38 V53 C63 61, 50 67, 50 67 C50 67, 37 61, 37 53 V38 Z" fill="url(#grad-shield-3d)" stroke="#F3E8FF" strokeWidth="1.25" />
            <path d="M43 48 L48 53 L57 44" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      
      // PLATINUM
      case 'p1': // Platinum Warrior (3D Silver Trophy)
        return (
          <g>
            {/* Left Handle */}
            <path d="M39 37 C31 37, 29 47, 37 51" fill="none" stroke="url(#grad-platinum-cup)" strokeWidth="2.5" strokeLinecap="round" />
            {/* Right Handle */}
            <path d="M61 37 C69 37, 71 47, 63 51" fill="none" stroke="url(#grad-platinum-cup)" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Base stand */}
            <polygon points="41,65 59,65 57,59 43,59" fill="url(#grad-platinum-cup)" />
            <rect x="38" y="65" width="24" height="4" rx="1.5" fill="url(#grad-platinum-cup-shadow)" />
            {/* Cup Stem */}
            <rect x="46" y="54" width="8" height="6" fill="url(#grad-platinum-cup)" />
            
            {/* Cup Bowl (3D Beveled) */}
            <path d="M36 33 H64 L61 54 C61 54, 50 59, 50 59 C50 59, 39 54, 39 54 Z" fill="url(#grad-platinum-cup)" stroke="#E2E8F0" strokeWidth="1" />
            {/* Rim reflection ellipse */}
            <ellipse cx="50" cy="33" rx="14" ry="2.5" fill="url(#grad-platinum-cup-shadow)" />
            
            {/* Blue Star decoration on cup */}
            <path d="M50 39 L52 43 L57 43 L53 46 L55 50 L50 48 L45 50 L47 46 L43 43 L48 43 Z" fill="#22D3EE" />
          </g>
        );
      case 'p2': // Platinum Elite (3D Beveled Silver Star)
        return (
          <g>
            {/* 3D Star: 5 Points (faceted light/dark sides) */}
            {/* Point 1 (Top) */}
            <polygon points="50,20 50,46 58,40" fill="#F8FAFC" />
            <polygon points="50,20 50,46 42,40" fill="#94A3B8" />
            
            {/* Point 2 (Right) */}
            <polygon points="76,40 50,46 63,52" fill="#E2E8F0" />
            <polygon points="76,40 50,46 58,40" fill="#64748B" />
            
            {/* Point 3 (Bottom Right) */}
            <polygon points="65,70 50,46 50,56" fill="#F8FAFC" />
            <polygon points="65,70 50,46 63,52" fill="#475569" />
            
            {/* Point 4 (Bottom Left) */}
            <polygon points="35,70 50,46 37,52" fill="#CBD5E1" />
            <polygon points="35,70 50,46 50,56" fill="#334155" />
            
            {/* Point 5 (Left) */}
            <polygon points="24,40 50,46 42,40" fill="#FFFFFF" />
            <polygon points="24,40 50,46 37,52" fill="#475569" />
            
            {/* Center diamond spark */}
            <circle cx="50" cy="46" r="2.5" fill="#22D3EE" />
          </g>
        );
      case 'p3': // Diet Champion (Laurel Wreath & Apple/Shield)
        return (
          <g>
            {/* Wreath dotted ring */}
            <circle cx="50" cy="50" r="18" fill="none" stroke="url(#grad-platinum-cup)" strokeWidth="2.5" strokeDasharray="3 3" />
            {/* Leaf curves */}
            <path d="M32 50 Q32 37 43 33 M68 50 Q68 37 57 33 M32 50 Q32 63 43 67 M68 50 Q68 63 57 67" fill="none" stroke="#22D3EE" strokeWidth="1.2" />
            
            {/* Center Shield (Heart/Apple hybrid shape) */}
            <path d="M50 37 C56 31, 63 41, 59 51 C55 61, 50 64, 50 64 C50 64, 45 61, 41 51 C37 41, 44 31, 50 37 Z" fill="url(#grad-platinum-shield)" stroke="#FFF" strokeWidth="1.2" />
            {/* Apple Stem */}
            <path d="M50 37 Q52 32 57 32" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        );

      // GOLD
      case 'g1': // Gold Fitness Pro (3D Gold Lion Head)
        return (
          <g>
            {/* Gold lion mane background silhouette */}
            <path d="M50 28 L58 30 L63 24 L61 33 L69 33 L64 41 L71 45 L62 50 L65 59 L55 56 L50 64 L45 56 L35 59 L38 50 L29 45 L36 41 L31 33 L39 33 L37 24 L42 30 Z" fill="#92400E" stroke="#FBBF24" strokeWidth="1.25" />
            
            {/* Faceted geometric gold face */}
            {/* Forehead */}
            <polygon points="50,31 43,38 57,38" fill="#FDE047" />
            {/* Nose bridge */}
            <polygon points="50,31 46,47 54,47" fill="#FBBF24" />
            <polygon points="50,31 46,47 43,38" fill="#D97706" />
            <polygon points="50,31 54,47 57,38" fill="#FEF08A" />
            {/* Cheeks */}
            <polygon points="43,38 46,47 37,45" fill="#D97706" />
            <polygon points="57,38 54,47 63,45" fill="#FDE047" />
            {/* Snout */}
            <polygon points="46,47 50,53 54,47" fill="#F59E0B" />
            <polygon points="46,47 50,53 43,51" fill="#B45309" />
            <polygon points="54,47 50,53 57,51" fill="#FDE047" />
            {/* Chin */}
            <polygon points="50,53 46,57 54,57" fill="#78350F" />
            {/* Eyes */}
            <polygon points="46,40 48,42 45,42" fill="#FFF" />
            <polygon points="54,40 52,42 55,42" fill="#FFF" />
          </g>
        );
      case 'g2': // Endurance Master (Stopwatch & Gold Flame)
        return (
          <g>
            {/* Stopwatch Outer Ring */}
            <circle cx="50" cy="51" r="16" fill="none" stroke="url(#grad-gold-flame-border)" strokeWidth="3.2" />
            {/* Knobs */}
            <rect x="48" y="31" width="4" height="4" fill="url(#grad-gold-flame-border)" />
            <circle cx="50" cy="30" r="2.2" fill="#FDE047" />
            <path d="M61 36 L64 33" fill="none" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
            
            {/* 3D Flame */}
            {/* Outer red-orange flame */}
            <path d="M50 61 C57 61, 61 52, 57 44 C53 48, 51 41, 50 36 C49 41, 47 48, 43 44 C39 52, 43 61, 50 61 Z" fill="#EA580C" />
            {/* Mid golden flame */}
            <path d="M50 61 C55 61, 58 55, 55 49 C52 52, 51 46, 50 41 C49 46, 48 52, 45 49 C42 55, 45 61, 50 61 Z" fill="#FBBF24" />
            {/* Inner yellow-white flame core */}
            <path d="M50 61 C53 61, 55 57, 53 53 C51 55, 50 51, 50 47 C50 51, 49 55, 47 53 C45 57, 47 61, 50 61 Z" fill="#FEF08A" />
          </g>
        );
      case 'g3': // Strength Builder (Gold 3D Progress Arrow)
        return (
          <g>
            {/* Extruded shadow block */}
            <path d="M37 56 L47 46 L54 51 L64 39 H56 V36 H67 V47 H64 L64 41 L54 53 L47 48 L38 58 Z" fill="#78350F" />
            {/* Front gold arrow face */}
            <path d="M35 55 L45 45 L52 50 L62 38 H54 V35 H65 V46 H62 L62 40 L52 52 L45 47 L36 57 Z" fill="url(#grad-GOLD-inner)" stroke="#FFF" strokeWidth="0.5" />
            
            {/* Base block metrics */}
            <rect x="33" y="60" width="9" height="4.5" rx="1.2" fill="#78350F" />
            <rect x="45" y="60" width="9" height="4.5" rx="1.2" fill="#D97706" />
            <rect x="57" y="60" width="9" height="4.5" rx="1.2" fill="#FDE047" />
          </g>
        );

      // SILVER
      case 's1': // Silver Target (3D Target & Sparkle)
        return (
          <g>
            {/* Target rings */}
            <circle cx="50" cy="50" r="18" fill="url(#grad-silver-target-dark)" stroke="url(#grad-silver-target-light)" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="12" fill="url(#grad-silver-target-light)" stroke="url(#grad-silver-target-dark)" strokeWidth="1.25" />
            <circle cx="50" cy="50" r="6" fill="#EF4444" />
            <circle cx="50" cy="50" r="2.5" fill="#B91C1C" />
            
            {/* Silver arrow hitting the center */}
            <line x1="26" y1="74" x2="46" y2="54" stroke="#F1F5F9" strokeWidth="1.75" strokeLinecap="round" />
            {/* Fletching */}
            <polygon points="24,76 21,83 28,80 30,74" fill="#64748B" />
            <polygon points="26,74 23,81 30,78 32,72" fill="#94A3B8" />
            {/* Tip */}
            <polygon points="45,55 47,49 51,53" fill="#E2E8F0" />
            
            {/* Highlight spark */}
            <polygon points="50,42 51,45 54,45 52,47 53,50 50,48 47,50 48,47 46,45 49,45" fill="#FFF" />
          </g>
        );
      case 's2': // Silver Consistent (3D Hexagon Star Shield)
        return (
          <g>
            {/* Silver shield */}
            <path d="M50 31 L65 35 V52 C65 61, 50 66, 50 66 C50 66, 35 61, 35 52 V31 Z" fill="url(#grad-silver-target-dark)" stroke="url(#grad-silver-target-light)" strokeWidth="1.5" />
            
            {/* Faceted 3D Silver Star inside shield */}
            <g className="translate-y-1">
              <polygon points="50,33 50,45 57,39" fill="#FFF" />
              <polygon points="50,33 50,45 43,39" fill="#94A3B8" />
              <polygon points="71,39 50,45 61,50" fill="#E2E8F0" />
              <polygon points="71,39 50,45 57,39" fill="#64748B" />
              <polygon points="63,65 50,45 50,53" fill="#FFF" />
              <polygon points="63,65 50,45 61,50" fill="#475569" />
              <polygon points="37,65 50,45 39,50" fill="#E2E8F0" />
              <polygon points="37,65 50,45 50,53" fill="#334155" />
              <polygon points="29,39 50,45 43,39" fill="#F8FAFC" />
              <polygon points="29,39 50,45 39,50" fill="#475569" />
            </g>
          </g>
        );
      case 's3': // Silver Athlete (3D Wing)
        return (
          <g>
            {/* Wing shadow */}
            <path d="M68 33 C68 33, 51 37, 43 47 C37 54, 33 63, 33 63 C33 63, 43 59, 51 55 C59 51, 68 43, 68 33 Z" fill="#334155" />
            {/* Wing primary feathers (light chrome) */}
            <path d="M68 31 C68 31, 53 35, 41 45 C35 51, 31 59, 31 59 C31 59, 41 55, 49 51 C57 47, 68 37, 68 31 Z" fill="url(#grad-silver-target-light)" stroke="#FFF" strokeWidth="0.5" />
            {/* Secondary feather layer */}
            <path d="M64 39 C64 39, 51 43, 43 51 C39 56, 35 63, 35 63 C35 63, 43 59, 49 55 C55 51, 64 45, 64 39 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="0.5" />
            {/* Small tertiary layer */}
            <path d="M60 47 C60 47, 49 51, 43 57 C41 60, 37 67, 37 67 C37 67, 43 64, 47 61 C51 58, 60 53, 60 47 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="0.5" />
          </g>
        );

      // BRONZE
      case 'b1': // Bronze Starter (3D Bronze Barbell)
        return (
          <g>
            {/* Shaft */}
            <rect x="28" y="47" width="44" height="6" rx="2" fill="url(#grad-bronze-barbell)" stroke="#7C2D12" strokeWidth="0.8" />
            <line x1="37" y1="47" x2="37" y2="53" stroke="#431407" strokeWidth="1.5" />
            <line x1="63" y1="47" x2="63" y2="53" stroke="#431407" strokeWidth="1.5" />
            
            {/* Left stacked weights */}
            <rect x="23" y="36" width="6" height="28" rx="2" fill="url(#grad-bronze-barbell-dark)" stroke="#7C2D12" strokeWidth="1" />
            <rect x="16" y="40" width="6" height="20" rx="2" fill="url(#grad-bronze-barbell)" stroke="#7C2D12" strokeWidth="1" />
            <rect x="29" y="44" width="2" height="12" rx="0.5" fill="#EA580C" />
            
            {/* Right stacked weights */}
            <rect x="71" y="36" width="6" height="28" rx="2" fill="url(#grad-bronze-barbell-dark)" stroke="#7C2D12" strokeWidth="1" />
            <rect x="78" y="40" width="6" height="20" rx="2" fill="url(#grad-bronze-barbell)" stroke="#7C2D12" strokeWidth="1" />
            <rect x="69" y="44" width="2" height="12" rx="0.5" fill="#EA580C" />
            
            {/* Specular line */}
            <line x1="29" y1="49" x2="71" y2="49" stroke="#FFEDD5" strokeWidth="1.25" opacity="0.65" />
          </g>
        );
      case 'b2': // Bronze Performer (Bronze Shield & Flexing Silhouette)
        return (
          <g>
            {/* Bronze crest */}
            <path d="M50 33 L64 37 V52 C64 61, 50 66, 50 66 C50 66, 36 61, 36 52 V37 Z" fill="url(#grad-bronze-barbell-dark)" stroke="url(#grad-bronze-barbell)" strokeWidth="1.5" />
            {/* Silhouette details */}
            <circle cx="50" cy="41" r="2.8" fill="#FFEDD5" />
            <polygon points="50,44 45,53 55,53" fill="#EA580C" />
            <path d="M45 47 Q41 41 38 45" fill="none" stroke="#FFEDD5" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M55 47 Q59 41 62 45" fill="none" stroke="#FFEDD5" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="44" y="55" width="12" height="2" fill="#EA580C" />
          </g>
        );
      case 'b3': // Bronze Challenger (Bronze Chat Bubble & Star)
        return (
          <g>
            {/* Chat Bubble outline */}
            <path d="M33 37 H67 C69 37, 71 39, 71 41 V53 C71 55, 69 57, 67 57 H45 L35 64 V57 H33 C31 57, 29 55, 29 53 V41 C29 39, 31 37, 33 37 Z" fill="url(#grad-bronze-barbell)" stroke="#7C2D12" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Chat Lines */}
            <line x1="38" y1="44" x2="62" y2="44" stroke="#431407" strokeWidth="2" strokeLinecap="round" />
            <line x1="38" y1="50" x2="54" y2="50" stroke="#431407" strokeWidth="2" strokeLinecap="round" />
            {/* Little copper star */}
            <polygon points="62,50 63,52 65,52 63,53 64,55 62,54 60,55 61,53 59,52 61,52" fill="#FFEDD5" />
          </g>
        );

      default:
        return null;
    }
  };

  const renderWrapper = () => {
    switch (tier) {
      case 'DIAMOND':
        return (
          <g>
            {/* Ornate Winged Shield Frame */}
            <path 
              d="M50 10 C66 10, 86 18, 86 46 C86 71, 50 91, 50 91 C50 91, 14 71, 14 46 C14 18, 34 10, 50 10 Z" 
              fill="url(#bg-grad-DIAMOND)" 
              stroke="url(#grad-DIAMOND-border)" 
              strokeWidth="4" 
              filter={unlocked ? 'url(#glow-DIAMOND)' : undefined}
            />
            <path 
              d="M50 18 C61 18, 77 24, 77 46 C77 66, 50 82, 50 82 C50 82, 23 66, 23 46 C23 24, 39 18, 50 18 Z" 
              fill="#09090b" 
              stroke="url(#grad-DIAMOND-inner)" 
              strokeWidth="1.5" 
            />
          </g>
        );
      case 'PLATINUM':
        return (
          <g>
            {/* Heavy Octagonal Plate Frame */}
            <path 
              d="M50 11 L81 19 L83 51 L50 89 L17 51 L19 19 Z" 
              fill="url(#bg-grad-PLATINUM)" 
              stroke="url(#grad-PLATINUM-border)" 
              strokeWidth="4" 
              strokeLinejoin="round"
              filter={unlocked ? 'url(#glow-PLATINUM)' : undefined}
            />
            <path 
              d="M50 18 L75 24 L77 49 L50 80 L23 49 L25 24 Z" 
              fill="#09090b" 
              stroke="url(#grad-PLATINUM-inner)" 
              strokeWidth="1.5" 
              strokeLinejoin="round"
            />
          </g>
        );
      case 'GOLD':
        return (
          <g>
            {/* Golden leaves backing */}
            <g stroke="url(#grad-GOLD-border)" strokeWidth="1.25" fill="url(#grad-GOLD-leaf)">
              {/* Left leaves */}
              <path d="M22 62 C13 56, 17 38, 27 34 C25 40, 21 48, 23 54" />
              <path d="M25 46 C19 40, 23 26, 33 24 C31 30, 27 38, 27 42" />
              <path d="M33 32 C29 24, 35 12, 43 14 C39 20, 37 26, 35 30" />
              {/* Right leaves */}
              <path d="M78 62 C87 56, 83 38, 73 34 C75 40, 79 48, 77 54" />
              <path d="M75 46 C81 40, 77 26, 67 24 C69 30, 73 38, 73 42" />
              <path d="M67 32 C71 24, 65 12, 57 14 C61 20, 63 26, 65 30" />
            </g>
            {/* Main Gold Crest */}
            <path 
              d="M50 14 L77 24 V54 C77 71, 50 85, 50 85 C50 85, 23 71, 23 54 V24 Z" 
              fill="url(#bg-grad-GOLD)" 
              stroke="url(#grad-GOLD-border)" 
              strokeWidth="3.5" 
              strokeLinejoin="round"
              filter={unlocked ? 'url(#glow-GOLD)' : undefined}
            />
            <path 
              d="M50 20 L71 28 V51 C71 65, 50 77, 50 77 C50 77, 29 65, 29 51 V28 Z" 
              fill="#09090b" 
              stroke="url(#grad-GOLD-inner)" 
              strokeWidth="1.5" 
              strokeLinejoin="round"
            />
          </g>
        );
      case 'SILVER':
        return (
          <g>
            {/* Hexagon Frame with Rivets */}
            <polygon 
              points="50,11 83,29 83,71 50,89 17,71 17,29" 
              fill="url(#bg-grad-SILVER)" 
              stroke="url(#grad-SILVER-border)" 
              strokeWidth="4" 
              strokeLinejoin="round"
              filter={unlocked ? 'url(#glow-SILVER)' : undefined}
            />
            <polygon 
              points="50,17 77,32 77,68 50,83 23,68 23,32" 
              fill="#09090b" 
              stroke="url(#grad-SILVER-inner)" 
              strokeWidth="1.5" 
              strokeLinejoin="round"
            />
            {/* Studs */}
            <circle cx="50" cy="14" r="2" fill="url(#grad-SILVER-rivet)" />
            <circle cx="80" cy="31" r="2" fill="url(#grad-SILVER-rivet)" />
            <circle cx="80" cy="69" r="2" fill="url(#grad-SILVER-rivet)" />
            <circle cx="50" cy="86" r="2" fill="url(#grad-SILVER-rivet)" />
            <circle cx="20" cy="69" r="2" fill="url(#grad-SILVER-rivet)" />
            <circle cx="20" cy="31" r="2" fill="url(#grad-SILVER-rivet)" />
          </g>
        );
      case 'BRONZE':
        return (
          <g>
            {/* Heavy Hexagon Shield Frame */}
            <polygon 
              points="50,13 81,30 81,70 50,87 19,70 19,30" 
              fill="url(#bg-grad-BRONZE)" 
              stroke="url(#grad-BRONZE-border)" 
              strokeWidth="4" 
              strokeLinejoin="round"
              filter={unlocked ? 'url(#glow-BRONZE)' : undefined}
            />
            <polygon 
              points="50,19 75,33 75,67 50,81 25,67 25,33" 
              fill="#09090b" 
              stroke="url(#grad-BRONZE-inner)" 
              strokeWidth="1.5" 
              strokeLinejoin="round"
            />
            {/* Accent Star at bottom */}
            <path d="M50 75 L52 79 L57 79 L53 82 L55 86 L50 83 L45 86 L47 82 L43 79 L48 79 Z" fill="url(#grad-BRONZE-inner)" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center medal-shine-container rounded-full">
      {/* Spotlight behind unlocked badge */}
      {unlocked && (
        <div 
          className="absolute w-[68px] h-[68px] rounded-full filter blur-[10px] opacity-40 transition-transform duration-500"
          style={{ 
            backgroundColor: colors.primary,
            transform: isHovered ? 'scale(1.15)' : 'scale(1.0)'
          }}
        />
      )}

      {/* Shimmer sweep overlay */}
      {unlocked && (
        <div className="absolute inset-0 rounded-full overflow-hidden z-20 pointer-events-none">
          <div className="medal-shine-overlay" />
        </div>
      )}

      <svg 
        viewBox="0 0 100 100" 
        className={`w-[82px] h-[82px] transition-all duration-500 z-10`}
        style={{
          transform: isHovered && unlocked ? 'rotate(5deg) scale(1.05)' : 'none',
          filter: unlocked ? undefined : 'grayscale(100%) opacity(0.2)'
        }}
      >
        <defs>
          {/* Bevel and Glow Filters */}
          <filter id="glow-DIAMOND" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4.5" floodColor="#A855F7" floodOpacity="0.8" />
          </filter>
          <filter id="glow-PLATINUM" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4.5" floodColor="#06B6D4" floodOpacity="0.8" />
          </filter>
          <filter id="glow-GOLD" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4.5" floodColor="#FBBF24" floodOpacity="0.8" />
          </filter>
          <filter id="glow-SILVER" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#CBD5E1" floodOpacity="0.6" />
          </filter>
          <filter id="glow-BRONZE" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F97316" floodOpacity="0.6" />
          </filter>

          {/* Core Gem/Metal Centerpiece Gradients */}
          <linearGradient id="grad-lightning" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="40%" stopColor="#F59E0B" />
            <stop offset="85%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="grad-wing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="grad-wing-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
          <linearGradient id="grad-shield-3d" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id="grad-platinum-cup" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#E2E8F0" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="grad-platinum-cup-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="grad-platinum-shield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
          <linearGradient id="grad-gold-flame-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="grad-silver-target-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="grad-silver-target-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="grad-bronze-barbell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="50%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>
          <linearGradient id="grad-bronze-barbell-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="50%" stopColor="#9A3412" />
            <stop offset="100%" stopColor="#431407" />
          </linearGradient>

          {/* Diamond Plate Gradients */}
          <linearGradient id="grad-DIAMOND-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D0FE" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#581C87" />
          </linearGradient>
          <linearGradient id="grad-DIAMOND-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8B4FE" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <radialGradient id="bg-grad-DIAMOND" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B0764" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
          </radialGradient>

          {/* Platinum Plate Gradients */}
          <linearGradient id="grad-PLATINUM-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="grad-PLATINUM-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#155E75" />
          </linearGradient>
          <radialGradient id="bg-grad-PLATINUM" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#083344" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
          </radialGradient>

          {/* Gold Plate Gradients */}
          <linearGradient id="grad-GOLD-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="grad-GOLD-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <radialGradient id="bg-grad-GOLD" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#451A03" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="grad-GOLD-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Silver Plate Gradients */}
          <linearGradient id="grad-SILVER-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="grad-SILVER-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <radialGradient id="bg-grad-SILVER" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="grad-SILVER-rivet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Bronze Plate Gradients */}
          <linearGradient id="grad-BRONZE-border" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="50%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id="grad-BRONZE-inner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>
          <radialGradient id="bg-grad-BRONZE" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2D0F05" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        {renderWrapper()}
        
        <g className="translate-y-0.5">
          {renderIconContent()}
        </g>
      </svg>
    </div>
  );
};

const INITIAL_TIERS: Tier[] = [
  {
    name: 'DIAMOND',
    desc: 'The ultimate recognition for elite fitness legends.',
    colorClass: 'bg-[#A855F7]/5 border-[#A855F7]/25 text-[#A855F7]',
    glowClass: 'shadow-[0_4px_25px_rgba(168,85,247,0.12)] hover:shadow-[0_8px_30px_rgba(168,85,247,0.25)]',
    borderClass: 'border-[#A855F7]/20',
    textClass: 'text-[#A855F7]',
    accentColor: '#A855F7',
    bgColor: 'rgba(168, 85, 247, 0.04)',
    badges: [
      { 
        id: 'd1', 
        name: 'Diamond Legend', 
        category: 'streak',
        desc: 'Maintain a daily workout streak of 60 consecutive days.', 
        unlocked: true, 
        xp: 5000, 
        tier: 'DIAMOND',
        unlockedAt: '2026-05-15', 
        criteria: [
          { name: 'Daily workout streak log', target: '60 days', current: '60 days', completed: true },
          { name: 'Weekly weight verification checks', target: '8 weeks', current: '8 weeks', completed: true }
        ]
      },
      { 
        id: 'd2', 
        name: 'Diamond Beast', 
        category: 'camera',
        desc: 'Record 300 minutes of intensive camera posture tracking.', 
        unlocked: true, 
        xp: 3000, 
        tier: 'DIAMOND',
        unlockedAt: '2026-06-10', 
        criteria: [
          { name: 'Camera pose detection active log', target: '300 min', current: '300 min', completed: true },
          { name: 'Exercise sets tracked under analysis', target: '50 sets', current: '50 sets', completed: true }
        ]
      },
      { 
        id: 'd3', 
        name: 'Ultimate Athlete', 
        category: 'camera',
        desc: 'Complete all default exercises at 95%+ posture score.', 
        unlocked: false, 
        xp: 8000, 
        tier: 'DIAMOND',
        criteria: [
          { name: 'Average posture rating score', target: '>= 95%', current: '91%', completed: false },
          { name: 'Continuous pull-ups without warning', target: '10 reps', current: '7 reps', completed: false }
        ]
      }
    ]
  },
  {
    name: 'PLATINUM',
    desc: 'For those who go above and beyond.',
    colorClass: 'bg-[#06B6D4]/5 border-[#06B6D4]/25 text-[#06B6D4]',
    glowClass: 'shadow-[0_4px_25px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_30px_rgba(6,182,212,0.25)]',
    borderClass: 'border-[#06B6D4]/20',
    textClass: 'text-[#06B6D4]',
    accentColor: '#06B6D4',
    bgColor: 'rgba(6, 182, 212, 0.04)',
    badges: [
      { 
        id: 'p1', 
        name: 'Platinum Warrior', 
        category: 'camera',
        desc: 'Perfect 10 pullups in a single session.', 
        unlocked: true, 
        xp: 2500, 
        tier: 'PLATINUM',
        unlockedAt: '2026-04-12', 
        criteria: [
          { name: 'Correct posture pullup count', target: '10 reps', current: '10 reps', completed: true },
          { name: 'Wrist-to-shoulder height alignment', target: '>= 90%', current: '96%', completed: true }
        ]
      },
      { 
        id: 'p2', 
        name: 'Platinum Elite', 
        category: 'camera',
        desc: 'Complete 20 posture-correct yoga checks.', 
        unlocked: true, 
        xp: 2000, 
        tier: 'PLATINUM',
        unlockedAt: '2026-05-02', 
        criteria: [
          { name: 'Stable camera posture checks', target: '20 sessions', current: '20 sessions', completed: true },
          { name: 'Tree pose alignment duration', target: '60s', current: '60s', completed: true }
        ]
      },
      { 
        id: 'p3', 
        name: 'Diet Champion', 
        category: 'diet',
        desc: 'Follow diet plans correctly and achieve macro guidelines.', 
        unlocked: true, 
        xp: 1500, 
        tier: 'PLATINUM',
        unlockedAt: '2026-05-28', 
        criteria: [
          { name: 'Follow AI protein target daily', target: '14 days', current: '14 days', completed: true },
          { name: 'Stay below daily carbohydrate limit', target: '14 days', current: '14 days', completed: true }
        ]
      }
    ]
  },
  {
    name: 'GOLD',
    desc: 'Celebrating your dedication and outstanding progress.',
    colorClass: 'bg-[#FBBF24]/5 border-[#FBBF24]/25 text-[#FBBF24]',
    glowClass: 'shadow-[0_4px_25px_rgba(251,191,36,0.12)] hover:shadow-[0_8px_30px_rgba(251,191,36,0.25)]',
    borderClass: 'border-[#FBBF24]/20',
    textClass: 'text-[#FBBF24]',
    accentColor: '#FBBF24',
    bgColor: 'rgba(251, 191, 36, 0.04)',
    badges: [
      { 
        id: 'g1', 
        name: 'Gold Fitness Pro', 
        category: 'camera',
        desc: 'Record a bicep curl set with zero warnings.', 
        unlocked: true, 
        xp: 1000, 
        tier: 'GOLD',
        unlockedAt: '2026-03-30', 
        criteria: [
          { name: 'Posture warnings during curl set', target: '0 warnings', current: '0 warnings', completed: true },
          { name: 'Elbows locked stance check', target: '100%', current: '100%', completed: true }
        ]
      },
      { 
        id: 'g2', 
        name: 'Endurance Master', 
        category: 'streak',
        desc: 'Keep a posture check active for 15 minutes.', 
        unlocked: false, 
        xp: 1000, 
        tier: 'GOLD',
        criteria: [
          { name: 'Posture detection analysis active time', target: '15 min', current: '12 min', completed: false },
          { name: 'Active workout calorie consumption', target: '400 kcal', current: '350 kcal', completed: false }
        ]
      },
      { 
        id: 'g3', 
        name: 'Strength Builder', 
        category: 'camera',
        desc: 'Perform 100 total squats under camera analysis.', 
        unlocked: true, 
        xp: 800, 
        tier: 'GOLD',
        unlockedAt: '2026-04-20', 
        criteria: [
          { name: 'Camera verified squats count', target: '100 squats', current: '100 squats', completed: true },
          { name: 'Hips-to-knees alignment score', target: '>= 90%', current: '94%', completed: true }
        ]
      }
    ]
  },
  {
    name: 'SILVER',
    desc: 'Honoring your consistency and hard work.',
    colorClass: 'bg-slate-900/5 border-slate-500/20 text-slate-300',
    glowClass: 'shadow-[0_4px_25px_rgba(203,213,225,0.08)] hover:shadow-[0_8px_30px_rgba(203,213,225,0.18)]',
    borderClass: 'border-slate-500/20',
    textClass: 'text-slate-300',
    accentColor: '#CBD5E1',
    bgColor: 'rgba(203, 213, 225, 0.02)',
    badges: [
      { 
        id: 's1', 
        name: 'Silver Achiever', 
        category: 'onboarding',
        desc: 'Register a new profile and set your goal.', 
        unlocked: true, 
        xp: 500, 
        tier: 'SILVER',
        unlockedAt: '2026-03-19', 
        criteria: [
          { name: 'Set primary objective goal', target: 'Done', current: 'Done', completed: true },
          { name: 'Complete profile metadata setup', target: 'Done', current: 'Done', completed: true }
        ]
      },
      { 
        id: 's2', 
        name: 'Silver Consistent', 
        category: 'habits',
        desc: 'Complete 5 days of habit tracking.', 
        unlocked: true, 
        xp: 500, 
        tier: 'SILVER',
        unlockedAt: '2026-03-24', 
        criteria: [
          { name: 'Habit list daily completions', target: '5 days', current: '5 days', completed: true },
          { name: '3L Water daily target checks', target: '5 days', current: '5 days', completed: true }
        ]
      },
      { 
        id: 's3', 
        name: 'Silver Athlete', 
        category: 'diet',
        desc: 'Scan 5 healthy meals using the AI Scanner.', 
        unlocked: true, 
        xp: 400, 
        tier: 'SILVER',
        unlockedAt: '2026-04-05', 
        criteria: [
          { name: 'Meal analysis photo scans count', target: '5 scans', current: '5 scans', completed: true },
          { name: 'AI registered healthy ingredients', target: '3 plates', current: '3 plates', completed: true }
        ]
      }
    ]
  },
  {
    name: 'BRONZE',
    desc: 'Every journey starts here. Take the first step!',
    colorClass: 'bg-orange-950/5 border-orange-500/20 text-orange-400',
    glowClass: 'shadow-[0_4px_25px_rgba(249,115,22,0.08)] hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)]',
    borderClass: 'border-orange-500/20',
    textClass: 'text-orange-400',
    accentColor: '#F97316',
    bgColor: 'rgba(249, 115, 22, 0.02)',
    badges: [
      { 
        id: 'b1', 
        name: 'Bronze Starter', 
        category: 'onboarding',
        desc: 'Complete your first onboarding session.', 
        unlocked: true, 
        xp: 200, 
        tier: 'BRONZE',
        unlockedAt: '2026-03-19', 
        criteria: [
          { name: 'Complete welcome tutorial steps', target: 'Done', current: 'Done', completed: true },
          { name: 'Access AI health coach system', target: 'Done', current: 'Done', completed: true }
        ]
      },
      { 
        id: 'b2', 
        name: 'Bronze Performer', 
        category: 'camera',
        desc: 'Count your first 10 reps of squats.', 
        unlocked: true, 
        xp: 200, 
        tier: 'BRONZE',
        unlockedAt: '2026-03-20', 
        criteria: [
          { name: 'Squat camera reps recorded', target: '10 reps', current: '10 reps', completed: true },
          { name: 'Stance validation check passed', target: 'Done', current: 'Done', completed: true }
        ]
      },
      { 
        id: 'b3', 
        name: 'Bronze Challenger', 
        category: 'diet',
        desc: 'Send your first message to the AI health coach.', 
        unlocked: true, 
        xp: 200, 
        tier: 'BRONZE',
        unlockedAt: '2026-03-20', 
        criteria: [
          { name: 'AI diet consultation logs', target: '1 question', current: '1 question', completed: true },
          { name: 'Meal replacement chat queries', target: '1 query', current: '1 query', completed: true }
        ]
      }
    ]
  }
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Modules', icon: Award },
  { id: 'camera', label: 'Camera Checks', icon: Shield },
  { id: 'streak', label: 'Daily Streaks', icon: Trophy },
  { id: 'habits', label: 'Habit Tracker', icon: Calendar },
  { id: 'diet', label: 'Nutrition & Diet', icon: Apple }
];

const Badges = () => {
  const navigate = useNavigate();
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [hoveredBadgeId, setHoveredBadgeId] = useState<string | null>(null);

  // Compute stats
  const totalBadgesLimit = INITIAL_TIERS.reduce((acc, tier) => acc + tier.badges.length, 0);
  const totalBadgesCount = INITIAL_TIERS.reduce(
    (acc, tier) => acc + tier.badges.filter(b => b.unlocked).length, 0
  );
  const progressPercentage = Math.round((totalBadgesCount / totalBadgesLimit) * 100);
  
  // Simulated XP target calculation for dual fitness tracker ring
  const currentXP = 17400;
  const targetXP = 25000;
  const xpPercentage = Math.round((currentXP / targetXP) * 100);

  const getFilteredBadges = (badges: Badge[]) => {
    if (activeFilter === 'all') return badges;
    return badges.filter(b => b.category === activeFilter);
  };

  return (
    <div className="min-h-screen bg-[#060608] text-[#00ff55] pb-28 pt-8 px-5 relative overflow-hidden selection:bg-[#00ff55]/30 selection:text-white">
      
      {/* Creative Glassmorphic & Spotlight CSS Injector */}
      <style>{`
        @keyframes shine-sweep {
          0% { left: -100%; top: -100%; }
          100% { left: 100%; top: 100%; }
        }
        @keyframes spotlight-pulse {
          0%, 100% { transform: scale(1.0) translate(0px, 0px); opacity: 0.12; }
          33% { transform: scale(1.15) translate(10px, -15px); opacity: 0.22; }
          66% { transform: scale(0.9) translate(-15px, 10px); opacity: 0.18; }
        }
        .medal-shine-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.25) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          pointer-events: none;
          mix-blend-mode: overlay;
          transition: transform 0.5s ease;
        }
        .badge-card-container:hover .medal-shine-overlay {
          animation: shine-sweep 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .spotlight {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          mix-blend-mode: screen;
          animation: spotlight-pulse 10s ease-in-out infinite;
        }
        .badge-card-container {
          perspective: 1000px;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s, border-color 0.4s;
        }
        .badge-card-container:hover {
          transform: translateY(-6px) rotateX(6deg) rotateY(-3deg) scale(1.03);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6) !important;
        }
      `}</style>

      {/* Aesthetic Background Spotlights (Studio Lighting) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="spotlight w-[320px] h-[320px] bg-[#A855F7] top-[15%] left-[-10%]" />
        <div className="spotlight w-[380px] h-[380px] bg-[#00ff55] bottom-[25%] right-[-15%]" />
        <div className="spotlight w-[280px] h-[280px] bg-[#06B6D4] top-[50%] left-[20%]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-xl mx-auto space-y-6">
        
        {/* Sleek Modern Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-white tracking-wide uppercase">
              PERFORMANCE REWARDS
            </h1>
            <p className="text-xs text-white/40 font-medium tracking-tight">Complete milestones and verify sets to earn XP</p>
          </div>
        </div>

        {/* Premium Athletic Progress Hub (Smartwatch Dial style) */}
        <div className="relative bg-white/[0.02] border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-2xl backdrop-blur-md">
          {/* Double Progress Ring (Apple Watch Style) */}
          <div className="relative w-28 h-28 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              {/* Outer Ring: Badges count (Neon Green) */}
              <circle cx="56" cy="56" r="46" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="6" fill="transparent" />
              <circle 
                cx="56" 
                cy="56" 
                r="46" 
                stroke="#00ff55" 
                strokeWidth="6" 
                fill="transparent"
                strokeDasharray={2 * Math.PI * 46}
                strokeDashoffset={2 * Math.PI * 46 * (1 - progressPercentage / 100)}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                style={{ filter: 'drop-shadow(0 0 5px rgba(0, 255, 85, 0.45))' }}
              />

              {/* Inner Ring: XP Score target (Mint Cyan) */}
              <circle cx="56" cy="56" r="34" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="5" fill="transparent" />
              <circle 
                cx="56" 
                cy="56" 
                r="34" 
                stroke="#06B6D4" 
                strokeWidth="5" 
                fill="transparent"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - xpPercentage / 100)}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                style={{ filter: 'drop-shadow(0 0 4px rgba(6, 182, 212, 0.45))' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-white/50 font-black uppercase tracking-wider">Overall</span>
              <span className="text-xl font-black text-white leading-none mt-0.5">{progressPercentage}%</span>
            </div>
          </div>

          {/* Clean Spaced Metrics */}
          <div className="flex-1 space-y-4 w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 pl-3 border-l-2 border-[#00ff55]">
                <p className="text-[9px] text-white/40 uppercase font-black tracking-wider flex items-center gap-1">
                  <Activity size={10} className="text-[#06B6D4] animate-pulse" /> XP Target Progress
                </p>
                <p className="text-lg font-black text-white flex items-baseline gap-1">
                  17.4K <span className="text-[9px] text-[#06B6D4]">/ 25K XP</span>
                </p>
              </div>
              <div className="space-y-1 pl-3 border-l-2 border-[#00ff55]">
                <p className="text-[9px] text-white/40 uppercase font-black tracking-wider flex items-center gap-1">
                  <Trophy size={10} className="text-[#00ff55]" /> Unlocked
                </p>
                <p className="text-lg font-black text-white">
                  {totalBadgesCount} <span className="text-[9px] text-[#00ff55]">/ {totalBadgesLimit} Medals</span>
                </p>
              </div>
            </div>

            {/* Encouraging dynamic tagline */}
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-3 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#00ff55]/10 text-[#00ff55]">
                <TrendingUp size={16} className="animate-bounce" />
              </div>
              <p className="text-xs text-white/70 leading-snug">
                Excellent pacing! Hover or tap on locks to preview upcoming awards.
              </p>
            </div>
          </div>
        </div>

        {/* Rounded Category Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {CATEGORY_FILTERS.map(f => {
            const Icon = f.icon;
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 border ${
                  isActive 
                    ? 'bg-[#00ff55] border-[#00ff55] text-black shadow-[0_4px_12px_rgba(0,255,85,0.25)]'
                    : 'bg-white/[0.02] border-white/5 text-white/60 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <Icon size={13} />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tiers List */}
        <div className="space-y-8 relative">
          {INITIAL_TIERS.map((tier) => {
            const filteredBadges = getFilteredBadges(tier.badges);
            if (filteredBadges.length === 0) return null;

            return (
              <div key={tier.name} className="space-y-4 relative">
                {/* Section header backing colored spotlight */}
                <div 
                  className="absolute w-[180px] h-[180px] rounded-full blur-[80px] opacity-15 pointer-events-none -top-10 left-[-20px]"
                  style={{ backgroundColor: tier.accentColor }}
                />

                {/* Clean Header */}
                <div className="flex items-center gap-3 pb-1.5 border-b border-white/5 relative z-10">
                  <h2 className="text-sm font-black tracking-widest uppercase" style={{ color: tier.accentColor }}>
                    {tier.name} REWARDS
                  </h2>
                  <p className="text-[9px] text-white/30 lowercase font-medium italic">{tier.desc}</p>
                </div>

                {/* Badges Grid */}
                <div className="grid grid-cols-3 gap-3 relative z-10">
                  {filteredBadges.map((badge) => {
                    const completedCount = badge.criteria.filter(c => c.completed).length;
                    const totalCount = badge.criteria.length;
                    const progressPct = Math.round((completedCount / totalCount) * 100);
                    const isHovered = hoveredBadgeId === badge.id;

                    return (
                      <motion.button
                        key={badge.id}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onHoverStart={() => setHoveredBadgeId(badge.id)}
                        onHoverEnd={() => setHoveredBadgeId(null)}
                        onClick={() => setSelectedBadge(badge)}
                        className={`rounded-2xl border p-3 flex flex-col items-center justify-between text-center aspect-square relative overflow-hidden badge-card-container transition-all duration-500 bg-white/[0.01] ${
                          badge.unlocked 
                            ? `${tier.borderClass} ${tier.glowClass}`
                            : 'border-white/5 text-white/5 hover:border-white/20'
                        }`}
                        style={{
                          borderColor: isHovered && badge.unlocked ? tier.accentColor : undefined,
                          boxShadow: isHovered && badge.unlocked ? `0 8px 30px ${tier.accentColor}22` : undefined
                        }}
                      >
                        {/* Shimmer metallic swipe overlay */}
                        {badge.unlocked && (
                          <div className="absolute inset-0 rounded-2xl overflow-hidden z-20 pointer-events-none">
                            <div className="medal-shine-overlay" />
                          </div>
                        )}

                        {/* Frosted locked mask with padlock */}
                        {!badge.unlocked && (
                          <div 
                            className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl transition-all duration-500"
                            style={{
                              backdropFilter: isHovered ? 'blur(2px)' : 'blur(7px)',
                              background: isHovered ? 'rgba(0,0,0,0.65)' : 'rgba(9,9,11,0.85)'
                            }}
                          >
                            <Lock 
                              size={12} 
                              className={`text-white transition-all duration-300 ${
                                isHovered ? 'scale-110 text-white/80' : 'text-white/25'
                              }`} 
                            />
                          </div>
                        )}

                        {/* Clean Details Tag */}
                        <div className="absolute top-1.5 left-2 text-[7px] text-white/30 font-bold uppercase select-none">
                          {badge.unlocked ? `+${badge.xp}xp` : 'Locked'}
                        </div>
                        
                        {/* Medal Visual Core */}
                        <div className="w-16 h-16 flex items-center justify-center mt-1">
                          <BadgeVisual id={badge.id} tier={tier.name} unlocked={badge.unlocked} isHovered={isHovered} />
                        </div>

                        {/* Title & Progress Bar */}
                        <div className="w-full mt-2.5 space-y-1.5">
                          <span className={`text-[9px] font-black uppercase tracking-wide block truncate px-0.5 ${
                            badge.unlocked ? 'text-white/90' : 'text-white/10'
                          }`}>
                            {badge.name}
                          </span>

                          <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                            <div 
                              className="h-full transition-all duration-700 ease-out" 
                              style={{ 
                                width: `${progressPct}%`,
                                backgroundColor: badge.unlocked ? tier.accentColor : 'rgba(255,255,255,0.05)',
                                boxShadow: badge.unlocked ? `0 0 4px ${tier.accentColor}` : undefined
                              }} 
                            />
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Aesthetic Performance Detail Dialog */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelectedBadge(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-[370px] bg-[#0c0c0e] p-6 rounded-3xl border relative overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
              style={{
                borderColor: INITIAL_TIERS.find(t => t.name === selectedBadge.tier)?.accentColor || '#00ff55',
                boxShadow: `0 10px 40px ${(INITIAL_TIERS.find(t => t.name === selectedBadge.tier)?.accentColor || '#00ff55')}22`
              }}
            >
              {/* Soft Spotlight backing in Modal */}
              <div 
                className="absolute w-[200px] h-[200px] rounded-full blur-[90px] opacity-20 pointer-events-none -top-10 -left-10"
                style={{ backgroundColor: INITIAL_TIERS.find(t => t.name === selectedBadge.tier)?.accentColor || '#00ff55' }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedBadge(null)}
                className="absolute top-4 right-4 bg-white/5 border border-white/5 p-1.5 rounded-full hover:bg-white/10 text-white/50 transition-colors z-20"
              >
                <X size={14} />
              </button>

              {/* Medal Display */}
              <div className="flex flex-col items-center text-center mt-4 relative z-10">
                <div className="h-28 w-28 relative flex items-center justify-center">
                  <BadgeVisual id={selectedBadge.id} tier={selectedBadge.tier} unlocked={selectedBadge.unlocked} isHovered={true} />
                </div>

                <h3 className="text-xl font-black text-white mt-4 uppercase tracking-wide">
                  {selectedBadge.name}
                </h3>
                
                <span className={`text-[9px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider mt-2.5 border ${
                  selectedBadge.unlocked 
                    ? 'bg-[#00ff55]/10 text-[#00ff55] border-[#00ff55]/20'
                    : 'bg-white/5 text-white/30 border-white/10'
                }`}>
                  {selectedBadge.unlocked ? 'Unlocked Goal' : 'Milestone Locked'}
                </span>
              </div>

              {/* Requirement Description */}
              <p className="text-center text-xs text-white/60 mt-4 leading-relaxed px-2 py-3 border-t border-b border-white/5 relative z-10">
                {selectedBadge.desc}
              </p>

              {/* Clean Checklist Criteria */}
              <div className="mt-5 space-y-2 relative z-10">
                <p className="font-black text-white/40 text-[9px] uppercase tracking-wider pl-1">
                  Required Milestones
                </p>
                
                {selectedBadge.criteria.map((c, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                      c.completed 
                        ? 'bg-white/[0.01] border-white/10 text-white' 
                        : 'bg-transparent border-white/5 text-white/30'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 max-w-[70%]">
                      <div className={`p-0.5 rounded-md mt-0.5 border text-black flex items-center justify-center ${
                        c.completed 
                          ? 'bg-[#00ff55] border-[#00ff55]' 
                          : 'bg-transparent border-white/15 text-white/20'
                      }`}>
                        {c.completed ? <Check size={10} strokeWidth={4} /> : <Lock size={10} />}
                      </div>
                      <div className="text-left leading-tight">
                        <p className="text-[11px] font-bold">{c.name}</p>
                        <p className={`text-[9px] mt-0.5 ${c.completed ? 'text-[#00ff55]/70' : 'text-white/30'}`}>
                          Goal: {c.target}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className={`text-[10px] font-bold ${
                        c.completed ? 'text-[#00ff55]' : 'text-white/30'
                      }`}>
                        {c.current}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reward and Date Stamp Info */}
              <div className="grid grid-cols-2 gap-2 mt-5 relative z-10">
                <div className="bg-white/[0.01] p-3 rounded-2xl border border-white/5 text-center">
                  <p className="text-[8px] text-white/30 uppercase font-black tracking-wider">Reward</p>
                  <p className="text-xs font-black text-[#00ff55]">+{selectedBadge.xp} XP</p>
                </div>
                <div className="bg-white/[0.01] p-3 rounded-2xl border border-white/5 text-center">
                  <p className="text-[8px] text-white/30 uppercase font-black tracking-wider">Unlocked On</p>
                  <p className="text-[10px] font-bold text-white/70 pt-0.5 truncate">
                    {selectedBadge.unlockedAt ? selectedBadge.unlockedAt : 'Locked'}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
};

export default Badges;

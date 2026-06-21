import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MapPin, CheckCircle2, ChevronLeft, ChevronRight, Copy, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface GymFee {
    tier: string;
    price: string;
    original: string;
    description: string;
}

interface GymReview {
    user: string;
    rating: number;
    comment: string;
}

interface Gym {
    id: string;
    name: string;
    distance: string;
    rating: number;
    price: string;
    originalPrice: string;
    offer: string;
    description?: string;
    location?: string;
    coordinates?: { lat: number; lng: number };
    image?: string;
    images?: string[];
    amenities?: string[];
    fees?: GymFee[];
    reviews?: GymReview[];
}

interface GymDetailsModalProps {
    gym: Gym | null;
    onClose: () => void;
}

const GymDetailsModal: React.FC<GymDetailsModalProps> = ({ gym, onClose }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [claimed, setClaimed] = useState(false);
    const [promoCode, setPromoCode] = useState('');

    if (!gym) return null;

    // Defensive fallback properties to prevent crashes on partial or older API structures
    const images = gym.images && gym.images.length > 0 
        ? gym.images 
        : [gym.image || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80'];
    const amenities = gym.amenities || [];
    const fees = gym.fees || [];
    const reviews = gym.reviews || [];
    const description = gym.description || 'No description available for this gym partner.';
    const location = gym.location || 'Location details unavailable.';

    const handleNextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleClaimDeal = () => {
        const cleanName = gym.name.replace(/[^a-zA-Z]/g, '').toUpperCase();
        const code = `FITGURU-${cleanName}-50`;
        setPromoCode(code);
        setClaimed(true);
        navigator.clipboard.writeText(code);
        toast.success(`Promo code ${code} copied to clipboard! Show it at the gym reception.`);
    };

    const openMaps = () => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gym.name + ' ' + location)}`, '_blank');
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex justify-center items-end sm:items-center p-0 sm:p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ y: "100%", opacity: 0.5 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "100%", opacity: 0.5 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                    className="w-full max-w-[480px] bg-[#09090b] border-t sm:border border-white/10 rounded-t-[32px] sm:rounded-[32px] overflow-hidden max-h-[92vh] sm:max-h-[85vh] flex flex-col relative z-10 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Image Carousel Header */}
                    <div className="h-56 relative w-full bg-zinc-900 group">
                        <img
                            src={images[currentImageIndex]}
                            alt={gym.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/30 to-black/40" />

                        {/* Top Controls */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                            <span className="text-[10px] font-bold bg-primary text-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-lg">
                                {gym.offer}
                            </span>
                            <button
                                onClick={onClose}
                                className="bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 transition-all active:scale-95"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Navigation Arrows */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={handlePrevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-1.5 rounded-full backdrop-blur-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={handleNextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-1.5 rounded-full backdrop-blur-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </>
                        )}

                        {/* Image Index Dots */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                            {images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                        currentImageIndex === idx ? 'w-4 bg-primary' : 'w-1.5 bg-white/40'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Scrollable Body Details */}
                    <div className="flex-1 overflow-y-auto p-6 pb-32 space-y-6 hide-scrollbar">
                        {/* Title, Distance & Overall Rating */}
                        <div>
                            <h2 className="font-heading text-3xl font-black tracking-wide text-white uppercase">{gym.name}</h2>
                            <div className="flex items-center gap-3 mt-2">
                                <div className="flex items-center gap-1 text-xs text-muted-foreground bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                                    <MapPin size={12} className="text-primary animate-pulse" />
                                    <span>{gym.distance} away</span>
                                </div>
                                <div className="flex items-center gap-1 text-xs font-bold text-white bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
                                    <Star size={12} className="text-primary fill-primary" />
                                    <span>{gym.rating} Rating</span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h4 className="text-[10px] font-heading font-black tracking-widest text-primary uppercase mb-2">About The Gym</h4>
                            <p className="text-xs text-white/70 leading-relaxed font-light">{description}</p>
                        </div>

                        {/* Amenities Grid */}
                        {amenities.length > 0 && (
                            <div>
                                <h4 className="text-[10px] font-heading font-black tracking-widest text-primary uppercase mb-3">Amenities & Facilities</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {amenities.map((amenity, idx) => (
                                        <div key={idx} className="flex items-center gap-2 bg-white/[0.02] border border-white/5 p-2.5 rounded-xl">
                                            <CheckCircle2 size={13} className="text-primary flex-shrink-0" />
                                            <span className="text-[10px] text-white/80 font-medium tracking-wide uppercase">{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Address Map Link */}
                        <div onClick={openMaps} className="glass border border-white/5 p-4 rounded-2xl cursor-pointer hover:border-primary/20 transition-all group">
                            <h4 className="text-[10px] font-heading font-black tracking-widest text-primary uppercase mb-2 flex items-center gap-1.5">
                                <MapPin size={12} />
                                <span>Address & Directions</span>
                            </h4>
                            <p className="text-[11px] text-white/70 group-hover:text-white transition-colors leading-normal">{location}</p>
                            <span className="text-[10px] text-primary/80 font-bold uppercase mt-2.5 inline-block group-hover:underline">Open in Google Maps →</span>
                        </div>

                        {/* Structured Pricing Packages */}
                        {fees.length > 0 && (
                            <div>
                                <h4 className="text-[10px] font-heading font-black tracking-widest text-primary uppercase mb-3">Membership Passes</h4>
                                <div className="space-y-3">
                                    {fees.map((fee, idx) => {
                                        const isOfferTier = fee.price.toLowerCase().includes('free') || fee.price === gym.price;
                                        return (
                                            <div
                                                key={idx}
                                                className={`p-4 rounded-2xl border transition-all ${
                                                    isOfferTier
                                                        ? 'bg-primary/5 border-primary/30 shadow-[0_0_20px_rgba(0,255,85,0.04)]'
                                                        : 'bg-white/[0.02] border-white/5'
                                                }`}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <span className={`text-xs font-bold uppercase tracking-wider ${isOfferTier ? 'text-primary' : 'text-white'}`}>
                                                            {fee.tier}
                                                        </span>
                                                        <p className="text-[10px] text-white/50 mt-1 font-light leading-normal">{fee.description}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        {fee.original !== fee.price && (
                                                            <span className="text-[10px] line-through text-white/40 block leading-none mb-1">
                                                                {fee.original}
                                                            </span>
                                                        )}
                                                        <span className={`font-heading text-lg leading-none ${isOfferTier ? 'text-primary' : 'text-white'}`}>
                                                            {fee.price}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* User Reviews */}
                        {reviews.length > 0 && (
                            <div>
                                <h4 className="text-[10px] font-heading font-black tracking-widest text-primary uppercase mb-3">Member Reviews</h4>
                                <div className="space-y-3">
                                    {reviews.map((rev, idx) => (
                                        <div key={idx} className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl relative overflow-hidden">
                                            <Quote size={30} className="absolute right-2 bottom-0 text-white/[0.02] pointer-events-none" />
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-bold uppercase tracking-wider text-white">{rev.user}</span>
                                                <div className="flex items-center gap-0.5">
                                                    {[...Array(Math.floor(rev.rating))].map((_, i) => (
                                                        <Star key={i} size={10} className="text-primary fill-primary" />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-white/60 italic font-light leading-relaxed">"{rev.comment}"</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Bar sticky bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#09090b] via-[#09090b]/90 to-transparent border-t border-white/5 pt-6 z-20">
                        {claimed ? (
                            <div className="glass bg-primary/10 border border-primary/20 rounded-2xl p-3 flex items-center justify-between animate-pulse">
                                <div>
                                    <span className="text-[9px] uppercase font-bold text-white/40 block">CLAIMED PROMO CODE</span>
                                    <span className="text-sm font-heading font-bold text-primary tracking-widest uppercase">{promoCode}</span>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                        navigator.clipboard.writeText(promoCode);
                                        toast.success("Promo code copied to clipboard!");
                                    }}
                                    className="h-9 gap-1.5 text-xs text-primary hover:bg-primary/20 hover:text-primary rounded-xl"
                                >
                                    <Copy size={12} />
                                    <span>Copy</span>
                                </Button>
                            </div>
                        ) : (
                            <Button
                                onClick={handleClaimDeal}
                                className="w-full h-14 rounded-2xl bg-primary text-black font-heading text-lg hover:scale-[1.01] active:scale-[0.99] transition-all shadow-[0_0_20px_rgba(0,255,85,0.2)]"
                            >
                                CLAIM EXCLUSIVE DEAL
                            </Button>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default GymDetailsModal;

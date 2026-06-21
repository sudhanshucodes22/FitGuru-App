import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Leaf, Globe, Watch, Shield, LogOut, 
  ChevronRight, User, X, Check, Loader2, Trophy, Camera, Upload, Trash
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import BottomNav from '@/components/BottomNav';
import { toast } from 'sonner';

const settings = [
  { icon: Bell, label: 'Notifications', color: 'text-primary' },
  { icon: Leaf, label: 'Diet Preferences', color: 'text-primary' },
  { icon: Globe, label: 'Language', color: 'text-primary' },
  { icon: Watch, label: 'Connect Wearable', color: 'text-primary' },
  { icon: Shield, label: 'Privacy & Data', color: 'text-primary' },
];

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', toast: 'Language updated to English!' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', toast: 'भाषा हिन्दी में बदल दी गई है!' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', toast: '¡Idioma cambiado a Español!' },
  { code: 'fr', name: 'French', nativeName: 'Français', toast: 'Langue changée en Français !' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', toast: 'Sprache auf Deutsch geändert!' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', toast: '言語が日本語に変更されました！' }
];

const DIETS = ['Balanced', 'Vegetarian', 'Vegan', 'Keto', 'High Protein', 'Carnivore'];
const ALLERGIES = ['Gluten-Free', 'Nut-Free', 'Dairy-Free', 'Seafood-Free', 'Soy-Free'];

const RenderAvatar = ({ avatar, className = "h-20 w-20" }: { avatar: string | null; className?: string }) => {
  if (!avatar) {
    return (
      <div className={`${className} rounded-full bg-[#09090b]/80 flex items-center justify-center border-2 border-primary/40 shadow-[0_0_20px_rgba(0,255,85,0.2)] text-primary`}>
        <User size={32} />
      </div>
    );
  }

  if (avatar.startsWith('data:image/')) {
    return (
      <img 
        src={avatar} 
        alt="Profile" 
        className={`${className} rounded-full object-cover border-2 border-primary/40 shadow-[0_0_20px_rgba(0,255,85,0.2)]`}
      />
    );
  }

  switch (avatar) {
    case 'preset-1': // Cyber Runner
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#06B6D4" opacity="0.1" />
            <path d="M50 15 C35 15, 30 25, 30 40 C30 55, 33 65, 50 85 C67 65, 70 55, 70 40 C70 25, 65 15, 50 15 Z" fill="#0891B2" opacity="0.4" />
            <path d="M28 35 H72 V45 L62 55 H38 L28 45 Z" fill="#22D3EE" />
            <line x1="28" y1="40" x2="72" y2="40" stroke="#FFF" strokeWidth="2.5" />
            <rect x="44" y="80" width="12" height="10" fill="#0E7490" />
          </svg>
        </div>
      );
    case 'preset-2': // Iron Beast
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#00FF55" opacity="0.1" />
            <rect x="25" y="46" width="50" height="8" rx="4" fill="#00FF55" />
            <rect x="20" y="32" width="10" height="36" rx="2" fill="#00802B" />
            <rect x="70" y="32" width="10" height="36" rx="2" fill="#00802B" />
            <polygon points="50,15 52,22 59,24 52,26 50,33 48,26 41,24 48,22" fill="#00FF55" />
            <polygon points="35,70 36,74 40,75 36,76 35,80 34,76 30,75 34,74" fill="#00FF55" />
            <polygon points="65,70 66,74 70,75 66,76 65,80 64,76 60,75 64,74" fill="#00FF55" />
          </svg>
        </div>
      );
    case 'preset-3': // Zen Yogi
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#3B82F6" opacity="0.1" />
            <path d="M50 25 C45 35, 30 45, 50 75 C70 45, 55 35, 50 25 Z" fill="#60A5FA" opacity="0.4" />
            <path d="M50 35 C35 45, 25 55, 50 75 C75 55, 65 45, 50 35 Z" fill="#3B82F6" opacity="0.5" />
            <circle cx="50" cy="40" r="8" fill="#93C5FD" />
            <path d="M50 50 C40 50, 32 55, 32 68 C32 75, 68 75, 68 68 C68 55, 60 50, 50 50 Z" fill="#2563EB" />
            <path d="M36 68 C32 68, 30 65, 38 60 C42 62, 46 64, 50 64 C54 64, 58 62, 62 60 C70 65, 68 68, 64 68 Z" fill="#1D4ED8" />
          </svg>
        </div>
      );
    case 'preset-4': // Flame Warrior
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#F97316" opacity="0.1" />
            <path d="M50 15 C62 30, 70 45, 68 65 C68 80, 50 85, 50 85 C50 85, 32 80, 32 65 C30 45, 38 30, 50 15 Z" fill="#EA580C" opacity="0.5" />
            <path d="M50 30 C58 40, 62 50, 60 65 C60 75, 50 80, 50 80 C50 80, 40 75, 40 65 C38 50, 42 40, 50 30 Z" fill="#F97316" opacity="0.75" />
            <path d="M50 45 C54 50, 56 58, 55 68 C55 74, 50 77, 50 77 C50 77, 45 74, 45 68 C44 58, 46 50, 50 45 Z" fill="#FDE047" />
          </svg>
        </div>
      );
    case 'preset-5': // Shield Captain
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#FBBF24" opacity="0.1" />
            <polygon points="50,15 80,24 80,56 50,85 20,56 20,24" fill="#D97706" />
            <polygon points="50,22 73,29 73,52 50,76 27,52 27,29" fill="#1E293B" />
            <path d="M50 32 L53 41 L62 41 L55 46 L58 55 L50 50 L42 55 L45 46 L38 41 L47 41 Z" fill="#FBBF24" />
          </svg>
        </div>
      );
    case 'preset-6': // Shadow Ninja
      return (
        <div className={`${className} rounded-full border-2 border-primary/40 overflow-hidden bg-[#09090b] shadow-[0_0_20px_rgba(0,255,85,0.2)]`}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="#64748B" opacity="0.1" />
            <path d="M50 15 C32 15, 26 25, 26 48 C26 71, 38 85, 50 85 C62 85, 74 71, 74 48 C74 25, 68 15, 50 15 Z" fill="#1E293B" />
            <path d="M30 40 C35 40, 42 43, 46 48 L50 45 L54 48 C58 43, 65 40, 70 40 C72 40, 73 42, 71 45 C65 52, 58 55, 50 55 C42 55, 35 52, 29 45 C27 42, 28 40, 30 40 Z" fill="#0F172A" />
            <ellipse cx="38" cy="46" rx="4" ry="1.5" fill="#00FF55" transform="rotate(-5, 38, 46)" />
            <ellipse cx="62" cy="46" rx="4" ry="1.5" fill="#00FF55" transform="rotate(5, 62, 46)" />
          </svg>
        </div>
      );
    default:
      return (
        <div className={`${className} rounded-full bg-[#09090b]/80 flex items-center justify-center border-2 border-primary/40 shadow-[0_0_20px_rgba(0,255,85,0.2)] text-primary`}>
          <User size={32} />
        </div>
      );
  }
};

const Profile = () => {
  const { user, setIsOnboarded } = useApp();
  const navigate = useNavigate();
  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);

  // Active drawer/modal
  const [activeSetting, setActiveSetting] = useState<string | null>(null);

  // Interactive Avatar and Snapshots Modal / states
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(() => {
    return localStorage.getItem('fg_user_avatar') || null;
  });

  const [beforePhoto, setBeforePhoto] = useState<string | null>(() => {
    return localStorage.getItem('fg_snapshot_before') || null;
  });

  const [afterPhoto, setAfterPhoto] = useState<string | null>(() => {
    return localStorage.getItem('fg_snapshot_after') || null;
  });

  useEffect(() => {
    if (avatar) {
      localStorage.setItem('fg_user_avatar', avatar);
    } else {
      localStorage.removeItem('fg_user_avatar');
    }
  }, [avatar]);

  useEffect(() => {
    if (beforePhoto) {
      localStorage.setItem('fg_snapshot_before', beforePhoto);
    } else {
      localStorage.removeItem('fg_snapshot_before');
    }
  }, [beforePhoto]);

  useEffect(() => {
    if (afterPhoto) {
      localStorage.setItem('fg_snapshot_after', afterPhoto);
    } else {
      localStorage.removeItem('fg_snapshot_after');
    }
  }, [afterPhoto]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'avatar' | 'before' | 'after') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size must be under 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (target === 'avatar') {
        setAvatar(result);
        setIsAvatarModalOpen(false);
        toast.success("Profile photo updated!");
      } else if (target === 'before') {
        setBeforePhoto(result);
        toast.success("Before photo uploaded!");
      } else if (target === 'after') {
        setAfterPhoto(result);
        toast.success("After photo uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  // States with localStorage persistence
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('fg_settings_notifications');
    return saved ? JSON.parse(saved) : { workoutReminder: true, soundEffects: true, voiceCoach: true, pushNotification: false };
  });

  const [diet, setDiet] = useState(() => {
    const saved = localStorage.getItem('fg_settings_diet');
    return saved ? JSON.parse(saved) : { dietStyle: 'Balanced', allergies: [] };
  });

  const [lang, setLang] = useState(() => {
    return localStorage.getItem('fg_settings_lang') || 'English';
  });

  const [wearables, setWearables] = useState(() => {
    const saved = localStorage.getItem('fg_settings_wearables');
    return saved ? JSON.parse(saved) : { appleWatch: false, fitbit: false, garmin: false, googleFit: false };
  });

  const [privacy, setPrivacy] = useState(() => {
    const saved = localStorage.getItem('fg_settings_privacy');
    return saved ? JSON.parse(saved) : { publicProfile: false, cloudSync: true };
  });

  // Connecting animation state
  const [connectingWearable, setConnectingWearable] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    localStorage.setItem('fg_settings_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('fg_settings_diet', JSON.stringify(diet));
  }, [diet]);

  useEffect(() => {
    localStorage.setItem('fg_settings_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('fg_settings_wearables', JSON.stringify(wearables));
  }, [wearables]);

  useEffect(() => {
    localStorage.setItem('fg_settings_privacy', JSON.stringify(privacy));
  }, [privacy]);

  const handleToggleWearable = (key: string) => {
    const wearableKey = key as keyof typeof wearables;
    const readableName = getWearableName(key);

    if (wearables[wearableKey]) {
      setWearables(prev => ({ ...prev, [wearableKey]: false }));
      toast.success(`Disconnected from ${readableName}`);
    } else {
      setConnectingWearable(key);
      setTimeout(() => {
        setWearables(prev => ({ ...prev, [wearableKey]: true }));
        setConnectingWearable(null);
        toast.success(`Connected to ${readableName} successfully!`);
      }, 1200);
    }
  };

  const getWearableName = (key: string) => {
    switch (key) {
      case 'appleWatch': return 'Apple Watch';
      case 'fitbit': return 'Fitbit';
      case 'garmin': return 'Garmin Connect';
      case 'googleFit': return 'Google Fit';
      default: return key;
    }
  };

  const handleExportData = () => {
    setIsExporting(true);
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
        user,
        notifications,
        diet,
        lang,
        wearables,
        privacy,
        exportedAt: new Date().toISOString()
      }, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `fitguru_profile_${user.name.toLowerCase()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setIsExporting(false);
      toast.success("Health history exported successfully!");
    }, 1200);
  };

  const handleClearCache = () => {
    const confirm = window.confirm("Are you sure you want to clear your local database and preferences? This action is irreversible.");
    if (confirm) {
      localStorage.clear();
      toast.success("Preferences reset. Logging out...");
      setTimeout(() => {
        setIsOnboarded(false);
        navigate('/');
      }, 1000);
    }
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button 
      type="button"
      onClick={onChange}
      className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${
        checked ? 'bg-primary' : 'bg-white/10'
      }`}
    >
      <div 
        className={`w-5 h-5 rounded-full bg-black shadow-md transform duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="pb-20 min-h-screen bg-[#09090b] text-white relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[300px] bg-[radial-gradient(circle_at_top,rgba(0,255,85,0.06),transparent_65%)] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(0,255,85,0.03),transparent_70%)] pointer-events-none z-0" />

      {/* Backlit Profile Header Card */}
      <div className="relative overflow-hidden p-6 border-b border-white/5 bg-[#121218]/25 z-10">
        {/* Gym training backdrop */}
        <img 
          src="https://images.unsplash.com/photo-1541534741688-6078c64b52d3?w=800&q=80" 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
        
        {/* Avatar & Name */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-5 relative z-10 pt-4">
          <div 
            onClick={() => setIsAvatarModalOpen(true)}
            className="relative cursor-pointer group flex-shrink-0"
            title="Update avatar"
          >
            <RenderAvatar avatar={avatar} className="h-20 w-20" />
            <div className="absolute inset-0 rounded-full bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border-2 border-primary">
              <Camera size={18} className="text-primary animate-bounce mb-0.5" />
              <span className="text-[8px] font-black text-primary uppercase tracking-wider">EDIT</span>
            </div>
            {/* Edit Badge overlay */}
            <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-primary flex items-center justify-center border border-black text-black shadow-lg">
              <Camera size={12} strokeWidth={2.5} />
            </div>
          </div>
          <div>
            <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] mb-1">ATHLETE ACCOUNT</p>
            <h1 className="font-heading text-3xl text-foreground uppercase tracking-wide">{user.name}</h1>
            <span className="inline-block mt-1 text-[9px] bg-primary/10 border border-primary/20 text-primary px-2.5 py-0.5 rounded-full font-bold tracking-wider uppercase">🎯 {user.goal}</span>
          </div>
        </motion.div>
      </div>

      <div className="p-5 pt-4 relative z-10">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2.5 mt-2">
          {[
            { label: 'Weight', value: `${user.weight} kg` },
            { label: 'Height', value: `${user.height} cm` },
            { label: 'BMI Score', value: bmi },
            { label: 'Age', value: `${user.age} yrs` },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-3 text-center border border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary/20 group-hover:bg-primary transition-all duration-300" />
              <p className="font-heading text-xl text-primary leading-tight mt-1">{s.value}</p>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Progress Photos */}
        <div className="mt-6">
          <h2 className="font-heading text-lg text-foreground mb-3 uppercase tracking-wide text-white/80">Progress Snapshots</h2>
          <div className="grid grid-cols-2 gap-3">
            {/* Before Snap Card */}
            <div 
              onClick={() => document.getElementById('progress-upload-before')?.click()}
              className="glass rounded-2xl h-40 flex flex-col items-center justify-center border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              {beforePhoto ? (
                <>
                  <img src={beforePhoto} alt="Before" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                    <Camera size={20} className="text-primary mb-1" />
                    <span className="text-[10px] font-black text-primary tracking-wider uppercase">Change Photo</span>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setBeforePhoto(null);
                        toast.success("Before photo removed");
                      }}
                      className="bg-red-500/20 text-red-400 p-1.5 rounded-full hover:bg-red-500/40 transition-colors border border-red-500/30"
                    >
                      <X size={12} strokeWidth={3} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Camera size={32} className="text-white/20 mb-1 group-hover:text-primary transition-colors" />
                  <span className="text-xs text-white/40 group-hover:text-white transition-colors">Before</span>
                </>
              )}
              <input 
                type="file" 
                id="progress-upload-before" 
                accept="image/*" 
                onChange={(e) => handlePhotoUpload(e, 'before')} 
                className="hidden" 
              />
            </div>

            {/* After Snap Card */}
            <div 
              onClick={() => document.getElementById('progress-upload-after')?.click()}
              className="glass rounded-2xl h-40 flex flex-col items-center justify-center border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              {afterPhoto ? (
                <>
                  <img src={afterPhoto} alt="After" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                    <Camera size={20} className="text-primary mb-1" />
                    <span className="text-[10px] font-black text-primary tracking-wider uppercase">Change Photo</span>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAfterPhoto(null);
                        toast.success("After photo removed");
                      }}
                      className="bg-red-500/20 text-red-400 p-1.5 rounded-full hover:bg-red-500/40 transition-colors border border-red-500/30"
                    >
                      <X size={12} strokeWidth={3} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Camera size={32} className="text-white/20 mb-1 group-hover:text-primary transition-colors" />
                  <span className="text-xs text-white/40 group-hover:text-white transition-colors">After</span>
                </>
              )}
              <input 
                type="file" 
                id="progress-upload-after" 
                accept="image/*" 
                onChange={(e) => handlePhotoUpload(e, 'after')} 
                className="hidden" 
              />
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-6 space-y-2.5">
          {settings.map((s, i) => (
            <motion.button
              key={s.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActiveSetting(s.label)}
              className="w-full glass rounded-2xl px-5 py-4 flex items-center justify-between border border-white/5 hover:border-primary/20 transition-all hover:scale-[1.01] active:scale-95 duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/10">
                  <s.icon size={16} className={s.color} />
                </div>
                <span className="text-sm font-semibold tracking-wide text-white/80">{s.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary/45 animate-pulse" />
                <ChevronRight size={16} className="text-white/30" />
              </div>
            </motion.button>
          ))}

          <button
            onClick={() => { 
              localStorage.removeItem('fitguru_token');
              setIsOnboarded(false); 
              navigate('/'); 
            }}
            className="w-full glass rounded-2xl px-5 py-4 flex items-center gap-3 mt-4 border border-red-500/10 hover:border-red-500/30 transition-all hover:scale-[1.01] active:scale-95 duration-200"
          >
            <LogOut size={18} className="text-red-500" />
            <span className="text-sm font-semibold text-red-500">Log Out Profile</span>
          </button>
        </div>
      </div>

      {/* Dynamic Settings Drawers */}
      <AnimatePresence>
        {activeSetting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-end justify-center"
            onClick={() => setActiveSetting(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-[430px] glass rounded-t-[40px] p-6 pb-28 max-h-[85vh] overflow-y-auto border-t border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-heading text-2xl font-black tracking-wide uppercase text-primary">{activeSetting}</h2>
                <button
                  onClick={() => setActiveSetting(null)}
                  className="bg-white/5 p-2 rounded-full hover:bg-white/15 transition-all text-white/60"
                >
                  <X size={20} />
                </button>
              </div>

              {/* 1. NOTIFICATIONS */}
              {activeSetting === 'Notifications' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <div>
                      <p className="font-medium text-sm">Workout Reminders</p>
                      <p className="text-xs text-white/40">Alert when scheduled exercises are due.</p>
                    </div>
                    <Toggle 
                      checked={notifications.workoutReminder} 
                      onChange={() => setNotifications({ ...notifications, workoutReminder: !notifications.workoutReminder })} 
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <div>
                      <p className="font-medium text-sm">Rep Sound Effects</p>
                      <p className="text-xs text-white/40">Acoustic bell indicator when a rep finishes.</p>
                    </div>
                    <Toggle 
                      checked={notifications.soundEffects} 
                      onChange={() => setNotifications({ ...notifications, soundEffects: !notifications.soundEffects })} 
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <div>
                      <p className="font-medium text-sm">Real-time Voice Coach</p>
                      <p className="text-xs text-white/40">Speech feedback from our posture agent.</p>
                    </div>
                    <Toggle 
                      checked={notifications.voiceCoach} 
                      onChange={() => setNotifications({ ...notifications, voiceCoach: !notifications.voiceCoach })} 
                    />
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium text-sm">Push Notifications</p>
                      <p className="text-xs text-white/40">Receive weekly summaries & updates.</p>
                    </div>
                    <Toggle 
                      checked={notifications.pushNotification} 
                      onChange={() => setNotifications({ ...notifications, pushNotification: !notifications.pushNotification })} 
                    />
                  </div>
                </div>
              )}

              {/* 2. DIET PREFERENCES */}
              {activeSetting === 'Diet Preferences' && (
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 block">Dietary Alignment</label>
                    <div className="grid grid-cols-3 gap-2">
                      {DIETS.map(d => (
                        <button
                          key={d}
                          onClick={() => setDiet({ ...diet, dietStyle: d })}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            diet.dietStyle === d
                              ? 'bg-primary/10 border-primary text-primary'
                              : 'bg-white/5 border-transparent text-white/60 hover:text-white'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 block">Allergies & Exclusions</label>
                    <div className="space-y-2">
                      {ALLERGIES.map(a => {
                        const isChecked = diet.allergies.includes(a);
                        return (
                          <button
                            key={a}
                            onClick={() => {
                              const nextAllergies = isChecked
                                ? diet.allergies.filter((x: string) => x !== a)
                                : [...diet.allergies, a];
                              setDiet({ ...diet, allergies: nextAllergies });
                            }}
                            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                          >
                            <span className="text-sm font-medium text-white/80">{a}</span>
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors border ${
                              isChecked ? 'bg-primary border-primary text-black' : 'border-white/20'
                            }`}>
                              {isChecked && <Check size={14} strokeWidth={3} />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. LANGUAGE */}
              {activeSetting === 'Language' && (
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-2 block">Choose App Language</label>
                  {LANGUAGES.map(l => {
                    const isSelected = lang === l.name;
                    return (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.name);
                          toast.success(l.toast);
                        }}
                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-all border ${
                          isSelected
                            ? 'bg-primary/5 border-primary/30 text-white font-bold'
                            : 'bg-white/5 border-transparent text-white/60 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="flex flex-col text-left">
                          <span className="text-sm font-semibold">{l.name}</span>
                          <span className="text-[10px] text-white/40">{l.nativeName}</span>
                        </div>
                        {isSelected && <Check size={18} className="text-primary" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 4. CONNECT WEARABLE */}
              {activeSetting === 'Connect Wearable' && (
                <div className="space-y-4">
                  {[
                    { id: 'appleWatch', desc: 'Sync workout heart rate and active calories.' },
                    { id: 'fitbit', desc: 'Sync steps and daily active zone minutes.' },
                    { id: 'garmin', desc: 'Sync runs, cycles, and recovery indexes.' },
                    { id: 'googleFit', desc: 'Sync global activity metrics from Android.' }
                  ].map(w => {
                    const isConnected = wearables[w.id as keyof typeof wearables];
                    const isConnecting = connectingWearable === w.id;
                    const name = getWearableName(w.id);

                    return (
                      <div key={w.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                        <div className="flex-1 text-left">
                          <p className="font-semibold text-sm">{name}</p>
                          <p className="text-xs text-white/40 mt-0.5 leading-snug">{w.desc}</p>
                        </div>
                        <button
                          onClick={() => handleToggleWearable(w.id)}
                          disabled={!!connectingWearable}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all min-w-[90px] flex items-center justify-center ${
                            isConnected 
                              ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20'
                              : 'bg-primary text-black hover:scale-[1.02] active:scale-95 font-black'
                          }`}
                        >
                          {isConnecting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : isConnected ? (
                            'Disconnect'
                          ) : (
                            'Connect'
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 5. PRIVACY & DATA */}
              {activeSetting === 'Privacy & Data' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <div>
                      <p className="font-medium text-sm">Public Workout Profile</p>
                      <p className="text-xs text-white/40">Allow other users to search your streak record.</p>
                    </div>
                    <Toggle 
                      checked={privacy.publicProfile} 
                      onChange={() => setPrivacy({ ...privacy, publicProfile: !privacy.publicProfile })} 
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-white/5">
                    <div>
                      <p className="font-medium text-sm">Cloud Data Syncing</p>
                      <p className="text-xs text-white/40">Securely back up health data to server storage.</p>
                    </div>
                    <Toggle 
                      checked={privacy.cloudSync} 
                      onChange={() => setPrivacy({ ...privacy, cloudSync: !privacy.cloudSync })} 
                    />
                  </div>

                  <div className="pt-3 space-y-3">
                    <button
                      onClick={handleExportData}
                      disabled={isExporting}
                      className="w-full h-12 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      {isExporting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-primary" />
                          <span>Generating Archive...</span>
                        </>
                      ) : (
                        <span>Export Health History (JSON)</span>
                      )}
                    </button>

                    <button
                      onClick={handleClearCache}
                      className="w-full h-12 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors text-sm font-bold text-red-400"
                    >
                      Reset App Cache & Database
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Avatar Selection Modal */}
      <AnimatePresence>
        {isAvatarModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-5"
            onClick={() => setIsAvatarModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-[370px] bg-[#0c0c0e] p-6 rounded-3xl border border-primary/20 relative overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Backglow */}
              <div className="absolute w-[200px] h-[200px] rounded-full blur-[90px] opacity-15 pointer-events-none -top-10 -left-10 bg-primary" />
              
              {/* Close Button */}
              <button
                onClick={() => setIsAvatarModalOpen(false)}
                className="absolute top-4 right-4 bg-white/5 border border-white/5 p-1.5 rounded-full hover:bg-white/10 text-white/50 transition-colors z-20"
              >
                <X size={14} />
              </button>

              <div className="text-center relative z-10">
                <h3 className="text-xl font-black text-white uppercase tracking-wide">
                  Athlete Avatar
                </h3>
                <p className="text-xs text-white/40 mt-1">Upload a photo or choose a fitness avatar</p>
                
                {/* Preview */}
                <div className="flex justify-center my-6">
                  <div className="relative group">
                    <RenderAvatar avatar={avatar} className="h-24 w-24" />
                    {avatar && (
                      <button
                        onClick={() => {
                          setAvatar(null);
                          toast.success("Profile photo cleared");
                        }}
                        className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                        title="Remove Avatar"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Upload Action */}
                <label className="w-full h-12 rounded-xl bg-primary hover:bg-primary-hover text-black transition-all hover:scale-[1.02] active:scale-95 duration-200 text-sm font-black flex items-center justify-center gap-2 cursor-pointer mb-6">
                  <Upload size={16} strokeWidth={2.5} />
                  <span>Upload custom photo</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handlePhotoUpload(e, 'avatar')} 
                    className="hidden" 
                  />
                </label>

                {/* Preset Avatars */}
                <div className="border-t border-white/5 pt-4">
                  <p className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-3 text-left">Or choose a Fitness Avatar</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'preset-1', name: 'Cyber Runner' },
                      { id: 'preset-2', name: 'Iron Beast' },
                      { id: 'preset-3', name: 'Zen Yogi' },
                      { id: 'preset-4', name: 'Flame Phoenix' },
                      { id: 'preset-5', name: 'Shield Captain' },
                      { id: 'preset-6', name: 'Shadow Ninja' }
                    ].map((p) => {
                      const isSelected = avatar === p.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            setAvatar(p.id);
                            setIsAvatarModalOpen(false);
                            toast.success(`Avatar updated to ${p.name}!`);
                          }}
                          className={`p-1.5 rounded-2xl bg-white/[0.02] border transition-all hover:scale-105 ${
                            isSelected 
                              ? 'border-primary bg-primary/5' 
                              : 'border-white/5 hover:border-white/20'
                          }`}
                        >
                          <div className="h-12 w-12 mx-auto mb-1">
                            <RenderAvatar avatar={p.id} className="h-full w-full" />
                          </div>
                          <p className="text-[8px] font-bold text-white/50 truncate uppercase tracking-wider">{p.name}</p>
                        </button>
                      );
                    })}
                  </div>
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

export default Profile;


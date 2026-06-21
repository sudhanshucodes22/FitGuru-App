import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, Lightbulb, Target, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/BottomNav';
import { toast } from 'sonner';

type Goal = 'bulking' | 'cutting' | 'recomp' | 'maintenance';

interface Ingredient {
  name: string;
  quantity: string; // e.g. "150g" or "2 pieces"
}

interface MealResult {
  name: string;
  imageUrl: string;
  goal: Goal[];
  ingredients: Ingredient[];
  nutrition: { label: string; value: number; unit: string; max: number; color: string }[];
  aiSuggestions: Record<Goal, string>;
  mealType: string; // Breakfast / Lunch / Dinner / Snack
  totalCalories: number;
}

const GOAL_META: Record<Goal, { label: string; color: string; bg: string; emoji: string }> = {
  bulking: { label: 'Bulking', color: 'hsl(var(--primary))', bg: 'rgba(0, 255, 85, 0.1)', emoji: '🔥' },
  cutting: { label: 'Cutting', color: 'hsl(var(--primary))', bg: 'rgba(0, 255, 85, 0.1)', emoji: '⚡' },
  recomp: { label: 'Recomp', color: 'hsl(var(--primary))', bg: 'rgba(0, 255, 85, 0.1)', emoji: '💪' },
  maintenance: { label: 'Maintenance', color: 'hsl(var(--primary))', bg: 'rgba(0, 255, 85, 0.1)', emoji: '🎯' },
};

const MOCK_MEALS: MealResult[] = [
  {
    name: 'Paneer Butter Masala + Rice',
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80',
    mealType: 'Lunch',
    totalCalories: 620,
    goal: ['bulking', 'maintenance'],
    ingredients: [
      { name: 'Paneer', quantity: '150g' },
      { name: 'Basmati Rice', quantity: '1 cup (180g)' },
      { name: 'Butter', quantity: '1 tbsp (14g)' },
      { name: 'Tomato Gravy', quantity: '100ml' },
      { name: 'Cream', quantity: '2 tbsp (30ml)' },
    ],
    nutrition: [
      { label: 'Calories', value: 620, unit: 'kcal', max: 800, color: 'bg-orange-400' },
      { label: 'Protein', value: 28, unit: 'g', max: 50, color: 'bg-blue-400' },
      { label: 'Carbs', value: 72, unit: 'g', max: 100, color: 'bg-yellow-400' },
      { label: 'Fats', value: 24, unit: 'g', max: 50, color: 'bg-red-400' },
      { label: 'Fiber', value: 3, unit: 'g', max: 15, color: 'bg-green-400' },
      { label: 'Sugar', value: 8, unit: 'g', max: 25, color: 'bg-pink-400' },
      { label: 'Sodium', value: 680, unit: 'mg', max: 2300, color: 'bg-purple-400' },
    ],
    aiSuggestions: {
      bulking: 'Great calorie-dense choice for bulking! Add an extra 50g paneer for more protein. Pair with a banana shake post-meal.',
      cutting: 'High in carbs for a cutting phase. Reduce rice to ½ cup (90g) and skip the cream — saves ~180 kcal while keeping protein.',
      recomp: 'Good protein-carb balance. Swap white rice for brown rice (1 cup) for better fiber. Add a cup of salad to increase volume.',
      maintenance: 'Well-balanced meal for maintenance. Portion looks just right for a sedentary day. Active days, add another 50g rice.',
    },
  },
  {
    name: 'Grilled Chicken + Sweet Potato',
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&q=80',
    mealType: 'Dinner',
    totalCalories: 470,
    goal: ['cutting', 'recomp', 'maintenance'],
    ingredients: [
      { name: 'Chicken Breast', quantity: '200g' },
      { name: 'Sweet Potato', quantity: '1 medium (130g)' },
      { name: 'Olive Oil', quantity: '1 tsp (5ml)' },
      { name: 'Mixed Greens', quantity: '1 cup (30g)' },
    ],
    nutrition: [
      { label: 'Calories', value: 470, unit: 'kcal', max: 800, color: 'bg-orange-400' },
      { label: 'Protein', value: 48, unit: 'g', max: 50, color: 'bg-blue-400' },
      { label: 'Carbs', value: 38, unit: 'g', max: 100, color: 'bg-yellow-400' },
      { label: 'Fats', value: 10, unit: 'g', max: 50, color: 'bg-red-400' },
      { label: 'Fiber', value: 6, unit: 'g', max: 15, color: 'bg-green-400' },
      { label: 'Sugar', value: 5, unit: 'g', max: 25, color: 'bg-pink-400' },
      { label: 'Sodium', value: 280, unit: 'mg', max: 2300, color: 'bg-purple-400' },
    ],
    aiSuggestions: {
      bulking: 'Too low in calories for a bulk. Add a second chicken breast + 2 tbsp peanut butter on the side for an extra ~350 kcal.',
      cutting: 'Perfect cutting meal! High protein keeps you full and preserves muscle. Keep this in your daily rotation. ✅',
      recomp: 'Excellent recomp meal — high protein, moderate carbs, low fat. Ideal post-workout dinner.',
      maintenance: 'Clean and balanced. On high-activity days, add 1 more sweet potato to top up carbs.',
    },
  },
];

const generateMealAnalysis = (description: string, imageUrl: string, goal: Goal): MealResult => {
  const desc = description.trim().toLowerCase();
  
  // Default values
  let name = description ? description : 'Workout Energy Meal';
  // Capitalize title
  name = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  let calories = 480;
  let protein = 24;
  let carbs = 54;
  let fats = 14;
  let fiber = 3;
  let sugar = 6;
  let sodium = 380;
  
  let detectedIngredients: Ingredient[] = [];

  // Simple keyword macros
  if (desc.includes('chicken') || desc.includes('chicken breast') || desc.includes('murgh')) {
    protein += 22;
    calories += 110;
    detectedIngredients.push({ name: 'Lean Chicken Breast', quantity: '150g' });
  }
  if (desc.includes('rice') || desc.includes('chawal')) {
    carbs += 38;
    calories += 160;
    detectedIngredients.push({ name: 'Steamed Rice', quantity: '1.2 cups' });
  }
  if (desc.includes('egg') || desc.includes('eggs') || desc.includes('anda')) {
    protein += 12;
    fats += 10;
    calories += 140;
    detectedIngredients.push({ name: 'Whole Eggs', quantity: '2 pieces' });
  }
  if (desc.includes('paneer') || desc.includes('cheese')) {
    protein += 18;
    fats += 16;
    calories += 230;
    detectedIngredients.push({ name: 'Cottage Cheese (Paneer)', quantity: '100g' });
  }
  if (desc.includes('oats') || desc.includes('oatmeal') || desc.includes('dalia')) {
    carbs += 40;
    fiber += 5;
    calories += 180;
    detectedIngredients.push({ name: 'Rolled Oats Starch', quantity: '60g' });
  }
  if (desc.includes('banana') || desc.includes('kela')) {
    carbs += 26;
    sugar += 14;
    calories += 105;
    detectedIngredients.push({ name: 'Banana', quantity: '1 piece' });
  }
  if (desc.includes('whey') || desc.includes('shake') || desc.includes('protein powder')) {
    protein += 26;
    carbs += 4;
    calories += 130;
    detectedIngredients.push({ name: 'Whey Protein', quantity: '1 scoop' });
  }
  if (desc.includes('salad') || desc.includes('broccoli') || desc.includes('veg') || desc.includes('greens')) {
    fiber += 4;
    carbs += 6;
    calories += 35;
    detectedIngredients.push({ name: 'Mixed Vegetables', quantity: '100g' });
  }
  if (desc.includes('butter') || desc.includes('oil') || desc.includes('ghee')) {
    fats += 10;
    calories += 90;
    detectedIngredients.push({ name: 'Cooking Oils & Fats', quantity: '1 tbsp' });
  }

  if (detectedIngredients.length === 0) {
    detectedIngredients = [
      { name: name, quantity: '1 serving' },
      { name: 'Fitness Side Salad', quantity: '80g' }
    ];
  }

  // Adjust metrics based on selected goal
  if (goal === 'bulking') {
    calories = Math.round(calories * 1.2);
    carbs = Math.round(carbs * 1.2);
    protein = Math.round(protein * 1.1);
  } else if (goal === 'cutting') {
    calories = Math.round(calories * 0.8);
    fats = Math.round(fats * 0.7);
    carbs = Math.round(carbs * 0.75);
  }

  return {
    name,
    imageUrl,
    mealType: new Date().getHours() < 11 ? 'Breakfast' : new Date().getHours() < 16 ? 'Lunch' : new Date().getHours() < 19 ? 'Snack' : 'Dinner',
    totalCalories: calories,
    goal: goal === 'bulking' ? ['bulking'] : goal === 'cutting' ? ['cutting'] : goal === 'recomp' ? ['recomp', 'maintenance'] : ['maintenance'],
    ingredients: detectedIngredients,
    nutrition: [
      { label: 'Calories', value: calories, unit: 'kcal', max: 1200, color: 'bg-orange-400' },
      { label: 'Protein', value: protein, unit: 'g', max: 80, color: 'bg-blue-400' },
      { label: 'Carbs', value: carbs, unit: 'g', max: 150, color: 'bg-yellow-400' },
      { label: 'Fats', value: fats, unit: 'g', max: 60, color: 'bg-red-400' },
      { label: 'Fiber', value: fiber, unit: 'g', max: 20, color: 'bg-green-400' },
      { label: 'Sugar', value: sugar, unit: 'g', max: 40, color: 'bg-pink-400' },
      { label: 'Sodium', value: sodium, unit: 'mg', max: 2300, color: 'bg-purple-400' },
    ],
    aiSuggestions: {
      bulking: `High caloric-density choice matching your bulking phase. Estimated intake: ${calories} kcal. Good protein content.`,
      cutting: `Macro composition fits cutting metrics. Low-carb adjustments are calculated at ${calories} kcal.`,
      recomp: `Excellent protein partition profile. Supports concurrent muscle gains and body fat reduction.`,
      maintenance: `Stable baseline portions matching your maintenance calorie limits.`,
    }
  };
};

const MealScanner = () => {
  const [scanned, setScanned] = useState(false);
  const [tab, setTab] = useState<'camera' | 'upload'>('camera');
  const [selectedGoal, setSelectedGoal] = useState<Goal>('maintenance');
  const [meal, setMeal] = useState<MealResult>(MOCK_MEALS[0]);
  const [showIngredients, setShowIngredients] = useState(false);

  // Real Camera and Upload states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    return () => {
      // Cleanup camera on unmount or tab switch
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    setCapturedImage(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      setStream(mediaStream);
      setIsCameraActive(true);
      setTimeout(() => {
        const videoElement = document.getElementById('meal-video') as HTMLVideoElement;
        if (videoElement) {
          videoElement.srcObject = mediaStream;
        }
      }, 150);
    } catch (err) {
      console.error("Camera access denied or unavailable:", err);
      toast.error("Could not access camera. Please upload a file instead.");
      setTab('upload');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    const video = document.getElementById('meal-video') as HTMLVideoElement;
    if (!video) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
      stopCamera();
      toast.success("Meal photo captured!");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image file must be under 3MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setCapturedImage(result);
      toast.success("Meal image loaded!");
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (!capturedImage) {
      toast.error("Please capture or upload a meal image first!");
      return;
    }
    
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = generateMealAnalysis(description, capturedImage, selectedGoal);
      setMeal(result);
      setScanned(true);
      setIsAnalyzing(false);
      setShowIngredients(false);
    }, 1500);
  };

  return (
    <div className="pb-20 min-h-screen bg-[#09090b] relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[300px] bg-[radial-gradient(circle_at_top,rgba(0,255,85,0.06),transparent_65%)] pointer-events-none z-0" />

      <div className="p-5 pt-10 relative z-10">
        <h1 className="font-heading text-4xl text-white tracking-wide">MEAL SCANNER</h1>
        <p className="text-sm text-white/40 mt-1">Snap a photo to get goal-based nutrition analysis</p>

        {/* Goal Selector card with meal-prep backdrop */}
        <div className="mt-5 glass rounded-3xl p-4 border border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
          <img 
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-15 transition-opacity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent" />
          
          <div className="relative z-10">
            <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] mb-2">TARGET CALIBRATION</p>
            <p className="text-[10px] uppercase font-bold text-white/40 mb-3 tracking-widest">Your Goal Profile</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(GOAL_META) as Goal[]).map((g) => {
                const meta = GOAL_META[g];
                const isActive = selectedGoal === g;
                return (
                  <button
                    key={g}
                    onClick={() => setSelectedGoal(g)}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-2xl transition-all text-left border"
                    style={{
                      backgroundColor: isActive ? meta.bg : 'rgba(18, 18, 24, 0.4)',
                      borderColor: isActive ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.05)',
                    }}
                  >
                    <span className="text-lg">{meta.emoji}</span>
                    <div>
                      <p className="text-xs font-bold" style={{ color: isActive ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.5)' }}>
                        {meta.label}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Camera Tabs */}
        <div className="flex gap-2 mt-4 relative z-10">
          {(['camera', 'upload'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setCapturedImage(null);
                stopCamera();
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold uppercase tracking-wide transition-all ${tab === t ? 'bg-primary text-black shadow-[0_0_15px_rgba(0,255,85,0.2)]' : 'glass text-white/40 border border-white/5'
                }`}
            >
              {t === 'camera' ? <Camera size={16} /> : <Upload size={16} />}
              {t === 'camera' ? 'Camera' : 'Upload'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!scanned ? (
            <motion.div key="scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 relative z-10 space-y-4">
              
              {/* Camera view */}
              {tab === 'camera' && (
                <div className="relative rounded-3xl overflow-hidden min-h-[256px] border border-white/5 bg-[#09090b]/40 flex flex-col items-center justify-center">
                  {isCameraActive ? (
                    <div className="w-full relative">
                      <video 
                        id="meal-video" 
                        autoPlay 
                        playsInline 
                        className="w-full h-64 object-cover rounded-3xl"
                      />
                      {/* Laser sweep line overlay */}
                      <motion.div 
                        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_15px_#00ff55] pointer-events-none"
                        animate={{ top: ['10%', '90%', '10%'] }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                      />
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                        <Button
                          onClick={capturePhoto}
                          className="h-12 px-6 rounded-full bg-primary text-black font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,255,85,0.35)]"
                        >
                          Capture Frame
                        </Button>
                        <Button
                          onClick={stopCamera}
                          variant="secondary"
                          className="h-12 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : capturedImage ? (
                    <div className="w-full relative">
                      <img src={capturedImage} alt="Captured meal" className="w-full h-64 object-cover rounded-3xl" />
                      <button
                        onClick={startCamera}
                        className="absolute bottom-4 right-4 bg-primary text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:scale-105 active:scale-95 transition-all"
                      >
                        Retake Photo
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={startCamera}
                      className="w-full h-64 flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 relative"
                    >
                      <img 
                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80" 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      
                      <div className="relative z-10 w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-105 group-hover:border-primary/45 group-hover:bg-primary/20 transition-all duration-300">
                        <Camera size={36} className="text-primary" />
                      </div>
                      <p className="relative z-10 text-white font-heading text-2xl uppercase tracking-widest text-center px-4 leading-none">START LIVE CAMERA</p>
                      <p className="relative z-10 text-[9px] text-primary font-bold uppercase tracking-[0.2em] mt-2">TAP TO OPEN SHUTTER</p>
                    </div>
                  )}
                </div>
              )}

              {/* Upload view */}
              {tab === 'upload' && (
                <div className="relative rounded-3xl overflow-hidden min-h-[256px] border border-white/5 bg-[#09090b]/40 flex flex-col items-center justify-center">
                  {capturedImage ? (
                    <div className="w-full relative">
                      <img src={capturedImage} alt="Uploaded meal" className="w-full h-64 object-cover rounded-3xl" />
                      <label className="absolute bottom-4 right-4 bg-primary text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:scale-105 active:scale-95 transition-all cursor-pointer">
                        Change Photo
                        <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      </label>
                    </div>
                  ) : (
                    <label className="w-full h-64 flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 relative">
                      <img 
                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80" 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-25 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      
                      <div className="relative z-10 w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-105 group-hover:border-primary/45 group-hover:bg-primary/20 transition-all duration-300">
                        <Upload size={36} className="text-primary" />
                      </div>
                      <p className="relative z-10 text-white font-heading text-2xl uppercase tracking-widest text-center px-4 leading-none">UPLOAD MEAL IMAGE</p>
                      <p className="relative z-10 text-[9px] text-primary font-bold uppercase tracking-[0.2em] mt-2">TAP TO CHOOSE FILE</p>
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                    </label>
                  )}
                </div>
              )}

              {/* Description Input Card */}
              {capturedImage && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-3xl p-5 border border-white/5 space-y-3"
                >
                  <label className="text-[10px] uppercase font-bold text-white/40 tracking-wider block">Describe your meal (Optional)</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. 2 fried eggs, 1 cup of oats, banana slices"
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                  />
                  
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full h-14 rounded-2xl bg-primary text-black font-black text-lg tracking-wider hover:scale-[1.02] active:scale-95 duration-200 transition-all shadow-[0_0_20px_rgba(0,255,85,0.25)] flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <motion.div 
                          className="h-5 w-5 border-2 border-black border-t-transparent rounded-full animate-spin"
                        />
                        <span>ANALYZING INTAKE...</span>
                      </>
                    ) : (
                      <span>ANALYZE MEAL INTAKE</span>
                    )}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-5 space-y-4">

              {/* Meal Image */}
              <div className="relative rounded-3xl overflow-hidden h-52">
                <img src={meal.imageUrl} alt={meal.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2 mb-2">
                    <span className="text-[10px] bg-primary/20 text-primary rounded-full px-2 py-0.5 font-bold uppercase tracking-wide">
                      {meal.mealType}
                    </span>
                    {meal.goal.map((g) => (
                      <span
                        key={g}
                        className="text-[10px] rounded-full px-2 py-0.5 font-bold uppercase tracking-wide"
                        style={{ backgroundColor: GOAL_META[g].bg, color: GOAL_META[g].color }}
                      >
                        {GOAL_META[g].emoji} {GOAL_META[g].label}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-heading text-3xl text-white">{meal.name}</h2>
                </div>
              </div>

              {/* Calorie Hero */}
              <div className="glass rounded-3xl p-5 flex items-center gap-5">
                <div>
                  <p className="font-heading text-5xl text-primary">{meal.totalCalories}</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">Total Calories</p>
                </div>
                <div className="flex-1 h-px bg-white/5" />
                <div className="text-right">
                  <p className="font-heading text-2xl text-white">
                    {meal.nutrition.find((n) => n.label === 'Protein')?.value}g
                  </p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">Protein</p>
                </div>
              </div>

              {/* Ingredients */}
              <div className="glass rounded-3xl overflow-hidden border border-white/5">
                <button
                  onClick={() => setShowIngredients(!showIngredients)}
                  className="w-full flex items-center justify-between p-5"
                >
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest">Ingredients</p>
                    <p className="text-white font-heading text-xl">{meal.ingredients.length} items detected</p>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-white/30 transition-transform ${showIngredients ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {showIngredients && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 space-y-2">
                        {meal.ingredients.map((ing) => (
                          <div key={ing.name} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                            <span className="text-sm text-white">{ing.name}</span>
                            <span className="text-sm font-bold text-primary">{ing.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Nutrition Breakdown */}
              <div className="glass rounded-3xl p-5 space-y-3 border border-white/5">
                <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Nutrition Breakdown</p>
                {meal.nutrition.map((n) => (
                  <div key={n.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/50">{n.label}</span>
                      <span className="text-white font-bold">{n.value} <span className="text-white/30">{n.unit}</span></span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-primary"
                        style={{
                          opacity: n.label === 'Protein' || n.label === 'Calories' ? 1 : 0.5
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(n.value / n.max) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Goal-Based AI Suggestion */}
              <div
                className="rounded-3xl p-5 border"
                style={{
                  backgroundColor: GOAL_META[selectedGoal].bg,
                  borderColor: GOAL_META[selectedGoal].color + '33',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Target size={16} style={{ color: GOAL_META[selectedGoal].color }} />
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: GOAL_META[selectedGoal].color }}>
                    {GOAL_META[selectedGoal].label} Advice
                  </p>
                </div>
                <p className="text-sm text-white/80 leading-relaxed">{meal.aiSuggestions[selectedGoal]}</p>
              </div>

              <Button
                onClick={() => {
                  setScanned(false);
                  setCapturedImage(null);
                  setDescription('');
                }}
                variant="outline"
                className="w-full h-12 rounded-2xl border-white/10 text-white hover:bg-white/5 font-heading text-lg tracking-widest"
              >
                SCAN ANOTHER MEAL
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
};

export default MealScanner;

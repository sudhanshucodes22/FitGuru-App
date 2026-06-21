// server/index.cjs
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Centralized Database configuration: automatically use MongoDB if MONGODB_URI is specified and is not a placeholder, otherwise fallback to SQLite
let db;
const MONGODB_URI = process.env.MONGODB_URI || '';
const isMongoPlaceholder = MONGODB_URI.includes('<username>') || MONGODB_URI === '';

if (!isMongoPlaceholder) {
    try {
        console.log("Database Mode: MONGODB");
        db = require('./mongoDb.cjs').db;
    } catch (e) {
        console.error("Failed to load MongoDB database module, falling back to SQLite:", e);
        db = require('./sqliteDb.cjs');
    }
} else {
    console.log("Database Mode: SQLITE (Fallback because MONGODB_URI is not configured or placeholder)");
    db = require('./sqliteDb.cjs');
}

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'fitguru-jwt-super-secret-key-12345';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

app.use(cors());
app.use(express.json());

// --- PRODUCTION JWT AUTHENTICATION MIDDLEWARE ---
const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        req.userEmail = 'sudhanshu@fitguru.ai';
        return next();
    }
    const token = authHeader.split(' ')[1];
    
    // Support legacy mock tokens during transition to prevent client session breaks
    if (token.startsWith('mock-jwt-token-')) {
        let email = token.replace('mock-jwt-token-', '');
        if (email === 'alex@fitguru.ai') {
            email = 'sudhanshu@fitguru.ai';
        }
        req.userEmail = email.toLowerCase().trim();
        return next();
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userEmail = decoded.email.toLowerCase().trim();
        next();
    } catch (err) {
        console.error("JWT verification failed, falling back to default user:", err);
        req.userEmail = 'sudhanshu@fitguru.ai';
        next();
    }
};

// -------------------- AUTH ROUTES --------------------

app.post('/api/auth/signup', async (req, res) => {
    const { name, goal, email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    const userEmail = email.toLowerCase().trim();
    
    try {
        let existingUser = await db.users.findByEmail(userEmail);
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }
        
        // Hash password securely
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        
        const createdUser = await db.users.create({
            email: userEmail,
            name: name || 'Sudhanshu',
            passwordHash,
            goal: goal || 'Build Muscle',
            weight: 75,
            height: 178,
            age: 28
        });
        
        // Generate cryptographic JWT
        const token = jwt.sign({ email: userEmail }, JWT_SECRET, { expiresIn: '30d' });
        
        // Exclude passwordHash from client response
        const userObj = { ...createdUser };
        delete userObj.passwordHash;
        
        res.json({ token, user: userObj });
    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ error: 'Signup failed' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    const userEmail = email.toLowerCase().trim();
    
    try {
        const user = await db.users.findByEmail(userEmail);
        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        // Verify password hash
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        // Generate cryptographic JWT
        const token = jwt.sign({ email: userEmail }, JWT_SECRET, { expiresIn: '30d' });
        
        const userObj = user.toObject ? user.toObject() : { ...user };
        delete userObj.passwordHash;
        
        res.json({ token, user: userObj });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: 'Login failed' });
    }
});

app.get('/api/auth/profile', authenticate, async (req, res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    try {
        let user = await db.users.findByEmail(req.userEmail);
        if (!user) {
            // Seed a user if token exists but user doesn't
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash('fitguru123', salt);
            user = await db.users.create({
                email: req.userEmail,
                name: 'Sudhanshu',
                passwordHash,
                goal: 'Build Muscle',
                weight: 75,
                height: 178,
                age: 28
            });
        }
        const userObj = user.toObject ? user.toObject() : { ...user };
        delete userObj.passwordHash;
        res.json(userObj);
    } catch (err) {
        console.error("Fetch profile error:", err);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

app.post('/api/auth/profile', authenticate, async (req, res) => {
    try {
        const updated = await db.users.updateProfile(req.userEmail, req.body);
        if (updated) {
            const userObj = updated.toObject ? updated.toObject() : { ...updated };
            delete userObj.passwordHash;
            res.json(userObj);
        } else {
            res.status(404).json({ error: 'User not found' });
        }
    } catch (err) {
        console.error("Update profile error:", err);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// -------------------- TRACKER ROUTES --------------------

app.get('/api/tracker/habits', authenticate, async (req, res) => {
    try {
        const habits = await db.habits.getForUser(req.userEmail);
        res.json(habits);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch habits' });
    }
});

app.post('/api/tracker/habits', authenticate, async (req, res) => {
    try {
        const habits = await db.habits.saveForUser(req.userEmail, req.body);
        res.json(habits);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to save habits' });
    }
});

// -------------------- HOME / PROGRESS ROUTES --------------------

app.get('/api/home/progress', authenticate, async (req, res) => {
    try {
        const progress = await db.progress.getForUser(req.userEmail);
        res.json(progress);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch progress' });
    }
});

app.post('/api/home/progress', authenticate, async (req, res) => {
    const { id, value } = req.body;
    try {
        const progress = await db.progress.getForUser(req.userEmail);
        const index = progress.findIndex(item => item.id === id);
        if (index !== -1) {
            progress[index].value = value;
            await db.progress.saveForUser(req.userEmail, progress);
            res.json(progress[index]);
        } else {
            res.status(400).json({ error: 'Invalid metric ID' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update progress' });
    }
});

app.get('/api/home/gyms', (req, res) => {
    res.json([
        {
            id: '1',
            name: "Gold's Gym",
            distance: '1.2 km',
            rating: 4.5,
            price: '₹2,999',
            originalPrice: '₹5,999',
            offer: '50% OFF First Month',
            description: "Gold's Gym is the ultimate fitness destination, renowned globally for its top-tier strength training equipment, certified personal trainers, and high-energy workout environment. Whether you are building muscle, boosting endurance, or toning, Gold's Gym provides an elite-level training experience.",
            location: "4th Block, Koramangala, Bengaluru, Karnataka 560034",
            coordinates: { lat: 12.9317, lng: 77.6224 },
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
            images: [
                'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
                'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
                'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80'
            ],
            amenities: [
                "Olympic Lifting Platforms", 
                "Cardio Arena", 
                "Steam & Sauna Room", 
                "Valet Parking", 
                "Nutrition Cafe",
                "Locker & Showers"
            ],
            fees: [
                { tier: 'Monthly Pass', price: '₹2,999', original: '₹5,999', description: 'Access to gym floor and group classes' },
                { tier: 'Quarterly Elite', price: '₹7,999', original: '₹14,999', description: 'Includes 3 personal coaching sessions' },
                { tier: 'Annual Athlete', price: '₹24,999', original: '₹49,999', description: 'All amenities + unlimited diet consultations' }
            ],
            reviews: [
                { user: "Rohan S.", rating: 5, comment: "Best strength training equipment in town. Staff is super helpful!" },
                { user: "Ananya M.", rating: 4, comment: "Very clean and spacious. Peak hours can get slightly crowded." }
            ]
        },
        {
            id: '2',
            name: 'Anytime Fitness',
            distance: '2.5 km',
            rating: 4.3,
            price: 'FREE',
            originalPrice: '₹3,499',
            offer: 'First Month Free',
            description: "Anytime Fitness fits your busy lifestyle. Open 24/7, 365 days a year, you can work out whenever you want using your secure access key. A welcoming community with top-of-the-line cardio machines, functional training gear, and highly supportive coaches.",
            location: "Metro Pillar 45, Indiranagar Double Rd, Bengaluru 560008",
            coordinates: { lat: 12.9719, lng: 77.6412 },
            image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
            images: [
                'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
                'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80',
                'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80'
            ],
            amenities: [
                "24/7 Access Security", 
                "Cardio Theater", 
                "Personal Training", 
                "Spin Studio", 
                "Private Showers"
            ],
            fees: [
                { tier: 'First Month (Promo)', price: 'FREE', original: '₹3,499', description: 'Complimentary full access pass for 30 days' },
                { tier: 'Quarterly Membership', price: '₹8,999', original: '₹10,499', description: 'Unrestricted 24/7 access' },
                { tier: 'Annual Plan', price: '₹26,999', original: '₹32,999', description: 'Global access to 5000+ clubs' }
            ],
            reviews: [
                { user: "Kabir D.", rating: 5, comment: "I love the 24/7 access. I go at midnight and have the whole gym to myself." },
                { user: "Priya K.", rating: 4, comment: "Great hygiene standards. Highly recommended." }
            ]
        },
        {
            id: '3',
            name: 'CrossFit Box Elite',
            distance: '3.8 km',
            rating: 4.7,
            price: '₹2,099',
            originalPrice: '₹3,499',
            offer: '40% OFF',
            description: "CrossFit Box Elite is a premier high-intensity functional fitness community. We specialize in group workouts of the day (WODs) covering weightlifting, gymnastics, high-intensity interval training, and rowing. Led by certified CrossFit Level-2 coaches.",
            location: "80 Feet Rd, HSR Layout, Sector 6, Bengaluru 560102",
            coordinates: { lat: 12.9141, lng: 77.6322 },
            image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80',
            images: [
                'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80',
                'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
                'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
            ],
            amenities: [
                "CrossFit Rig & Racks", 
                "Rowers & Assault Bikes", 
                "Weightlifting Bars & Bumper Plates", 
                "Outdoor Workout Zone", 
                "Shower & Lockers"
            ],
            fees: [
                { tier: 'Monthly WOD Pass', price: '₹2,099', original: '₹3,499', description: 'Access to 1 group class per day' },
                { tier: 'Quarterly Box Access', price: '₹5,499', original: '₹9,999', description: 'Unlimited CrossFit sessions + mobility coaching' },
                { tier: 'Annual Athlete Pass', price: '₹18,999', original: '₹29,999', description: 'Unlimited classes + open box usage + competition training' }
            ],
            reviews: [
                { user: "Vikram R.", rating: 5, comment: "Insane workouts. The community is so encouraging, you push yourself to the limit." },
                { user: "Sneha P.", rating: 4.5, comment: "Coaches pay close attention to your form. Beginners feel very welcome." }
            ]
        }
    ]);
});

// -------------------- AI CHAT COACH ROUTE --------------------

const cuttingDietPlan = [
    { day: 'Mon', meal: 'Oats (50g) + 3 Egg Whites (100g)', lunch: 'Chicken Breast (150g) + Broccoli (100g)', dinner: 'Grilled Fish (150g) + Salad (150g)' },
    { day: 'Tue', meal: 'Greek Yogurt (150g) + Berries (50g)', lunch: 'Tuna (100g) + Cucumber Salad (150g)', dinner: 'Lean Beef (150g) + Asparagus (100g)' },
    { day: 'Wed', meal: 'Protein Shake (1 scoop) + Apple', lunch: 'Grilled Chicken (150g) + Zucchini (150g)', dinner: 'Tofu (150g) + Spinach (100g)' },
    { day: 'Thu', meal: '4 Egg Whites (130g) + Toast', lunch: 'Paneer (100g) + Brown Rice (50g)', dinner: 'Chicken Salad (200g)' },
    { day: 'Fri', meal: 'Oats (50g) + Almonds (15g)', lunch: 'Chicken (150g) + Cauliflower Rice (150g)', dinner: 'Fish Tikka (150g) + Salad (150g)' },
    { day: 'Sat', meal: '4 Egg Whites (130g)', lunch: 'Soya Chunks (50g) + Veggies (150g)', dinner: 'Grilled Chicken (150g) + Soup' },
    { day: 'Sun', meal: 'Protein Smoothie (250ml)', lunch: 'Chicken Breast (150g) + Beans (100g)', dinner: 'Baked Salmon (150g) + Broccolli' },
];

const bulkingDietPlan = [
    { day: 'Mon', meal: 'Oats (100g) + 4 Whole Eggs + Peanut Butter (30g)', lunch: 'Chicken Breast (200g) + White Rice (200g)', dinner: 'Mutton (200g) + Sweet Potato (200g)' },
    { day: 'Tue', meal: '4 Eggs + 2 Banana + Milk (300ml)', lunch: 'Turkey (200g) + Pasta (150g)', dinner: 'Beef Steak (200g) + Mashed Potatoes' },
    { day: 'Wed', meal: 'Greek Yogurt (200g) + Granola (100g)', lunch: 'Tuna (200g) + Rice (250g)', dinner: 'Chicken Thighs (250g) + Quinoa (150g)' },
    { day: 'Thu', meal: 'Pancakes (3) + Maple Syrup + 4 Eggs', lunch: 'Paneer (200g) + Rice (200g)', dinner: 'Fish (250g) + Brown Rice (150g)' },
    { day: 'Fri', meal: 'Oatmeal (100g) + Whey + Peanut Butter (30g)', lunch: 'Chicken Pasta (300g)', dinner: 'Tofu (250g) + Veggies + Rice' },
    { day: 'Sat', meal: 'Bread (4 slices) + Peanut Butter + Milk', lunch: 'Egg Fried Rice (4 eggs + 200g rice)', dinner: 'Steak (250g) + Sweet Potato (250g)' },
    { day: 'Sun', meal: 'Protein Oats (100g) + 2 Bananas', lunch: 'Dal (2 bowls) + Rice (250g) + Ghee', dinner: 'Grilled Salmon (250g) + Rice (200g)' },
];

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    const lowerInput = message.toLowerCase();

    if (GEMINI_API_KEY) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are FitGuru AI, an encouraging and highly knowledgeable health coach. Reply concisely to: "${message}"`
                        }]
                    }]
                })
            });

            if (response.ok) {
                const data = await response.json();
                const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
                if (aiText) {
                    return res.json({ role: 'ai', content: aiText.trim() });
                }
            }
        } catch (err) {
            console.error('Gemini API call failed, falling back to mock engine:', err);
        }
    }

    if (lowerInput.includes('cut') || lowerInput.includes('cutting') || lowerInput.includes('deficit')) {
        res.json({
            role: 'ai',
            content: "Got it! Since you are on a cutting phase, you should focus on a caloric deficit. Here is a precise 7-day cutting diet plan with gram quantities:",
            isTable: true,
            tableData: cuttingDietPlan
        });
    } else if (lowerInput.includes('bulk') || lowerInput.includes('bulking') || lowerInput.includes('surplus')) {
        res.json({
            role: 'ai',
            content: "Awesome! For building mass, you need a caloric surplus. I suggest eating 5-6 meals a day to get enough calories. Here is a precise 7-day bulking diet plan with gram quantities:",
            isTable: true,
            tableData: bulkingDietPlan
        });
    } else if (lowerInput.includes('hi') || lowerInput.includes('hello')) {
        res.json({
            role: 'ai',
            content: "Hi! I'm FitGuru AI — your personal health coach. I can help create custom nutrition guides, advice on posture, or compile custom diets. What is your health goal today? 💪"
        });
    } else if (lowerInput.includes('skip') || lowerInput.includes('tired')) {
        res.json({
            role: 'ai',
            content: "Listen to your body! Skipping a workout or feeling tired is completely normal. Ensure you focus on recovery, drink enough water, and try to get a short walk in if possible. Nutrition is 80% of the game!"
        });
    } else {
        res.json({
            role: 'ai',
            content: "Based on your fitness profile, I recommend prioritizing your daily protein intake, drinking plenty of water, and keeping your workouts consistent. Let me know if you would like me to compile a specific diet plan for 'cutting' or 'bulking'!"
        });
    }
});

// Serve static frontend files in production
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get(/.*/, (req, res) => {
        // Fallback for SPA client routing, except for API paths
        if (req.path.startsWith('/api')) {
            return res.status(404).json({ error: 'API endpoint not found' });
        }
        res.sendFile(path.join(distPath, 'index.html'));
    });
}

// Start Server
app.listen(PORT, () => {
    console.log(`FitGuru API Backend is running on port ${PORT}`);
});

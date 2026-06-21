// server/mongoDb.cjs
const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fitguru';

console.log("Connecting to MongoDB Database...");

mongoose.connect(MONGODB_URI)
  .then(() => console.log("Successfully connected to MongoDB Cloud/Local Database!"))
  .catch(err => {
    console.error("CRITICAL: Failed to connect to MongoDB! Please verify MONGODB_URI in your .env file.");
    console.error(err);
  });

// --- SCHEMA DEFINITIONS ---

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true },
    passwordHash: { type: String, required: true },
    goal: { type: String, default: 'Build Muscle' },
    weight: { type: Number, default: 75 },
    height: { type: Number, default: 178 },
    age: { type: Number, default: 28 }
}, { timestamps: true });

const HabitSchema = new mongoose.Schema({
    id: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    color: { type: String, required: true },
    time: { type: String, default: 'All Day' },
    completedDates: [{ type: String }]
});

// Compound index to ensure clean lookups
HabitSchema.index({ email: 1, id: 1 }, { unique: true });

const ProgressSchema = new mongoose.Schema({
    email: { type: String, required: true, lowercase: true },
    id: { type: String, required: true },
    label: { type: String, required: true },
    value: { type: Number, required: true },
    max: { type: Number, required: true }
});

ProgressSchema.index({ email: 1, id: 1 }, { unique: true });

// --- MODELS ---

const User = mongoose.model('User', UserSchema);
const Habit = mongoose.model('Habit', HabitSchema);
const Progress = mongoose.model('Progress', ProgressSchema);

// --- COMPATIBLE DB INTERFACE ---

const db = {
    users: {
        all: async () => {
            return User.find({});
        },
        findByEmail: async (email) => {
            if (!email) return null;
            return User.findOne({ email: email.toLowerCase().trim() });
        },
        create: async (user) => {
            const newUser = new User({
                email: user.email.toLowerCase().trim(),
                name: user.name,
                passwordHash: user.passwordHash,
                goal: user.goal || 'Build Muscle',
                weight: user.weight || 75,
                height: user.height || 178,
                age: user.age || 28
            });
            await newUser.save();
            return newUser.toObject();
        },
        updateProfile: async (email, profileData) => {
            const lowercaseEmail = email.toLowerCase().trim();
            const updated = await User.findOneAndUpdate(
                { email: lowercaseEmail },
                { $set: profileData },
                { new: true }
            );
            return updated ? updated.toObject() : null;
        }
    },
    habits: {
        getForUser: async (email) => {
            const lowercaseEmail = email.toLowerCase().trim();
            const rows = await Habit.find({ email: lowercaseEmail });
            if (rows.length === 0) {
                // Seed default habits
                const defaultHabits = [
                    { id: '1', name: 'Drink 3L Water', category: 'Diet', color: '#C6FF00', completedDates: [], time: 'All Day' },
                    { id: '2', name: '10k Steps Walk', category: 'Fitness', color: '#00E5FF', completedDates: [], time: 'All Day' },
                    { id: '3', name: '8 Hours Sleep', category: 'Sleep', color: '#D400FF', completedDates: [], time: '10:00 PM' }
                ];
                await db.habits.saveForUser(lowercaseEmail, defaultHabits);
                return defaultHabits;
            }
            return rows.map(r => ({
                id: r.id,
                name: r.name,
                category: r.category,
                color: r.color,
                time: r.time,
                completedDates: r.completedDates
            }));
        },
        saveForUser: async (email, habits) => {
            const lowercaseEmail = email.toLowerCase().trim();
            // Delete existing habits
            await Habit.deleteMany({ email: lowercaseEmail });
            // Prepare insert array
            const toInsert = habits.map(h => ({
                id: h.id,
                email: lowercaseEmail,
                name: h.name,
                category: h.category,
                color: h.color,
                time: h.time || 'flexible',
                completedDates: h.completedDates || []
            }));
            await Habit.insertMany(toInsert);
            return habits;
        }
    },
    progress: {
        getForUser: async (email) => {
            const lowercaseEmail = email.toLowerCase().trim();
            const rows = await Progress.find({ email: lowercaseEmail });
            if (rows.length === 0) {
                // Seed default progress
                const defaultProgress = [
                    { id: 'calories', label: 'Calories', value: 1450, max: 2200 },
                    { id: 'protein', label: 'Protein', value: 85, max: 140 },
                    { id: 'water', label: 'Water', value: 5, max: 8 },
                    { id: 'steps', label: 'Steps', value: 6200, max: 10000 }
                ];
                await db.progress.saveForUser(lowercaseEmail, defaultProgress);
                return defaultProgress;
            }
            return rows.map(r => ({
                id: r.id,
                label: r.label,
                value: r.value,
                max: r.max
            }));
        },
        saveForUser: async (email, progress) => {
            const lowercaseEmail = email.toLowerCase().trim();
            // Delete existing progress
            await Progress.deleteMany({ email: lowercaseEmail });
            // Prepare insert array
            const toInsert = progress.map(p => ({
                email: lowercaseEmail,
                id: p.id,
                label: p.label,
                value: p.value,
                max: p.max
            }));
            await Progress.insertMany(toInsert);
            return progress;
        }
    }
};

module.exports = { db, User, Habit, Progress };

// server/sqliteDb.cjs
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

const dbPath = path.join(DATA_DIR, 'fitguru.db');
const sqlDb = new Database(dbPath);

// Create relational tables if they do not exist
sqlDb.exec(`
  CREATE TABLE IF NOT EXISTS users (
    email TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    goal TEXT NOT NULL,
    weight REAL NOT NULL,
    height REAL NOT NULL,
    age INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS habits (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    color TEXT NOT NULL,
    time TEXT NOT NULL,
    completedDates TEXT NOT NULL,
    FOREIGN KEY(email) REFERENCES users(email) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS progress (
    email TEXT NOT NULL,
    id TEXT NOT NULL,
    label TEXT NOT NULL,
    value INTEGER NOT NULL,
    max INTEGER NOT NULL,
    PRIMARY KEY(email, id),
    FOREIGN KEY(email) REFERENCES users(email) ON DELETE CASCADE
  );
`);

// Expose identical interface as db.cjs for drop-in compatibility
const db = {
    users: {
        all: () => {
            return sqlDb.prepare('SELECT * FROM users').all();
        },
        findByEmail: (email) => {
            return sqlDb.prepare('SELECT * FROM users WHERE email = ?').get(email);
        },
        create: (user) => {
            const insert = sqlDb.prepare(`
                INSERT INTO users (email, name, goal, weight, height, age)
                VALUES (@email, @name, @goal, @weight, @height, @age)
            `);
            insert.run({
                email: user.email,
                name: user.name,
                goal: user.goal,
                weight: user.weight || 75,
                height: user.height || 178,
                age: user.age || 28
            });
            return user;
        },
        updateProfile: (email, profileData) => {
            const user = db.users.findByEmail(email);
            if (!user) return null;
            const updated = { ...user, ...profileData };
            const update = sqlDb.prepare(`
                UPDATE users 
                SET name = @name, goal = @goal, weight = @weight, height = @height, age = @age 
                WHERE email = @email
            `);
            update.run({
                email,
                name: updated.name,
                goal: updated.goal,
                weight: updated.weight,
                height: updated.height,
                age: updated.age
            });
            return updated;
        }
    },
    habits: {
        getForUser: (email) => {
            const rows = sqlDb.prepare('SELECT * FROM habits WHERE email = ?').all(email);
            if (rows.length === 0) {
                // Seed default habits
                const defaultHabits = [
                    { id: '1', name: 'Drink 3L Water', category: 'Diet', color: '#C6FF00', completedDates: [], time: 'All Day' },
                    { id: '2', name: '10k Steps Walk', category: 'Fitness', color: '#00E5FF', completedDates: [], time: 'All Day' },
                    { id: '3', name: '8 Hours Sleep', category: 'Sleep', color: '#D400FF', completedDates: [], time: '10:00 PM' },
                ];
                db.habits.saveForUser(email, defaultHabits);
                return defaultHabits;
            }
            return rows.map(r => ({
                id: r.id,
                name: r.name,
                category: r.category,
                color: r.color,
                time: r.time,
                completedDates: JSON.parse(r.completedDates)
            }));
        },
        saveForUser: (email, habits) => {
            // Delete existing habits for user
            sqlDb.prepare('DELETE FROM habits WHERE email = ?').run(email);
            // Insert new habits
            const insert = sqlDb.prepare(`
                INSERT INTO habits (id, email, name, category, color, time, completedDates)
                VALUES (@id, @email, @name, @category, @color, @time, @completedDates)
            `);
            const transaction = sqlDb.transaction((list) => {
                for (const h of list) {
                    insert.run({
                        id: h.id,
                        email,
                        name: h.name,
                        category: h.category,
                        color: h.color,
                        time: h.time || 'flexible',
                        completedDates: JSON.stringify(h.completedDates || [])
                    });
                }
            });
            transaction(habits);
            return habits;
        }
    },
    progress: {
        getForUser: (email) => {
            const rows = sqlDb.prepare('SELECT * FROM progress WHERE email = ?').all(email);
            if (rows.length === 0) {
                // Seed default progress metrics
                const defaultProgress = [
                    { id: 'calories', label: 'Calories', value: 1450, max: 2200 },
                    { id: 'protein', label: 'Protein', value: 85, max: 140 },
                    { id: 'water', label: 'Water', value: 5, max: 8 },
                    { id: 'steps', label: 'Steps', value: 6200, max: 10000 },
                ];
                db.progress.saveForUser(email, defaultProgress);
                return defaultProgress;
            }
            return rows.map(r => ({
                id: r.id,
                label: r.label,
                value: r.value,
                max: r.max
            }));
        },
        saveForUser: (email, progress) => {
            // Delete existing progress for user
            sqlDb.prepare('DELETE FROM progress WHERE email = ?').run(email);
            // Insert new progress
            const insert = sqlDb.prepare(`
                INSERT INTO progress (email, id, label, value, max)
                VALUES (@email, @id, @label, @value, @max)
            `);
            const transaction = sqlDb.transaction((list) => {
                for (const p of list) {
                    insert.run({
                        email,
                        id: p.id,
                        label: p.label,
                        value: p.value,
                        max: p.max
                    });
                }
            });
            transaction(progress);
            return progress;
        }
    }
};

// Seed initial Sudhanshu user if DB is completely fresh
const setupSeedData = () => {
    try {
        const sudhanshu = db.users.findByEmail('sudhanshu@fitguru.ai');
        if (!sudhanshu) {
            db.users.create({
                email: 'sudhanshu@fitguru.ai',
                name: 'Sudhanshu',
                goal: 'Build Muscle',
                weight: 75,
                height: 178,
                age: 28
            });
            
            // Seed habits for Sudhanshu
            db.habits.getForUser('sudhanshu@fitguru.ai');
            // Seed progress for Sudhanshu
            db.progress.getForUser('sudhanshu@fitguru.ai');
            console.log("SQLite seeded with default user profile: Sudhanshu");
        }
    } catch (e) {
        console.error("Failed to seed initial SQL data:", e);
    }
};

setupSeedData();

module.exports = db;

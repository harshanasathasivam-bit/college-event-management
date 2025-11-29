const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create database connection
const db = new sqlite3.Database(path.join(__dirname, 'college_events.db'), (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    db.serialize(() => {
        // Events table
        db.run(`
            CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                date TEXT NOT NULL,
                time TEXT NOT NULL,
                venue TEXT NOT NULL,
                category TEXT,
                max_participants INTEGER,
                image_url TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Registrations table
        db.run(`
            CREATE TABLE IF NOT EXISTS registrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                event_id INTEGER NOT NULL,
                student_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                department TEXT,
                year TEXT,
                registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
            )
        `);

        console.log('Database tables initialized');
        
        // Insert sample events
        insertSampleData();
    });
}

// Insert sample events for demonstration
function insertSampleData() {
    db.get("SELECT COUNT(*) as count FROM events", (err, row) => {
        if (err) {
            console.error(err);
            return;
        }
        
        if (row.count === 0) {
            const sampleEvents = [
                {
                    title: 'Tech Fest 2024',
                    description: 'Annual technical festival featuring coding competitions, robotics, and tech talks',
                    date: '2024-12-15',
                    time: '09:00 AM',
                    venue: 'Main Auditorium',
                    category: 'Technical',
                    max_participants: 500,
                    image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
                },
                {
                    title: 'Cultural Night',
                    description: 'Celebrate diversity with music, dance, and cultural performances',
                    date: '2024-12-20',
                    time: '06:00 PM',
                    venue: 'Open Air Theatre',
                    category: 'Cultural',
                    max_participants: 1000,
                    image_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800'
                },
                {
                    title: 'Sports Day',
                    description: 'Inter-department sports competition including cricket, football, and athletics',
                    date: '2024-12-25',
                    time: '07:00 AM',
                    venue: 'Sports Complex',
                    category: 'Sports',
                    max_participants: 300,
                    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800'
                },
                {
                    title: 'Hackathon 2024',
                    description: '24-hour coding marathon to build innovative solutions',
                    date: '2024-12-28',
                    time: '10:00 AM',
                    venue: 'Computer Lab',
                    category: 'Technical',
                    max_participants: 100,
                    image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800'
                },
                {
                    title: 'Workshop on AI & ML',
                    description: 'Hands-on workshop covering fundamentals of Artificial Intelligence and Machine Learning',
                    date: '2025-01-05',
                    time: '02:00 PM',
                    venue: 'Seminar Hall',
                    category: 'Workshop',
                    max_participants: 150,
                    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800'
                }
            ];

            const stmt = db.prepare(`
                INSERT INTO events (title, description, date, time, venue, category, max_participants, image_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `);

            sampleEvents.forEach(event => {
                stmt.run(
                    event.title,
                    event.description,
                    event.date,
                    event.time,
                    event.venue,
                    event.category,
                    event.max_participants,
                    event.image_url
                );
            });

            stmt.finalize();
            console.log('Sample events inserted');
        }
    });
}

module.exports = db;

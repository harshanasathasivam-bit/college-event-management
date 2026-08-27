// Mock Data & Service Manager for College Event Management System
// Implements localStorage-based data management & mirrors future REST API endpoints

class EventManager {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        // Initialize sample events if not already present
        if (!localStorage.getItem('events') || JSON.parse(localStorage.getItem('events') || '[]').length === 0) {
            const sampleEvents = [
                {
                    id: 1,
                    title: 'Tech Symposium 2026',
                    description: 'Annual national-level technical symposium featuring coding competitions, web development hackathons, robotics arena, paper presentations, and keynote talks from industry leaders.',
                    date: '2026-08-25',
                    time: '09:30 AM',
                    venue: 'Seminar Hall & Main Auditorium',
                    category: 'Technical',
                    max_participants: 250,
                    image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
                    eligibility: 'Open to all Engineering, Computer Science, and IT students across all academic years.',
                    rules: '1. Valid College ID is mandatory.\n2. Teams can have 1 to 4 members depending on sub-events.\n3. Laptops with required development environments are recommended.\n4. Plagiarism or unfair means will lead to immediate disqualification.',
                    coordinator: 'Prof. Rajesh Kumar (CSE) | Student Lead: Sarah Jenkins (+91 98765 43210)'
                },
                {
                    id: 2,
                    title: 'Hackathon 2026: Code for Impact',
                    description: '24-hour non-stop hackathon to build transformative digital solutions for healthcare, education, smart campuses, and sustainability. Mentorship from top tech companies.',
                    date: '2026-08-30',
                    time: '10:00 AM',
                    venue: 'Computer Science Block - Lab 3 & 4',
                    category: 'Technical',
                    max_participants: 120,
                    image_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
                    eligibility: 'All college students with an interest in software engineering, AI, IoT, and design.',
                    rules: '1. Team size: 2 to 4 members.\n2. All code must be written during the hackathon period.\n3. Open-source libraries are allowed, pre-built projects are prohibited.\n4. Final evaluation is based on innovation, design, completeness, and presentation.',
                    coordinator: 'Dr. Anita Sharma | Student Lead: Alex Chen (+91 98123 45678)'
                },
                {
                    id: 3,
                    title: 'Cultural Fest: Tarang 2026',
                    description: 'A vibrant multi-day celebration of music, classical & western dance, drama, fashion runway, battle of the bands, and art exhibitions.',
                    date: '2026-09-05',
                    time: '05:00 PM',
                    venue: 'College Open Air Auditorium',
                    category: 'Cultural',
                    max_participants: 800,
                    image_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
                    eligibility: 'Open to all registered undergraduate and postgraduate students.',
                    rules: '1. Time limit per stage performance must be strictly adhered to.\n2. Costumes and props must be verified beforehand with the stage coordinator.\n3. Decency in lyrics and conduct is required.',
                    coordinator: 'Cultural Committee | Lead: Priya Nair (+91 97654 32109)'
                },
                {
                    id: 4,
                    title: 'Hands-on Workshop on Generative AI & LLMs',
                    description: 'Deep dive into prompt engineering, LangChain, fine-tuning large language models, and deploying intelligent AI agents in production.',
                    date: '2026-09-12',
                    time: '01:30 PM',
                    venue: 'Innovation & Incubation Hub',
                    category: 'Workshop',
                    max_participants: 80,
                    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
                    eligibility: 'Basic Python programming knowledge is recommended.',
                    rules: '1. Bring your personal laptop with Google Colab or Python 3.10+ installed.\n2. Certificate of completion provided upon finishing the capstone project.',
                    coordinator: 'AI Research Club | Coordinator: Prof. David Miller'
                },
                {
                    id: 5,
                    title: 'Annual Inter-Department Sports Championship',
                    description: 'Exciting athletic tournaments including Cricket, Football, Basketball, Badminton, Table Tennis, and Track events. Represent your department!',
                    date: '2026-09-20',
                    time: '07:30 AM',
                    venue: 'University Sports Ground & Indoor Stadium',
                    category: 'Sports',
                    max_participants: 400,
                    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
                    eligibility: 'All students enrolled in any department.',
                    rules: '1. Sports attire and safety gear mandatory.\n2. Official referee decisions are final and binding.\n3. Department jersey / badge required.',
                    coordinator: 'Physical Education Dept | Coach R. Santhanam (+91 98450 11223)'
                },
                {
                    id: 6,
                    title: 'Robotics & Drone Racing Championship',
                    description: 'Showcase your autonomous obstacle navigators, line-followers, and high-speed FPV drone pilots in an adrenaline-pumping arena.',
                    date: '2026-09-28',
                    time: '11:00 AM',
                    venue: 'Mechanical & Robotics Quadrangle',
                    category: 'Technical',
                    max_participants: 100,
                    image_url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800',
                    eligibility: 'Open to all robotics and tech enthusiasts.',
                    rules: '1. Bots must conform to weight & voltage specifications.\n2. Pit stop time is strictly regulated.\n3. Frequency checks are conducted before every match.',
                    coordinator: 'Robotics Society | Lead: Vikram Patel (+91 99887 76655)'
                }
            ];

            localStorage.setItem('events', JSON.stringify(sampleEvents));
            localStorage.setItem('nextEventId', '7');
        }

        // Initialize sample registrations if not present
        if (!localStorage.getItem('registrations')) {
            const sampleRegistrations = [
                {
                    id: 1,
                    event_id: 1,
                    event_title: 'Tech Symposium 2026',
                    event_date: '2026-08-25',
                    student_name: 'Harshana Sathasivam',
                    email: 'student@college.edu',
                    phone: '+91 9876543210',
                    department: 'Computer Science',
                    year: '3rd Year',
                    status: 'Confirmed',
                    registration_date: new Date().toISOString()
                },
                {
                    id: 2,
                    event_id: 2,
                    event_title: 'Hackathon 2026: Code for Impact',
                    event_date: '2026-08-30',
                    student_name: 'Harshana Sathasivam',
                    email: 'student@college.edu',
                    phone: '+91 9876543210',
                    department: 'Computer Science',
                    year: '3rd Year',
                    status: 'Confirmed',
                    registration_date: new Date().toISOString()
                },
                {
                    id: 3,
                    event_id: 1,
                    event_title: 'Tech Symposium 2026',
                    event_date: '2026-08-25',
                    student_name: 'Rahul Varma',
                    email: 'rahul.v@college.edu',
                    phone: '+91 9845123456',
                    department: 'Information Technology',
                    year: '2nd Year',
                    status: 'Confirmed',
                    registration_date: new Date().toISOString()
                },
                {
                    id: 4,
                    event_id: 3,
                    event_title: 'Cultural Fest: Tarang 2026',
                    event_date: '2026-09-05',
                    student_name: 'Ananya Roy',
                    email: 'ananya.r@college.edu',
                    phone: '+91 9712345678',
                    department: 'Electronics',
                    year: '4th Year',
                    status: 'Confirmed',
                    registration_date: new Date().toISOString()
                }
            ];
            localStorage.setItem('registrations', JSON.stringify(sampleRegistrations));
            localStorage.setItem('nextRegistrationId', '5');
        }

        // Initialize students database if not present
        if (!localStorage.getItem('students')) {
            const sampleStudents = [
                {
                    id: 1,
                    name: 'Harshana Sathasivam',
                    email: 'student@college.edu',
                    password: 'password123',
                    department: 'Computer Science',
                    year: '3rd Year',
                    phone: '+91 9876543210',
                    registered_at: new Date().toISOString()
                },
                {
                    id: 2,
                    name: 'Rahul Varma',
                    email: 'rahul.v@college.edu',
                    password: 'password123',
                    department: 'Information Technology',
                    year: '2nd Year',
                    phone: '+91 9845123456',
                    registered_at: new Date().toISOString()
                }
            ];
            localStorage.setItem('students', JSON.stringify(sampleStudents));
            localStorage.setItem('nextStudentId', '3');
        }

        // Initialize default admin if not present
        if (!localStorage.getItem('adminUser')) {
            const adminUser = {
                email: 'admin@college.edu',
                password: 'admin123',
                name: 'Administrator',
                role: 'admin'
            };
            localStorage.setItem('adminUser', JSON.stringify(adminUser));
        }
    }

    // ==========================================
    // EVENT API METHODS (GET /api/events, etc.)
    // ==========================================

    getAllEvents() {
        return JSON.parse(localStorage.getItem('events') || '[]');
    }

    getEvent(id) {
        const events = this.getAllEvents();
        return events.find(e => e.id === parseInt(id));
    }

    getUpcomingEvents(limit = 3) {
        const events = this.getAllEvents();
        return events.slice(0, limit);
    }

    createEvent(eventData) {
        const events = this.getAllEvents();
        const nextId = parseInt(localStorage.getItem('nextEventId') || '1');

        const newEvent = {
            id: nextId,
            title: eventData.title,
            description: eventData.description,
            date: eventData.date,
            time: eventData.time,
            venue: eventData.venue,
            category: eventData.category || 'General',
            max_participants: parseInt(eventData.max_participants) || 100,
            image_url: eventData.image_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
            eligibility: eventData.eligibility || 'Open to all students.',
            rules: eventData.rules || 'Standard college event guidelines apply.',
            coordinator: eventData.coordinator || 'Department Event Coordinator',
            created_at: new Date().toISOString()
        };

        events.unshift(newEvent);
        localStorage.setItem('events', JSON.stringify(events));
        localStorage.setItem('nextEventId', (nextId + 1).toString());

        return newEvent;
    }

    updateEvent(id, eventData) {
        const events = this.getAllEvents();
        const index = events.findIndex(e => e.id === parseInt(id));

        if (index !== -1) {
            events[index] = {
                ...events[index],
                ...eventData,
                max_participants: parseInt(eventData.max_participants) || events[index].max_participants
            };
            localStorage.setItem('events', JSON.stringify(events));
            return events[index];
        }
        return null;
    }

    deleteEvent(id) {
        const events = this.getAllEvents();
        const filteredEvents = events.filter(e => e.id !== parseInt(id));
        localStorage.setItem('events', JSON.stringify(filteredEvents));

        // Delete related registrations
        const registrations = this.getAllRegistrations();
        const filteredRegs = registrations.filter(r => r.event_id !== parseInt(id));
        localStorage.setItem('registrations', JSON.stringify(filteredRegs));

        return true;
    }

    // ==========================================
    // REGISTRATION API METHODS (POST /api/registrations)
    // ==========================================

    getAllRegistrations() {
        return JSON.parse(localStorage.getItem('registrations') || '[]');
    }

    getEventRegistrations(eventId) {
        const registrations = this.getAllRegistrations();
        return registrations.filter(r => r.event_id === parseInt(eventId));
    }

    getStudentRegistrations(email) {
        const registrations = this.getAllRegistrations();
        return registrations.filter(r => r.email && r.email.toLowerCase() === email.toLowerCase());
    }

    createRegistration(regData) {
        const registrations = this.getAllRegistrations();
        const nextId = parseInt(localStorage.getItem('nextRegistrationId') || '1');

        const event = this.getEvent(regData.event_id);
        if (!event) {
            throw new Error('Event not found');
        }

        // Check if already registered
        const existing = registrations.find(
            r => r.event_id === parseInt(regData.event_id) && r.email.toLowerCase() === regData.email.toLowerCase()
        );
        if (existing) {
            throw new Error('You are already registered for this event.');
        }

        // Check capacity
        const eventRegs = this.getEventRegistrations(regData.event_id);
        if (eventRegs.length >= event.max_participants) {
            throw new Error('Sorry, this event has reached maximum capacity.');
        }

        const newRegistration = {
            id: nextId,
            event_id: parseInt(regData.event_id),
            event_title: event.title,
            event_date: event.date,
            student_name: regData.student_name,
            email: regData.email,
            phone: regData.phone || '',
            department: regData.department || 'General',
            year: regData.year || '1st Year',
            status: 'Confirmed',
            registration_date: new Date().toISOString()
        };

        registrations.push(newRegistration);
        localStorage.setItem('registrations', JSON.stringify(registrations));
        localStorage.setItem('nextRegistrationId', (nextId + 1).toString());

        return newRegistration;
    }

    deleteRegistration(id) {
        const registrations = this.getAllRegistrations();
        const filteredRegs = registrations.filter(r => r.id !== parseInt(id));
        localStorage.setItem('registrations', JSON.stringify(filteredRegs));
        return true;
    }

    // ==========================================
    // STUDENT AUTHENTICATION (POST /api/auth/*)
    // ==========================================

    getAllStudents() {
        return JSON.parse(localStorage.getItem('students') || '[]');
    }

    registerStudent(studentData) {
        const students = this.getAllStudents();
        const existing = students.find(s => s.email.toLowerCase() === studentData.email.toLowerCase());
        
        if (existing) {
            throw new Error('An account with this email address already exists. Please login.');
        }

        const nextId = parseInt(localStorage.getItem('nextStudentId') || '1');
        const newStudent = {
            id: nextId,
            name: studentData.name,
            email: studentData.email.toLowerCase(),
            password: studentData.password,
            department: studentData.department,
            year: studentData.year,
            phone: studentData.phone || '',
            registered_at: new Date().toISOString()
        };

        students.push(newStudent);
        localStorage.setItem('students', JSON.stringify(students));
        localStorage.setItem('nextStudentId', (nextId + 1).toString());

        // Automatically log in
        this.setCurrentStudent(newStudent);
        return newStudent;
    }

    loginStudent(email, password) {
        const students = this.getAllStudents();
        const student = students.find(
            s => s.email.toLowerCase() === email.toLowerCase() && s.password === password
        );

        if (!student) {
            // Allow quick demo login fallback for student@college.edu
            if (email.toLowerCase() === 'student@college.edu' && (password === 'password123' || password === 'student123' || password === 'student')) {
                const demoStudent = {
                    id: 1,
                    name: 'Harshana Sathasivam',
                    email: 'student@college.edu',
                    department: 'Computer Science',
                    year: '3rd Year'
                };
                this.setCurrentStudent(demoStudent);
                return demoStudent;
            }
            throw new Error('Invalid email or password. Please try again.');
        }

        this.setCurrentStudent(student);
        return student;
    }

    setCurrentStudent(student) {
        const studentSession = {
            id: student.id,
            name: student.name,
            email: student.email,
            department: student.department,
            year: student.year,
            phone: student.phone || '',
            role: 'student'
        };
        localStorage.setItem('currentStudent', JSON.stringify(studentSession));
    }

    getCurrentStudent() {
        const session = localStorage.getItem('currentStudent');
        return session ? JSON.parse(session) : null;
    }

    logoutStudent() {
        localStorage.removeItem('currentStudent');
    }

    // ==========================================
    // PASSWORD RESET API (POST /api/auth/reset-password)
    // ==========================================

    findAccountByEmail(email) {
        const cleanEmail = email.toLowerCase().trim();
        const students = this.getAllStudents();
        const student = students.find(s => s.email.toLowerCase() === cleanEmail);
        if (student) return { account: student, type: 'student' };

        const admins = this.getAllAdmins();
        const admin = admins.find(a => a.email.toLowerCase() === cleanEmail);
        if (admin) return { account: admin, type: 'admin' };

        if (cleanEmail === 'student@college.edu') {
            return { account: { email: 'student@college.edu', name: 'Harshana Sathasivam' }, type: 'student' };
        }
        if (cleanEmail === 'admin@college.edu') {
            return { account: { email: 'admin@college.edu', name: 'Administrator' }, type: 'admin' };
        }

        return null;
    }

    resetPassword(email, newPassword) {
        const cleanEmail = email.toLowerCase().trim();
        let updated = false;
        let role = 'student';

        // Check and update students
        const students = this.getAllStudents();
        const studentIndex = students.findIndex(s => s.email.toLowerCase() === cleanEmail);
        if (studentIndex !== -1) {
            students[studentIndex].password = newPassword;
            localStorage.setItem('students', JSON.stringify(students));
            updated = true;
            role = 'student';
        }

        // Check and update admins
        const admins = this.getAllAdmins();
        const adminIndex = admins.findIndex(a => a.email.toLowerCase() === cleanEmail);
        if (adminIndex !== -1) {
            admins[adminIndex].password = newPassword;
            localStorage.setItem('admins', JSON.stringify(admins));
            updated = true;
            role = 'admin';
        }

        if (cleanEmail === 'student@college.edu' && !updated) {
            const demoStudent = {
                id: 1,
                name: 'Harshana Sathasivam',
                email: 'student@college.edu',
                password: newPassword,
                department: 'Computer Science',
                year: '3rd Year',
                registered_at: new Date().toISOString()
            };
            students.push(demoStudent);
            localStorage.setItem('students', JSON.stringify(students));
            updated = true;
            role = 'student';
        }

        if (cleanEmail === 'admin@college.edu' && !updated) {
            const demoAdmin = {
                id: 1,
                name: 'Administrator',
                email: 'admin@college.edu',
                password: newPassword,
                department: 'Administration',
                role: 'admin',
                created_at: new Date().toISOString()
            };
            admins.push(demoAdmin);
            localStorage.setItem('admins', JSON.stringify(admins));
            updated = true;
            role = 'admin';
        }

        if (!updated) {
            throw new Error('No registered account was found with this email address.');
        }

        return { success: true, email: cleanEmail, role: role };
    }

    // ==========================================
    // ADMIN AUTHENTICATION
    // ==========================================

    getAllAdmins() {
        let admins = JSON.parse(localStorage.getItem('admins') || '[]');
        if (admins.length === 0) {
            const defaultAdmin = {
                id: 1,
                name: 'Administrator',
                email: 'admin@college.edu',
                password: 'admin123',
                department: 'Administration & Event Cell',
                role: 'admin',
                created_at: new Date().toISOString()
            };
            admins = [defaultAdmin];
            localStorage.setItem('admins', JSON.stringify(admins));
        }
        return admins;
    }

    registerAdmin(adminData) {
        const admins = this.getAllAdmins();
        const existing = admins.find(a => a.email.toLowerCase() === adminData.email.toLowerCase());

        if (existing) {
            throw new Error('An administrator account with this email already exists. Please log in.');
        }

        const newAdmin = {
            id: admins.length + 1,
            name: adminData.name || 'Administrator',
            email: adminData.email.toLowerCase(),
            password: adminData.password,
            department: adminData.department || 'Event Organizing Committee',
            designation: adminData.designation || 'Faculty / Event Coordinator',
            role: 'admin',
            created_at: new Date().toISOString()
        };

        admins.push(newAdmin);
        localStorage.setItem('admins', JSON.stringify(admins));

        // Create admin session
        const adminSession = {
            id: newAdmin.id,
            name: newAdmin.name,
            email: newAdmin.email,
            department: newAdmin.department,
            role: 'admin',
            logged_in_at: new Date().toISOString()
        };
        localStorage.setItem('currentAdmin', JSON.stringify(adminSession));
        return adminSession;
    }

    loginAdmin(email, password) {
        const admins = this.getAllAdmins();
        const admin = admins.find(
            a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        );

        if (admin) {
            const adminSession = {
                id: admin.id,
                name: admin.name || 'Administrator',
                email: admin.email,
                department: admin.department || 'Administration',
                role: 'admin',
                logged_in_at: new Date().toISOString()
            };
            localStorage.setItem('currentAdmin', JSON.stringify(adminSession));
            return adminSession;
        }

        // Quick fallback for demo admin credentials
        if (email.toLowerCase() === 'admin@college.edu' && (password === 'admin123' || password === 'admin')) {
            const adminSession = {
                name: 'Administrator',
                email: 'admin@college.edu',
                role: 'admin',
                logged_in_at: new Date().toISOString()
            };
            localStorage.setItem('currentAdmin', JSON.stringify(adminSession));
            return adminSession;
        }

        throw new Error('Unauthorized: Invalid administrator email or password.');
    }

    getCurrentAdmin() {
        const session = localStorage.getItem('currentAdmin');
        return session ? JSON.parse(session) : null;
    }

    logoutAdmin() {
        localStorage.removeItem('currentAdmin');
    }
}

// Instantiate globally
window.eventManager = new EventManager();

// Helper to format date cleanly
function formatDisplayDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Global toast alert notification
function showToast(message, type = 'success') {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
        <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Global Admin logout handler
window.adminLogout = function() {
    if (window.eventManager) {
        window.eventManager.logoutAdmin();
    }
    window.location.href = 'index.html';
};

// Global Student logout handler
window.logoutStudent = function() {
    if (window.eventManager) {
        window.eventManager.logoutStudent();
    }
    window.location.href = 'index.html';
};

// Automatically update navbar based on active role and authentication state
function updateDynamicNavbar() {
    const mainNav = document.getElementById('mainNav');
    if (!mainNav || !window.eventManager) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentAdmin = window.eventManager.getCurrentAdmin();
    const currentStudent = window.eventManager.getCurrentStudent();

    // 1. ADMIN MODE: Keep identical Admin Header across the entire site when logged in as Admin
    if (currentAdmin) {
        // Update header logo to Admin branding
        const logoEl = document.querySelector('.header-content .logo');
        if (logoEl) {
            logoEl.href = 'admin.html';
            logoEl.innerHTML = `<span class="logo-icon">🛠️</span> <span>CampusConnect Admin</span>`;
        }

        // Render standard Admin Navigation items
        const isViewSite = currentPage === 'index.html';
        const isEventsCatalog = currentPage === 'events.html' || currentPage === 'event-details.html';
        const isAdminDashboard = currentPage === 'admin.html' || currentPage === 'admin-dashboard.html';

        mainNav.innerHTML = `
            <a href="index.html" class="${isViewSite ? 'active' : ''}">View Site</a>
            <a href="events.html" class="${isEventsCatalog ? 'active' : ''}">Events Catalog</a>
            <a href="admin.html" class="${isAdminDashboard ? 'active' : ''}">Admin Dashboard</a>
            <button class="btn btn-small btn-outline" onclick="adminLogout()" style="margin-left: 0.5rem;">
                Sign Out 🚪
            </button>
        `;
        return;
    }

    // 2. STUDENT DASHBOARD (if on student dashboard page)
    if (currentPage === 'student-dashboard.html') {
        return;
    }

    // 3. ADMIN LOGIN / REGISTER PAGES (when not logged in)
    if (currentPage === 'admin-login.html' || currentPage === 'admin-register.html') {
        return;
    }

    // 4. STUDENT / VISITOR PUBLIC PAGES
    // Remove dynamic auth items
    mainNav.querySelectorAll('.nav-auth-item, .nav-cta, .nav-cta-admin').forEach(el => el.remove());

    if (currentStudent) {
        // Student session active
        const studentLink = document.createElement('a');
        studentLink.href = 'student-dashboard.html';
        studentLink.className = 'nav-auth-item nav-cta';
        const firstName = currentStudent.name ? currentStudent.name.split(' ')[0] : 'My Dashboard';
        studentLink.textContent = `🎓 ${firstName}`;
        mainNav.appendChild(studentLink);

        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-small btn-outline nav-auth-item';
        logoutBtn.style.marginLeft = '0.5rem';
        logoutBtn.textContent = 'Sign Out 🚪';
        logoutBtn.onclick = () => window.logoutStudent();
        mainNav.appendChild(logoutBtn);
    } else {
        // Visitor / Not logged in: Show single clean Student Login button
        const loginLink = document.createElement('a');
        loginLink.href = 'student-login.html';
        loginLink.className = 'nav-auth-item nav-cta';
        loginLink.textContent = 'Student Login';
        mainNav.appendChild(loginLink);
    }
}

document.addEventListener('DOMContentLoaded', updateDynamicNavbar);

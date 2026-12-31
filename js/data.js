/* Sample data held in memory. The user's choices are persisted by storage.js. */
'use strict';

// Dates are relative to today so events stay "upcoming" whenever the site is opened.
function dayOffset(days) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

const EVENT_CATEGORIES = ['Technology', 'Sports', 'Cultural', 'Academic', 'Entertainment', 'Workshops'];

const EVENTS = [
  { id: 'e1', title: 'Winter Hackathon', category: 'Technology', date: dayOffset(12), time: '09:00 – 21:00', venue: 'Computer Lab 2', featured: true, description: 'A 12-hour team coding challenge to build tools that improve campus life. Teams of up to four; meals are provided.' },
  { id: 'e2', title: 'Inter-Department Football Cup', category: 'Sports', date: dayOffset(18), time: '14:00 – 18:00', venue: 'Sports Complex, Pitch A', featured: true, description: 'Knockout football between departments. Register to play or to help run the matches.' },
  { id: 'e3', title: 'Cultural Night', category: 'Cultural', date: dayOffset(25), time: '18:00 – 22:00', venue: 'Main Auditorium', featured: true, description: 'Music, dance and food stalls celebrating the cultures of our student body.' },
  { id: 'e4', title: 'Undergraduate Research Symposium', category: 'Academic', date: dayOffset(34), time: '10:00 – 16:00', venue: 'Seminar Hall B', description: 'Final-year students present research posters and short talks to faculty and guests.' },
  { id: 'e5', title: 'Open Mic Evening', category: 'Entertainment', date: dayOffset(7), time: '17:30 – 20:00', venue: 'Student Common Room', description: 'Poetry, comedy and acoustic sets. Sign up to perform or just come and listen.' },
  { id: 'e6', title: 'CV and Interview Workshop', category: 'Workshops', date: dayOffset(9), time: '11:00 – 13:00', venue: 'Library Seminar Room', description: 'Practical CV feedback and mock interviews led by the Careers Office.' },
  { id: 'e7', title: 'AI Careers Panel', category: 'Technology', date: dayOffset(41), time: '15:00 – 17:00', venue: 'Main Auditorium', description: 'Alumni working in software and data share how they got started, followed by questions.' },
  { id: 'e8', title: 'Photography Walk', category: 'Workshops', date: dayOffset(21), time: '07:30 – 10:00', venue: 'Meet at the Main Gate', description: 'A guided morning walk covering composition and natural light. Any camera or phone is fine.' }
];

const ANNOUNCEMENTS = [
  { id: 'a1', title: 'Spring semester course registration is open', category: 'Academic', date: dayOffset(-2), important: true, summary: 'Register for spring courses through the student office before classes begin.', body: 'Spring course registration is now open. Meet your academic adviser to confirm your choices, then submit your form to the student office before the first day of classes.' },
  { id: 'a2', title: 'Library hours extended during exams', category: 'Facilities', date: dayOffset(-4), important: false, summary: 'The library will stay open until midnight during the exam period.', body: 'During the exam period the library opens from 8:00 am to midnight every day. Bring your student card for entry after 8:00 pm.' },
  { id: 'a3', title: 'Scholarship applications closing soon', category: 'Financial Aid', date: dayOffset(-6), important: true, summary: 'Merit and need-based scholarship applications close at the end of next week.', body: 'Submit the scholarship form with your latest transcript and supporting documents to the Financial Aid Office. Late applications are not accepted.' },
  { id: 'a4', title: 'New shuttle route to the city centre', category: 'Campus Life', date: dayOffset(-9), important: false, summary: 'A new shuttle runs every 30 minutes from the Main Gate.', body: 'The shuttle leaves the Main Gate every 30 minutes on weekdays between 7:30 am and 7:30 pm and is free with a student card.' },
  { id: 'a5', title: 'Society recruitment week', category: 'Campus Life', date: dayOffset(-12), important: false, summary: 'Meet every student society and sign up in one place.', body: 'Society stalls will be set up in the central courtyard all week. You can also join online from the Societies page.' },
  { id: 'a6', title: 'Computer lab maintenance', category: 'Facilities', date: dayOffset(-15), important: false, summary: 'Lab 1 is closed for upgrades this weekend.', body: 'Computer Lab 1 will be closed on Saturday and Sunday for hardware upgrades. Labs 2 and 3 remain available.' }
];

const SOCIETIES = [
  { id: 's1', name: 'Computer Science Society', members: 248, description: 'For students who like to code, build and compete.', activities: ['Weekly coding practice', 'Hackathons', 'Tech talks'] },
  { id: 's2', name: 'Literary Society', members: 112, description: 'Readers, writers and debaters sharing ideas.', activities: ['Book club', 'Creative writing circle', 'Debates'] },
  { id: 's3', name: 'Sports Society', members: 305, description: 'Organises friendly and competitive sport for all levels.', activities: ['Football and cricket leagues', 'Fitness sessions', 'Sports week'] },
  { id: 's4', name: 'Photography Society', members: 134, description: 'Learn to see and capture campus life.', activities: ['Photo walks', 'Editing clinics', 'Annual exhibition'] },
  { id: 's5', name: 'Media Society', members: 96, description: 'Runs the student newsletter, podcast and event coverage.', activities: ['Podcast recording', 'Newsletter', 'Video production'] },
  { id: 's6', name: 'Entrepreneurship Society', members: 176, description: 'Turns student ideas into working ventures.', activities: ['Pitch nights', 'Founder talks', 'Mentoring'] }
];

const FACILITIES = [
  { name: 'Library', description: 'Quiet study floors, group rooms and online journals.', details: { Location: 'Academic Block A', Hours: '8:00 am – 8:00 pm', Capacity: '400 seats' } },
  { name: 'Cafeteria', description: 'Hot meals, snacks and drinks with indoor and outdoor seating.', details: { Location: 'Central Courtyard', Hours: '8:00 am – 6:00 pm', Capacity: '300 seats' } },
  { name: 'Sports Complex', description: 'Indoor courts, gym and outdoor playing fields.', details: { Location: 'North Campus', Hours: '7:00 am – 9:00 pm', Includes: 'Gym, badminton, basketball, football' } },
  { name: 'Computer Labs', description: 'Three labs with development and design software.', details: { Location: 'Technology Block', Hours: '9:00 am – 7:00 pm', Capacity: '120 workstations' } },
  { name: 'Auditorium', description: 'Venue for conferences, performances and ceremonies.', details: { Location: 'Administration Block', Hours: 'By booking', Capacity: '800 seats' } },
  { name: 'Student Common Room', description: 'A relaxed space to meet, play board games and unwind.', details: { Location: 'Student Centre', Hours: '9:00 am – 8:00 pm', Includes: 'Sofas, games, charging points' } }
];

const STUDENT = { name: 'Ayesha Khan', id: 'NBU-2024-0317', programme: 'BS Computer Science', semester: 5 };

/* App state: restored from Local Storage on load. */
const state = {
  registrations: [], // event ids
  memberships: [],   // society ids
  eventFilters: { query: '', category: 'All', sort: 'asc' },
  newsFilters: { query: '', category: 'All', importantOnly: false }
};

/* Extra information shown on each event's details page. */
const EVENT_GUIDES = {
  e1: { organiser: 'Computer Science Society', eligibility: 'All students; teams of 2–4', fee: 'Free',
    activities: ['Choose a campus-life problem to solve', 'Design and code a working prototype with your team', 'Demonstrate it to the judges in a 5-minute presentation'],
    prepare: ['Form a team, or ask the organisers at check-in to place you in one', 'Arrive by 08:45 to check in'],
    bring: ['Student card', 'Laptop and charger', 'Any hardware your idea needs'],
    schedule: [['09:00', 'Check-in and briefing'], ['10:00', 'Coding begins'], ['13:00', 'Lunch'], ['18:00', 'Submit projects'], ['19:00', 'Demos and prizes']] },
  e2: { organiser: 'Sports Society', eligibility: 'All students, to play or volunteer', fee: 'Free',
    activities: ['Play knockout matches for your department', 'Or volunteer to keep score and help run the pitch'],
    prepare: ['Tell your department captain you want to play', 'Arrive by 13:30 to warm up'],
    bring: ['Student card', 'Sports kit and football boots', 'Water bottle'],
    schedule: [['14:00', 'Team check-in and draw'], ['14:30', 'Knockout rounds'], ['17:00', 'Final'], ['17:45', 'Awards']] },
  e3: { organiser: 'Student Affairs Office', eligibility: 'All students and staff', fee: 'Free entry; food sold at stalls',
    activities: ['Watch music and dance performances', 'Try food from different regions', 'Wear traditional dress if you like'],
    prepare: ['To perform or run a stall, contact Student Affairs through the Contact page a week ahead', 'Arrive early for a good seat'],
    bring: ['Student or staff card', 'Money for the food stalls'],
    schedule: [['18:00', 'Food stalls open'], ['19:00', 'Performances'], ['21:30', 'Closing parade']] },
  e4: { organiser: 'Office of Research', eligibility: 'Open to all; presenters must be final-year students', fee: 'Free',
    activities: ['Browse research posters', 'Listen to short talks', 'Ask presenters about their work'],
    prepare: ['Presenters: send your title and summary to the Office of Research through the Contact page a week ahead', 'Visitors: just register and attend'],
    bring: ['Student card', 'Notebook', 'Presenters: printed A1 poster and slides'],
    schedule: [['10:00', 'Opening remarks'], ['10:30', 'Student talks'], ['13:00', 'Lunch break'], ['14:00', 'Poster session'], ['15:30', 'Certificates']] },
  e5: { organiser: 'Literary Society', eligibility: 'All students', fee: 'Free',
    activities: ['Perform poetry, comedy or an acoustic song', 'Or sit back and listen'],
    prepare: ['Performers: keep your set under 5 minutes', 'Add your name to the sign-up sheet at the door by 17:15'],
    bring: ['Student card', 'Your own material or instrument'],
    schedule: [['17:30', 'Welcome'], ['17:45', 'First round of performers'], ['18:45', 'Break'], ['19:00', 'Second round']] },
  e6: { organiser: 'Careers Office', eligibility: 'All students; final-year students get priority', fee: 'Free',
    activities: ['Learn what employers look for in a CV', 'Get feedback on your own CV', 'Practise in a mock interview'],
    prepare: ['Write a draft CV, even a rough one', 'Pick a job or internship you would like to apply for'],
    bring: ['Two printed copies of your CV', 'Pen and notebook'],
    schedule: [['11:00', 'CV writing talk'], ['11:45', 'One-to-one CV feedback'], ['12:30', 'Mock interviews']] },
  e7: { organiser: 'Alumni Office', eligibility: 'All students', fee: 'Free',
    activities: ['Hear alumni describe their career paths', 'Ask questions', 'Meet speakers afterwards'],
    prepare: ['Think of one or two questions in advance', 'Be seated by 14:50'],
    bring: ['Student card', 'Notebook'],
    schedule: [['15:00', 'Introductions'], ['15:10', 'Panel discussion'], ['16:10', 'Questions'], ['16:40', 'Networking']] },
  e8: { organiser: 'Photography Society', eligibility: 'All students; beginners welcome', fee: 'Free',
    activities: ['Walk the campus with a guide', 'Practise composition and natural light', 'Share your best shot with the group'],
    prepare: ['Charge your camera or phone and free up storage', 'Meet at the Main Gate by 07:20'],
    bring: ['Camera or phone', 'Comfortable shoes', 'Water'],
    schedule: [['07:30', 'Briefing'], ['07:45', 'Guided walk'], ['09:30', 'Photo review']] }
};

import caregiverAvatar from '../assets/caregiver-avatar.jpg';

export const BRAND = {
  name: 'One Step Ahead Homecare',
  tagline: 'Compassionate care. Always.',
};

export const MOCK_PROFILES = {
  caregiver: {
    id: 'EMP-2048',
    role: 'caregiver',
    name: 'Sarah Miller',
    firstName: 'Sarah',
    initials: 'SM',
    title: 'Senior Care Specialist',
    email: 'sarah.miller@caregiver.app',
    phone: '+91 98765 43210',
    address: '42 Maple Grove, Sector 14, Bengaluru',
    experience: '6 years in geriatric & memory care',
    serviceArea: 'Central & South Wellness District',
    qualifications: [
      'Certified Nursing Assistant (CNA)',
      'CPR & Basic Life Support (BLS)',
      'Dementia & Mobility Care Specialist',
    ],
    availability: 'Mon – Sat · 8:00 AM – 6:00 PM',
    avatarUrl: caregiverAvatar,
    rating: 5.0,
    reviewCount: 24,
  },
  family: {
    id: 'fm-01',
    role: 'family',
    name: 'John Davis',
    firstName: 'John',
    initials: 'JD',
    title: 'Family Coordinator',
    email: 'john.davis@family.app',
    avatarUrl: null,
    caringFor: 'Arthur Davis',
  },
};

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Morning visit completed',
    description: 'Mary Johnson’s 9:00 AM wellness check was completed on time.',
    time: '1h ago',
    unread: true,
    status: 'completed',
  },
  {
    id: 'notif-2',
    title: 'Upcoming afternoon visit',
    description: 'Robert Smith’s visit is scheduled for 2:00 PM today.',
    time: '2h ago',
    unread: false,
    status: 'upcoming',
  },
  {
    id: 'notif-3',
    title: 'Credential reminder',
    description: 'Your CPR certification expires in 30 days.',
    time: '1d ago',
    unread: false,
    status: 'pending',
  },
];

export const MOCK_CLIENTS = [
  {
    id: 'client-1',
    name: 'Mary Johnson',
    initials: 'MJ',
    age: 78,
    address: '123 Wellness Way',
    phone: '+91 98201 11223',
    scheduleSummary: 'Mon, Wed, Fri · 9:00 AM – 10:00 AM',
    importantNotes: 'Mild arthritis; prefers warm tea after morning walk.',
    carePlan: {
      dailyRoutine: [
        '9:00 AM: Vital signs & morning hydration check',
        '9:20 AM: Light stretching & indoor walking assistance',
        '9:45 AM: Breakfast preparation & medication reminder',
      ],
      mobilityRequirements: 'Uses a quad cane for hallways; standby assistance on stairs.',
      dietaryPreferences: 'Low-sodium vegetarian meals; warm herbal tea.',
      personalCareInstructions: 'Assist with buttoning garments and morning skincare.',
      allergiesAndPrecautions: 'Allergic to penicillin and shellfish. Avoid sudden standing.',
      emergencyContacts: [
        { name: 'Linda Johnson (Daughter)', phone: '+91 98201 44556' },
        { name: 'Dr. Ramesh Nair (Primary)', phone: '+91 98450 77889' },
      ],
      specialInstructions: 'Ring doorbell twice and wait 30 seconds before entering.',
    },
  },
  {
    id: 'client-2',
    name: 'Robert Smith',
    initials: 'RS',
    age: 82,
    address: '456 Care Blvd',
    phone: '+91 98111 22334',
    scheduleSummary: 'Daily · 2:00 PM – 3:00 PM',
    importantNotes: 'Post-knee recovery; needs ice pack & guided leg exercises.',
    carePlan: {
      dailyRoutine: [
        '2:00 PM: Afternoon wellness check & blood pressure log',
        '2:15 PM: Guided physiotherapy leg exercises (15 mins)',
        '2:40 PM: Afternoon snack, hydration & companionship',
      ],
      mobilityRequirements: 'Walker required for outdoor patio; seated rest every 10 mins.',
      dietaryPreferences: 'Diabetic-friendly snacks; unsweetened lemon water.',
      personalCareInstructions: 'Check knee compression wrap comfort before exercises.',
      allergiesAndPrecautions: 'No known drug allergies. Monitor for knee swelling.',
      emergencyContacts: [
        { name: 'Mark Smith (Son)', phone: '+91 98111 99001' },
        { name: 'Care Office Dispatch', phone: '+91 80000 11223' },
      ],
      specialInstructions: 'Keep hallway clear of loose rugs during mobility practice.',
    },
  },
  {
    id: 'client-3',
    name: 'Eleanor Vance',
    initials: 'EV',
    age: 85,
    address: '78 Serenity Lane',
    phone: '+91 98333 55667',
    scheduleSummary: 'Tue, Thu · 11:00 AM – 12:30 PM',
    importantNotes: 'Memory support; enjoys classical music and photo albums.',
    carePlan: {
      dailyRoutine: [
        '11:00 AM: Gentle greeting & orientation conversation',
        '11:30 AM: Hydration & light lunch assistance',
        '12:00 PM: Memory engagement & courtyard walk',
      ],
      mobilityRequirements: 'Steady gait; offer arm support on uneven garden paths.',
      dietaryPreferences: 'Soft-textured foods; prefers warm soup and mashed vegetables.',
      personalCareInstructions: 'Gentle verbal cues for handwashing before meals.',
      allergiesAndPrecautions: 'Lactose intolerant. Keep calm, unhurried pace.',
      emergencyContacts: [
        { name: 'Claire Vance (Niece)', phone: '+91 98333 88990' },
      ],
      specialInstructions: 'Speak clearly at eye level; avoid loud background noise.',
    },
  },
];

export const TODAY_VISITS = [
  {
    id: 'visit-1',
    clientId: 'client-1',
    date: '2026-12-28',
    dateLabel: 'Mon, Dec 28',
    time: '9:00 AM – 10:00 AM',
    client: 'Mary Johnson',
    address: '123 Wellness Way',
    phone: '+91 98201 11223',
    carePlanSummary: 'Morning wellness check, stretching & breakfast prep',
    specialInstructions: 'Ring doorbell twice and wait 30 seconds before entering.',
    status: 'completed',
  },
  {
    id: 'visit-2',
    clientId: 'client-2',
    date: '2026-12-28',
    dateLabel: 'Mon, Dec 28',
    time: '2:00 PM – 3:00 PM',
    client: 'Robert Smith',
    address: '456 Care Blvd',
    phone: '+91 98111 22334',
    carePlanSummary: 'Blood pressure log, knee physiotherapy & hydration',
    specialInstructions: 'Keep hallway clear of loose rugs during mobility practice.',
    status: 'upcoming',
  },
];

export const SCHEDULE_VISITS = [
  ...TODAY_VISITS,
  {
    id: 'visit-3',
    clientId: 'client-3',
    date: '2026-12-29',
    dateLabel: 'Tue, Dec 29',
    time: '11:00 AM – 12:30 PM',
    client: 'Eleanor Vance',
    address: '78 Serenity Lane',
    phone: '+91 98333 55667',
    carePlanSummary: 'Memory engagement, lunch assistance & courtyard walk',
    specialInstructions: 'Speak clearly at eye level; avoid loud background noise.',
    status: 'upcoming',
  },
  {
    id: 'visit-4',
    clientId: 'client-1',
    date: '2026-12-30',
    dateLabel: 'Wed, Dec 30',
    time: '9:00 AM – 10:00 AM',
    client: 'Mary Johnson',
    address: '123 Wellness Way',
    phone: '+91 98201 11223',
    carePlanSummary: 'Morning wellness check, stretching & breakfast prep',
    specialInstructions: 'Prefers warm herbal tea after walk.',
    status: 'upcoming',
  },
  {
    id: 'visit-5',
    clientId: 'client-2',
    date: '2026-12-27',
    dateLabel: 'Sun, Dec 27',
    time: '2:00 PM – 3:00 PM',
    client: 'Robert Smith',
    address: '456 Care Blvd',
    phone: '+91 98111 22334',
    carePlanSummary: 'Post-knee recovery check & companionship',
    specialInstructions: 'Confirm compression wrap comfort.',
    status: 'completed',
  },
  {
    id: 'visit-6',
    clientId: 'client-3',
    date: '2026-12-26',
    dateLabel: 'Sat, Dec 26',
    time: '4:00 PM – 5:00 PM',
    client: 'Eleanor Vance',
    address: '78 Serenity Lane',
    phone: '+91 98333 55667',
    carePlanSummary: 'Evening tea & companionship',
    specialInstructions: 'Cancelled by family due to holiday dinner.',
    status: 'cancelled',
  },
];

export const DEFAULT_CHECKLIST_TASKS = [
  { id: 'task-1', label: 'Personal hygiene assistance', completed: false },
  { id: 'task-2', label: 'Meal assistance', completed: false },
  { id: 'task-3', label: 'Hydration check', completed: false },
  { id: 'task-4', label: 'Mobility assistance', completed: false },
  { id: 'task-5', label: 'Companionship', completed: false },
  { id: 'task-6', label: 'Other assigned care tasks', completed: false },
];

export const INITIAL_ATTENDANCE_RECORDS = [
  {
    id: 'att-1',
    date: 'Sun, Dec 27, 2026',
    clockIn: '08:55 AM',
    clockOut: '03:10 PM',
    totalHours: '6h 15m',
    status: 'completed',
  },
  {
    id: 'att-2',
    date: 'Sat, Dec 26, 2026',
    clockIn: '09:02 AM',
    clockOut: '01:32 PM',
    totalHours: '4h 30m',
    status: 'completed',
  },
  {
    id: 'att-3',
    date: 'Fri, Dec 25, 2026',
    clockIn: '08:50 AM',
    clockOut: '04:05 PM',
    totalHours: '7h 15m',
    status: 'completed',
  },
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    sender: 'office',
    senderName: 'Care Office Dispatch',
    text: 'Good morning Sarah! Robert Smith’s family confirmed his 2:00 PM physiotherapy session today.',
    timestamp: '8:45 AM',
    unread: false,
  },
  {
    id: 'msg-2',
    sender: 'caregiver',
    senderName: 'Sarah Miller',
    text: 'Thanks! I have completed Mary Johnson’s morning visit and will head to Robert’s at 1:45 PM.',
    timestamp: '10:05 AM',
    unread: false,
  },
  {
    id: 'msg-3',
    sender: 'office',
    senderName: 'Care Office Dispatch',
    text: 'Reminder: Please submit the daily care report after your 2:00 PM visit.',
    timestamp: '10:30 AM',
    unread: true,
  },
];

export const INITIAL_SHIFT_OFFERS = [
  {
    id: 'shift-1',
    client: 'Arthur Davis',
    date: 'Wed, Dec 30, 2026',
    time: '3:30 PM – 5:30 PM',
    location: '90 Oakwood Avenue',
    duration: '2 hours',
    details: 'Afternoon companionship, light meal prep, and evening medication reminder.',
    status: 'pending',
  },
  {
    id: 'shift-2',
    client: 'Margaret Lin',
    date: 'Thu, Dec 31, 2026',
    time: '9:00 AM – 12:00 PM',
    location: '214 Pinecrest Road',
    duration: '3 hours',
    details: 'Morning personal care assistance, hydration check, and indoor walk.',
    status: 'pending',
  },
];

export const WEEKLY_EARNINGS = {
  amount: 680.5,
  currency: 'INR',
  hoursLogged: 18.5,
  periodLabel: 'This Week',
};

export const PAYMENT_HISTORY = [
  {
    id: 'pay-1',
    period: 'Dec 21 – Dec 27, 2026',
    amount: 680.5,
    hours: '18.5 hrs',
    status: 'upcoming',
    statusLabel: 'Processing',
  },
  {
    id: 'pay-2',
    period: 'Dec 14 – Dec 20, 2026',
    amount: 845.0,
    hours: '23.0 hrs',
    status: 'completed',
    statusLabel: 'Paid',
  },
  {
    id: 'pay-3',
    period: 'Dec 07 – Dec 13, 2026',
    amount: 790.25,
    hours: '21.5 hrs',
    status: 'completed',
    statusLabel: 'Paid',
  },
];

export const CREDENTIALS_LIST = [
  {
    id: 'cred-1',
    name: 'CPR & Basic Life Support (BLS)',
    issuer: 'Indian Red Cross Society',
    expiryDate: 'Jan 27, 2027',
    daysRemaining: 30,
    status: 'warning',
    statusLabel: 'Expires in 30 days',
  },
  {
    id: 'cred-2',
    name: 'First Aid Certification',
    issuer: 'National Healthcare Council',
    expiryDate: 'Aug 15, 2027',
    daysRemaining: 230,
    status: 'completed',
    statusLabel: 'Verified',
  },
  {
    id: 'cred-3',
    name: 'Identity & Background Verification',
    issuer: 'One Step Ahead Homecare Trust & Safety',
    expiryDate: 'Dec 01, 2028',
    daysRemaining: 704,
    status: 'completed',
    statusLabel: 'Verified',
  },
];

export const CREDENTIAL_REMINDER = {
  title: 'Credential Reminders',
  message: 'Your CPR certification expires in 30 days.',
  expiresInDays: 30,
};

export const TIMESHEET_ENTRIES = [
  { date: '2026-12-22', client: 'Mary Johnson', hours: 2.0, status: 'Approved' },
  { date: '2026-12-23', client: 'Robert Smith', hours: 2.5, status: 'Approved' },
  { date: '2026-12-24', client: 'Mary Johnson', hours: 2.0, status: 'Approved' },
  { date: '2026-12-26', client: 'Eleanor Vance', hours: 3.0, status: 'Approved' },
  { date: '2026-12-28', client: 'Mary Johnson', hours: 1.0, status: 'Completed' },
];

export const CAREGIVER_NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/caregiver/home' },
  { id: 'schedule', label: 'Schedule', to: '/caregiver/schedule' },
  { id: 'messages', label: 'Messages', to: '/caregiver/messages', badgeCount: 1 },
  { id: 'more', label: 'More', to: '/caregiver/more' },
];

export const FAMILY_NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/family/home' },
  { id: 'visits', label: 'Visits', to: '/family/visits' },
  { id: 'care', label: 'Care', to: '/family/care' },
  { id: 'more', label: 'More', to: '/family/more' },
];

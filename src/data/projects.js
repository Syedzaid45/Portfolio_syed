// All case study content lives here. Edit text freely; images live in /public/work/<folder>/
// Block types: browser | tabs | phones | kiosk | board

export const profile = {
  name: 'Syed Abdullah Owaisi',
  short: 'Syed',
  role: 'UI/UX Designer',
  location: 'Nanded, Maharashtra, India',
  email: 'zsyed1455@gmail.com',
  phone: '+91 95618 43662',
  resume: '/Syed_Abdullah_Owaisi_Resume.pdf',
  // Add your links here, empty ones are hidden automatically
  links: { linkedin: '', behance: '', dribbble: '', instagram: '' },
};

export const projects = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'glen-raven-oms',
    featured: true,
    title: 'Glen Raven OMS',
    short: 'Glen Raven',
    client: 'Glen Raven',
    industry: 'B2B · Textile supply chain',
    tags: ['Dashboard', 'B2B', 'Design System', 'Web App'],
    color: '#0F1B4C',
    ink: '#F4F1EA',
    accent: '#7FA2FF',
    tagline: 'Replacing an IBM-era system with a dashboard planners actually want to open.',
    role: 'UI/UX Designer',
    platform: 'Web dashboard',
    tools: 'Figma',
    scope: ['UX research', 'Information architecture', 'Dashboard UI', 'Design system', 'Dev handoff'],
    summary:
      'Glen Raven is a global textile manufacturer. Its order and inventory software was built on an old IBM stack and looked and felt like it. I redesigned the experience into a modern, persona-based dashboard.',
    problem:
      'The legacy IBM software was dated, dense and hard to navigate. Inventory, planning and shipping teams lost time hunting for the right screen.',
    problemPoints: [
      'Old IBM interface with no modern visual hierarchy',
      'Navigation that buried frequent tasks',
      'Different roles forced through the same cluttered screens',
    ],
    process: [
      { t: 'Understand', d: 'Mapped how inventory and planning teams move through purchase orders, transfers, returns and exceptions.' },
      { t: 'Structure', d: 'Rebuilt the navigation around roles. One clear side rail, one home per persona.' },
      { t: 'Design', d: 'Built reusable Figma components: KPI strips, consoles, status chips, quick actions and forms.' },
      { t: 'Validate & hand off', d: 'Prototyped the flows, validated them with users, then reviewed the built screens against the specs.' },
    ],
    solution: [
      { t: 'Persona home screens', d: 'Inventory Control and Planning each get their own home with the numbers that matter first.' },
      { t: 'Quick actions', d: 'Record inbound, process a return, create a PO or transfer in one click from the home screen.' },
      { t: 'Readable consoles', d: 'Tables with colour-coded status chips and exception alerts that surface delays early.' },
    ],
    impact: [
      { n: '17.33%', l: 'Improvement in navigation clarity' },
      { n: '2', l: 'Persona dashboards: Inventory & Planning' },
      { n: '1', l: 'Reusable component system' },
    ],
    cover: { folder: 'oms', file: 'inventory-dashboard.webp' },
    thumbs: [
      { folder: 'oms', file: 'inventory-dashboard.webp', kind: 'browser' },
      { folder: 'oms', file: 'planing-persona.webp', kind: 'browser' },
    ],
    blocks: [
      { type: 'browser', folder: 'oms', file: 'inventory-dashboard.webp', label: 'Inventory control home', url: 'oms.glenraven / inventory', still: true },
      { type: 'browser', folder: 'oms', file: 'planing-persona.webp', label: 'Planning persona home', url: 'oms.glenraven / planning', still: true },
      { type: 'browser', folder: 'oms', file: 'transfer-shipment-screen.webp', label: 'Transfer shipment flow', url: 'oms.glenraven / transfer-order', still: true },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'trivantage-app',
    featured: true,
    title: 'Trivantage Mobile App',
    short: 'Trivantage',
    client: 'Trivantage · Glen Raven',
    industry: 'B2B · Wholesale fabric & hardware',
    tags: ['Mobile App', 'B2B Commerce', '0 → 1'],
    color: '#C8452B',
    ink: '#FFF6EE',
    accent: '#FFD9A8',
    tagline: 'They had no mobile app. I designed it from a blank canvas.',
    role: 'UI/UX Designer',
    platform: 'iOS & Android app',
    tools: 'Figma',
    scope: ['Product design', 'Mobile UX', 'B2B commerce flows', 'UI kit'],
    summary:
      'Trivantage supplies specialty fabric and hardware to businesses. Customers could only order on the web. I created the first mobile app, from structure to final UI.',
    problem:
      'No mobile presence at all. Buyers who work in workrooms, on shop floors and on the move had no quick way to search, price and reorder.',
    problemPoints: [
      'No app, so every order started on a desktop',
      'Business buyers need tier pricing, samples and reorder in seconds',
      'Account approval for new business customers had to be built in',
    ],
    process: [
      { t: 'Frame', d: 'Defined who buys, how they order and what they repeat every week.' },
      { t: 'Map', d: 'Drew the app skeleton: shop by market, search, product, cart, membership, account.' },
      { t: 'Design', d: 'Mobile-first UI with large touch targets, swatches and clear price breaks per yard.' },
      { t: 'Refine', d: 'Added the small things business buyers need: quick order, my list, sample requests.' },
    ],
    solution: [
      { t: 'Shop by market', d: 'Awning, upholstery, marine and shade sail. Buyers browse the way they work.' },
      { t: 'Smart product page', d: 'Colour swatches, tiered price per yard, quantity and sample in one view.' },
      { t: 'Trivantage Plus', d: 'A membership screen that makes the benefits and plans easy to compare.' },
      { t: 'Become a customer', d: 'A guided business-details form for new accounts.' },
    ],
    impact: [
      { n: '0 → 1', l: 'First mobile app for the brand' },
      { n: '11', l: 'Core screens designed end to end' },
      { n: '3', l: 'Entry points: customer, guest, new business' },
    ],
    cover: { folder: 'trivantage', file: 'home-screen.webp' },
    thumbs: [
      { folder: 'trivantage', file: 'home-screen.webp', kind: 'phone' },
      { folder: 'trivantage', file: 'pdp.webp', kind: 'phone' },
      { folder: 'trivantage', file: 'login-screen.webp', kind: 'phone' },
    ],
    blocks: [
      { type: 'phones', label: 'Entry & onboarding', folder: 'trivantage', files: ['login-screen.webp', 'login-screen-1.webp', 'become-customer.webp'] },
      { type: 'phones', label: 'Shop & discover', folder: 'trivantage', files: ['home-screen.webp', 'shop-screen.webp', 'search-screen-without-recent-searches.webp', 'pdp.webp'] },
      { type: 'phones', label: 'Cart, membership & account', folder: 'trivantage', files: ['cart-screen.webp', 'trivantage-plus-page.webp', 'profile-page.webp', 'app-preference.webp'] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'workpluss',
    featured: true,
    title: 'WorkPluss',
    short: 'WorkPluss',
    client: 'WorkPluss',
    industry: 'Gig & part-time work platform',
    tags: ['Mobile App', 'Website', 'Redesign'],
    color: '#2A1650',
    ink: '#F7F3FF',
    accent: '#FFC933',
    tagline: 'A working app with a basic UI and no real navigation. Now it feels like a product.',
    role: 'UI/UX Designer',
    platform: 'Mobile app + marketing website',
    tools: 'Figma',
    scope: ['UX audit', 'Navigation redesign', 'Mobile UI', 'Website design'],
    summary:
      'WorkPluss connects workers with instant, short-term jobs and pays them fast. The app already existed, but the design was basic and moving between features was confusing.',
    problem:
      'The existing app worked, but it had a basic look and no clear navigation. Job seekers and employers could not find their way around quickly.',
    problemPoints: [
      'Basic visual design that did not build trust',
      'No proper navigation structure',
      'Seekers and hirers had the same screens, with very different goals',
    ],
    process: [
      { t: 'Audit', d: 'Reviewed the old screens and listed every navigation and clarity problem.' },
      { t: 'Re-structure', d: 'Introduced a bottom bar: Explore, Dashboard, Activity, Account. Added a clear seeker and hirer switch.' },
      { t: 'Redesign', d: 'A bold purple and yellow identity with cards, tabs and plenty of white space.' },
      { t: 'Extend', d: 'Designed the marketing website so the story starts before the download.' },
    ],
    solution: [
      { t: 'One home, two intents', d: 'Find Jobs and Hire Worker sit right at the top. Everything else follows.' },
      { t: 'Job detail in tabs', d: 'Highlights first, full role description second. Easy to scan.' },
      { t: 'Money made visible', d: 'A wallet, subscription plans and a clean earnings dashboard.' },
      { t: 'Hire with confidence', d: 'Volunteer list with ratings and approve or reject in one tap.' },
    ],
    impact: [
      { n: '4', l: 'Primary navigation destinations' },
      { n: '13', l: 'App screens redesigned' },
      { n: '2', l: 'Website pages: Home & Job Provider' },
    ],
    cover: { folder: 'workpluss-app', file: 'dashboard.webp' },
    thumbs: [
      { folder: 'workpluss-app', file: 'home-page-1.webp', kind: 'phone' },
      { folder: 'workpluss-app', file: 'dashboard.webp', kind: 'phone' },
      { folder: 'workpluss-web', file: 'home-page.webp', kind: 'browser' },
    ],
    // Drop your old UI screenshots into /public/work/workpluss-before/ and list them here to show a before / after
    before: { folder: 'workpluss-before', files: [] },
    blocks: [
      { type: 'phones', label: 'Welcome, home & jobs', folder: 'workpluss-app', files: ['login-screen.webp', 'create-account.webp', 'home-page-1.webp', 'home-page.webp'] },
      { type: 'phones', label: 'Job details & hiring', folder: 'workpluss-app', files: ['job-description-page.webp', 'job-description-page-2.webp', 'view-volunteers.webp', 'hire-profile.webp'] },
      { type: 'phones', label: 'Money & profile', folder: 'workpluss-app', files: ['dashboard.webp', 'wallet.webp', 'subcription.webp', 'seeker-profile.webp'] },
      { type: 'browser', folder: 'workpluss-web', file: 'home-page.webp', label: 'Marketing website · Home', url: 'workpluss.in' },
      { type: 'browser', folder: 'workpluss-web', file: 'job-provider.webp', label: 'Marketing website · Job provider', url: 'workpluss.in / job-provider' },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'bharat-skill-exchange',
    featured: true,
    title: 'Bharat Skill Exchange',
    short: 'Bharat Skill Exchange',
    client: 'Bharat Skill Exchange · initiative by Dr. Kiran Bedi',
    industry: 'Skilling & education · Non-profit',
    tags: ['Website', 'Redesign', 'Gen-Z UI'],
    color: '#0B2A8A',
    ink: '#F4F1EA',
    accent: '#FF6A1A',
    tagline: 'An old-school website turned into one a young India wants to scroll.',
    role: 'UI/UX Designer · Social media',
    platform: 'Responsive website',
    tools: 'Figma',
    scope: ['Website redesign', 'Visual identity refresh', 'Content hierarchy', 'Social media'],
    summary:
      'Bharat Skill Exchange is an initiative by Dr. Kiran Bedi that connects sponsors, learners and trainers. The existing website was dated and did not speak to young people.',
    problem:
      'The old site looked traditional and formal. It had to earn the trust of sponsors and still feel modern to students and job seekers.',
    problemPoints: [
      'A dated, text-heavy layout',
      'Three very different audiences on one page',
      'Little visual proof of trust and impact',
    ],
    process: [
      { t: 'Audience split', d: 'Sponsors, learners and trainers each need a fast way in.' },
      { t: 'Modern direction', d: 'Rounded cards, bold headlines, strong blue with a warm orange spark.' },
      { t: 'Trust layer', d: 'Partner logo marquee and plain-language numbers right below the hero.' },
      { t: 'Build the system', d: 'Reusable sections for courses, filters and calls to action.' },
    ],
    solution: [
      { t: 'Three-door hero', d: 'Impact Partners, Students and Trainers get their own card above the fold.' },
      { t: 'Course discovery', d: 'Pill filters for sectors like healthcare, tourism and emerging tech.' },
      { t: 'Kinetic details', d: 'A tilted ticker band and big stats give the page rhythm.' },
    ],
    impact: [
      { n: '200%', l: 'Social engagement growth for the brand*' },
      { n: '3', l: 'Audiences served from one hero' },
      { n: '2', l: 'Key pages redesigned: Home & About' },
    ],
    footnote: '* Growth achieved managing social media for Bharat Skill Exchange at Digiconnekt.',
    cover: { folder: 'bse', file: 'home-page-v2.webp' },
    thumbs: [
      { folder: 'bse', file: 'home-page-v2.webp', kind: 'browser' },
      { folder: 'bse', file: 'about-us-page.webp', kind: 'browser' },
    ],
    blocks: [
      { type: 'browser', folder: 'bse', file: 'home-page-v2.webp', label: 'Home page', url: 'bharatskillexchange.com' },
      { type: 'browser', folder: 'bse', file: 'about-us-page.webp', label: 'About us', url: 'bharatskillexchange.com / about' },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'adhicine',
    featured: true,
    title: 'Adhicine',
    short: 'Adhicine',
    client: 'Adhicine',
    industry: 'HealthTech · IoT',
    tags: ['Mobile App', 'IoT', 'Healthcare', 'Redesign'],
    color: '#5B6FE8',
    ink: '#FFFFFF',
    accent: '#C9F2D9',
    tagline: 'A smart pill box for elders. An app that keeps caretakers and doctors in the loop.',
    role: 'UI/UX Designer',
    platform: 'Mobile app + IoT device',
    tools: 'Figma',
    scope: ['Product redesign', 'IoT onboarding', 'Multi-role UX', 'UI system'],
    summary:
      'Adhicine is a connected medicine dispenser that helps older people take medicine on time. Caretakers and doctors can track everything from the app.',
    problem:
      'The app existed but most of the functionality was missing or unclear. Elders forget doses, and families need to know what was taken.',
    problemPoints: [
      'Incomplete flows for setup, schedules and monitoring',
      'Three types of people (patient, caretaker, doctor) with one generic UI',
      'Connecting a physical device needed to feel simple',
    ],
    process: [
      { t: 'Roles', d: 'Mapped what patients, caretakers and doctors each need to see.' },
      { t: 'Flows', d: 'Designed device connect, container set-up, schedules and alerts from scratch.' },
      { t: 'Calm UI', d: 'A soft periwinkle palette, big cards and friendly illustration for a stress-free feel.' },
      { t: 'Complete', d: 'Added the missing screens: patients, doctors, caretakers, settings and personalisation.' },
    ],
    solution: [
      { t: 'Today at a glance', d: 'Completed, missed and remaining doses are the first thing you see.' },
      { t: 'Connect in a scan', d: 'A guided QR flow pairs the MedCase device with the app.' },
      { t: 'Set a dose in seconds', d: 'Morning, afternoon, evening, days of the week and before or after food.' },
      { t: 'Care circle', d: 'Patients, doctors and caretakers live in their own lists.' },
    ],
    impact: [
      { n: '13', l: 'Screens designed, covering the full journey' },
      { n: '3', l: 'User roles: patient, caretaker, doctor' },
      { n: '1', l: 'Complete IoT onboarding flow' },
    ],
    cover: { folder: 'adhicine', file: 'home-page-1.webp' },
    thumbs: [
      { folder: 'adhicine', file: 'onboarding-screen.webp', kind: 'phone' },
      { folder: 'adhicine', file: 'home-page-1.webp', kind: 'phone' },
      { folder: 'adhicine', file: 'add-medicine-option-3.webp', kind: 'phone' },
    ],
    blocks: [
      { type: 'phones', label: 'Welcome & account', folder: 'adhicine', files: ['onboarding-screen.webp', 'login-screen.webp', 'create-account.webp', 'home-page-1.webp'] },
      { type: 'phones', label: 'Device & medicine set-up', folder: 'adhicine', files: ['qr-scaning.webp', 'add-medicine-option-3.webp', 'personalozation.webp', 'settings.webp'] },
      { type: 'phones', label: 'The care circle', folder: 'adhicine', files: ['patients.webp', 'patients-1.webp', 'doctors.webp', 'care-takers.webp'] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'delhi-duty-free',
    featured: true,
    title: 'Delhi Duty Free',
    short: 'Delhi Duty Free',
    client: 'DDF · Delhi Duty Free',
    industry: 'Airport retail',
    tags: ['Self-service Kiosk', 'Mobile App', 'Website'],
    color: '#0A2F6B',
    ink: '#F4F1EA',
    accent: '#FF4D4D',
    tagline: 'One brand, three screens: a website, a pre-order app and an airport kiosk.',
    role: 'UI/UX Designer',
    platform: 'Website · Mobile app · Kiosk',
    tools: 'Figma',
    scope: ['Website UI', 'Mobile app', 'Kiosk flow', 'Compliance states'],
    summary:
      'Delhi Duty Free serves travellers at the airport. I designed the website, the mobile app for pre-ordering, and a self-service kiosk with passport and boarding pass scanning.',
    problem:
      'Travellers are short on time and rules are strict. Spending limits, liquor and tobacco quotas and ID checks must be clear, not confusing.',
    problemPoints: [
      'Rules about limits and age-restricted items need to be obvious',
      'Passport and boarding pass checks add friction at the counter',
      'The same brand has to work on a phone, a desktop and a public kiosk',
    ],
    process: [
      { t: 'Traveller journey', d: 'Followed the path from pre-order to airport pick-up to checkout.' },
      { t: 'Rules first', d: 'Turned limits and restrictions into clear states and pop-ups, not fine print.' },
      { t: 'One identity', d: 'Navy and red brand colours carried across web, app and kiosk.' },
      { t: 'Device by device', d: 'Large targets for the kiosk, thumb-friendly cards for mobile, rich browsing for web.' },
    ],
    solution: [
      { t: 'Scan to add', d: 'The kiosk cart tracks spending, liquor and tobacco limits live.' },
      { t: 'Passport and boarding pass', d: 'A three-step guided scan with a clear success summary.' },
      { t: 'Friendly guard-rails', d: 'Limit exceeded and age-restricted states explain what to do next.' },
      { t: 'Pre-order app', d: 'Collection point, offers, vouchers, cart and profile in one place.' },
    ],
    impact: [
      { n: '3', l: 'Platforms: web, mobile, kiosk' },
      { n: '8', l: 'Kiosk states for scan, limits & STEB bag' },
      { n: '1', l: 'Consistent brand system' },
    ],
    cover: { folder: 'ddf-kiosk', file: 'start-screen.webp' },
    thumbs: [
      { folder: 'ddf-kiosk', file: 'start-screen.webp', kind: 'kiosk' },
      { folder: 'ddf-web', file: 'home-page.webp', kind: 'browser' },
    ],
    blocks: [
      { type: 'browser', folder: 'ddf-web', file: 'home-page.webp', label: 'Website · Home', url: 'delhidutyfree.co.in' },
      { type: 'board', folder: 'ddf-app', file: 'ddf-app-auth.webp', label: 'Mobile app · welcome, login & recovery', note: 'Splash, sign in, create account, forgot password and OTP' },
      { type: 'board', folder: 'ddf-app', file: 'ddf-app-home.webp', label: 'Mobile app · home, search, cart & profile', note: 'Pre-order, offers, vouchers and account' },
      { type: 'kiosk', label: 'Airport kiosk', folder: 'ddf-kiosk', files: ['start-screen.webp', 'passport-scan.webp', 'scan-successfull.webp', 'add-boarding-pass.webp', 'view-passport.webp', 'shopping-limit-exceed.webp', 'steb-bag.webp', 'steb-bag-added.webp'] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'hridham',
    featured: false,
    title: 'Hridham',
    short: 'Hridham',
    client: 'Hridham',
    industry: 'Digital product studio',
    tags: ['Website', 'Redesign', 'Agency'],
    color: '#0A0F1F',
    ink: '#F4F1EA',
    accent: '#3E8BFF',
    tagline: 'A website redesign with the polish of the products the studio builds.',
    role: 'UI/UX Designer',
    platform: 'Responsive website · 8 pages',
    tools: 'Figma',
    scope: ['Website redesign', 'Page system', 'Blog & case studies'],
    summary:
      'Hridham builds digital products. I redesigned its website so the first impression matches the quality of the work: glassy blues, strong stats and a clear route to getting in touch.',
    problem: 'The studio needed a site that shows its craft at a glance and turns visitors into enquiries.',
    problemPoints: ['Services and products were not easy to scan', 'Proof of work needed more space', 'A single clear call to action was missing'],
    process: [
      { t: 'Content map', d: 'Home, About, Services, Product, Cases, Blog and Contact.' },
      { t: 'Look & feel', d: 'Deep navy, electric blue gradients and soft glass cards.' },
      { t: 'Page system', d: 'One component set reused across all 8 pages.' },
      { t: 'Conversion', d: 'Stats, testimonials, FAQ and a contact form with a clear estimate prompt.' },
    ],
    solution: [
      { t: 'Credibility bar', d: 'Numbers up front so proof comes before the pitch.' },
      { t: 'Showcase grid', d: 'A dark gallery section that lets the work lead.' },
      { t: 'Ready for content', d: 'Blog, FAQ and case study templates built in.' },
    ],
    impact: [
      { n: '8', l: 'Pages designed' },
      { n: '1', l: 'Shared component system' },
    ],
    cover: { folder: 'hridham', file: 'home-page.webp' },
    thumbs: [{ folder: 'hridham', file: 'home-page.webp', kind: 'browser' }],
    blocks: [
      {
        type: 'tabs',
        label: 'Explore the pages. Scroll inside the frame.',
        folder: 'hridham',
        items: [
          { name: 'Home', file: 'home-page.webp' },
          { name: 'About', file: 'about-us-page.webp' },
          { name: 'Services', file: 'services-description.webp' },
          { name: 'Product', file: 'product-detail-page.webp' },
          { name: 'Cases', file: 'cases.webp' },
          { name: 'Blog 01', file: 'blog-page.webp' },
          { name: 'Blog 02', file: 'blog-page-1.webp' },
          { name: 'Contact', file: 'contact-us.webp' },
        ],
      },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'dwani',
    featured: false,
    title: 'Dwani',
    short: 'Dwani',
    client: 'Dwani · Dream Webies',
    industry: 'EdTech',
    tags: ['Mobile App', 'EdTech', 'Learning'],
    color: '#FF1F8E',
    ink: '#FFFFFF',
    accent: '#FFE3F1',
    tagline: 'Courses, recorded lectures and progress, all in one joyful student app.',
    role: 'UI/UX Designer',
    platform: 'Mobile app',
    tools: 'Figma',
    scope: ['App UX', 'Onboarding', 'Course experience', 'UI system'],
    summary:
      'Dwani by Dream Webies helps students manage courses, watch recorded lectures and track their learning. I designed the full student experience.',
    problem: 'Students juggle courses, lectures and internships in too many places and have no single view of progress.',
    problemPoints: ['Scattered course and lecture access', 'No simple progress tracking', 'Long sign-up needed a friendlier path'],
    process: [
      { t: 'Student journey', d: 'Sign up, pick interests, find a course, learn, track.' },
      { t: 'Progressive sign-up', d: 'Account, details and interests with a visible profile progress ring.' },
      { t: 'Bright identity', d: 'Soft pink gradients, rounded cards and a floating pill navigation.' },
      { t: 'Learning first', d: 'Syllabus, locked lessons and video lecture screens that feel clear and focused.' },
    ],
    solution: [
      { t: 'Floating nav', d: 'A pill bar for home, courses, learning and cart that stays within thumb reach.' },
      { t: 'Course detail', d: 'Lessons, exams and mode at a glance with syllabus, features and add to cart.' },
      { t: 'Complete account flows', d: 'Login, register, forgot and reset password and email verification.' },
    ],
    impact: [
      { n: '21', l: 'Screens designed' },
      { n: '3', l: 'Step profile completion' },
    ],
    cover: { folder: 'dwani', file: 'home-screen.webp' },
    thumbs: [
      { folder: 'dwani', file: 'welcome-screen.webp', kind: 'phone' },
      { folder: 'dwani', file: 'course-screen.webp', kind: 'phone' },
    ],
    blocks: [
      { type: 'phones', label: 'Welcome & sign-up', folder: 'dwani', files: ['welcome-screen.webp', 'login-screen.webp', 'register-section.webp', 'registration-screen-details.webp'] },
      { type: 'phones', label: 'Courses & learning', folder: 'dwani', files: ['home-screen.webp', 'course-screen.webp', 'courses-description.webp', 'learning-page.webp'] },
      { type: 'phones', label: 'Lectures & account care', folder: 'dwani', files: ['video-lecture-online-pre-recorded.webp', 'course-syllabus-and-structure.webp', 'notification-screen.webp', 'reset-password-screen.webp'] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'nanba-jobs',
    featured: false,
    title: 'Nanba Jobs',
    short: 'Nanba Jobs',
    client: 'Nanba Jobs',
    industry: 'Hiring platform',
    tags: ['Mobile App', 'Jobs', 'Hiring'],
    color: '#3F63F2',
    ink: '#FFFFFF',
    accent: '#C7D2FF',
    tagline: 'Find jobs near you, fast. Direct hiring, no middlemen.',
    role: 'UI/UX Designer',
    platform: 'Mobile app',
    tools: 'Figma',
    scope: ['App UX', 'Onboarding', 'Job discovery'],
    summary:
      'Nanba Jobs is a simple hiring platform that connects workers and employers directly. I designed the experience from onboarding to applying.',
    problem: 'Job hunting apps are noisy. Workers need nearby, relevant jobs and a quick way to apply.',
    problemPoints: ['Too many steps to find a nearby job', 'Heavy sign-up', 'Poor clarity on the status of applications'],
    process: [
      { t: 'Keep it simple', d: 'Mobile number or email login with an optional guest mode.' },
      { t: 'Location first', d: 'Onboarding promotes jobs within 2 km and a near-me filter.' },
      { t: 'Clear cards', d: 'Role, company, pay and mode on one card. Apply on WhatsApp.' },
    ],
    solution: [
      { t: 'Search & categories', d: 'Recent searches and top categories for one-tap discovery.' },
      { t: 'Job detail tabs', d: 'Responsibilities, skills and benefits kept scannable.' },
      { t: 'Applications & messages', d: 'Status chips and a recruiter inbox keep people informed.' },
    ],
    impact: [
      { n: '9', l: 'Screens designed' },
      { n: '2', l: 'Login routes plus guest mode' },
    ],
    cover: { folder: 'nanba', file: 'home-screen.webp' },
    thumbs: [
      { folder: 'nanba', file: 'home-screen.webp', kind: 'phone' },
      { folder: 'nanba', file: 'onboarding-7.webp', kind: 'phone' },
    ],
    blocks: [
      { type: 'phones', label: 'Onboarding & login', folder: 'nanba', files: ['onboarding-6.webp', 'onboarding-7.webp', 'login-with-number.webp', 'login-with-email.webp'] },
      { type: 'phones', label: 'Discover & apply', folder: 'nanba', files: ['home-screen.webp', 'search-screen.webp', 'job-description.webp', 'applications.webp'] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'gramin-college-app',
    featured: false,
    title: 'College Management App',
    short: 'Gramin College',
    client: 'Gramin Technical & Management Campus',
    industry: 'Education · Campus software',
    tags: ['Mobile App', 'Faculty Portal', 'Education'],
    color: '#2F5D45',
    ink: '#F2F7F3',
    accent: '#BFE3C9',
    tagline: 'A faculty portal that puts attendance, academics and chat in one calm place.',
    role: 'UI/UX Designer',
    platform: 'Mobile app',
    tools: 'Figma',
    scope: ['App UX', 'Dashboard', 'Academic tools'],
    summary:
      'A faculty portal for managing courses, students and academic activity. Faculty can see their day, track attendance, handle academics and talk to students and parents.',
    problem: 'Faculty tools are usually scattered across paper registers and chat groups.',
    problemPoints: ['Daily schedule and attendance live in different places', 'Student details are hard to browse', 'Communication has no home'],
    process: [
      { t: 'Faculty day', d: 'Schedule and class cards on the home screen.' },
      { t: 'Academics hub', d: 'A grid of tools: timetable, attendance, lessons, results, leave and payroll.' },
      { t: 'Calm green UI', d: 'Soft sage and white to keep dense data friendly.' },
    ],
    solution: [
      { t: 'Student directory', d: 'Status, fees and attendance on one card.' },
      { t: 'Community & chat', d: 'Students, parents and staff, with media and voice notes.' },
      { t: 'Account & settings', d: 'Profile, security and preferences in a tidy list.' },
    ],
    impact: [
      { n: '10', l: 'Screens in the portal' },
      { n: '3', l: 'Audiences in chat: students, parents, staff' },
    ],
    cover: { folder: 'gramin', file: 'gramin-board.webp' },
    thumbs: [{ folder: 'gramin', file: 'gramin-board.webp', kind: 'board' }],
    blocks: [{ type: 'board', folder: 'gramin', file: 'gramin-board.webp', label: 'Faculty portal · full flow', note: 'Login, home, students, academics, community & chat, settings' }],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'tribal-teachers-app',
    featured: false,
    title: 'School Teachers App',
    short: 'Tribal Teachers',
    client: 'Tribal school education',
    industry: 'Education · Public sector',
    tags: ['Mobile App', 'Teacher Portal', 'Education'],
    color: '#3E8E1F',
    ink: '#F6FFF0',
    accent: '#D9F7B8',
    tagline: 'Empowering tribal education with a teacher app that is quick to learn.',
    role: 'UI/UX Designer',
    platform: 'Mobile app',
    tools: 'Figma',
    scope: ['App UX', 'Onboarding', 'Attendance flows'],
    summary:
      'A teacher app for managing student records, attendance, schedule, leave and complaints. Built to be friendly for teachers who are new to digital tools.',
    problem: 'Teachers needed one simple tool for attendance, classes and communication, without a steep learning curve.',
    problemPoints: ['Manual attendance and reports', 'Schedules and leave handled separately', 'Low familiarity with complex apps'],
    process: [
      { t: 'Welcome', d: 'Three-step onboarding that explains the value in plain words.' },
      { t: 'Class first', d: 'Pick a class, mark attendance, get a monthly report.' },
      { t: 'Friendly green', d: 'Bright greens and large, tappable cards.' },
    ],
    solution: [
      { t: 'Mark attendance', d: 'Present, absent or late per student, then submit.' },
      { t: 'Reports', d: 'Generate attendance for any class and period.' },
      { t: 'Menu', d: 'Leave, complaints, profile, language and support in one drawer.' },
    ],
    impact: [
      { n: '12', l: 'Screens in the flow' },
      { n: '3', l: 'Step onboarding' },
    ],
    cover: { folder: 'tribal', file: 'tribal-board.webp' },
    thumbs: [{ folder: 'tribal', file: 'tribal-board.webp', kind: 'board' }],
    blocks: [{ type: 'board', folder: 'tribal', file: 'tribal-board.webp', label: 'Teacher app · full flow', note: 'Onboarding, login, home, attendance, reports, schedule and menu' }],
  },
];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const experience = [
  {
    role: 'UI/UX Designer & Social Media Support',
    org: 'Digiconnekt Pte. Ltd.',
    when: 'Sep 2025 to Present',
    points: [
      'Redesigned the complete software and dashboard for Glen Raven, a global textile manufacturer, improving navigation clarity by 17.33%.',
      'Created 12+ website and dashboard designs for B2B and B2C products using reusable Figma components and one design system.',
      'Ran user interviews and built interactive prototypes, reducing design revisions by 56%.',
      'Managed social media for Bharat Skill Exchange, Digiconnekt and Buildnetic, growing engagement by 200%.',
    ],
  },
  {
    role: 'Front-End Developer Intern',
    org: 'Dream Webies Pvt. Ltd.',
    when: 'Mar 2023 to Aug 2023',
    points: [
      'Shipped 3+ live responsive sites, including Lokmat Campus Club, Buzzing Bugs and Lokmat Maha Marathon.',
      'Turned Figma designs into pixel-accurate, cross-browser interfaces.',
      'Improved layout and asset handling for 10% faster load time on key pages.',
    ],
  },
];

export const skills = {
  Design: ['Figma', 'Design systems', 'Prototyping', 'UX research', 'User interviews', 'Typography', 'Colour theory', 'Dashboards', 'Mobile apps', 'Websites'],
};

export const wins = [
  'Winner, HackFusion Hackathon',
  'Best Student Award, 2024',
  'Figma UI/UX Design Certification',
  'Elected President of the College Club',
];

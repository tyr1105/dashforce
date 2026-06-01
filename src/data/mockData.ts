// ==================== DASHBOARD DATA ====================

export const statsData = [
  {
    title: 'Total Revenue',
    value: '$48,352',
    change: '+12.5%',
    changeType: 'positive' as const,
    description: 'vs last month',
  },
  {
    title: 'Active Users',
    value: '12,847',
    change: '+8.2%',
    changeType: 'positive' as const,
    description: 'vs last month',
  },
  {
    title: 'Total Orders',
    value: '3,429',
    change: '+5.1%',
    changeType: 'positive' as const,
    description: 'vs last month',
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '-0.4%',
    changeType: 'negative' as const,
    description: 'vs last month',
  },
]

export const revenueData = [
  { month: 'Jan', revenue: 4200, orders: 2400 },
  { month: 'Feb', revenue: 5800, orders: 2800 },
  { month: 'Mar', revenue: 5200, orders: 3200 },
  { month: 'Apr', revenue: 7800, orders: 3800 },
  { month: 'May', revenue: 6900, orders: 3500 },
  { month: 'Jun', revenue: 8200, orders: 4200 },
  { month: 'Jul', revenue: 9100, orders: 4800 },
  { month: 'Aug', revenue: 8700, orders: 4500 },
  { month: 'Sep', revenue: 10200, orders: 5200 },
  { month: 'Oct', revenue: 11500, orders: 5800 },
  { month: 'Nov', revenue: 10800, orders: 5600 },
  { month: 'Dec', revenue: 12400, orders: 6200 },
]

export const weeklyData = [
  { day: 'Mon', visitors: 2400, conversions: 400 },
  { day: 'Tue', visitors: 1398, conversions: 300 },
  { day: 'Wed', visitors: 3800, conversions: 580 },
  { day: 'Thu', visitors: 3908, conversions: 620 },
  { day: 'Fri', visitors: 4800, conversions: 750 },
  { day: 'Sat', visitors: 3800, conversions: 520 },
  { day: 'Sun', visitors: 2300, conversions: 380 },
]

export const activityFeed = [
  {
    id: 1,
    user: 'Sarah Chen',
    action: 'completed purchase',
    target: 'Pro Plan',
    time: '2 min ago',
    avatar: 'SC',
    type: 'success' as const,
  },
  {
    id: 2,
    user: 'Marcus Johnson',
    action: 'signed up',
    target: '',
    time: '8 min ago',
    avatar: 'MJ',
    type: 'info' as const,
  },
  {
    id: 3,
    user: 'Emily Davis',
    action: 'submitted support ticket',
    target: '#4821',
    time: '15 min ago',
    avatar: 'ED',
    type: 'warning' as const,
  },
  {
    id: 4,
    user: 'Alex Rivera',
    action: 'upgraded to',
    target: 'Enterprise Plan',
    time: '32 min ago',
    avatar: 'AR',
    type: 'success' as const,
  },
  {
    id: 5,
    user: 'Jordan Lee',
    action: 'left a review',
    target: '★★★★★',
    time: '1 hour ago',
    avatar: 'JL',
    type: 'info' as const,
  },
  {
    id: 6,
    user: 'Priya Patel',
    action: 'requested refund for',
    target: 'Order #3892',
    time: '2 hours ago',
    avatar: 'PP',
    type: 'danger' as const,
  },
]

// ==================== ANALYTICS DATA ====================

export const trafficSources = [
  { name: 'Direct', value: 35, color: '#6366f1' },
  { name: 'Organic', value: 28, color: '#8b5cf6' },
  { name: 'Referral', value: 18, color: '#a78bfa' },
  { name: 'Social', value: 12, color: '#c084fc' },
  { name: 'Email', value: 7, color: '#818cf8' },
]

export const analyticsMetrics = [
  { label: 'Avg. Session Duration', value: '4m 32s', change: '+12%' },
  { label: 'Bounce Rate', value: '32.4%', change: '-3.2%' },
  { label: 'Pages per Session', value: '5.8', change: '+8%' },
  { label: 'New vs Returning', value: '62% / 38%', change: '+5%' },
]

export const performanceData = [
  { date: 'Week 1', pageViews: 12400, uniqueVisitors: 8200, bounceRate: 34 },
  { date: 'Week 2', pageViews: 14800, uniqueVisitors: 9400, bounceRate: 32 },
  { date: 'Week 3', pageViews: 13200, uniqueVisitors: 8800, bounceRate: 35 },
  { date: 'Week 4', pageViews: 16900, uniqueVisitors: 11200, bounceRate: 30 },
  { date: 'Week 5', pageViews: 18400, uniqueVisitors: 12100, bounceRate: 28 },
  { date: 'Week 6', pageViews: 17200, uniqueVisitors: 11400, bounceRate: 29 },
]

export const conversionFunnel = [
  { stage: 'Visitors', count: 48520, percentage: 100 },
  { stage: 'Leads', count: 14556, percentage: 30 },
  { stage: 'Qualified', count: 5822, percentage: 12 },
  { stage: 'Proposals', count: 2330, percentage: 4.8 },
  { stage: 'Closed', count: 1572, percentage: 3.24 },
]

// ==================== USERS DATA ====================

export type UserStatus = 'active' | 'inactive' | 'pending'

export interface User {
  id: number
  name: string
  email: string
  role: string
  status: UserStatus
  plan: string
  joined: string
  spent: string
}

export const usersData: User[] = [
  { id: 1, name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Admin', status: 'active', plan: 'Enterprise', joined: 'Jan 15, 2024', spent: '$2,450' },
  { id: 2, name: 'Marcus Johnson', email: 'marcus.j@example.com', role: 'Editor', status: 'active', plan: 'Pro', joined: 'Feb 3, 2024', spent: '$890' },
  { id: 3, name: 'Emily Davis', email: 'emily.d@example.com', role: 'Viewer', status: 'inactive', plan: 'Free', joined: 'Mar 22, 2024', spent: '$0' },
  { id: 4, name: 'Alex Rivera', email: 'alex.r@example.com', role: 'Admin', status: 'active', plan: 'Enterprise', joined: 'Jan 8, 2024', spent: '$4,200' },
  { id: 5, name: 'Jordan Lee', email: 'jordan.l@example.com', role: 'Editor', status: 'pending', plan: 'Pro', joined: 'May 1, 2024', spent: '$199' },
  { id: 6, name: 'Priya Patel', email: 'priya.p@example.com', role: 'Viewer', status: 'active', plan: 'Pro', joined: 'Apr 14, 2024', spent: '$456' },
  { id: 7, name: 'Noah Williams', email: 'noah.w@example.com', role: 'Editor', status: 'active', plan: 'Pro', joined: 'Mar 5, 2024', spent: '$780' },
  { id: 8, name: 'Ava Martinez', email: 'ava.m@example.com', role: 'Admin', status: 'active', plan: 'Enterprise', joined: 'Feb 20, 2024', spent: '$3,100' },
  { id: 9, name: 'Liam Brown', email: 'liam.b@example.com', role: 'Viewer', status: 'inactive', plan: 'Free', joined: 'Jun 12, 2024', spent: '$0' },
  { id: 10, name: 'Sophia Kim', email: 'sophia.k@example.com', role: 'Editor', status: 'active', plan: 'Pro', joined: 'Apr 28, 2024', spent: '$650' },
  { id: 11, name: 'Ethan Garcia', email: 'ethan.g@example.com', role: 'Viewer', status: 'pending', plan: 'Free', joined: 'Jun 1, 2024', spent: '$0' },
  { id: 12, name: 'Isabella Moore', email: 'isabella.m@example.com', role: 'Admin', status: 'active', plan: 'Enterprise', joined: 'Jan 30, 2024', spent: '$5,200' },
  { id: 13, name: 'Mason Taylor', email: 'mason.t@example.com', role: 'Editor', status: 'active', plan: 'Pro', joined: 'May 18, 2024', spent: '$340' },
  { id: 14, name: 'Mia Anderson', email: 'mia.a@example.com', role: 'Viewer', status: 'inactive', plan: 'Free', joined: 'Apr 2, 2024', spent: '$0' },
  { id: 15, name: 'James Wilson', email: 'james.w@example.com', role: 'Editor', status: 'active', plan: 'Pro', joined: 'Feb 15, 2024', spent: '$920' },
]

// ==================== ORDERS DATA ====================

export type OrderStatus = 'completed' | 'processing' | 'shipped' | 'cancelled' | 'refunded'

export interface Order {
  id: string
  customer: string
  email: string
  product: string
  amount: string
  status: OrderStatus
  date: string
  paymentMethod: string
}

export const ordersData: Order[] = [
  { id: 'ORD-7291', customer: 'Sarah Chen', email: 'sarah.chen@example.com', product: 'Enterprise Plan', amount: '$499.00', status: 'completed', date: 'Jun 1, 2024', paymentMethod: 'Visa •••• 4242' },
  { id: 'ORD-7290', customer: 'Marcus Johnson', email: 'marcus.j@example.com', product: 'Pro Plan', amount: '$79.00', status: 'completed', date: 'Jun 1, 2024', paymentMethod: 'Mastercard •••• 8888' },
  { id: 'ORD-7289', customer: 'Emily Davis', email: 'emily.d@example.com', product: 'Starter Kit', amount: '$29.00', status: 'processing', date: 'May 31, 2024', paymentMethod: 'PayPal' },
  { id: 'ORD-7288', customer: 'Alex Rivera', email: 'alex.r@example.com', product: 'Enterprise Plan', amount: '$499.00', status: 'completed', date: 'May 31, 2024', paymentMethod: 'Visa •••• 1234' },
  { id: 'ORD-7287', customer: 'Jordan Lee', email: 'jordan.l@example.com', product: 'Pro Plan', amount: '$79.00', status: 'shipped', date: 'May 30, 2024', paymentMethod: 'Stripe' },
  { id: 'ORD-7286', customer: 'Priya Patel', email: 'priya.p@example.com', product: 'Team License', amount: '$199.00', status: 'cancelled', date: 'May 30, 2024', paymentMethod: 'Visa •••• 5678' },
  { id: 'ORD-7285', customer: 'Noah Williams', email: 'noah.w@example.com', product: 'Pro Plan', amount: '$79.00', status: 'completed', date: 'May 29, 2024', paymentMethod: 'Mastercard •••• 9999' },
  { id: 'ORD-7284', customer: 'Ava Martinez', email: 'ava.m@example.com', product: 'Enterprise Plan', amount: '$499.00', status: 'refunded', date: 'May 29, 2024', paymentMethod: 'PayPal' },
  { id: 'ORD-7283', customer: 'Liam Brown', email: 'liam.b@example.com', product: 'Starter Kit', amount: '$29.00', status: 'processing', date: 'May 28, 2024', paymentMethod: 'Visa •••• 3456' },
  { id: 'ORD-7282', customer: 'Sophia Kim', email: 'sophia.k@example.com', product: 'Pro Plan', amount: '$79.00', status: 'completed', date: 'May 28, 2024', paymentMethod: 'Stripe' },
  { id: 'ORD-7281', customer: 'Ethan Garcia', email: 'ethan.g@example.com', product: 'Team License', amount: '$199.00', status: 'shipped', date: 'May 27, 2024', paymentMethod: 'Visa •••• 7890' },
  { id: 'ORD-7280', customer: 'Isabella Moore', email: 'isabella.m@example.com', product: 'Enterprise Plan', amount: '$499.00', status: 'completed', date: 'May 27, 2024', paymentMethod: 'Mastercard •••• 1111' },
]

// ==================== PRODUCTS DATA ====================

export interface Product {
  id: number
  name: string
  category: string
  price: string
  sold: number
  rating: number
  stock: number
  status: 'active' | 'draft' | 'archived'
}

export const productsData: Product[] = [
  { id: 1, name: 'Starter Kit', category: 'License', price: '$29', sold: 1240, rating: 4.5, stock: 999, status: 'active' },
  { id: 2, name: 'Pro Plan', category: 'License', price: '$79', sold: 856, rating: 4.8, stock: 999, status: 'active' },
  { id: 3, name: 'Team License', category: 'License', price: '$199', sold: 432, rating: 4.7, stock: 999, status: 'active' },
  { id: 4, name: 'Enterprise Plan', category: 'License', price: '$499', sold: 198, rating: 4.9, stock: 999, status: 'active' },
  { id: 5, name: 'Dashboard Components', category: 'Add-on', price: '$49', sold: 678, rating: 4.3, stock: 999, status: 'active' },
  { id: 6, name: 'Chart Templates Pack', category: 'Add-on', price: '$39', sold: 512, rating: 4.6, stock: 999, status: 'active' },
  { id: 7, name: 'Auth Module', category: 'Module', price: '$59', sold: 345, rating: 4.4, stock: 999, status: 'active' },
  { id: 8, name: 'API Integration Kit', category: 'Module', price: '$69', sold: 289, rating: 4.2, stock: 999, status: 'draft' },
  { id: 9, name: 'Legacy Theme Pack', category: 'Theme', price: '$19', sold: 156, rating: 3.8, stock: 0, status: 'archived' },
]

// ==================== LANDING PAGE DATA ====================

export const features = [
  {
    icon: 'zap',
    title: 'Lightning Fast',
    description: 'Built on Vite + React 19 for sub-second hot reloads and blazing-fast production builds.',
  },
  {
    icon: 'palette',
    title: 'Beautiful by Default',
    description: 'Dark and light modes with carefully crafted color palettes. Your dashboard will look stunning out of the box.',
  },
  {
    icon: 'code',
    title: 'Clean Architecture',
    description: 'Well-organized, typed TypeScript code that\'s easy to understand, extend, and maintain.',
  },
  {
    icon: 'layers',
    title: '10+ Pages Included',
    description: 'Dashboard, analytics, users, orders, products, settings, auth pages — everything you need.',
  },
  {
    icon: 'smartphone',
    title: 'Fully Responsive',
    description: 'Mobile-first design that looks perfect on every screen size, from phones to ultrawide monitors.',
  },
  {
    icon: 'lock',
    title: 'Production Ready',
    description: 'Optimized builds, proper routing, and deploy-ready configurations. Ship to production today.',
  },
]

export const testimonials = [
  {
    name: 'Alex Chen',
    role: 'CTO at Streamline',
    avatar: 'AC',
    text: 'DashForce saved us weeks of development time. The code quality is exceptional and the design is gorgeous. Worth every penny.',
    rating: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Lead Developer at NovaTech',
    avatar: 'MS',
    text: 'I\'ve bought several dashboard templates before, but DashForce is in a different league. The attention to detail is remarkable.',
    rating: 5,
  },
  {
    name: 'James Wright',
    role: 'Founder of PixelCraft',
    avatar: 'JW',
    text: 'We launched our SaaS dashboard in 2 days instead of 2 weeks. The components are well-designed and easy to customize.',
    rating: 5,
  },
]

export const pricingPlans = [
  {
    name: 'Single License',
    price: '$79',
    description: 'Perfect for individual developers',
    features: [
      '1 project',
      'All 10+ pages',
      'Dark & light mode',
      'Lifetime updates',
      '6 months support',
    ],
    highlighted: false,
    cta: 'Buy Single License',
  },
  {
    name: 'Team License',
    price: '$199',
    description: 'For teams building multiple projects',
    features: [
      'Up to 5 projects',
      'All 10+ pages',
      'Dark & light mode',
      'Lifetime updates',
      '12 months priority support',
      'Figma source file',
      'Custom theming guide',
    ],
    highlighted: true,
    cta: 'Buy Team License',
  },
  {
    name: 'Enterprise',
    price: '$499',
    description: 'For organizations with advanced needs',
    features: [
      'Unlimited projects',
      'All 10+ pages',
      'Dark & light mode',
      'Lifetime updates',
      '24 months priority support',
      'Figma source file',
      'Custom theming guide',
      'White-label rights',
      'Custom component requests',
    ],
    highlighted: false,
    cta: 'Buy Enterprise License',
  },
]

export const faqItems = [
  {
    question: 'What tech stack does DashForce use?',
    answer: 'DashForce is built with React 19, TypeScript, Vite, and Tailwind CSS 4. Charts are powered by Recharts and icons by Lucide React.',
  },
  {
    question: 'Can I use DashForce in commercial projects?',
    answer: 'Yes! All licenses allow commercial use. The Single License covers one project, Team License covers up to 5, and Enterprise allows unlimited projects.',
  },
  {
    question: 'Do I get free updates?',
    answer: 'Absolutely. All licenses include lifetime updates. When we add new pages or components, you\'ll get them for free.',
  },
  {
    question: 'Is the source code clean and well-documented?',
    answer: 'Yes. The codebase follows best practices with proper TypeScript typing, clean component architecture, and helpful comments throughout.',
  },
  {
    question: 'Can I get a refund?',
    answer: 'We offer a 30-day money-back guarantee. If DashForce doesn\'t meet your expectations, email us for a full refund.',
  },
]

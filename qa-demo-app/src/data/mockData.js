// Comprehensive mock data for dashboard demo

export const productKnowledge = {
  appName: 'ShopFlow',
  description: 'E-commerce platform with user authentication, product catalog, cart, and checkout',
  lastUpdated: '2 hours ago',
  totalPages: 24,
  totalComponents: 87,
  totalFlows: 12,
  pages: [
    { name: 'Homepage', path: '/', components: ['Hero', 'FeaturedProducts', 'Categories', 'Newsletter'] },
    { name: 'Product Listing', path: '/products', components: ['FilterSidebar', 'ProductGrid', 'Pagination', 'SortDropdown'] },
    { name: 'Product Detail', path: '/products/:id', components: ['ImageGallery', 'ProductInfo', 'AddToCart', 'Reviews', 'RelatedProducts'] },
    { name: 'Shopping Cart', path: '/cart', components: ['CartItems', 'CartSummary', 'PromoCode', 'CheckoutButton'] },
    { name: 'Checkout', path: '/checkout', components: ['ShippingForm', 'PaymentForm', 'OrderSummary', 'PlaceOrderButton'] },
    { name: 'User Settings', path: '/settings', components: ['ProfileForm', 'PasswordChange', 'NotificationPrefs', 'ThemeToggle'] },
    { name: 'Order History', path: '/orders', components: ['OrderList', 'OrderDetail', 'TrackingInfo', 'ReorderButton'] },
  ],
  criticalFlows: [
    { name: 'User Registration', steps: ['Fill form', 'Verify email', 'Complete profile'], priority: 'high' },
    { name: 'User Login', steps: ['Enter credentials', 'MFA verification', 'Redirect to dashboard'], priority: 'high' },
    { name: 'Add to Cart', steps: ['Select product', 'Choose options', 'Add to cart', 'View cart'], priority: 'high' },
    { name: 'Checkout Flow', steps: ['Enter shipping', 'Select payment', 'Review order', 'Confirm purchase'], priority: 'critical' },
    { name: 'Password Reset', steps: ['Request reset', 'Check email', 'Set new password'], priority: 'medium' },
  ],
  apiEndpoints: [
    { method: 'GET', path: '/api/products', description: 'Fetch product listing' },
    { method: 'GET', path: '/api/products/:id', description: 'Fetch single product' },
    { method: 'POST', path: '/api/cart', description: 'Add item to cart' },
    { method: 'POST', path: '/api/checkout', description: 'Process checkout' },
    { method: 'POST', path: '/api/auth/login', description: 'User authentication' },
    { method: 'PATCH', path: '/api/user/settings', description: 'Update user settings' },
  ],
  techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL', 'Redis'],
};

export const tickets = [
  {
    id: 'SHOP-142',
    type: 'story',
    priority: 'medium',
    status: 'done',
    title: 'Add dark mode toggle to user settings',
    description: 'As a user, I want to toggle between light and dark themes in my account settings so I can use the app comfortably at night.\n\nThe toggle should be prominently placed in the Appearance section and should immediately preview the theme change.',
    acceptanceCriteria: [
      'Toggle switch visible in Settings > Appearance',
      'Theme persists across sessions (localStorage)',
      'Smooth transition animation between themes (300ms)',
      'Respects system preference by default on first visit',
      'All components properly styled in both themes'
    ],
    assignee: { name: 'Sarah Chen', avatar: 'SC' },
    reporter: { name: 'Alex Kumar', avatar: 'AK' },
    sprint: 'Sprint 24',
    storyPoints: 3,
    labels: ['ui', 'accessibility', 'settings'],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    relatedTickets: [
      { id: 'SHOP-98', title: 'Design system color tokens', type: 'task', status: 'done' },
      { id: 'SHOP-112', title: 'Implement CSS custom properties', type: 'task', status: 'done' },
      { id: 'SHOP-156', title: 'Dark mode for checkout page', type: 'story', status: 'in-progress' },
    ],
    codeChanges: [
      { file: 'src/components/Settings/ThemeToggle.tsx', additions: 45, deletions: 0 },
      { file: 'src/hooks/useTheme.ts', additions: 32, deletions: 0 },
      { file: 'src/styles/themes.css', additions: 120, deletions: 8 },
      { file: 'src/contexts/ThemeContext.tsx', additions: 28, deletions: 0 },
    ],
    tests: [
      {
        id: 'test-001',
        name: 'should display dark mode toggle in settings',
        status: 'passed',
        duration: 1.2,
        lastRun: '2024-01-18T16:30:00Z',
        runCount: 12,
      },
      {
        id: 'test-002',
        name: 'should persist theme preference after page reload',
        status: 'passed',
        duration: 2.4,
        lastRun: '2024-01-18T16:30:00Z',
        runCount: 12,
      },
      {
        id: 'test-003',
        name: 'should animate theme transition smoothly',
        status: 'passed',
        duration: 0.8,
        lastRun: '2024-01-18T16:30:00Z',
        runCount: 12,
      },
      {
        id: 'test-004',
        name: 'should respect system preference on first load',
        status: 'passed',
        duration: 1.1,
        lastRun: '2024-01-18T16:30:00Z',
        runCount: 12,
      }
    ],
    testRuns: [
      { id: 'run-12', date: '2024-01-18T16:30:00Z', passed: 4, failed: 0, duration: 5.5, trigger: 'push', branch: 'main', commit: 'a3f2d1c' },
      { id: 'run-11', date: '2024-01-18T14:15:00Z', passed: 4, failed: 0, duration: 5.8, trigger: 'push', branch: 'feature/dark-mode', commit: 'b4e3f2a' },
      { id: 'run-10', date: '2024-01-18T11:00:00Z', passed: 3, failed: 1, duration: 6.2, trigger: 'push', branch: 'feature/dark-mode', commit: 'c5d4e3b' },
      { id: 'run-09', date: '2024-01-17T16:45:00Z', passed: 2, failed: 2, duration: 4.1, trigger: 'push', branch: 'feature/dark-mode', commit: 'd6e5f4c' },
      { id: 'run-08', date: '2024-01-17T10:30:00Z', passed: 1, failed: 3, duration: 3.8, trigger: 'manual', branch: 'feature/dark-mode', commit: 'e7f6g5d' },
    ],
    coverage: 94,
  },
  {
    id: 'SHOP-187',
    type: 'bug',
    priority: 'low',
    status: 'done',
    title: 'Tooltip overlaps with dropdown menu on hover',
    description: 'When hovering over the info icon next to the filter dropdown, the tooltip appears behind the dropdown menu, making it unreadable. This is a z-index stacking issue.',
    stepsToReproduce: [
      'Navigate to Dashboard > Reports',
      'Open the filter dropdown',
      'Hover over the info icon next to "Date Range"',
      'Observe: Tooltip appears behind dropdown'
    ],
    expectedBehavior: 'Tooltip should appear above all other UI elements',
    actualBehavior: 'Tooltip renders behind the dropdown due to z-index conflict',
    assignee: { name: 'Mike Rivera', avatar: 'MR' },
    reporter: { name: 'QA Team', avatar: 'QA' },
    sprint: 'Sprint 24',
    storyPoints: 1,
    labels: ['bug', 'ui', 'z-index', 'quick-fix'],
    createdAt: '2024-01-16T09:00:00Z',
    updatedAt: '2024-01-17T11:30:00Z',
    relatedTickets: [
      { id: 'SHOP-145', title: 'Implement tooltip component', type: 'task', status: 'done' },
      { id: 'SHOP-162', title: 'Dropdown menu accessibility', type: 'story', status: 'done' },
    ],
    codeChanges: [
      { file: 'src/components/Tooltip/Tooltip.tsx', additions: 3, deletions: 1 },
      { file: 'src/styles/z-index.css', additions: 5, deletions: 2 },
    ],
    tests: [
      {
        id: 'test-005',
        name: 'should display tooltip above dropdown when open',
        status: 'passed',
        duration: 0.9,
        lastRun: '2024-01-17T11:30:00Z',
        runCount: 5,
      },
      {
        id: 'test-006',
        name: 'should maintain tooltip visibility with menu interaction',
        status: 'passed',
        duration: 1.3,
        lastRun: '2024-01-17T11:30:00Z',
        runCount: 5,
      }
    ],
    testRuns: [
      { id: 'run-05', date: '2024-01-17T11:30:00Z', passed: 2, failed: 0, duration: 2.2, trigger: 'push', branch: 'main', commit: 'f8g7h6e' },
      { id: 'run-04', date: '2024-01-17T10:00:00Z', passed: 2, failed: 0, duration: 2.4, trigger: 'push', branch: 'fix/tooltip-z-index', commit: 'g9h8i7f' },
      { id: 'run-03', date: '2024-01-16T15:30:00Z', passed: 1, failed: 1, duration: 2.1, trigger: 'push', branch: 'fix/tooltip-z-index', commit: 'h0i9j8g' },
    ],
    coverage: 100,
  },
  {
    id: 'SHOP-203',
    type: 'story',
    priority: 'high',
    status: 'in-review',
    title: 'Implement checkout payment flow with Stripe',
    description: 'As a customer, I want to complete my purchase using credit card or Apple Pay so that I can buy products securely.\n\nThis is a critical path feature that directly impacts revenue. Implementation must be PCI compliant and handle all edge cases gracefully.',
    acceptanceCriteria: [
      'Credit card form with real-time validation (Luhn algorithm)',
      'Apple Pay button displayed for Safari/iOS users',
      'Google Pay button displayed for Chrome/Android users',
      'Order summary visible during entire checkout process',
      'Success confirmation page with order number and email',
      'Graceful error handling for declined cards with specific messages',
      'Loading states during payment processing',
      'PCI compliance maintained (no card data on our servers)'
    ],
    assignee: { name: 'Alex Kumar', avatar: 'AK' },
    reporter: { name: 'Product Team', avatar: 'PT' },
    sprint: 'Sprint 24',
    storyPoints: 8,
    labels: ['payments', 'stripe', 'critical-path', 'security', 'revenue'],
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-18T18:00:00Z',
    relatedTickets: [
      { id: 'SHOP-198', title: 'Cart total calculation', type: 'task', status: 'done' },
      { id: 'SHOP-199', title: 'Shipping cost API', type: 'task', status: 'done' },
      { id: 'SHOP-200', title: 'Order confirmation email', type: 'task', status: 'in-progress' },
      { id: 'SHOP-201', title: 'Payment webhook handlers', type: 'task', status: 'done' },
      { id: 'SHOP-210', title: 'Refund flow implementation', type: 'story', status: 'todo' },
    ],
    codeChanges: [
      { file: 'src/pages/Checkout/PaymentForm.tsx', additions: 189, deletions: 0 },
      { file: 'src/services/stripe.ts', additions: 87, deletions: 0 },
      { file: 'src/components/Checkout/OrderSummary.tsx', additions: 65, deletions: 12 },
      { file: 'src/hooks/usePayment.ts', additions: 54, deletions: 0 },
      { file: 'src/pages/Checkout/Confirmation.tsx', additions: 78, deletions: 0 },
      { file: 'api/webhooks/stripe.ts', additions: 120, deletions: 0 },
    ],
    tests: [
      {
        id: 'test-007',
        name: 'should validate credit card number format',
        status: 'passed',
        duration: 0.7,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
      },
      {
        id: 'test-008',
        name: 'should display Apple Pay for Safari users',
        status: 'passed',
        duration: 1.4,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
      },
      {
        id: 'test-009',
        name: 'should show order summary with correct totals',
        status: 'passed',
        duration: 1.8,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
      },
      {
        id: 'test-010',
        name: 'should complete successful payment flow end-to-end',
        status: 'passed',
        duration: 3.2,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
      },
      {
        id: 'test-011',
        name: 'should handle declined card with specific error message',
        status: 'failed',
        duration: 2.1,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
        error: {
          message: 'Expected error message "Your card was declined" not displayed',
          expected: 'Text content: "Your card was declined"',
          actual: 'Text content: "Payment failed. Please try again."',
          screenshot: '/recordings/test-011-failure.png',
        }
      },
      {
        id: 'test-012',
        name: 'should redirect to confirmation with order ID',
        status: 'passed',
        duration: 2.0,
        lastRun: '2024-01-18T17:45:00Z',
        runCount: 23,
      }
    ],
    testRuns: [
      { id: 'run-23', date: '2024-01-18T17:45:00Z', passed: 5, failed: 1, duration: 11.2, trigger: 'push', branch: 'feature/stripe-checkout', commit: 'i1j0k9h' },
      { id: 'run-22', date: '2024-01-18T15:30:00Z', passed: 5, failed: 1, duration: 11.5, trigger: 'push', branch: 'feature/stripe-checkout', commit: 'j2k1l0i' },
      { id: 'run-21', date: '2024-01-18T12:00:00Z', passed: 4, failed: 2, duration: 10.8, trigger: 'push', branch: 'feature/stripe-checkout', commit: 'k3l2m1j' },
      { id: 'run-20', date: '2024-01-17T18:00:00Z', passed: 3, failed: 3, duration: 9.5, trigger: 'push', branch: 'feature/stripe-checkout', commit: 'l4m3n2k' },
      { id: 'run-19', date: '2024-01-17T14:30:00Z', passed: 2, failed: 4, duration: 8.2, trigger: 'manual', branch: 'feature/stripe-checkout', commit: 'm5n4o3l' },
    ],
    coverage: 87,
    recommendation: {
      type: 'fix',
      title: 'Update declined card error message',
      description: 'The Stripe error handler is returning a generic message instead of the specific decline reason. Update the error mapping to show user-friendly messages for each Stripe error code.',
      file: 'src/services/stripe.ts',
      line: 142,
      code: `// Current code (line 142)
} catch (error) {
  throw new Error('Payment failed. Please try again.');
}

// Suggested fix
} catch (error) {
  const message = STRIPE_ERROR_MESSAGES[error.code] || 'Payment failed. Please try again.';
  throw new Error(message);
}`
    }
  },
  {
    id: 'SHOP-215',
    type: 'story',
    priority: 'high',
    status: 'in-progress',
    title: 'Implement product search with filters',
    description: 'As a user, I want to search for products and filter results by category, price range, and rating so I can quickly find what I need.',
    acceptanceCriteria: [
      'Search input with autocomplete suggestions',
      'Filter by category (multi-select)',
      'Filter by price range (slider)',
      'Filter by rating (star rating)',
      'Results update in real-time as filters change',
      'URL state sync for shareable filtered views',
      'Clear all filters button',
      'Show result count'
    ],
    assignee: { name: 'Jordan Lee', avatar: 'JL' },
    reporter: { name: 'Product Team', avatar: 'PT' },
    sprint: 'Sprint 25',
    storyPoints: 5,
    labels: ['search', 'filters', 'ux', 'performance'],
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-18T14:00:00Z',
    relatedTickets: [
      { id: 'SHOP-180', title: 'Elasticsearch integration', type: 'task', status: 'done' },
      { id: 'SHOP-212', title: 'Product indexing service', type: 'task', status: 'done' },
    ],
    codeChanges: [
      { file: 'src/pages/Products/SearchBar.tsx', additions: 95, deletions: 0 },
      { file: 'src/pages/Products/FilterSidebar.tsx', additions: 145, deletions: 0 },
      { file: 'src/hooks/useProductSearch.ts', additions: 67, deletions: 0 },
    ],
    tests: [
      {
        id: 'test-013',
        name: 'should show autocomplete suggestions while typing',
        status: 'passed',
        duration: 1.5,
        lastRun: '2024-01-18T14:00:00Z',
        runCount: 8,
      },
      {
        id: 'test-014',
        name: 'should filter products by category',
        status: 'passed',
        duration: 2.1,
        lastRun: '2024-01-18T14:00:00Z',
        runCount: 8,
      },
      {
        id: 'test-015',
        name: 'should filter products by price range',
        status: 'running',
        duration: null,
        lastRun: null,
        runCount: 7,
      },
      {
        id: 'test-016',
        name: 'should sync filters with URL',
        status: 'pending',
        duration: null,
        lastRun: null,
        runCount: 0,
      }
    ],
    testRuns: [
      { id: 'run-08', date: '2024-01-18T14:00:00Z', passed: 2, failed: 0, duration: 3.6, trigger: 'push', branch: 'feature/product-search', commit: 'n6o5p4m' },
      { id: 'run-07', date: '2024-01-18T11:30:00Z', passed: 1, failed: 1, duration: 3.2, trigger: 'push', branch: 'feature/product-search', commit: 'o7p6q5n' },
    ],
    coverage: 62,
  }
];

export const dashboardStats = {
  totalTests: 16,
  passingTests: 13,
  failingTests: 1,
  pendingTests: 2,
  totalRuns: 48,
  avgDuration: '6.2s',
  coverage: 86,
  ticketsWithTests: 4,
  ticketsTotal: 4,
};

export const recentActivity = [
  { type: 'test_run', ticket: 'SHOP-203', result: 'partial', passed: 5, failed: 1, time: '2 min ago' },
  { type: 'test_generated', ticket: 'SHOP-215', count: 4, time: '15 min ago' },
  { type: 'test_run', ticket: 'SHOP-142', result: 'success', passed: 4, failed: 0, time: '1 hour ago' },
  { type: 'knowledge_update', pages: 2, components: 5, time: '2 hours ago' },
  { type: 'test_run', ticket: 'SHOP-187', result: 'success', passed: 2, failed: 0, time: '3 hours ago' },
];

export const getTicketById = (id) => tickets.find(t => t.id === id);

export const getTicketTypeColor = (type) => ({
  story: '#36B37E',
  bug: '#FF5630',
  task: '#4C9AFF',
}[type] || '#4C9AFF');

export const getPriorityColor = (priority) => ({
  critical: '#FF5630',
  high: '#FF5630',
  medium: '#FFAB00',
  low: '#36B37E',
}[priority] || '#FFAB00');

export const getStatusColor = (status) => ({
  'done': '#36B37E',
  'in-progress': '#4C9AFF',
  'in-review': '#FFAB00',
  'todo': '#8993A4',
}[status] || '#8993A4');

// Performance Optimization Configuration for Lokidoor
// Core Web Vitals & PageSpeed Insights Optimization

export const performanceConfig = {
  // Image Optimization
  images: {
    // Lazy loading for all images
    lazyLoad: true,
    // WebP format support
    formats: ['webp', 'jpg', 'png'],
    // Responsive image sizes
    sizes: {
      small: '(max-width: 768px) 400px',
      medium: '(max-width: 1024px) 800px',
      large: '1200px'
    },
    // Image compression quality
    quality: 85
  },

  // CSS Optimization
  css: {
    // Critical CSS inlining
    inline: true,
    // Remove unused CSS
    purge: true,
    // Minification
    minify: true
  },

  // JavaScript Optimization
  js: {
    // Code splitting
    splitChunks: true,
    // Tree shaking
    treeShake: true,
    // Minification
    minify: true,
    // Defer non-critical JS
    defer: ['gtag', 'gtm', 'analytics']
  },

  // Font Optimization
  fonts: {
    // Preload critical fonts
    preload: [
      {
        href: 'https://fonts.googleapis.com/css2?family=Lexend+Deca:wght@400;500;600;700&display=swap',
        as: 'style'
      }
    ],
    // Font display strategy
    display: 'swap'
  },

  // Preloading Strategy
  preload: {
    // Critical resources
    critical: [
      '/images/main.png',
      '/images/logo.png'
    ],
    // DNS prefetch for external domains
    dns: [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://www.google-analytics.com',
      'https://www.googletagmanager.com'
    ]
  },

  // Caching Strategy
  cache: {
    // Static assets cache (1 year)
    static: '31536000',
    // Dynamic content cache (1 hour)
    dynamic: '3600',
    // API cache (5 minutes)
    api: '300'
  },

  // Compression
  compression: {
    // Gzip compression
    gzip: true,
    // Brotli compression (better than gzip)
    brotli: true,
    // Compression level (1-9, 9 is maximum)
    level: 9
  },

  // Service Worker for Offline Support
  serviceWorker: {
    // Cache strategy
    strategy: 'NetworkFirst',
    // Cache resources
    cache: [
      '/',
      '/manifest.json',
      '/images/main.png',
      '/images/logo.png'
    ]
  }
}

// Core Web Vitals Monitoring
export const webVitalsConfig = {
  // Largest Contentful Paint (LCP) - Target: <2.5s
  lcp: {
    target: 2500, // milliseconds
    optimize: [
      'preload critical images',
      'optimize server response time',
      'remove render-blocking resources'
    ]
  },

  // First Input Delay (FID) - Target: <100ms
  fid: {
    target: 100, // milliseconds
    optimize: [
      'reduce JavaScript execution time',
      'code splitting',
      'defer non-critical JS'
    ]
  },

  // Cumulative Layout Shift (CLS) - Target: <0.1
  cls: {
    target: 0.1,
    optimize: [
      'include size attributes on images',
      'reserve space for dynamic content',
      'avoid inserting content above existing content'
    ]
  },

  // First Contentful Paint (FCP) - Target: <1.8s
  fcp: {
    target: 1800, // milliseconds
    optimize: [
      'optimize fonts loading',
      'eliminate render-blocking resources',
      'minimize critical resource size'
    ]
  },

  // Time to Interactive (TTI) - Target: <3.8s
  tti: {
    target: 3800, // milliseconds
    optimize: [
      'minimize main thread work',
      'reduce JavaScript execution time',
      'minimize critical request depth'
    ]
  }
}

// Performance Monitoring Setup
export const performanceMonitoring = {
  // Real User Monitoring (RUM)
  rum: {
    enabled: true,
    sampleRate: 1, // 100% of users
    metrics: ['lcp', 'fid', 'cls', 'fcp', 'ttfb']
  },

  // Performance budget alerts
  budget: {
    // JavaScript budget (300KB)
    javascript: 307200,
    // CSS budget (50KB)
    css: 51200,
    // Images budget (1MB)
    images: 1048576,
    // Total page weight (2MB)
    total: 2097152
  },

  // Reporting
  reporting: {
    // Send to Google Analytics
    ga4: true,
    // Send to Google Tag Manager
    gtm: true,
    // Custom reporting endpoint
    endpoint: '/api/performance'
  }
}

// Mobile-First Optimization
export const mobileOptimization = {
  // Viewport optimization
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
  
  // Touch target optimization
  touchTargets: {
    minSize: '44px', // Minimum 44px for touch targets
    spacing: '8px'   // Minimum 8px spacing between targets
  },

  // Network optimization for mobile
  network: {
    // Reduce requests on slow connections
    adaptiveLoading: true,
    // Optimize for 3G connections
    target3G: true,
    // Data saver mode
    dataSaver: true
  },

  // Battery optimization
  battery: {
    // Reduce animations on low battery
    respectPrefersReducedMotion: true,
    // Optimize background tasks
    backgroundSync: true
  }
}

// Implementation Guide
export const implementationSteps = {
  immediate: [
    'Add performance config to nuxt.config.js',
    'Enable image optimization',
    'Setup font preloading',
    'Configure caching headers'
  ],
  
  shortTerm: [
    'Implement service worker',
    'Add performance monitoring',
    'Optimize Core Web Vitals',
    'Setup performance budget'
  ],
  
  longTerm: [
    'Monitor and adjust based on data',
    'A/B test performance improvements',
    'Continuous optimization',
    'Regular performance audits'
  ]
}
// Google Tag Manager Plugin for Enhanced Analytics

export default ({ $gtm, route }) => {
  // GTM Enhanced E-commerce and Event Tracking for Lokidoor

  // Track page views with custom data
  $gtm.push({
    event: 'page_view',
    page_title: document.title,
    page_location: window.location.href,
    page_path: route.path,
    // Custom business data
    business_type: 'automation_services',
    service_area: 'ankara',
    operating_hours: '24/7'
  })

  // Track contact interactions
  const trackContact = (method, phone = null) => {
    $gtm.push({
      event: 'contact_interaction',
      contact_method: method,
      phone_number: phone,
      timestamp: new Date().toISOString()
    })
  }

  // Track service interest
  const trackServiceInterest = (serviceName) => {
    $gtm.push({
      event: 'service_interest',
      service_name: serviceName,
      service_category: getServiceCategory(serviceName)
    })
  }

  // Track quote requests
  const trackQuoteRequest = (service = 'general') => {
    $gtm.push({
      event: 'quote_request',
      service_type: service,
      lead_source: 'website',
      conversion_value: 1
    })
  }

  // Track business hours display
  const trackBusinessHours = () => {
    $gtm.push({
      event: 'business_info_view',
      info_type: 'operating_hours',
      availability: '24/7',
      location: 'ankara_kecioren'
    })
  }

  // Service category mapping
  const getServiceCategory = (serviceName) => {
    const categories = {
      'Hangar Kapıları': 'door_systems',
      'Shelter Kapıları': 'door_systems', 
      'Yangın Kapıları': 'safety_systems',
      'Motorlu Kepenkler': 'shutter_systems',
      'Seksiyonel Kapılar': 'door_systems',
      'Bomba Tahrikli Kapılar': 'hydraulic_systems',
      'Bariyer Sistemleri': 'barrier_systems',
      'Blok Yol Bariyerleri': 'barrier_systems'
    }
    return categories[serviceName] || 'other_services'
  }

  // Make functions globally available
  if (process.client) {
    window.$lokidoorTracking = {
      trackContact,
      trackServiceInterest,
      trackQuoteRequest,
      trackBusinessHours
    }

    // Auto-track phone number clicks
    document.addEventListener('click', (e) => {
      const target = e.target.closest('a[href^="tel:"]')
      if (target) {
        const phone = target.href.replace('tel:', '')
        trackContact('phone_call', phone)
      }
    })

    // Auto-track WhatsApp clicks
    document.addEventListener('click', (e) => {
      const target = e.target.closest('a[href*="wa.me"]')
      if (target) {
        trackContact('whatsapp', '905531869146')
      }
    })

    // Auto-track email clicks
    document.addEventListener('click', (e) => {
      const target = e.target.closest('a[href^="mailto:"]')
      if (target) {
        trackContact('email', target.href.replace('mailto:', ''))
      }
    })

    // Track scroll depth for engagement
    let maxScroll = 0
    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)
      
      if (scrollPercent > maxScroll && scrollPercent % 25 === 0) {
        maxScroll = scrollPercent
        $gtm.push({
          event: 'scroll_depth',
          scroll_percent: scrollPercent,
          page_path: route.path
        })
      }
    })

    // Track time on page
    const startTime = Date.now()
    window.addEventListener('beforeunload', () => {
      const timeOnPage = Math.round((Date.now() - startTime) / 1000)
      if (timeOnPage > 10) { // Only track if more than 10 seconds
        $gtm.push({
          event: 'time_on_page',
          duration_seconds: timeOnPage,
          page_path: route.path,
          engagement_level: timeOnPage > 60 ? 'high' : timeOnPage > 30 ? 'medium' : 'low'
        })
      }
    })
  }
}
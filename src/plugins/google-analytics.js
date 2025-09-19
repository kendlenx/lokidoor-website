export default ({ app }) => {
  if (process.client && typeof window !== 'undefined') {
    // Initialize dataLayer if not exists
    window.dataLayer = window.dataLayer || [];
    
    function gtag(){
      window.dataLayer.push(arguments);
    }
    
    // Make gtag available globally
    window.gtag = gtag;
    
    gtag('js', new Date());
    gtag('config', 'G-S5RTF05F41', {
      page_title: document.title,
      page_location: window.location.href,
      custom_map: {
        'custom_parameter_1': 'service_interest',
        'custom_parameter_2': 'contact_method',
        'custom_parameter_3': 'business_type',
        'custom_parameter_4': 'service_area'
      },
      // Enhanced measurement features
      enhanced_measurement: {
        scroll: true,
        outbound_clicks: true,
        site_search: true,
        video_engagement: true,
        file_download: true
      }
    });

    // Initialize Google Tag Manager
    (function(w,d,s,l,i){
      w[l]=w[l]||[];
      w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
      var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),
          dl=l!='dataLayer'?'&l='+l:'';
      j.async=true;
      j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
      f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-T9FZ3K2P');
  }
};
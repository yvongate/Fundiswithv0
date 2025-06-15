// Configuration Google Analytics
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

// Fonction pour envoyer des événements à GA
export const gtag = (...args: any[]) => {
  if (typeof window !== "undefined" && (window as any).gtag) {
    ;(window as any).gtag(...args)
  }
}

// Fonction pour tracker les pages vues
export const pageview = (url: string) => {
  if (GA_TRACKING_ID) {
    gtag("config", GA_TRACKING_ID, {
      page_path: url,
    })
  }
}

// Fonction pour tracker les événements
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string
  category: string
  label?: string
  value?: number
}) => {
  if (GA_TRACKING_ID) {
    gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Fonction pour tracker les conversions
export const trackConversion = (eventName: string, value?: number) => {
  event({
    action: eventName,
    category: "conversion",
    label: "contact_form",
    value: value,
  })
}

// Fonction pour tracker les clics WhatsApp
export const trackWhatsAppClick = () => {
  event({
    action: "click",
    category: "contact",
    label: "whatsapp_button",
  })
}

// Fonction pour tracker les téléchargements
export const trackDownload = (fileName: string) => {
  event({
    action: "download",
    category: "engagement",
    label: fileName,
  })
}

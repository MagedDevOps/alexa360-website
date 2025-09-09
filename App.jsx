import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, MessageCircle, Users, Clock, TrendingUp, Star, Menu, X, Mail, MapPin, Globe } from 'lucide-react'
import './App.css'

// Import design assets - Replace with actual images
// import heroBackground from './assets/alexa360_hero_bg.png'
// import aboutGraphic from './assets/alexa360_about_graphic.png'
// import benefitsIcon from './assets/alexa360_benefits_icon.png'
// import testimonialsGraphic from './assets/alexa360_testimonials_graphic.png'
// import contactGraphic from './assets/alexa360_contact_graphic.png'
// import faqGraphic from './assets/alexa360_faq_graphic.png'

// Placeholder images - replace with actual assets
const heroBackground = 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
const aboutGraphic = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
const benefitsIcon = 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
const testimonialsGraphic = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
const contactGraphic = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
const faqGraphic = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'

// Translations object
const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About", 
      features: "Features",
      pricing: "Pricing",
      contact: "Contact",
      getStarted: "Get Started",
      language: "العربية"
    },
    // Hero Section
    hero: {
      title: "Elevate Your Business with AI-Powered Customer Engagement",
      subtitle: "Alexa360 helps businesses engage customers across channels using advanced AI automation, streamlining operations and fostering stronger customer relationships.",
      startTrial: "Start Free Trial",
      watchDemo: "Watch Demo"
    },
    // About Section
    about: {
      title: "Leading AI Solutions for Modern Businesses",
      description: "Alexa360 is a leading provider of advanced software services and AI solutions dedicated to improving and automating communication between businesses and their customers. We empower organizations to deliver exceptional customer experiences through intelligent automation.",
      features: [
        "AI-powered conversational solutions",
        "Real-time language translation capabilities", 
        "Trusted by businesses worldwide for enhanced customer engagement"
      ]
    },
    // Features Section
    features: {
      title: "How Alexa360 Transforms Your Business",
      subtitle: "Discover how our AI-powered platform revolutionizes customer interactions and drives business growth",
      items: [
        {
          title: "No-Code Builder",
          description: "Effortlessly design and deploy sophisticated conversational AI with our visual flow builder"
        },
        {
          title: "Multi-Channel Support", 
          description: "Reach customers on WhatsApp, Facebook Messenger, Instagram, Telegram, SMS, and web chat"
        },
        {
          title: "24/7 Support",
          description: "Provide instant support and information, handle FAQs, and manage routine inquiries efficiently"
        },
        {
          title: "Analytics & Insights",
          description: "Gain valuable insights into customer interactions and chatbot performance with comprehensive analytics"
        }
      ]
    },
    // Benefits Section
    benefits: {
      title: "How Our Chatbot Helps Your Business Grow",
      items: [
        {
          title: "Increase Customer Engagement",
          description: "Boost satisfaction with personalized, instant responses"
        },
        {
          title: "Generate Quality Leads", 
          description: "Qualify and nurture prospects automatically"
        },
        {
          title: "24/7 Customer Support",
          description: "Never miss a customer inquiry, day or night"
        },
        {
          title: "Improve Customer Experience",
          description: "Deliver consistent, high-quality interactions"
        }
      ]
    },
    // Testimonials Section
    testimonials: {
      title: "What Our Customers Say",
      subtitle: "Trusted by leading businesses across Kuwait and the Middle East",
      items: [
        {
          text: "Alexa360 has revolutionized our customer interactions. The ease of use and powerful automation features have significantly boosted our efficiency and customer satisfaction.",
          author: "CEO",
          company: "Kuwait Tech Solutions"
        },
        {
          text: "We've seen a remarkable increase in lead generation and customer engagement since implementing Alexa360. It's an indispensable tool for any business looking to enhance their customer experience.",
          author: "Marketing Director", 
          company: "Gulf Enterprises"
        }
      ]
    },
    // Client Logos Section
    clients: {
      title: "Trusted by Leading Companies",
      subtitle: "Join our growing network of satisfied clients across Kuwait and the GCC",
      cta: {
        title: "Ready to Join Our Success Stories?",
        description: "Become part of our growing network of successful businesses leveraging AI-powered customer engagement solutions.",
        button1: "Start Your Journey",
        button2: "Schedule Consultation"
      }
    },
    // Pricing Section
    pricing: {
      title: "Choose the Perfect Plan for Your Business",
      subtitle: "Flexible pricing options designed to grow with your business",
      plans: [
        {
          name: "Starter",
          description: "Perfect for small businesses",
          features: ["1 Chatbot", "10,000 Contacts", "Single Channel Support", "Basic AI Features", "Email Support"],
          button: "Contact Us"
        },
        {
          name: "Professional", 
          description: "Most popular for growing businesses",
          features: ["5 Chatbots", "50,000 Contacts", "Multi-channel Support", "Advanced AI Features", "Priority Support"],
          button: "Contact Us",
          popular: true
        },
        {
          name: "Business",
          description: "Advanced features for enterprises", 
          features: ["10 Chatbots", "100,000 Contacts", "Omni-channel Support", "Advanced Analytics", "Dedicated Account Manager"],
          button: "Contact Us"
        },
        {
          name: "Enterprise",
          description: "Custom solutions for large organizations",
          features: ["Unlimited Chatbots", "Custom Contact Limits", "Full Feature Access", "24/7 Premium Support", "Custom Integrations"],
          button: "Contact Sales"
        }
      ]
    },
    // FAQ Section
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is AI automation?",
          answer: "AI automation uses artificial intelligence to perform tasks and processes that would typically require human intervention, such as answering customer queries, qualifying leads, and providing support."
        },
        {
          question: "How can Alexa360 help my business?",
          answer: "Alexa360 helps businesses improve customer engagement, reduce operational costs, generate leads, and provide 24/7 support through intelligent conversational AI."
        },
        {
          question: "Is coding required to use Alexa360?",
          answer: "No, Alexa360 features a no-code, visual flow builder that allows users to create and deploy chatbots without any programming knowledge."
        },
        {
          question: "What communication channels does Alexa360 support?",
          answer: "Alexa360 supports a wide range of channels, including WhatsApp, Facebook Messenger, Instagram, Telegram, SMS, web chat, and more."
        }
      ]
    },
    // Contact Section
    contact: {
      title: "Ready to Transform Your Customer Experience?",
      subtitle: "Get in touch with our team to learn how Alexa360 can help your business grow and improve customer satisfaction through AI-powered automation.",
      options: [
        {
          title: "Live Chat Support",
          description: "Get instant answers to your questions"
        },
        {
          title: "Expert Consultation", 
          description: "Schedule a call with our AI specialists"
        },
        {
          title: "WhatsApp Support",
          description: "Connect with us directly on WhatsApp:"
        },
        {
          title: "Email Support",
          description: "Send us your questions anytime"
        },
        {
          title: "Working Hours",
          description: "Saturday to Thursday: 9:00 AM - 7:00 PM\nFriday: Closed"
        },
        {
          title: "24/7 Availability",
          description: "We're here whenever you need us"
        }
      ],
      buttons: {
        startTrial: "Start Free Trial",
        scheduleDemo: "Schedule Demo"
      }
    }
  },
  ar: {
    // Navigation
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      features: "المميزات", 
      pricing: "التسعير",
      contact: "اتصل بنا",
      getStarted: "ابدأ الآن",
      language: "English"
    },
    // Hero Section
    hero: {
      title: "ارتقِ بعملك مع الذكاء الاصطناعي لتفاعل العملاء",
      subtitle: "تساعد Alexa360 الشركات على إشراك العملاء عبر القنوات باستخدام أتمتة الذكاء الاصطناعي المتقدمة، وتبسيط العمليات، وتعزيز علاقات أقوى مع العملاء.",
      startTrial: "ابدأ التجربة المجانية",
      watchDemo: "شاهد العرض التوضيحي"
    },
    // About Section
    about: {
      title: "حلول الذكاء الاصطناعي الرائدة للشركات الحديثة",
      description: "Alexa360 هي مزود رائد لخدمات البرمجيات المتقدمة وحلول الذكاء الاصطناعي المخصصة لتحسين وأتمتة التواصل بين الشركات وعملائها. نحن نمكن المؤسسات من تقديم تجارب عملاء استثنائية من خلال الأتمتة الذكية.",
      features: [
        "حلول محادثة مدعومة بالذكاء الاصطناعي",
        "إمكانيات الترجمة اللغوية في الوقت الفعلي",
        "موثوق بها من قبل الشركات في جميع أنحاء العالم لتعزيز تفاعل العملاء"
      ]
    },
    // Features Section
    features: {
      title: "كيف تحول Alexa360 عملك",
      subtitle: "اكتشف كيف تحدث منصتنا المدعومة بالذكاء الاصطناعي ثورة في تفاعلات العملاء وتدفع نمو الأعمال",
      items: [
        {
          title: "منشئ بدون كود",
          description: "صمم ونشر الذكاء الاصطناعي التحاوري المتطور بسهولة باستخدام منشئ التدفق المرئي"
        },
        {
          title: "دعم متعدد القنوات",
          description: "تواصل مع العملاء على واتساب وفيسبوك ماسنجر وإنستغرام وتيليغرام والرسائل النصية والدردشة الويب"
        },
        {
          title: "دعم على مدار الساعة",
          description: "قدم الدعم والمعلومات الفورية، وتعامل مع الأسئلة الشائعة، وأدر الاستفسارات الروتينية بكفاءة"
        },
        {
          title: "التحليلات والرؤى",
          description: "احصل على رؤى قيمة حول تفاعلات العملاء وأداء الشات بوت من خلال التحليلات الشاملة"
        }
      ]
    },
    // Benefits Section
    benefits: {
      title: "كيف يساعد الشات بوت في نمو عملك",
      items: [
        {
          title: "زيادة تفاعل العملاء",
          description: "عزز الرضا بالردود الشخصية والفورية"
        },
        {
          title: "توليد عملاء محتملين عالي الجودة",
          description: "أهل ورعى العملاء المحتملين تلقائياً"
        },
        {
          title: "دعم العملاء على مدار الساعة",
          description: "لا تفوت أي استفسار من العملاء، ليلاً أو نهاراً"
        },
        {
          title: "تحسين تجربة العملاء",
          description: "قدم تفاعلات متسقة وعالية الجودة"
        }
      ]
    },
    // Testimonials Section
    testimonials: {
      title: "ماذا يقول عملاؤنا",
      subtitle: "موثوق بها من قبل الشركات الرائدة في الكويت والشرق الأوسط",
      items: [
        {
          text: "لقد أحدثت Alexa360 ثورة في تفاعلات عملائنا. سهولة الاستخدام وميزات الأتمتة القوية عززت كفاءتنا ورضا العملاء بشكل كبير.",
          author: "الرئيس التنفيذي",
          company: "حلول التكنولوجيا الكويتية"
        },
        {
          text: "لقد شهدنا زيادة ملحوظة في توليد العملاء المحتملين وتفاعل العملاء منذ تطبيق Alexa360. إنها أداة لا غنى عنها لأي شركة تتطلع إلى تعزيز تجربة عملائها.",
          author: "مدير التسويق",
          company: "مؤسسات الخليج"
        }
      ]
    },
    // Client Logos Section
    clients: {
      title: "موثوق بها من قبل الشركات الرائدة",
      subtitle: "انضم إلى شبكتنا المتنامية من العملاء الراضين في الكويت ودول مجلس التعاون الخليجي",
      cta: {
        title: "هل أنت مستعد للانضمام إلى قصص نجاحنا؟",
        description: "كن جزءاً من شبكتنا المتنامية من الشركات الناجحة التي تستفيد من حلول تفاعل العملاء المدعومة بالذكاء الاصطناعي.",
        button1: "ابدأ رحلتك",
        button2: "جدولة استشارة"
      }
    },
    // Pricing Section
    pricing: {
      title: "اختر الخطة المثالية لعملك",
      subtitle: "خيارات تسعير مرنة مصممة لتنمو مع عملك",
      plans: [
        {
          name: "المبتدئ",
          description: "مثالي للشركات الصغيرة",
          features: ["شات بوت واحد", "10,000 جهة اتصال", "دعم قناة واحدة", "ميزات الذكاء الاصطناعي الأساسية", "دعم البريد الإلكتروني"],
          button: "اتصل بنا"
        },
        {
          name: "المحترف",
          description: "الأكثر شعبية للشركات النامية",
          features: ["5 شات بوت", "50,000 جهة اتصال", "دعم متعدد القنوات", "ميزات الذكاء الاصطناعي المتقدمة", "دعم أولوية"],
          button: "اتصل بنا",
          popular: true
        },
        {
          name: "الأعمال",
          description: "ميزات متقدمة للمؤسسات",
          features: ["10 شات بوت", "100,000 جهة اتصال", "دعم جميع القنوات", "تحليلات متقدمة", "مدير حساب مخصص"],
          button: "اتصل بنا"
        },
        {
          name: "المؤسسات",
          description: "حلول مخصصة للمنظمات الكبيرة",
          features: ["شات بوت غير محدود", "حدود اتصال مخصصة", "الوصول الكامل للميزات", "دعم متميز على مدار الساعة", "تكاملات مخصصة"],
          button: "اتصل بالمبيعات"
        }
      ]
    },
    // FAQ Section
    faq: {
      title: "الأسئلة الشائعة",
      items: [
        {
          question: "ما هي الأتمتة بالذكاء الاصطناعي؟",
          answer: "تستخدم الأتمتة بالذكاء الاصطناعي الذكاء الاصطناعي لأداء المهام والعمليات التي تتطلب عادة تدخل بشري، مثل الإجابة على استفسارات العملاء وتأهيل العملاء المحتملين وتقديم الدعم."
        },
        {
          question: "كيف يمكن لـ Alexa360 مساعدة عملي؟",
          answer: "تساعد Alexa360 الشركات على تحسين تفاعل العملاء وتقليل التكاليف التشغيلية وتوليد العملاء المحتملين وتقديم دعم على مدار الساعة من خلال الذكاء الاصطناعي التحاوري الذكي."
        },
        {
          question: "هل البرمجة مطلوبة لاستخدام Alexa360؟",
          answer: "لا، تتميز Alexa360 بمنشئ تدفق مرئي بدون كود يسمح للمستخدمين بإنشاء ونشر الشات بوت دون أي معرفة برمجية."
        },
        {
          question: "ما هي قنوات التواصل التي تدعمها Alexa360؟",
          answer: "تدعم Alexa360 مجموعة واسعة من القنوات، بما في ذلك واتساب وفيسبوك ماسنجر وإنستغرام وتيليغرام والرسائل النصية ودردشة الويب والمزيد."
        }
      ]
    },
    // Contact Section
    contact: {
      title: "هل أنت مستعد لتحويل تجربة عملائك؟",
      subtitle: "تواصل مع فريقنا لتتعلم كيف يمكن لـ Alexa360 مساعدة عملك على النمو وتحسين رضا العملاء من خلال الأتمتة المدعومة بالذكاء الاصطناعي.",
      options: [
        {
          title: "دعم الدردشة المباشرة",
          description: "احصل على إجابات فورية لأسئلتك"
        },
        {
          title: "استشارة خبراء",
          description: "جدول مكالمة مع متخصصي الذكاء الاصطناعي لدينا"
        },
        {
          title: "دعم واتساب",
          description: "تواصل معنا مباشرة على واتساب:"
        },
        {
          title: "دعم البريد الإلكتروني",
          description: "أرسل لنا أسئلتك في أي وقت"
        },
        {
          title: "ساعات العمل",
          description: "السبت إلى الخميس: 9:00 صباحاً - 7:00 مساءً\nالجمعة: مغلق"
        },
        {
          title: "متاح على مدار الساعة",
          description: "نحن هنا كلما احتجت إلينا"
        }
      ],
      buttons: {
        startTrial: "ابدأ التجربة المجانية",
        scheduleDemo: "جدولة عرض توضيحي"
      }
    }
  }
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState('en')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en')
  
  const t = translations[language]
  const isRTL = language === 'ar'

  return (
    <div className={`min-h-screen bg-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 mr-2 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h1 className="text-2xl font-bold text-blue-600">Alexa360</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className={`ml-10 flex items-baseline ${isRTL ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
                <a href="#home" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">{t.nav.home}</a>
                <a href="#about" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">{t.nav.about}</a>
                <a href="#features" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">{t.nav.features}</a>
                <a href="#pricing" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">{t.nav.pricing}</a>
                <a href="#contact" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">{t.nav.contact}</a>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleLanguage}
                className="flex items-center space-x-2"
              >
                <Globe className="h-4 w-4" />
                <span>{t.nav.language}</span>
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">{t.nav.getStarted}</Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={toggleMenu}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#home" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-blue-600">Home</a>
              <a href="#about" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-blue-600">About</a>
              <a href="#features" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-blue-600">Features</a>
              <a href="#pricing" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-blue-600">Pricing</a>
              <a href="#contact" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-blue-600">Contact</a>
              <div className="px-3 py-2">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBackground})` }}
        >
          <div className="absolute inset-0 bg-blue-900/20"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-6 leading-tight ${isRTL ? 'text-right' : 'text-center'}`}>
              {language === 'en' ? (
                <>
                  Elevate Your Business with 
                  <span className="text-orange-400"> AI-Powered</span> Customer Engagement
                </>
              ) : (
                <>
                  ارتقِ بعملك مع 
                  <span className="text-orange-400"> الذكاء الاصطناعي</span> لتفاعل العملاء
                </>
              )}
            </h1>
            <p className={`text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed ${isRTL ? 'text-right' : 'text-center'}`}>
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg">
                {t.hero.startTrial}
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg">
                {t.hero.watchDemo}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Leading AI Solutions for Modern Businesses
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Alexa360 is a leading provider of advanced software services and AI solutions dedicated to 
                improving and automating communication between businesses and their customers. We empower 
                organizations to deliver exceptional customer experiences through intelligent automation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">AI-powered conversational solutions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Real-time language translation capabilities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Trusted by businesses worldwide for enhanced customer engagement</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={aboutGraphic} 
                alt="AI automation team collaboration" 
                className="w-full max-w-lg rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Alexa360 Transforms Your Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our AI-powered platform revolutionizes customer interactions and drives business growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">No-Code Builder</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Effortlessly design and deploy sophisticated conversational AI with our visual flow builder
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">Multi-Channel Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Reach customers on WhatsApp, Facebook Messenger, Instagram, Telegram, SMS, and web chat
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-lg">24/7 Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Provide instant support and information, handle FAQs, and manage routine inquiries efficiently
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Analytics & Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Gain valuable insights into customer interactions and chatbot performance with comprehensive analytics
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Benefits Section */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  How Our Chatbot Helps Your Business Grow
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Increase Customer Engagement</h4>
                      <p className="text-gray-600">Boost satisfaction with personalized, instant responses</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Generate Quality Leads</h4>
                      <p className="text-gray-600">Qualify and nurture prospects automatically</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">24/7 Customer Support</h4>
                      <p className="text-gray-600">Never miss a customer inquiry, day or night</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Improve Customer Experience</h4>
                      <p className="text-gray-600">Deliver consistent, high-quality interactions</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <img 
                  src={benefitsIcon} 
                  alt="Customer engagement benefits" 
                  className="w-full max-w-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by leading businesses across Kuwait and the Middle East
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <img 
                src={testimonialsGraphic} 
                alt="Customer testimonials" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-8">
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Alexa360 has revolutionized our customer interactions. The ease of use and powerful 
                  automation features have significantly boosted our efficiency and customer satisfaction."
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-semibold text-gray-900">CEO</p>
                    <p className="text-sm text-gray-600">Kuwait Tech Solutions</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "We've seen a remarkable increase in lead generation and customer engagement since 
                  implementing Alexa360. It's an indispensable tool for any business looking to enhance 
                  their customer experience."
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-semibold text-gray-900">Marketing Director</p>
                    <p className="text-sm text-gray-600">Gulf Enterprises</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Leading Companies
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our growing network of satisfied clients across Kuwait and the GCC
            </p>
          </div>

          {/* Client Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center mb-12">
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">MyFatoorah</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">Payzah</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">Alkhalid</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">AL Salam</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">AL Mutawa</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">Green Apple</span>
              </div>
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-500 text-sm font-medium">AL Arabiya</span>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Join Our Success Stories?
              </h3>
              <p className="text-gray-600 mb-6">
                Become part of our growing network of successful businesses leveraging AI-powered customer engagement solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  Start Your Journey
                </Button>
                <Button variant="outline" className="px-8 py-3">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose the Perfect Plan for Your Business
            </h2>
            <p className="text-xl text-gray-600">
              Flexible pricing options designed to grow with your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Starter Plan */}
            <Card className="relative h-full flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Starter</CardTitle>
                <CardDescription>Perfect for small businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">1 Chatbot</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">10,000 Contacts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Single Channel Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Basic AI Features</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Email Support</span>
                  </div>
                </div>
                <Button className="w-full mt-auto">Contact Us</Button>
              </CardContent>
            </Card>

            {/* Professional Plan */}
            <Card className="relative border-blue-500 border-2 h-full flex flex-col">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-blue-500 text-white">Popular</Badge>
              </div>
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Professional</CardTitle>
                <CardDescription>Most popular for growing businesses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">5 Chatbots</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">50,000 Contacts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Multi-channel Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Advanced AI Features</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Priority Support</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-auto">Contact Us</Button>
              </CardContent>
            </Card>

            {/* Business Plan */}
            <Card className="relative h-full flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Business</CardTitle>
                <CardDescription>Advanced features for enterprises</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">10 Chatbots</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">100,000 Contacts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Omni-channel Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Advanced Analytics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Dedicated Account Manager</span>
                  </div>
                </div>
                <Button className="w-full mt-auto">Contact Us</Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="relative h-full flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Enterprise</CardTitle>
                <CardDescription>Custom solutions for large organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow flex flex-col">
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Unlimited Chatbots</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Custom Contact Limits</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Full Feature Access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">24/7 Premium Support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Custom Integrations</span>
                  </div>
                </div>
                <Button className="w-full mt-auto" variant="outline">Contact Sales</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">What is AI automation?</h3>
                  <p className="text-gray-600">
                    AI automation uses artificial intelligence to perform tasks and processes that would 
                    typically require human intervention, such as answering customer queries, qualifying 
                    leads, and providing support.
                  </p>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">How can Alexa360 help my business?</h3>
                  <p className="text-gray-600">
                    Alexa360 helps businesses improve customer engagement, reduce operational costs, 
                    generate leads, and provide 24/7 support through intelligent conversational AI.
                  </p>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Is coding required to use Alexa360?</h3>
                  <p className="text-gray-600">
                    No, Alexa360 features a no-code, visual flow builder that allows users to create 
                    and deploy chatbots without any programming knowledge.
                  </p>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">What communication channels does Alexa360 support?</h3>
                  <p className="text-gray-600">
                    Alexa360 supports a wide range of channels, including WhatsApp, Facebook Messenger, 
                    Instagram, Telegram, SMS, web chat, and more.
                  </p>
                </Card>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={faqGraphic} 
                alt="FAQ and help documentation" 
                className="w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t.contact.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t.contact.subtitle}
              </p>
              
              <div className="space-y-6">
                {t.contact.options.map((option, index) => {
                  let icon, iconColor, bgColor;
                  
                  if (option.title.includes('Chat') || option.title.includes('دردشة')) {
                    icon = MessageCircle;
                    iconColor = 'text-blue-600';
                    bgColor = 'bg-blue-100';
                  } else if (option.title.includes('Consultation') || option.title.includes('استشارة')) {
                    icon = Users;
                    iconColor = 'text-green-600';
                    bgColor = 'bg-green-100';
                  } else if (option.title.includes('WhatsApp') || option.title.includes('واتساب')) {
                    icon = MessageCircle;
                    iconColor = 'text-green-600';
                    bgColor = 'bg-green-100';
                  } else if (option.title.includes('Email') || option.title.includes('البريد')) {
                    icon = Mail;
                    iconColor = 'text-purple-600';
                    bgColor = 'bg-purple-100';
                  } else if (option.title.includes('Working') || option.title.includes('ساعات')) {
                    icon = Clock;
                    iconColor = 'text-indigo-600';
                    bgColor = 'bg-indigo-100';
                  } else {
                    icon = Clock;
                    iconColor = 'text-orange-600';
                    bgColor = 'bg-orange-100';
                  }
                  
                  const IconComponent = icon;
                  
                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center`}>
                        <IconComponent className={`h-6 w-6 ${iconColor}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{option.title}</h3>
                        {option.title.includes('WhatsApp') || option.title.includes('واتساب') ? (
                          <div className="text-gray-600">
                            <p>{option.description}</p>
                            <div className="mt-2 space-y-1">
                              <a href="https://wa.me/96522022046" target="_blank" rel="noopener noreferrer" 
                                 className="block text-green-600 hover:text-green-700 font-medium">
                                +965 2202 2046
                              </a>
                              <a href="https://wa.me/96522022043" target="_blank" rel="noopener noreferrer" 
                                 className="block text-green-600 hover:text-green-700 font-medium">
                                +965 2202 2043
                              </a>
                            </div>
                          </div>
                        ) : option.title.includes('Email') || option.title.includes('البريد') ? (
                          <div className="text-gray-600">
                            <p>{option.description}</p>
                            <a href="mailto:support@alexa360.io" 
                               className="block text-purple-600 hover:text-purple-700 font-medium mt-1">
                              support@alexa360.io
                            </a>
                          </div>
                        ) : option.title.includes('Working') || option.title.includes('ساعات') ? (
                          <div className="text-gray-600">
                            <p className="whitespace-pre-line">{option.description}</p>
                          </div>
                        ) : (
                          <p className="text-gray-600">{option.description}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  {t.contact.buttons.startTrial}
                </Button>
                <Button size="lg" variant="outline">
                  {t.contact.buttons.scheduleDemo}
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center">
              <img 
                src={contactGraphic} 
                alt="Customer support representative" 
                className="w-full max-w-lg rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Alexa360</h3>
              <p className="text-gray-300 mb-4">
                Leading AI-powered customer engagement solutions for modern businesses in Kuwait and beyond.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Alexa360. All rights reserved. Made with ❤️ in Kuwait.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App


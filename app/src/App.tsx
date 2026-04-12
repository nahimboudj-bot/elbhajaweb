import { useState, useEffect } from 'react'
import { 
  Menu, X, Search, Clock, Calendar, ChevronLeft,
  TrendingUp, Eye, Facebook, Twitter, Instagram, Youtube,
  Mail, Phone, MapPin, ArrowUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

import './App.css'

// News data
const breakingNews = [
  "الرئيس تبون يستقبل وفداً من المستثمرين الأجانب",
  "الجزائر تستضيف قمة دول الجوار الأفريقي",
  "تطورات جديدة في ملف الإصلاحات الاقتصادية",
  "المنتخب الجزائري يستعد لمباراة مهمة في التصفيات",
  "اكتشاف آثار نفطية جديدة في الصحراء الجزائرية"
]

const mainNews = {
  id: 1,
  title: "الحكومة الجزائرية تعلن عن إصلاحات اقتصادية شاملة",
  excerpt: "أعلنت الحكومة الجزائرية عن حزمة من الإصلاحات الاقتصادية الشاملة التي تهدف إلى تنويع الاقتصاد وتعزيز الاستثمار الأجنبي",
  image: "/images/hero-news.jpg",
  category: "سياسة",
  date: "30 مارس 2026",
  views: 12500
}

const newsCategories = [
  {
    id: "politics",
    name: "سياسة",
    color: "bg-red-600",
    news: [
      { id: 1, title: "المجلس الشعبي الوطني يصادق على مشروع قانون المالية", image: "/images/hero-news.jpg", date: "30 مارس 2026", views: 8500 },
      { id: 2, title: "وزير الخارجية يجري مباحثات مع نظيره التونسي", image: "/images/world-news.jpg", date: "29 مارس 2026", views: 6200 },
      { id: 3, title: "تعيين محافظ جديد للبنك المركزي الجزائري", image: "/images/economy-news.jpg", date: "28 مارس 2026", views: 7800 },
    ]
  },
  {
    id: "world",
    name: "دولي",
    color: "bg-indigo-600",
    news: [
      { id: 4, title: "قمة عربية طارئة في الرياض لبحث التطورات الإقليمية", image: "/images/world-news.jpg", date: "30 مارس 2026", views: 9200 },
      { id: 5, title: "الاتحاد الأوروبي يفرض عقوبات جديدة على روسيا", image: "/images/world-news.jpg", date: "29 مارس 2026", views: 7100 },
      { id: 6, title: "الأمم المتحدة تدعو لوقف إطلاق النار في غزة", image: "/images/world-news.jpg", date: "28 مارس 2026", views: 10500 },
    ]
  },
  {
    id: "sports",
    name: "رياضة",
    color: "bg-blue-600",
    news: [
      { id: 7, title: "المنتخب الجزائري يحقق فوزاً مهماً في التصفيات", image: "/images/sports-news.jpg", date: "30 مارس 2026", views: 15000 },
      { id: 8, title: "محرز يسجل هدفاً رائعاً في الدوري الإنجليزي", image: "/images/sports-news.jpg", date: "29 مارس 2026", views: 13200 },
      { id: 9, title: "الشباب الجزائري يتأهل لنهائي كأس العرب", image: "/images/sports-news.jpg", date: "28 مارس 2026", views: 9800 },
    ]
  },
  {
    id: "economy",
    name: "اقتصاد",
    color: "bg-green-600",
    news: [
      { id: 10, title: "أسعار النفط ترتفع إلى أعلى مستوى في 6 أشهر", image: "/images/economy-news.jpg", date: "30 مارس 2026", views: 8900 },
      { id: 11, title: "الدينار الجزائري يستقر أمام العملات الأجنبية", image: "/images/economy-news.jpg", date: "29 مارس 2026", views: 7600 },
      { id: 12, title: "مشاريع استثمارية جديدة بقيمة 5 مليارات دولار", image: "/images/economy-news.jpg", date: "28 مارس 2026", views: 8200 },
    ]
  },
  {
    id: "culture",
    name: "ثقافة",
    color: "bg-purple-600",
    news: [
      { id: 13, title: "مهرجان القصبة الدولي يفتتح دورته الجديدة", image: "/images/culture-news.jpg", date: "30 مارس 2026", views: 5400 },
      { id: 14, title: "فيلم جزائري يفوز بجائزة في مهرجان كان", image: "/images/culture-news.jpg", date: "29 مارس 2026", views: 6800 },
      { id: 15, title: "افتتاح معرض الكتاب الدولي في الجزائر العاصمة", image: "/images/culture-news.jpg", date: "28 مارس 2026", views: 4500 },
    ]
  },
  {
    id: "tech",
    name: "تكنولوجيا",
    color: "bg-cyan-600",
    news: [
      { id: 16, title: "الجزائر تطلق قمراً صناعياً جديداً للاتصالات", image: "/images/tech-news.jpg", date: "30 مارس 2026", views: 11200 },
      { id: 17, title: "شركات عالمية تستثمر في مراكز البيانات بالجزائر", image: "/images/tech-news.jpg", date: "29 مارس 2026", views: 8900 },
      { id: 18, title: "تطبيق جزائري يفوز بجائزة الابتكار التكنولوجي", image: "/images/tech-news.jpg", date: "28 مارس 2026", views: 7200 },
    ]
  },
  {
    id: "health",
    name: "صحة",
    color: "bg-teal-600",
    news: [
      { id: 19, title: "وزارة الصحة تعلن عن حملة تطعيم وطنية", image: "/images/health-news.jpg", date: "30 مارس 2026", views: 9800 },
      { id: 20, title: "افتتاح مستشفى جديد بتجهيزات عالمية في وهران", image: "/images/health-news.jpg", date: "29 مارس 2026", views: 8500 },
      { id: 21, title: "اكتشاف علاج جديد لمرض السكري في الجزائر", image: "/images/health-news.jpg", date: "28 مارس 2026", views: 12000 },
    ]
  },
  {
    id: "education",
    name: "تعليم",
    color: "bg-orange-600",
    news: [
      { id: 22, title: "تعديلات جديدة على مناهج التعليم الثانوي", image: "/images/education-news.jpg", date: "30 مارس 2026", views: 7600 },
      { id: 23, title: "الجامعات الجزائرية تتقدم في التصنيف العالمي", image: "/images/education-news.jpg", date: "29 مارس 2026", views: 6400 },
      { id: 24, title: "منح دراسية للطلبة المتفوقين في الخارج", image: "/images/education-news.jpg", date: "28 مارس 2026", views: 8200 },
    ]
  }
]

const mostRead = [
  { id: 1, title: "المنتخب الجزائري يحقق فوزاً مهماً في التصفيات", views: 15000 },
  { id: 2, title: "اكتشاف علاج جديد لمرض السكري في الجزائر", views: 12000 },
  { id: 3, title: "الجزائر تطلق قمراً صناعياً جديداً للاتصالات", views: 11200 },
  { id: 4, title: "الأمم المتحدة تدعو لوقف إطلاق النار في غزة", views: 10500 },
  { id: 5, title: "محرز يسجل هدفاً رائعاً في الدوري الإنجليزي", views: 13200 },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [currentDate] = useState(() => {
    const date = new Date()
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
    return date.toLocaleDateString('ar-DZ', options)
  })

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Top Bar */}
      <div className="bg-[#1a5f3f] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {currentDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-yellow-400 transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-yellow-400 transition-colors"><Youtube className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Breaking News Ticker */}
      <div className="bg-red-600 text-white py-2 overflow-hidden">
        <div className="container mx-auto px-4 flex items-center">
          <span className="bg-white text-red-600 px-3 py-1 rounded font-bold text-sm ml-4 shrink-0">
            عاجل
          </span>
          <div className="overflow-hidden flex-1">
            <div className="ticker-animation whitespace-nowrap">
              {breakingNews.map((news, index) => (
                <span key={index} className="mx-8">• {news}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <img 
                src="/images/logo.png" 
                alt="البهجة" 
                className="h-16 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {newsCategories.map((cat) => (
                <a 
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="text-gray-700 hover:text-[#1a5f3f] font-medium transition-colors"
                >
                  {cat.name}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <Button className="hidden sm:flex bg-[#1a5f3f] hover:bg-[#124a2f]">
                اشترك الآن
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="mt-4 pb-4">
              <div className="flex gap-2">
                <Input 
                  placeholder="ابحث في الأخبار..." 
                  className="flex-1"
                />
                <Button className="bg-[#1a5f3f] hover:bg-[#124a2f]">
                  <Search className="w-4 h-4 ml-2" />
                  بحث
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col gap-3">
                {newsCategories.map((cat) => (
                  <a 
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="text-gray-700 hover:text-[#1a5f3f] font-medium py-2 border-b"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {cat.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <div className="aspect-[21/9] relative">
              <img 
                src={mainNews.image} 
                alt={mainNews.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 hero-gradient" />
              <div className="absolute bottom-0 right-0 left-0 p-6 md:p-10">
                <Badge className="bg-red-600 text-white mb-4 text-base px-4 py-1">
                  {mainNews.category}
                </Badge>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  {mainNews.title}
                </h1>
                <p className="text-gray-200 text-lg mb-4 max-w-3xl">
                  {mainNews.excerpt}
                </p>
                <div className="flex items-center gap-6 text-gray-300">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {mainNews.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    {mainNews.views.toLocaleString('ar-DZ')} مشاهدة
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Categories */}
          <div className="lg:col-span-2 space-y-12">
            {newsCategories.map((category) => (
              <section key={category.id} id={category.id}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-8 ${category.color} rounded-full`} />
                    <h2 className="text-2xl font-bold text-gray-800">{category.name}</h2>
                  </div>
                  <Button variant="ghost" className="text-[#1a5f3f]">
                    المزيد <ChevronLeft className="w-4 h-4 mr-1" />
                  </Button>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {category.news.map((news, idx) => (
                    <article 
                      key={news.id} 
                      className={`news-card bg-white rounded-xl overflow-hidden shadow-md ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                    >
                      <div className={`image-zoom ${idx === 0 ? 'aspect-video' : 'aspect-video'}`}>
                        <img 
                          src={news.image} 
                          alt={news.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <Badge className={`${category.color} text-white text-xs mb-2`}>
                          {category.name}
                        </Badge>
                        <h3 className={`font-bold text-gray-800 mb-2 ${idx === 0 ? 'text-xl' : 'text-sm'} line-clamp-2`}>
                          {news.title}
                        </h3>
                        <div className="flex items-center gap-4 text-gray-500 text-xs">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {news.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {news.views.toLocaleString('ar-DZ')}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Most Read */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-[#1a5f3f]" />
                <h3 className="text-xl font-bold text-gray-800">الأكثر قراءة</h3>
              </div>
              <div className="space-y-4">
                {mostRead.map((news, idx) => (
                  <div key={news.id} className="flex gap-4 items-start">
                    <span className="text-2xl font-bold text-[#1a5f3f]">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-medium text-gray-800 hover:text-[#1a5f3f] cursor-pointer transition-colors">
                        {news.title}
                      </h4>
                      <span className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                        <Eye className="w-3 h-3" />
                        {news.views.toLocaleString('ar-DZ')} مشاهدة
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-[#1a5f3f] rounded-xl shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-4">اشترك في نشرتنا الإخبارية</h3>
              <p className="text-gray-200 mb-4">
                احصل على آخر الأخبار والتحديثات مباشرة في بريدك الإلكتروني
              </p>
              <div className="space-y-3">
                <Input 
                  placeholder="بريدك الإلكتروني" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-300"
                />
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold">
                  اشترك الآن
                </Button>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">تابعنا على</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <Facebook className="w-5 h-5 text-blue-600" />
                  فيسبوك
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Twitter className="w-5 h-5 text-sky-500" />
                  تويتر
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Instagram className="w-5 h-5 text-pink-600" />
                  انستغرام
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Youtube className="w-5 h-5 text-red-600" />
                  يوتيوب
                </Button>
              </div>
            </div>

            {/* Ad Space */}
            <div className="bg-gray-200 rounded-xl p-8 text-center">
              <p className="text-gray-500">مساحة إعلانية</p>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* About */}
            <div>
              <img 
                src="/images/logo.png" 
                alt="البهجة" 
                className="h-20 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-gray-400 mb-4">
                جريدة البهجة الجزائرية اليومية، مصدرك الموثوق للأخبار والمعلومات في الجزائر والعالم
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1a5f3f] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1a5f3f] transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1a5f3f] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1a5f3f] transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                {newsCategories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <a href={`#${cat.id}`} className="text-gray-400 hover:text-white transition-colors">
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-4">اتصل بنا</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-[#1a5f3f]" />
                  الجزائر العاصمة، الجزائر
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-[#1a5f3f]" />
                  +213 23 45 67 89
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-[#1a5f3f]" />
                  contact@elbahdja.dz
                </li>
              </ul>
            </div>

            {/* Apps */}
            <div>
              <h4 className="text-lg font-bold mb-4">حمل تطبيقنا</h4>
              <p className="text-gray-400 mb-4">احصل على آخر الأخبار على هاتفك المحمول</p>
              <div className="space-y-3">
                <Button className="w-full bg-gray-800 hover:bg-gray-700">
                  App Store
                </Button>
                <Button className="w-full bg-gray-800 hover:bg-gray-700">
                  Google Play
                </Button>
              </div>
            </div>
          </div>

          <Separator className="bg-gray-800" />

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 جريدة البهجة. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">شروط الاستخدام</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">من نحن</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          className="fixed bottom-6 left-6 w-12 h-12 rounded-full bg-[#1a5f3f] hover:bg-[#124a2f] shadow-lg z-50"
          onClick={scrollToTop}
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  )
}

export default App

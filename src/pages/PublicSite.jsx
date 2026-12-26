import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Briefcase, Facebook, FileText, Gavel, Globe, Instagram, Landmark, LockKeyhole, Mail, MessageCircle, Phone, Scale, ShieldCheck } from 'lucide-react'
import OfficeBrandMark from '@/components/helm/OfficeBrandMark'
import { useAuth } from '@/lib/AuthContext'

const GUIDES = [
  { href: '/whatsapp-bank-transfer-evidence-uae', title: 'الواتساب والتحويلات في إثبات الدين', desc: 'كيف نقرأ الاعترافات الرقمية ونربط كل حوالة بسببها ودليلها؟' },
  { href: '/uae-financial-claim-route', title: 'اختيار مسار المطالبة المالية', desc: 'الصفة والاختصاص وأصل الدين وأمر الأداء قبل قيد الدعوى.' },
  { href: '/uae-contract-breach-evidence', title: 'إثبات الإخلال بالعقود', desc: 'من الالتزام المكتوب إلى التنفيذ الفعلي والدليل والتعويض.' },
  { href: '/uae-legal-guides', title: 'دليل القانون الإماراتي', desc: 'أدلة عملية في التنفيذ والعمل والعقود والإثبات والمنازعات.' },
  { href: '/uae-criminal-guides', title: 'القضايا الجزائية', desc: 'الكفالة والاستئناف والمضبوطات والعفو ومنع السفر الجزائي.' },
  { href: '/judgment-execution-uae', title: 'تنفيذ الأحكام', desc: 'من السند التنفيذي إلى الإجراءات والطلبات المرتبطة بالتنفيذ.' },
  { href: '/labour-dispute-uae', title: 'النزاعات العمالية', desc: 'المستندات والمسار الإجرائي للمطالبات العمالية في الإمارات.' },
  { href: '/contracts-uae', title: 'العقود', desc: 'صياغة ومراجعة الالتزامات والجزاءات وشروط السداد والاختصاص.' },
  { href: '/international-legal-services', title: 'ملفات دولية', desc: 'تنسيق الملفات القانونية العابرة للحدود والعقود والمطالبات الدولية.' },
]


function PublicMeta({ title, description, path = '/' }) {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const fullTitle = title.includes('HELM Legal') ? title : `${title} | HELM Legal`
    document.title = fullTitle

    const setMeta = (selector, attrs) => {
      let node = document.head.querySelector(selector)
      if (!node) {
        node = document.createElement('meta')
        document.head.appendChild(node)
      }
      Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value))
    }

    setMeta('meta[name="description"]', { name: 'description', content: description })
    setMeta('meta[name="robots"]', { name: 'robots', content: 'index,follow,max-image-preview:large,max-snippet:-1' })
    setMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle })
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://helm-protal.vercel.app${path === '/' ? '/' : path}`)

    return undefined
  }, [title, description, path])
  return null
}

const SERVICES = [
  { icon: Scale, title: 'مدني وتجاري', text: 'مطالبات مالية، عقود، مسؤولية وتعويض، ونزاعات تجارية.' },
  { icon: Gavel, title: 'قضايا وإجراءات', text: 'قراءة الموقف الإجرائي وتجهيز المستندات والطلبات وفق مرحلة الملف.' },
  { icon: Landmark, title: 'تنفيذ', text: 'مراجعة السند التنفيذي، المبالغ، والطلبات المرتبطة بملف التنفيذ.' },
  { icon: Briefcase, title: 'عمل وعقود', text: 'مراجعة علاقة العمل والعقود والمستحقات والمراسلات المرتبطة بها.' },
]

function AdSensePublicPageUnits() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      if (window.matchMedia('(max-width: 767px)').matches) {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (error) {
      console.error('AdSense public page initialization failed:', error)
    }
  }, [])

  return (
    <section className="mx-auto my-6 max-w-7xl space-y-5 px-4 md:px-8" aria-label="مساحات إعلانية">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
        <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-format="fluid" data-ad-layout-key="-gw-3+1f-3d+2z" data-ad-client="ca-pub-1562512316677578" data-ad-slot="4674454475" />
      </div>
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
        <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-format="autorelaxed" data-ad-client="ca-pub-1562512316677578" data-ad-slot="7475877639" />
      </div>
      <div className="mx-auto block w-full max-w-xl overflow-hidden rounded-xl bg-white p-2 md:hidden">
        <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-format="fluid" data-ad-layout-key="-fh-1b-3f-4k+to" data-ad-client="ca-pub-1562512316677578" data-ad-slot="7171470352" />
      </div>
    </section>
  )
}

function PublicHeader() {
  const { appPublicSettings } = useAuth()
  const officeName = appPublicSettings?.office_name || 'أحمد حلمي للاستشارات القانونية'
  const officeLogo = appPublicSettings?.logo_url || null
  return (
    <>
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link to="/" aria-label="الرئيسية">
          <OfficeBrandMark logoUrl={officeLogo} officeName={officeName} subtitle="HELM Legal Consultancy" compact tone="dark" />
        </Link>
        <nav className="flex flex-wrap items-center gap-1.5 text-sm font-black text-slate-700" aria-label="التنقل العام">
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-100" to="/about">عن المكتب</Link>
          <a className="rounded-xl px-3 py-2 hover:bg-slate-100" href="/legal-services-uae">الاستشارات القانونية</a>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-100" to="/PublicLegalLibrary">المكتبة القانونية</Link>
          <a className="rounded-xl px-3 py-2 hover:bg-slate-100" href="/branches">الفروع</a>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-100" to="/contact">تواصل</Link>
          <a href="/en" lang="en" dir="ltr" className="rounded-xl border border-amber-400 px-3 py-2 font-black text-blue-950 hover:bg-amber-50">English</a>
          <Link className="rounded-xl bg-slate-950 px-4 py-2.5 text-white" to="/portal">دخول البوابة</Link>
        </nav>
      </div>
    </header>
    </>
  )
}

const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/HELMYLAW200', label: 'فيسبوك', Icon: Facebook, external: true },
  { href: 'https://www.instagram.com/ahmedhelmy200', label: 'إنستجرام', Icon: Instagram, external: true },
  { href: 'https://wa.me/971542190900?text=' + encodeURIComponent('السلام عليكم، أرغب في حجز استشارة. موضوع الاستفسار باختصار: '), label: 'واتساب', Icon: MessageCircle, external: true },
  { href: 'mailto:ahmedhelmy200@gmail.com', label: 'البريد الإلكتروني', Icon: Mail, external: false },
  { href: 'tel:+971542190900', label: 'الهاتف', Icon: Phone, external: false },
  { href: 'https://ahmed-helmy-legal-bowy.vercel.app/index.html', label: 'موقع المكتب', Icon: Globe, external: true },
]

function SocialIconBar() {
  return (
    <nav className="mt-4 flex flex-wrap items-center gap-2.5" aria-label="روابط التواصل الاجتماعي">
      {SOCIAL_LINKS.map(({ href, label, Icon, external }) => (
        <a
          key={href}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-400/70 bg-white/5 text-amber-200 transition hover:-translate-y-0.5 hover:bg-amber-400 hover:text-[#07162f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </a>
      ))}
    </nav>
  )
}

function FloatingWhatsApp() {
  return (
    <a
      href={'https://wa.me/971542190900?text=' + encodeURIComponent('السلام عليكم، أرغب في حجز استشارة. موضوع الاستفسار باختصار: ')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="احجز استشارة عبر واتساب"
      title="واتساب"
      className="fixed bottom-4 start-4 z-50 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-amber-400 bg-[#173458] text-white shadow-lg shadow-black/30 transition hover:scale-105 hover:bg-[#1f4470] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 md:bottom-5 md:start-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  )
}

function PublicFooter() {
  return (
    <>
    <footer className="mt-14 border-t-4 border-amber-400 bg-[#07162f] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 py-12 md:grid-cols-[1.35fr,1fr,1fr,1.15fr] md:px-8">
        <div>
          <p className="text-xl font-black tracking-wide text-white">HELM Legal Consultancy</p>
          <p className="mt-3 max-w-xl text-sm leading-7">محتوى قانوني توعوي وخدمات استشارية قانونية. لا تُعد المعلومات المنشورة رأيًا قانونيًا خاصًا بملف بعينه دون مراجعة الوقائع والمستندات.</p>
        </div>
        <div>
          <p className="font-black text-white">الموقع</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link to="/about">عن المكتب</Link>
            <a href="/legal-services-uae">الاستشارات القانونية في الإمارات</a>
            <a href="/legal-consultant-uae-locations">الخدمات حسب الإمارة</a>
            <a href="/branches">الفروع والعناوين</a>
            <Link to="/contact">تواصل معنا</Link>
            <a href="https://ahmed-helmy-legal-bowy.vercel.app/index.html" target="_blank" rel="noopener noreferrer">موقع المكتب</a>
            <Link to="/editorial-policy">سياسة التحرير والمراجعة</Link>
          </div>
        </div>
        <div>
          <p className="font-black text-white">السياسات</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link to="/privacy">سياسة الخصوصية</Link>
            <Link to="/terms">شروط الاستخدام</Link>
            <Link to="/portal">بوابة الموكلين</Link>
          </div>
        </div>
        <div>
          <p className="font-black text-white">بيانات التواصل</p>
          <a href="mailto:ahmedhelmy200@gmail.com" dir="ltr" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-bold text-amber-200 transition hover:border-amber-300 hover:bg-white/10">
            <Mail className="h-4 w-4" /> AHMEDHELMY200@GMAIL.COM
          </a>
          <p className="mt-3 text-xs leading-6 text-slate-400">للاستفسارات العامة. يرجى عدم إرسال مستندات سرية أو بيانات حساسة عبر البريد العام.</p>
          <p className="mt-3 text-sm leading-7"><a href="/branches" className="font-black text-amber-200">فروعنا:</a> <a href="/dubai-branch" className="font-bold text-amber-100 underline-offset-4 hover:underline">دبي — ديرة، شارع المطينة، بناية اللولو سنتر، مكتب رقم 302</a> · <a href="/ajman-branch" className="font-bold text-amber-100 underline-offset-4 hover:underline">عجمان — الرميلة 1، شارع أبو عبيدة بن الجراح 35، كورنيش عجمان، مكتب 806</a> · العين · مدينة السادات، مصر</p>
          <a href="https://g.page/r/CeEN9HXppzSBEAI/review" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold text-amber-200 underline-offset-4 hover:underline">قيّم تجربتك كما كانت على Google</a>
          <a href="tel:+971542190900" dir="ltr" className="mt-2 inline-block text-sm font-bold text-amber-200">+971 54 219 0900</a>
          <p className="mt-4 text-sm font-black text-white">تابعنا وتواصل معنا</p>
          <SocialIconBar />
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">© 2026 HELM Legal Consultancy — جميع الحقوق محفوظة — دولة الإمارات العربية المتحدة</div>
    </footer>
    <FloatingWhatsApp />
    </>
  )
}

function TrustStrip() {
  return (
    <section className="mx-auto mt-8 grid max-w-7xl gap-3 px-4 md:grid-cols-3 md:px-8">
      {[
        [ShieldCheck, 'محتوى عام دون بيانات موكلين'],
        [BookOpen, 'مراجعة وتحديث للمحتوى القانوني'],
        [LockKeyhole, 'بوابة منفصلة للملفات الخاصة'],
      ].map(([Icon, text]) => (
        <div key={text} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-black text-slate-700 shadow-sm">
          <Icon className="h-5 w-5 text-blue-900" /><span>{text}</span>
        </div>
      ))}
    </section>
  )
}

function AdSenseDisplayUnit() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (error) {
      console.error('AdSense unit initialization failed:', error)
    }
  }, [])

  return (
    <section className="mx-auto my-8 max-w-7xl space-y-6 px-4 md:px-8" aria-label="مساحات إعلانية">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-format="fluid"
          data-ad-layout-key="-g2+f-h-50+aq"
          data-ad-client="ca-pub-1562512316677578"
          data-ad-slot="3728204315"
        />
      </div>
    </section>
  )
}

function AdSenseInArticleUnit() {
  useEffect(() => {
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (error) {
      console.error('AdSense in-article unit initialization failed:', error)
    }
  }, [])

  return (
    <section className="mx-auto my-8 max-w-7xl px-4 md:px-8" aria-label="إعلان ضمن المحتوى">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
        <ins
          className="adsbygoogle"
          style={{ display: 'block', textAlign: 'center' }}
          data-ad-layout="in-article"
          data-ad-format="fluid"
          data-ad-client="ca-pub-1562512316677578"
          data-ad-slot="9195144252"
        />
      </div>
    </section>
  )
}

function AdSenseMobileUnit() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const initializeMobileAd = () => {
      if (!mediaQuery.matches) return
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch (error) {
        console.error('AdSense mobile unit initialization failed:', error)
      }
    }

    initializeMobileAd()
    mediaQuery.addEventListener?.('change', initializeMobileAd)
    return () => mediaQuery.removeEventListener?.('change', initializeMobileAd)
  }, [])

  return (
    <section className="my-6 block w-full px-3 md:hidden" aria-label="إعلان مخصص للهواتف">
      <div className="mx-auto w-full max-w-xl overflow-hidden rounded-xl bg-white p-2">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-format="fluid"
          data-ad-layout-key="-fh-1b-3f-4k+to"
          data-ad-client="ca-pub-1562512316677578"
          data-ad-slot="7171470352"
        />
      </div>
    </section>
  )
}

export function PublicHome() {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-950">
      <PublicMeta
        title="استشارات قانونية في الإمارات | أحمد حلمي | HELM Legal"
        description="أحمد حلمي للاستشارات القانونية: استشارات ومعلومات عملية عن المطالبات المالية، تنفيذ الأحكام، العقود والمنازعات في الإمارات مع أدلة قانونية عامة."
        path="/"
      />
      <PublicHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_12%_15%,rgba(212,175,55,.20),transparent_28%),radial-gradient(circle_at_90%_85%,rgba(59,130,246,.22),transparent_30%),linear-gradient(130deg,#061226,#102a56_58%,#07152e)] text-white">
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full border border-amber-200/10" />
          <div className="pointer-events-none absolute -left-10 top-24 h-44 w-44 rounded-full border border-amber-200/10" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-[1.35fr_0.65fr] md:px-8 md:py-20">
            <div>
            <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-black text-amber-200">HELM Legal Consultancy</span>
            <h1 className="mt-6 max-w-5xl text-4xl font-black leading-tight md:text-6xl">استشارات قانونية في الإمارات: المطالبات والعقود وتنفيذ الأحكام</h1>
            <p className="mt-6 max-w-4xl text-lg font-medium leading-9 text-blue-100">HELM Legal — أحمد حلمي للاستشارات القانونية. تعرّف على الخدمات القانونية والمستندات اللازمة للمطالبات المالية والعقود والتنفيذ وقضايا العمل في الإمارات، واقرأ أدلة عملية تستند إلى المصادر الرسمية، مع بوابة مستقلة للموكلين.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/legal-services-uae" className="rounded-xl bg-amber-300 px-5 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-200">استكشف الخدمات القانونية</a>
              <a href="/uae-legal-guides" className="rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-black text-white transition hover:bg-white/10">تصفح الأدلة القانونية</a>
              <Link to="/portal" className="rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-black text-white transition hover:bg-white/10">دخول بوابة الموكلين</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs font-bold text-blue-100/75">
              <span>محتوى قانوني منظم</span><span>مصادر رسمية</span><span>خصوصية الملفات</span>
            </div>
            </div>
          <aside className="rounded-[28px] border border-white/15 bg-white/[.07] p-6 shadow-2xl backdrop-blur-md md:p-7">
            <p className="text-xs font-black tracking-[.18em] text-amber-200">HELM LEGAL DESK</p>
            <h2 className="mt-4 text-2xl font-black leading-relaxed">ابدأ من السؤال القانوني الصحيح</h2>
            <p className="mt-3 text-sm leading-7 text-blue-100/85">رتّب الوقائع والمستندات أولًا، ثم تعرّف على المسار القانوني والإجرائي المرتبط بموضوعك.</p>
            <div className="mt-6 grid gap-2">
              <Link to="/PublicLegalLibrary" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-black text-blue-950">المكتبة القانونية <BookOpen className="h-4 w-4" /></Link>
              <Link to="/contact" className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-sm font-black text-white">التواصل مع المكتب <Mail className="h-4 w-4" /></Link>
            </div>
          </aside>
        </div>
        </section>

        <TrustStrip />
        <AdSenseDisplayUnit />

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8" aria-labelledby="search-intent-paths">
          <div className="max-w-4xl">
            <p className="text-sm font-black text-amber-700">اختر موضوعك القانوني</p>
            <h2 id="search-intent-paths" className="mt-2 text-3xl font-black">ما الإجراء الذي تبحث عنه في الإمارات؟</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">انتقل مباشرة إلى الشرح المرتبط بمشكلتك. الأوصاف معلومات عامة، ويحتاج اختيار الإجراء المناسب إلى مراجعة المستندات والجهة المختصة.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['/uae-financial-claim-route', 'المطالبة المالية في الإمارات', 'كيف تختار بين الدعوى وأمر الأداء والتنفيذ بناءً على السند؟'],
              ['/payment-order-uae', 'أمر الأداء وشروطه', 'المستندات والتكليف بالوفاء وكيفية تقييم الطريق الإجرائي.'],
              ['/judgment-execution-uae', 'تنفيذ الأحكام والقرارات', 'ما الذي يُراجع في الحكم والسند التنفيذي وطلبات التنفيذ؟'],
              ['/labour-dispute-uae', 'المطالبات والنزاعات العمالية', 'المستحقات ومحاضر التسوية ومستندات علاقة العمل.'],
              ['/legal-consultant-dubai', 'استشارات قانونية في دبي', 'تقييم العقود والمطالبات والملفات المدنية والتجارية في دبي.'],
              ['/legal-consultant-ajman', 'استشارات قانونية في عجمان', 'مراجعة المطالبات المالية والتنفيذ والتسويات والأقساط.'],
            ].map(([href, title, summary]) => (
              <a key={href} href={href} className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_28px_rgba(15,23,42,.04)] transition duration-200 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl">
                <h3 className="font-black text-blue-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{summary}</p>
                <span className="mt-3 inline-block text-sm font-black text-amber-800">فتح الدليل ←</span>
              </a>
            ))}
          </div>
        </section>

        <AdSenseInArticleUnit />

        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black text-amber-700">مجالات العمل</p>
            <h2 className="mt-2 text-3xl font-black">ابدأ بفهم نوع الملف والمستندات المؤثرة فيه</h2>
            <p className="mt-4 text-base font-medium leading-8 text-slate-600">الغرض من المحتوى العام هو مساعدة القارئ على ترتيب الوقائع والمستندات والأسئلة الصحيحة قبل الاستشارة أو الإجراء.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-950 text-amber-300"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm font-medium leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-black text-amber-700">أدلة مختارة</p>
                <h2 className="mt-2 text-3xl font-black">موضوعات قانونية عملية</h2>
              </div>
              <Link to="/PublicLegalLibrary" className="text-sm font-black text-blue-900 underline underline-offset-4">عرض المكتبة كاملة</Link>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {GUIDES.map((item) => (
                <a key={item.href} href={item.href} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-blue-900 hover:shadow-lg">
                  <FileText className="h-6 w-6 text-blue-900" />
                  <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-7 text-slate-600">{item.desc}</p>
                  <span className="mt-4 inline-block text-sm font-black text-blue-900">قراءة الدليل</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="grid gap-6 rounded-[32px] bg-blue-950 p-7 text-white md:grid-cols-[1fr,auto] md:items-center md:p-10">
            <div>
              <h2 className="text-2xl font-black md:text-3xl">هل لديك ملف قائم بالفعل؟</h2>
              <p className="mt-3 max-w-3xl text-base font-medium leading-8 text-blue-100">استخدم بوابة الموكلين فقط لمتابعة الملفات والمستندات والمعلومات المصرح بها. المحتوى العام يظل منفصلًا عن بيانات القضايا الخاصة.</p>
            </div>
            <Link to="/portal" className="rounded-2xl bg-amber-300 px-6 py-3.5 text-center text-sm font-black text-slate-950">فتح البوابة الآمنة</Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}

function InfoPage({ eyebrow, title, description, path, children }) {
  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-950">
      <PublicMeta title={title} description={description} path={path} />
      <PublicHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16">
        <section className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#07162f,#173b70)] px-6 py-9 text-white shadow-xl md:px-10 md:py-12">
          <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full border border-amber-200/15" />
          <p className="relative text-sm font-black text-amber-200">{eyebrow}</p>
          <h1 className="relative mt-3 text-3xl font-black leading-tight md:text-5xl">{title}</h1>
          <p className="relative mt-4 max-w-3xl text-sm leading-8 text-blue-100 md:text-base">{description}</p>
        </section>
        <div className="mt-7 space-y-6 rounded-[26px] border border-slate-200 bg-white p-6 text-base font-medium leading-8 text-slate-700 shadow-[0_12px_40px_rgba(15,23,42,.05)] md:p-9">{children}</div>
      </main>
      <PublicFooter />
    </div>
  )
}

export function AboutPage() {
  return (
    <InfoPage
      eyebrow="عن HELM Legal"
      title="عن المكتب"
      description="تعرف على أحمد حلمي للاستشارات القانونية ومنهج إعداد الأدلة القانونية العامة وفصلها عن الملفات الخاصة."
      path="/about"
    >
      <p>HELM Legal Consultancy — أحمد حلمي للاستشارات القانونية — موقع مهني يقدم معلومات قانونية عامة وأدلة عملية عن التشريعات والإجراءات ذات الصلة بالمنازعات المدنية والتجارية والعقود والتنفيذ والعمل في دولة الإمارات العربية المتحدة.</p>
      <h2 className="text-xl font-black text-slate-950">من يقف وراء المحتوى؟</h2>
      <p>يُنشر المحتوى باسم مكتب أحمد حلمي للاستشارات القانونية، تحت الهوية المهنية للمستشار القانوني أحمد حلمي. ويهدف إلى مساعدة القارئ على فهم المستندات والمسار الإجرائي والأسئلة الواجب طرحها، وليس إلى تقرير نتيجة قانونية دون الاطلاع على ملف معين.</p>
      <h2 className="text-xl font-black text-slate-950">كيف نعد الأدلة القانونية؟</h2>
      <p>نرتب الموضوع انطلاقًا من الوقائع والمستندات والجهة المختصة، ثم نوضح الإطار النظامي بقدر ما يخدم المشكلة العملية. عند ذكر قواعد أو مواعيد إجرائية، تكون المصادر التشريعية الرسمية هي المرجع الأول، يليها ما يتاح من قرارات قضائية منشورة صادرة عن الجهات المختصة.</p>
      <p>تُعرض الأمثلة لتوضيح خطوات التفكير والتحقق، ولا تُنشر تفاصيل قضايا موكلين أو بيانات شخصية في صفحات الموقع العامة. وقد تستدعي المسألة الرجوع إلى نص معدل أو قرار لاحق قبل اتخاذ إجراء فعلي.</p>
      <h2 className="text-xl font-black text-slate-950">الموقع العام والبوابة الخاصة</h2>
      <p>الأدلة المنشورة متاحة للتصفح دون تسجيل دخول. وتظل القضايا والمستندات وبيانات الموكلين داخل بوابة خاصة ذات صلاحيات وصول، منفصلة عن الصفحات المخصصة للقراءة العامة والإعلانات.</p>
      <div className="flex flex-wrap gap-3">
        <a href="/uae-legal-guides" className="rounded-xl border border-slate-300 px-4 py-2 font-black text-blue-950">الأدلة القانونية الإماراتية</a>
        <Link to="/editorial-policy" className="rounded-xl border border-slate-300 px-4 py-2 font-black text-blue-950">سياسة التحرير والمراجعة</Link>
        <Link to="/contact" className="rounded-xl border border-slate-300 px-4 py-2 font-black text-blue-950">التواصل</Link>
      </div>
      <p className="text-sm text-slate-500">آخر تحديث تحريري: 20 أكتوبر 2026.</p>
    </InfoPage>
  )
}

export function ContactPage() {
  return <InfoPage eyebrow="قنوات المكتب" title="تواصل مع HELM Legal" description="للاستفسارات العامة والتواصل المهني، استخدم بيانات الاتصال أدناه. أما الملفات القائمة والمستندات الخاصة فتدار من خلال بوابة الموكلين." path="/contact">
    <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
      <p className="text-sm font-black text-amber-900">البريد الإلكتروني الرسمي للتواصل</p>
      <a href="mailto:ahmedhelmy200@gmail.com" dir="ltr" className="mt-3 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-base font-black text-blue-950 shadow-sm ring-1 ring-amber-200 transition hover:-translate-y-0.5 hover:shadow-md">
        <Mail className="h-5 w-5 text-amber-700" /> AHMEDHELMY200@GMAIL.COM
      </a>
      <p className="mt-3 text-sm leading-7 text-slate-600">يرجى توضيح موضوع الاستفسار ووسيلة الرد المناسبة، وعدم تضمين كلمات المرور أو البيانات المصرفية أو المستندات السرية في المراسلات العامة.</p>
    </section>
    <div className="grid gap-3 sm:grid-cols-2">
      <Link to="/portal" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 font-black text-blue-950 transition hover:border-amber-400"><LockKeyhole className="h-5 w-5" /> دخول بوابة الموكلين</Link>
      <Link to="/PublicLegalLibrary" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 font-black text-blue-950 transition hover:border-amber-400"><BookOpen className="h-5 w-5" /> المكتبة القانونية العامة</Link>
    </div>
    <p className="text-sm text-slate-500">لأمن الملفات، تُرفع المستندات الخاصة من خلال المسار الآمن داخل البوابة فقط.</p>
  </InfoPage>
}

export function PrivacyPage() {
  return <InfoPage eyebrow="السياسات" title="سياسة الخصوصية" description="سياسة خصوصية HELM Legal وفصل بيانات التصفح العامة عن بيانات الموكلين والملفات القانونية الخاصة." path="/privacy">
    <p>نحترم خصوصية الزوار والموكلين ونفصل بين بيانات التصفح العامة وبيانات الملفات القانونية الخاصة. بيانات القضايا والمرفقات لا تُعرض ضمن صفحات المحتوى العام.</p>
    <p>يستخدم الموقع تقنيات لازمة للتشغيل والأمان، مثل التخزين المحلي وملفات تعريف الارتباط المرتبطة بتسجيل الدخول وحماية الجلسة.</p>
    <p>قد تستخدم جهات خارجية، بما فيها Google، ملفات تعريف الارتباط أو معرّفات مشابهة لعرض الإعلانات وقياس أدائها. وقد تستخدم Google وشركاؤها ملفات تعريف الارتباط الإعلانية لعرض إعلانات بناءً على زيارات المستخدم لهذا الموقع أو لمواقع أخرى، وفق إعدادات المستخدم وسياسات Google.</p>
    <p>يمكن للمستخدم إدارة تخصيص الإعلانات أو إيقاف الإعلانات المخصصة من خلال <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer" className="font-black text-blue-900 underline underline-offset-4">إعدادات إعلانات Google</a>. كما قد تستخدم شبكات إعلانية معتمدة تقنيات مشابهة وفق سياساتها الخاصة.</p>
    <p>لا نبيع بيانات الموكلين أو محتوى الملفات القانونية. ويقتصر الوصول إلى المعلومات الخاصة على الحسابات والصلاحيات المرتبطة بالملف.</p>
    <p>لا تُستخدم بيانات القضايا أو المعلومات الحساسة الموجودة داخل بوابة الموكلين لاستهداف إعلانات مخصصة، ولا نعرض إعلانات AdSense داخل صفحات القضايا أو الموكلين أو المستندات الخاصة.</p>
    <p>يمكن تحديث هذه السياسة عند تطوير الموقع أو إضافة خدمات جديدة، ويُعتمد أحدث نص منشور في هذه الصفحة.</p>
    <p>للاستفسار عن هذه السياسة، راسلنا على <a href="mailto:ahmedhelmy200@gmail.com" dir="ltr" className="font-black text-blue-900 underline underline-offset-4">ahmedhelmy200@gmail.com</a>.</p>
  </InfoPage>
}

export function TermsPage() {
  return <InfoPage eyebrow="السياسات" title="شروط الاستخدام" description="شروط استخدام موقع HELM Legal والمحتوى القانوني العام وبوابة الموكلين." path="/terms"><p>المحتوى المنشور في الصفحات العامة لأغراض التوعية والمعلومات العامة ولا يُعد استشارة قانونية مخصصة لواقعة بعينها.</p><p>يجب مراجعة الوقائع والمستندات والمواعيد والجهة المختصة قبل اتخاذ أي إجراء قانوني. لا يجوز الاعتماد على مقال عام كبديل عن تقييم ملف محدد.</p><p>بوابة الموكلين مخصصة للمستخدمين المصرح لهم فقط. يحظر محاولة الوصول إلى ملفات أو بيانات لا تخص المستخدم أو تجاوز الصلاحيات التقنية الممنوحة للحساب.</p><p>قد تتغير القوانين والإجراءات، لذلك يراعى تاريخ نشر أو تحديث المحتوى والمصادر الرسمية الأحدث عند التطبيق.</p></InfoPage>
}

export function EditorialPolicyPage() {
  return <InfoPage eyebrow="الثقة والمراجعة" title="سياسة التحرير والمراجعة القانونية" description="منهج HELM Legal في إعداد ومراجعة وتحديث المحتوى القانوني العام والاعتماد على المصادر الرسمية." path="/editorial-policy"><p>يهدف محتوى HELM Legal إلى تقديم معلومات قانونية عملية بلغة واضحة، مع الفصل بين التوعية العامة والرأي القانوني الخاص بملف محدد.</p><p>يُراجع المحتوى قبل النشر من منظور الدقة القانونية، وضوح المصطلحات، وتجنب الجزم في المسائل التي تعتمد على وقائع أو مستندات غير معروضة. وعند ذكر قاعدة أو إجراء قابل للتغير، تكون الأولوية للمصادر الرسمية والتشريعات والجهات الحكومية ذات الصلة.</p><p>تُحدّث المواد عند وجود تعديل تشريعي أو إجرائي مؤثر، أو عند اكتشاف نقطة تحتاج إلى تصحيح أو توضيح. ولا تُستخدم بيانات موكلين حقيقية في الأمثلة المنشورة للعامة.</p><p>المواد المنشورة لا تحل محل دراسة الملف. أي تقييم لمسؤولية أو حق أو ميعاد أو إجراء يجب أن يبنى على المستندات والمرحلة الإجرائية الفعلية.</p></InfoPage>
}

import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Search, ShieldCheck, LogIn, FileText, Gavel, Landmark, FolderArchive, AlertTriangle, CheckCircle2, Mail } from 'lucide-react'
import { PUBLIC_LEGAL_LIBRARY, PUBLIC_LEGAL_NOTICE } from '@/lib/publicLegalLibrary'
import OfficeBrandMark from '@/components/helm/OfficeBrandMark'
import { useAuth } from '@/lib/AuthContext'



const CATEGORY_ICONS = [BookOpen, Gavel, FileText, Landmark, FolderArchive, ShieldCheck]

// Only link to published, public-facing articles. Internal case and accounting routes are excluded.
const GUIDE_LINKS = {
  'whatsapp-bank-transfer-evidence': { href: '/whatsapp-bank-transfer-evidence-uae', label: 'قراءة دليل الإثبات الكامل' },
  'financial-claim-route-guide': { href: '/uae-financial-claim-route', label: 'كيف تختار مسار المطالبة؟' },
  'contract-breach-evidence-guide': { href: '/uae-contract-breach-evidence', label: 'قراءة دليل إخلال العقد' },
  'uae-civil-procedure': { href: '/civil-commercial-disputes-uae', label: 'قراءة دليل المنازعات المدنية والتجارية' },
  'uae-criminal-complaint': { href: '/uae-criminal-guides', label: 'فتح أدلة القضايا الجزائية' },
  'uae-labour-claims': { href: '/labour-dispute-uae', label: 'قراءة دليل النزاعات العمالية' },
  'uae-commercial-debts': { href: '/payment-order-uae', label: 'متى يصلح طريق أمر الأداء؟' },
  'uae-contract-review': { href: '/contracts-uae', label: 'قراءة دليل مراجعة العقود' },
  'uae-execution': { href: '/judgment-execution-uae', label: 'قراءة دليل تنفيذ الأحكام' },
  'uae-appeal': { href: '/civil-appeal-uae', label: 'قراءة دليل الاستئناف المدني' },
  'uae-evidence-documents': { href: '/electronic-evidence-uae', label: 'قراءة دليل الإثبات الإلكتروني' },
  'uae-legal-notices': { href: '/contract-enforcement-uae', label: 'قراءة دليل الالتزامات التعاقدية' },
  'uae-urgent-files': { href: '/uae-legal-guides', label: 'استعراض الأدلة القانونية' },
  'breach-of-trust-uae': { href: '/breach-of-trust-uae', label: 'قراءة الدليل الكامل' },
  'theft-uae': { href: '/theft-uae', label: 'قراءة الدليل الكامل' },
  'misappropriation-uae': { href: '/misappropriation-uae', label: 'قراءة الدليل الكامل' },
  'fraud-uae': { href: '/fraud-uae', label: 'قراءة الدليل الكامل' },
  'bounced-cheque-uae': { href: '/bounced-cheque-uae', label: 'قراءة الدليل الكامل' },
  'forgery-uae': { href: '/forgery-uae', label: 'قراءة الدليل الكامل' },
  'cyber-insult-defamation-uae': { href: '/cyber-insult-defamation-uae', label: 'قراءة الدليل الكامل' },
  'assault-bodily-harm-uae': { href: '/assault-bodily-harm-uae', label: 'قراءة الدليل الكامل' },
  'threat-extortion-uae': { href: '/threat-extortion-uae', label: 'قراءة الدليل الكامل' },
  'money-laundering-awareness-uae': { href: '/money-laundering-awareness-uae', label: 'قراءة الدليل الكامل' },
  'drugs-offences-awareness-uae': { href: '/drugs-offences-awareness-uae', label: 'قراءة الدليل الكامل' },
  'drink-driving-traffic-crimes-uae': { href: '/drink-driving-traffic-crimes-uae', label: 'قراءة الدليل الكامل' },
  'end-of-service-calculation-uae': { href: '/end-of-service-calculation-uae', label: 'قراءة الدليل الكامل' },
  'tenancy-deposit-refund-uae': { href: '/tenancy-deposit-refund-uae', label: 'قراءة الدليل الكامل' },
  'child-custody-visitation-uae': { href: '/child-custody-visitation-uae', label: 'قراءة الدليل الكامل' },
  'mainland-vs-freezone-company-uae': { href: '/mainland-vs-freezone-company-uae', label: 'قراءة الدليل الكامل' },
  'consumer-refund-rights-uae': { href: '/consumer-refund-rights-uae', label: 'قراءة الدليل الكامل' },
  'personal-data-privacy-uae': { href: '/personal-data-privacy-uae', label: 'قراءة الدليل الكامل' },
  'uae-client-portal': { href: '/portal', label: 'فتح بوابة الموكلين' },
}

function LibraryCard({ item, index }) {
  const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]
  const guide = GUIDE_LINKS[item.id]
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-900 hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-slate-950">{item.category}</span>
          <h2 className="mt-3 text-xl font-black leading-8 text-slate-950">{item.title}</h2>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-900 text-white">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mb-4 text-sm font-medium leading-8 text-slate-700">{item.summary}</p>
      <div className="space-y-2.5">
        {item.points.map((point, idx) => (
          <div key={idx} className="flex items-start gap-2 text-sm font-medium leading-7 text-slate-700">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{point}</span>
          </div>
        ))}
      </div>
      {guide && (
        <a href={guide.href} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-black text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
          {guide.label} <span aria-hidden="true" className="mr-2">←</span>
        </a>
      )}
    </article>
  )
}

function StatBox({ label, value, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm">
      <Icon className="mx-auto h-6 w-6 text-blue-900" />
      <p className="mt-3 text-2xl font-black text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-black text-slate-600">{label}</p>
    </div>
  )
}

export default function PublicLegalLibrary() {
  const { appPublicSettings } = useAuth()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')

  const officeName = appPublicSettings?.office_name || 'أحمد حلمي للاستشارات القانونية'
  const officeLogo = appPublicSettings?.logo_url || null
  const categories = useMemo(() => ['الكل', ...new Set(PUBLIC_LEGAL_LIBRARY.map((item) => item.category))], [])
  useEffect(() => {
    document.title = 'المكتبة القانونية العامة | HELM Legal'
    const description = 'مكتبة HELM Legal العامة: أدلة عملية في القانون الإماراتي والتنفيذ والعمل والعقود والمستندات والإجراءات.'
    const meta = document.head.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', 'https://helm-protal.vercel.app/PublicLegalLibrary')
    for (const [lang, href] of [['ar-AE', 'https://helm-protal.vercel.app/PublicLegalLibrary'], ['en', 'https://helm-protal.vercel.app/en/PublicLegalLibrary']]) {
      let alternate = document.head.querySelector(`link[rel="alternate"][hreflang="${lang}"]`)
      if (!alternate) {
        alternate = document.createElement('link')
        alternate.setAttribute('rel', 'alternate')
        alternate.setAttribute('hreflang', lang)
        document.head.appendChild(alternate)
      }
      alternate.setAttribute('href', href)
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PUBLIC_LEGAL_LIBRARY.filter((item) => {
      const categoryMatch = category === 'الكل' || item.category === category
      const text = `${item.title} ${item.category} ${item.summary} ${item.points.join(' ')}`.toLowerCase()
      return categoryMatch && (!q || text.includes(q))
    })
  }, [query, category])

  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
          <OfficeBrandMark logoUrl={officeLogo} officeName={officeName} subtitle="المكتبة القانونية العامة" compact tone="dark" />
          <div className="flex items-center gap-2">
            <Link to="/" className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 text-sm font-black text-slate-800 transition hover:border-blue-900 hover:bg-blue-50">
              <ArrowRight className="h-4 w-4" /> العودة للرئيسية
            </Link>
            <a href="/en/PublicLegalLibrary" lang="en" dir="ltr" className="inline-flex h-11 items-center rounded-2xl border border-amber-400 px-4 text-sm font-black text-blue-950 hover:bg-amber-50">English</a>
            <Link to="/portal" className="hidden h-11 items-center gap-2 rounded-2xl bg-blue-900 px-4 text-sm font-black text-white sm:inline-flex">
              <LogIn className="h-4 w-4" /> دخول البوابة
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">
        <section className="rounded-[32px] bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr,320px]">
            <div>
              <div className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-slate-950">مكتبة عامة قبل فتح الملف</div>
              <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-slate-950 md:text-5xl">
                اعرف نوع ملفك، والمستندات المطلوبة، والخطوة الأقرب قبل بدء الإجراء.
              </h1>
              <p className="mt-5 max-w-4xl text-base font-medium leading-9 text-slate-700">{PUBLIC_LEGAL_NOTICE}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['معلومات عامة', 'لا تعرض بيانات الموكلين', 'تساعد في تجهيز المستندات', 'مناسبة قبل الاستشارة'].map((text) => (
                  <span key={text} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-black text-slate-700">{text}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              <StatBox icon={BookOpen} value={PUBLIC_LEGAL_LIBRARY.length} label="موضوع" />
              <StatBox icon={Gavel} value={categories.length - 1} label="تصنيف" />
              <StatBox icon={ShieldCheck} value="آمن" label="عام" />
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm md:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input
                id="public-library-search"
                type="search"
                aria-label="البحث في المكتبة القانونية العامة"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث: إيجارات، عمالي، تنفيذ، استئناف، عقود، أدلة..."
                className="h-12 w-full rounded-2xl border border-slate-300 bg-white py-3 pr-12 pl-4 text-base font-bold text-slate-950 outline-none placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
              />
            </div>
            <div className="flex max-w-full gap-2 overflow-x-auto pb-1 lg:max-w-[54%] lg:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`h-12 whitespace-nowrap rounded-2xl border px-4 text-sm font-black transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${category === cat ? 'border-amber-400 bg-amber-300 text-slate-950 shadow-sm' : 'border-slate-300 bg-white text-slate-700 hover:border-blue-900 hover:bg-blue-50 hover:text-slate-950'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-sm font-bold text-slate-700" aria-live="polite">
          <p>عدد الموضوعات المعروضة: {filtered.length} من {PUBLIC_LEGAL_LIBRARY.length}</p>
          {(query || category !== 'الكل') && (
            <button type="button" onClick={() => { setQuery(''); setCategory('الكل') }} className="rounded-xl border border-blue-900 px-4 py-2 text-blue-900 hover:bg-blue-50">
              مسح البحث والتصنيفات
            </button>
          )}
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.slice(0, 6).map((item, index) => <LibraryCard key={item.id} item={item} index={index} />)}
          {filtered.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center md:col-span-2 xl:col-span-3">
              <AlertTriangle className="mx-auto h-10 w-10 text-amber-700" />
              <p className="mt-4 text-xl font-black text-slate-950">لا توجد نتيجة مطابقة</p>
              <p className="mt-2 text-base font-medium text-slate-700">جرّب كلمة أبسط مثل: عمالي، إيجار، تنفيذ، عقد، استئناف.</p>
            </div>
          )}
        </section>
        {filtered.length > 6 && (
          <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="بقية الموضوعات القانونية">
            {filtered.slice(6).map((item, index) => <LibraryCard key={item.id} item={item} index={index + 6} />)}
          </section>
        )}

        <section className="mt-8 rounded-[28px] bg-blue-950 p-6 text-white md:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-black">هل تريد متابعة ملفك داخل البوابة؟</h2>
              <p className="mt-2 max-w-3xl text-base font-medium leading-8 text-blue-100">المكتبة للتوعية العامة فقط. فتح ملف فعلي يحتاج تسجيل دخول وصلاحية من المكتب حتى تحفظ بياناتك ومرفقاتك داخل بوابة آمنة.</p>
            </div>
            <Link to="/portal" className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-amber-300 px-5 text-sm font-black text-slate-950">
              <LogIn className="h-4 w-4" /> دخول أو إنشاء حساب
            </Link>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t-4 border-amber-400 bg-[#07162f] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 text-sm md:grid-cols-[1fr,auto] md:items-center md:px-8">
          <div>
            <p className="font-bold text-white">المكتبة القانونية العامة — HELM Legal</p>
            <p className="mt-2 leading-7 text-slate-400">المكتبة للتوعية العامة. تُراجع المواعيد والإجراءات وفق النصوص النافذة والجهة القضائية المختصة.</p>
            <a href="mailto:ahmedhelmy200@gmail.com" dir="ltr" className="mt-3 inline-flex items-center gap-2 text-sm font-black text-amber-200 hover:text-amber-100"><Mail className="h-4 w-4" /> AHMEDHELMY200@GMAIL.COM</a>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 font-bold text-slate-300" aria-label="روابط المكتبة القانونية">
            <a className="hover:text-amber-200 hover:underline" href="https://uaelegislation.gov.ae/ar/" target="_blank" rel="noopener noreferrer">تشريعات الإمارات الرسمية</a>
            <Link to="/editorial-policy" className="hover:text-amber-200 hover:underline">سياسة التحرير</Link>
            <Link to="/privacy" className="hover:text-amber-200 hover:underline">الخصوصية</Link>
            <Link to="/terms" className="hover:text-amber-200 hover:underline">شروط الاستخدام</Link>
            <Link to="/contact" className="hover:text-amber-200 hover:underline">التواصل</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

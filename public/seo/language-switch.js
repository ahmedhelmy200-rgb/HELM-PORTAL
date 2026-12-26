/* HELM public-page language links. Never run on client/account pages. */
(() => {
  'use strict'
  const current = window.location.pathname.replace(/\/$/, '') || '/'
  if (current === '/portal' || /^\/(?:Dashboard|Clients|Cases|Invoices|Documents|Payment|Settings|ClientOnboarding)(?:\/|$)/i.test(current)) return
  const pairs = {"/":"/en","/about":"/en/about","/contact":"/en/contact","/branches":"/en/branches","/dubai-branch":"/en/dubai-branch","/ajman-branch":"/en/ajman-branch","/privacy":"/en/privacy","/terms":"/en/terms","/disclaimer":"/en/disclaimer","/editorial-policy":"/en/editorial-policy","/uae-legal-guides":"/en/uae-legal-guides","/legal-services-uae":"/en/uae-legal-services","/uae-financial-claim-route":"/en/financial-claim-uae","/payment-order-uae":"/en/payment-order-uae","/judgment-execution-uae":"/en/judgment-execution-uae","/whatsapp-bank-transfer-evidence-uae":"/en/whatsapp-bank-transfer-evidence-uae","/international-contracts":"/en/cross-border-contracts","/international-debt-recovery":"/en/international-debt-recovery","/legal-consultant-egypt":"/en/egypt-legal-services","/international-legal-services":"/en/international-legal-services","/contracts-uae":"/en/contracts-uae","/civil-commercial-disputes-uae":"/en/civil-commercial-disputes-uae","/labour-dispute-uae":"/en/labour-dispute-uae","/civil-appeal-uae":"/en/civil-appeal-uae","/electronic-evidence-uae":"/en/electronic-evidence-uae","/uae-contract-breach-evidence":"/en/uae-contract-breach-evidence","/travel-ban-debt-uae":"/en/travel-ban-debt-uae","/cheque-execution-uae":"/en/cheque-execution-uae","/end-of-service-benefits-uae":"/en/end-of-service-benefits-uae","/arbitration-uae-guide":"/en/arbitration-uae-guide","/legal-consultant-dubai":"/en/legal-consultant-dubai","/legal-consultant-abu-dhabi":"/en/legal-consultant-abu-dhabi","/legal-consultant-ajman":"/en/legal-consultant-ajman","/uae-criminal-guides":"/en/uae-criminal-guides","/criminal-appeal-uae":"/en/criminal-appeal-uae","/bail-provisional-release-uae":"/en/bail-provisional-release-uae","/deportation-uae-guide":"/en/deportation-uae-guide","/judicial-deportation-uae":"/en/judicial-deportation-uae","/administrative-deportation-uae":"/en/administrative-deportation-uae","/legal-consultation-uae":"/en/legal-consultation-uae","/execution-uae":"/en/execution-uae","/labour-law-uae":"/en/labour-law-uae","/foreign-judgments-uae":"/en/foreign-judgments-uae","/electronic-signature-uae":"/en/electronic-signature-uae","/contract-enforcement-uae":"/en/contract-enforcement-uae","/contract-termination-damages-uae":"/en/contract-termination-damages-uae","/commercial-companies-uae-guide":"/en/commercial-companies-uae-guide","/mediation-conciliation-uae":"/en/mediation-conciliation-uae","/legal-consultant-uae-locations":"/en/legal-consultant-uae-locations","/legal-consultant-sharjah":"/en/legal-consultant-sharjah","/legal-consultant-al-ain":"/en/legal-consultant-al-ain","/legal-consultant-ras-al-khaimah":"/en/legal-consultant-ras-al-khaimah","/legal-consultant-fujairah":"/en/legal-consultant-fujairah","/legal-consultant-umm-al-quwain":"/en/legal-consultant-umm-al-quwain","/global-legal-services":"/en/global-legal-services","/global-legal-topics":"/en/global-legal-topics","/PublicLegalLibrary":"/en/PublicLegalLibrary","/egypt-legal-guides":"/en/egypt-legal-guides","/egypt-debt-claims":"/en/egypt-debt-claims","/egypt-contracts-guide":"/en/egypt-contracts-guide","/egypt-labour-law-2025":"/en/egypt-labour-law-2025","/egypt-cassation-principles":"/en/egypt-cassation-principles","/egypt-economic-courts-guide":"/en/egypt-economic-courts-guide","/uae-egypt-legal-services":"/en/uae-egypt-legal-services","/egyptian-clients-uae":"/en/egyptian-clients-uae","/uae-egypt-contracts":"/en/uae-egypt-contracts","/uae-egypt-cross-border-disputes":"/en/uae-egypt-cross-border-disputes","/uae-egypt-judgments":"/en/uae-egypt-judgments","/egypt-uae-business-legal":"/en/egypt-uae-business-legal","/international-commercial-disputes":"/en/international-commercial-disputes","/foreign-judgment-recognition":"/en/foreign-judgment-recognition","/gcc-legal-coordination":"/en/gcc-legal-coordination","/middle-east-legal-services":"/en/middle-east-legal-services","/international-power-of-attorney":"/en/international-power-of-attorney","/document-attestation-cross-border":"/en/document-attestation-cross-border","/cross-border-inheritance-estates":"/en/cross-border-inheritance-estates","/international-arbitration":"/en/international-arbitration","/cross-border-shareholder-company-disputes":"/en/cross-border-shareholder-company-disputes","/international-real-estate-property":"/en/international-real-estate-property","/cross-border-family-personal-status":"/en/cross-border-family-personal-status","/cross-border-employment":"/en/cross-border-employment","/deportation-mercy-request-egypt-uae":"/en/deportation-mercy-request-egypt-uae","/mercy-request-uae-criminal-case":"/en/mercy-request-uae-criminal-case","/entry-ban-vs-deportation-uae":"/en/entry-ban-vs-deportation-uae","/return-to-uae-after-deportation":"/en/return-to-uae-after-deportation","/deportation-after-sentence-uae":"/en/deportation-after-sentence-uae","/deportation-request-documents-uae":"/en/deportation-request-documents-uae","/cancel-deportation-abu-dhabi":"/en/cancel-deportation-abu-dhabi","/deportation-mercy-request-dubai":"/en/deportation-mercy-request-dubai","/deportation-authority-uae":"/en/deportation-authority-uae","/rehabilitation-uae":"/en/rehabilitation-uae","/seized-items-return-uae":"/en/seized-items-return-uae","/criminal-pardon-uae":"/en/criminal-pardon-uae","/criminal-case-status-uae":"/en/criminal-case-status-uae","/criminal-travel-ban-uae":"/en/criminal-travel-ban-uae","/egypt-uae-criminal-case-help":"/en/egypt-uae-criminal-case-help","/breach-of-trust-uae":"/en/breach-of-trust-uae","/theft-uae":"/en/theft-uae","/misappropriation-uae":"/en/misappropriation-uae","/fraud-uae":"/en/fraud-uae","/bounced-cheque-uae":"/en/bounced-cheque-uae","/forgery-uae":"/en/forgery-uae","/cyber-insult-defamation-uae":"/en/cyber-insult-defamation-uae","/assault-bodily-harm-uae":"/en/assault-bodily-harm-uae","/threat-extortion-uae":"/en/threat-extortion-uae","/money-laundering-awareness-uae":"/en/money-laundering-awareness-uae","/drugs-offences-awareness-uae":"/en/drugs-offences-awareness-uae","/drink-driving-traffic-crimes-uae":"/en/drink-driving-traffic-crimes-uae","/end-of-service-calculation-uae":"/en/end-of-service-calculation-uae","/tenancy-deposit-refund-uae":"/en/tenancy-deposit-refund-uae","/child-custody-visitation-uae":"/en/child-custody-visitation-uae","/mainland-vs-freezone-company-uae":"/en/mainland-vs-freezone-company-uae","/consumer-refund-rights-uae":"/en/consumer-refund-rights-uae","/personal-data-privacy-uae":"/en/personal-data-privacy-uae"}
  const reverse = Object.fromEntries(Object.entries(pairs).map(([ar, en]) => [en, ar]))
  const isEnglish = current === '/en' || current.startsWith('/en/')
  const arabicUrl = reverse[current] || (isEnglish ? '/' : current)
  const exactEnglishUrl = isEnglish ? current : pairs[current]
  const englishUrl = exactEnglishUrl || '/en/directory'
  const bar = document.createElement('nav')
  bar.setAttribute('aria-label', 'Language selection')
  bar.className = 'helm-languages'
  bar.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #d5b36c;border-radius:12px;background:#173458;color:white;flex-wrap:wrap'
  const arabic = document.createElement('a')
  arabic.href = arabicUrl
  arabic.lang = 'ar'
  arabic.hreflang = 'ar-AE'
  arabic.dir = 'rtl'
  arabic.textContent = 'العربية'
  const english = document.createElement('a')
  english.href = englishUrl
  english.lang = 'en'
  english.hreflang = 'en'
  english.dir = 'ltr'
  english.textContent = exactEnglishUrl ? 'English' : 'English topics'
  if (!exactEnglishUrl) english.title = 'English directory — the complete translation of this article is being prepared'
  const label = document.createElement('span')
  label.textContent = isEnglish ? 'Language' : 'اللغة'
  label.className = 'helm-language-label'
  if (isEnglish) english.setAttribute('aria-current', 'page')
  else arabic.setAttribute('aria-current', 'page')
  arabic.style.cssText = 'color:white;padding:6px;border:1px solid #e8d4a9;border-radius:6px'
  english.style.cssText = 'color:white;padding:6px;border:1px solid #e8d4a9;border-radius:6px'
  bar.append(label, arabic, english)
  const render = () => {
    // Unified trust footer on every public page: policies, disclaimer, email, phone.
    const footer = document.querySelector('.footer .wrap') || document.querySelector('.footer')
    if (footer) {
      let footerNav = footer.querySelector('nav')
      if (!footerNav) {
        footerNav = document.createElement('nav')
        footerNav.setAttribute('aria-label', isEnglish ? 'Site policies' : 'سياسات الموقع')
        footer.appendChild(footerNav)
      }
      const base = isEnglish ? '/en' : ''
      const links = [
        [base + '/about', isEnglish ? 'About' : 'عن المكتب'],
        [base + '/contact', isEnglish ? 'Contact' : 'التواصل'],
        [base + '/branches', isEnglish ? 'Branches' : 'الفروع والعناوين'],
        [base + '/privacy', isEnglish ? 'Privacy' : 'الخصوصية'],
        [base + '/terms', isEnglish ? 'Terms' : 'الشروط'],
        [base + '/disclaimer', isEnglish ? 'Disclaimer' : 'إخلاء المسؤولية'],
        [base + '/editorial-policy', isEnglish ? 'Editorial policy' : 'سياسة التحرير'],
        ['https://ahmed-helmy-legal-bowy.vercel.app/index.html', isEnglish ? 'Office Website' : 'موقع المكتب'],
        ['https://g.page/r/CeEN9HXppzSBEAI/review', isEnglish ? 'Rate your experience as it was (Google)' : 'قيّم تجربتك كما كانت (Google)'],
      ]
      for (const [href, text] of links) {
        if (!footerNav.querySelector('a[href="' + href + '"]')) {
          const a = document.createElement('a')
          a.href = href
          a.textContent = text
          a.style.cssText = 'color:#f2d7a6;margin-inline:10px'
          footerNav.appendChild(a)
        }
      }
      if (!footer.querySelector('.helm-branches-line')) {
        const branchesLine = document.createElement('p')
        branchesLine.className = 'helm-branches-line'
        branchesLine.style.cssText = 'margin:12px 0 0;font-size:14px;line-height:1.9'
        branchesLine.innerHTML = isEnglish
          ? 'Branches: <a href="/en/dubai-branch" style="color:#f2d7a6">Dubai — Office 302, Lulu Centre Building, Al Mateena St, Deira</a> · <a href="/en/ajman-branch" style="color:#f2d7a6">Ajman — Office 806, Al Rumaila 1, Ajman Corniche</a> · <a href="/en/branches#al-ain" style="color:#f2d7a6">Al Ain</a> · <a href="/en/branches#sadat-city" style="color:#f2d7a6">Sadat City, Egypt</a>'
          : 'فروعنا: <a href="/dubai-branch" style="color:#f2d7a6">دبي — ديرة، شارع المطينة، بناية اللولو سنتر، مكتب 302</a> · <a href="/ajman-branch" style="color:#f2d7a6">عجمان — الرميلة 1، كورنيش عجمان، مكتب 806</a> · <a href="/branches#al-ain" style="color:#f2d7a6">العين</a> · <a href="/branches#sadat-city" style="color:#f2d7a6">مدينة السادات، مصر</a>'
        footer.appendChild(branchesLine)
      }
      if (!footerNav.querySelector('a[href^="mailto:"]')) {
        const email = document.createElement('a')
        email.href = 'mailto:ahmedhelmy200@gmail.com'
        email.dir = 'ltr'
        email.textContent = 'ahmedhelmy200@gmail.com'
        email.style.cssText = 'color:#f2d7a6;margin-inline:10px'
        footerNav.appendChild(email)
      }
      if (!footerNav.querySelector('a[href^="tel:"]')) {
        const phone = document.createElement('a')
        phone.href = 'tel:+971542190900'
        phone.dir = 'ltr'
        phone.textContent = '+971 54 219 0900'
        phone.style.cssText = 'color:#f2d7a6;margin-inline:10px'
        footerNav.appendChild(phone)
      }
    }

    // Professional social icon bar (navy/gold) + floating WhatsApp button.
    if (!document.querySelector('.helm-social-style')) {
      const style = document.createElement('style')
      style.className = 'helm-social-style'
      style.textContent =
        '.helm-social{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;margin:18px 0 6px;padding:0}' +
        '.helm-social a{width:42px;height:42px;border:1px solid #d5b36c;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#f2d7a6;background:rgba(255,255,255,.06);text-decoration:none;transition:background .2s ease,color .2s ease,transform .2s ease}' +
        '.helm-social a:hover,.helm-social a:focus-visible{background:#d5b36c;color:#173458;transform:translateY(-2px)}' +
        '.helm-social svg{width:20px;height:20px}' +
        '.helm-social-label{display:block;text-align:center;color:#f2d7a6;font-size:14px;margin-top:14px}' +
        '.helm-wa-float{position:fixed;bottom:18px;inset-inline-start:18px;width:54px;height:54px;border-radius:50%;background:#173458;border:2px solid #d5b36c;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.28);z-index:999;text-decoration:none;transition:transform .2s ease,background .2s ease}' +
        '.helm-wa-float:hover,.helm-wa-float:focus-visible{transform:scale(1.07);background:#1f4470}' +
        '.helm-wa-float svg{width:27px;height:27px}' +
        '@media (max-width:640px){.helm-social a{width:40px;height:40px}.helm-wa-float{width:50px;height:50px;bottom:14px;inset-inline-start:14px}}'
      document.head.appendChild(style)
    }
    const svgIcon = (inner) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>'
    const icons = {
      facebook: svgIcon('<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
      instagram: svgIcon('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>'),
      whatsapp: svgIcon('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'),
      mail: svgIcon('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
      phone: svgIcon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
      globe: svgIcon('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    }
    const socialLinks = [
      ['https://www.facebook.com/HELMYLAW200', icons.facebook, isEnglish ? 'Facebook' : 'فيسبوك'],
      ['https://www.instagram.com/ahmedhelmy200', icons.instagram, isEnglish ? 'Instagram' : 'إنستجرام'],
      [isEnglish ? 'https://wa.me/971542190900?text='+encodeURIComponent('Hello, I would like to book a consultation. My matter in brief: ') : 'https://wa.me/971542190900?text='+encodeURIComponent('السلام عليكم، أرغب في حجز استشارة. موضوع الاستفسار باختصار: '), icons.whatsapp, isEnglish ? 'WhatsApp' : 'واتساب'],
      ['mailto:ahmedhelmy200@gmail.com', icons.mail, isEnglish ? 'Email' : 'البريد الإلكتروني'],
      ['tel:+971542190900', icons.phone, isEnglish ? 'Phone' : 'الهاتف'],
      ['https://ahmed-helmy-legal-bowy.vercel.app/index.html', icons.globe, isEnglish ? 'Office Website' : 'موقع المكتب'],
    ]
    if (footer && !footer.querySelector('.helm-social')) {
      const label = document.createElement('span')
      label.className = 'helm-social-label'
      label.textContent = isEnglish ? 'Follow and contact us' : 'تابعنا وتواصل معنا'
      const bar2 = document.createElement('nav')
      bar2.className = 'helm-social'
      bar2.setAttribute('aria-label', isEnglish ? 'Social and contact links' : 'روابط التواصل الاجتماعي')
      for (const [href, icon, name] of socialLinks) {
        const a = document.createElement('a')
        a.href = href
        a.innerHTML = icon
        a.setAttribute('aria-label', name)
        a.title = name
        if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer' }
        bar2.appendChild(a)
      }
      footer.append(label, bar2)
    }
    if (!document.querySelector('.helm-wa-float')) {
      const wa = document.createElement('a')
      wa.className = 'helm-wa-float'
      wa.href = 'https://wa.me/971542190900?text=' + encodeURIComponent(isEnglish ? 'Hello, I would like to book a consultation. My matter in brief: ' : 'السلام عليكم، أرغب في حجز استشارة. موضوع الاستفسار باختصار: ')
      wa.target = '_blank'
      wa.rel = 'noopener noreferrer'
      wa.setAttribute('aria-label', isEnglish ? 'Book a consultation on WhatsApp' : 'احجز استشارة عبر واتساب')
      wa.title = isEnglish ? 'WhatsApp' : 'واتساب'
      wa.innerHTML = icons.whatsapp
      document.body.appendChild(wa)
    }
    if (document.querySelector('.helm-languages')) return
    const header = document.querySelector('.top .wrap')
    if (header) header.appendChild(bar)
    else document.body.prepend(bar)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true })
  else render()
})()

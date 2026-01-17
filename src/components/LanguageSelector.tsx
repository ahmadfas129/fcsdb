"use client"
import { useEffect } from 'react'

export default function LanguageSelector() {
  useEffect(() => {
    const existing = document.getElementById('google-translate-script') as HTMLScriptElement | null
    if (existing) return
    const s = document.createElement('script')
    s.id = 'google-translate-script'
    s.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    document.body.appendChild(s)

    ;(window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages:
            'en,ar,de,es,fr,it,ja,ko,nl,no,pl,pt,ru,sv,tr,zh-CN,zh-TW,hi,th,vi,ur,fa,bn,uk,el,he',
          autoDisplay: false,
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      )
    }
  }, [])

  return (
    <div className="min-w-[140px]">
      <div id="google_translate_element" />
    </div>
  )
}

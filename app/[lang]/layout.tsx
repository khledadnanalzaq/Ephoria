import SmoothScrollProvider from '@/components/SmoothScrollProvider'

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const isRTL = lang === 'ar'

  return (
    <SmoothScrollProvider>
      <div dir={isRTL ? 'rtl' : 'ltr'} lang={lang}>
        {children}
      </div>
    </SmoothScrollProvider>
  )
}

type LoadingScreenProps = {
  language: 'en' | 'vi'
}

// Shown while a product page is still getting its data from the db
function LoadingScreen({ language }: LoadingScreenProps) {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-ap-paper text-ap-ink">
      {/* animate-pulse fades it in and out so it doesn't look frozen */}
      <p className="animate-pulse font-title text-5xl md:text-6xl xl:text-7xl">
        {language === 'vi' ? 'Đang tải...' : 'Loading...'}
      </p>
    </main>
  )
}

export default LoadingScreen

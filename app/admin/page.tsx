import Link from 'next/link'
import { auth } from '@/auth'
import SignInButton from '@/components/SignInButton'
import SignOutButton from '@/components/SignOutButton'

async function AdminPage() {
  const session = await auth()

  // Not logged in: show the sign-in page
  if (!session) {
    return (
      <main className="bg-ap-paper text-ap-ink">
        {/* Fill the whole screen so the footer stays below the fold */}
        <section className="flex min-h-[100dvh] items-center px-5 pb-20 pt-32 md:px-8 xl:px-12">
          <div className="mx-auto grid w-full max-w-[76rem] gap-10 md:grid-cols-12 md:items-center md:gap-12">
            <h1 className="font-sans text-4xl font-normal leading-tight md:text-5xl xl:text-6xl md:col-span-5">
              Admin
            </h1>

            <div className="md:col-span-7">
              <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                Sign in to manage the website
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                Use the Google account that has been approved as an admin.
              </p>

              <div className="mt-10 border-t border-ap-ink/25 pt-8">
                <SignInButton />
                <p className="mt-4 text-sm xl:text-base text-ap-ink/70">Only approved accounts can sign in.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Logged in: explain how to edit photos, and show who they are with a sign-out button
  return (
    <main className="bg-ap-paper px-5 pb-20 pt-36 text-ap-ink">
      <div className="mx-auto max-w-[76rem]">
        <h1 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">You're signed in</h1>
        <p className="mt-5 max-w-lg leading-7 text-ap-ink/70">
          To replace a photo, open any product page and hover over the photo you want to change.
        </p>
        <Link href="/products/home-accessories" className="mt-6 inline-block font-semibold underline underline-offset-4">
          Go to the product pages
        </Link>

        <div className="mt-12 border-t border-ap-ink/25 pt-8">
          <p>Logged in as {session.user?.email}</p>
          <SignOutButton />
        </div>
      </div>
    </main>
  )
}

export default AdminPage

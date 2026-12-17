import prisma from '@/lib/prisma'
import NavBar from './NavBar'

// Server side of the navbar. It grabs the categories from the db,
// then hands them to NavBar, which is a client component because it uses useState.
async function NavBarServer() {
  const categories = await prisma.category.findMany({
    // only take what the navbar needs
    select: { slug: true, nameEn: true, nameVi: true },
    orderBy: { id: 'asc' },
  })

  return <NavBar categories={categories} />
}

export default NavBarServer

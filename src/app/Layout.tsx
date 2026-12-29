import { NavLink, Outlet } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/favorites', label: '내가 찜한 책' },
]

export function Layout() {
  return (
    <>
      <header className="flex h-20 items-center pl-40">
        <span className="w-[607px] shrink-0 text-title1">CERTICOS BOOKS</span>
        <nav className="flex gap-14">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="border-b border-transparent pb-[5px] text-body1 aria-[current=page]:border-primary"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-240 py-20">
        <Outlet />
      </main>
    </>
  )
}

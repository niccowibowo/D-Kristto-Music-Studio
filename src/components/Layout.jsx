<Navbar
  isMenuOpen={menuOpen}
  onOpen={() => setMenuOpen(true)}
  onClose={() => setMenuOpen(false)}
/>
<Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
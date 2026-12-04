// Rendered at build time (static export), so the year is the year of the last deploy.
export function Footer() {
  return (
    <footer className="mx-auto flex max-w-290 flex-wrap justify-between gap-3 px-6 pt-2 pb-10 text-[13px] text-subtle">
      <span>© {new Date().getFullYear()} MS360. All rights reserved.</span>
      <span>Odoo ERP Implementation · Custom Software · ERP Consultancy</span>
    </footer>
  );
}

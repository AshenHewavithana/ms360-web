import { cacheLife } from "next/cache";

// Cached so the page can be prerendered; refreshed daily so the year rolls over without a rebuild.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  return (
    <footer className="mx-auto flex max-w-290 flex-wrap justify-between gap-3 px-6 pt-2 pb-10 text-[13px] text-subtle">
      <span>© {await getCurrentYear()} MS360. All rights reserved.</span>
      <span>Odoo ERP Implementation · Custom Software · ERP Consultancy</span>
    </footer>
  );
}

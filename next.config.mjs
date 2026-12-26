/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Legacy Squarespace URLs -> matching pages (301), so old Google results,
   * ads, emails and bookmarks keep working after the domain moves here.
   * Map by intent, never blanket-redirect to the homepage.
   */
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/book", destination: "/schedule", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      // Google still lists the old Squarespace studio URLs: send them to the studio landing pages.
      // Query strings (UTMs, gclid, fbclid) are carried over automatically.
      { source: "/cecil-hills", destination: "/studios/cecil-hills", permanent: true },
      { source: "/kings-park", destination: "/studios/kings-park", permanent: true },
      { source: "/cecilhills", destination: "/studios/cecil-hills", permanent: true },
      { source: "/kingspark", destination: "/studios/kings-park", permanent: true },
      // One pricing page (prices are the same); the studio only picks the checkout. Query strings are kept.
      { source: "/pricing/cecil-hills", destination: "/pricing?studio=cecil-hills", permanent: true },
      { source: "/pricing/kings-park", destination: "/pricing?studio=kings-park", permanent: true },
      { source: "/pricing-cecil-hills", destination: "/pricing?studio=cecil-hills", permanent: true },
      { source: "/pricing-kings-park", destination: "/pricing?studio=kings-park", permanent: true },
      // Older Squarespace pages that were still in Google (16 Dec 2026)
      { source: "/reformd-schedule", destination: "/schedule/cecil-hills", permanent: true },
      { source: "/reformd-pricing", destination: "/pricing", permanent: true },
      // Squarespace's hidden store cart; nothing is sold here
      { source: "/cart", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

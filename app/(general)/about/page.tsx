import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Page',
  description: 'About Page Description',
  keywords: ['about', 'information', 'details'],
};

const AboutPage = () => {
  return (
    <main>
      <span className="text-5xl">About Page</span>
    </main>
  );
};

export default AboutPage;

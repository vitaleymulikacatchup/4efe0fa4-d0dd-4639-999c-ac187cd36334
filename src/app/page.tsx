"use client"
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import CyclopsHero from '@/components/sections/layouts/hero/CyclopsHero';
import GalleryBento from '@/components/bento/galleryBento/GalleryBento';
import MinimalAbout from '@/components/sections/layouts/about/MinimalAbout';
import StandardTextbox from '@/components/textbox/StandardTextbox';
import ContentTextbox from '@/components/textbox/ContentTextbox';
import SimpleFooter from '@/components/sections/layouts/footer/SimpleFooter';

const PortfolioSection = () => {
  const items = [
    { title: 'Image 1', image: '/images/forest.jpg' },
    { title: 'Image 2', image: '/images/placeholder1.avif' },
    { title: 'Image 3', image: '/images/placeholder2.avif' },
    { title: 'Image 4', image: '/images/placeholder3.avif' },
    { title: 'Image 5', image: '/images/placeholder4.avif' },
    { title: 'Image 6', image: '/images/placeholder5.avif' },
  ];

  return <GalleryBento items={items} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" />;
};

const AboutSection = () => (
  <MinimalAbout description="A visionary photographer capture the essence of futurism." />
);

const TermsSection = () => (
  <ContentTextbox
    title={<h2 className='text-2xl'>Terms</h2>}
    description={<p className='text-lg'>Summary of terms and conditions.</p>}
    className='py-8'
  />
);

const PolicySection = () => (
  <ContentTextbox
    title={<h2 className='text-2xl'>Privacy Policy</h2>}
    description={<p className='text-lg'>Summary of privacy policy.</p>}
    className='py-8'
  />
);

const ContactSection = () => (
  <div className='py-8'>
    <StandardTextbox
      title={<h2 className='text-2xl'>Contact Us</h2>}
      description={<p className='text-lg'>We'd love to hear from you!</p>}
      className='my-4'
    />
    <form className='flex flex-col gap-4'>
      <input type='text' placeholder='Name' className='p-2 border border-gray-300' />
      <input type='email' placeholder='Email' className='p-2 border border-gray-300' />
      <textarea placeholder='Message' className='p-2 border border-gray-300' rows={4} />
      <button className='bg-[#00E5FF] text-white p-2 rounded' type='submit'>Submit</button>
    </form>
  </div>
);

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: 'futuristicAndOutOfBox', colorTemplate: 1, textAnimation: 'slide' }}>
      <section id='hero'>
        <CyclopsHero title="Futurist Lens" subtitle="Experience photography with a futuristic view." primaryButtonText="Explore Portfolio" secondaryButtonText="Get in Touch" onPrimaryButtonClick={() => {}} onSecondaryButtonClick={() => {}} />
      </section>
      <section id='portfolio'><PortfolioSection /></section>
      <section id='about'><AboutSection /></section>
      <section id='terms'><TermsSection /></section>
      <section id='policy'><PolicySection /></section>
      <section id='contact'><ContactSection /></section>
      <footer><SimpleFooter columns={[{ title: "Contact", items: [{ label: "Privacy Policy", onClick: () => {} }] }]} copyrightText="© 2023 Futurist Lens" onPrivacyClick={() => {}} /></footer>
    </SiteThemeProvider>
  );
}

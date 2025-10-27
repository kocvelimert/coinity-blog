import SEO from '../components/SEO';
import PartnersCarousel from '../components/PartnersCarousel';

const TermsConditions = () => {
  return (
    <>
      <SEO 
        title="Terms and Conditions | Coinity"
        description="Read Coinity's Terms and Conditions to understand the rules and guidelines for using our website."
        keywords="terms of service, terms and conditions, website terms, legal"
        url={`${import.meta.env.VITE_BASE_URL}/terms-conditions`}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
          <span><strong>Effective Date:</strong> October 27, 2025</span>
          <span>•</span>
          <span><strong>Last Updated:</strong> October 27, 2025</span>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Welcome to Coinity ("we," "our," "us"). These Terms and Conditions ("Terms") govern 
            your use of our website, https://coinity.co ("the Site"). By accessing or using this Site, 
            you agree to comply with these Terms. If you do not agree, please do not use the Site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. General Information</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Coinity is a news and blog platform providing articles, insights, and opinions on various topics. 
            The content on this Site is for informational purposes only and should not be considered 
            professional or financial advice.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Eligibility</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Site is intended for users aged 16 and above. By using this Site, you confirm that 
            you meet this requirement.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Use of the Site</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            You agree to use the Site only for lawful purposes and in a way that does not infringe 
            upon the rights of others or restrict their use and enjoyment of the Site.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">You agree not to:</p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Engage in unauthorized scraping, copying, or reproduction of our content.</li>
            <li>Disrupt or interfere with the security or functionality of the Site.</li>
            <li>Use automated systems (e.g., bots) to access or interact with the Site without prior consent.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Intellectual Property</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            All articles, images, designs, graphics, and other materials available on this Site are 
            the property of Coinity or its content creators and are protected by copyright and other 
            intellectual property laws. You may not copy, reproduce, or redistribute any material 
            from this Site without our prior written consent.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. External Links</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Our Site may contain links to third-party websites or services. We are not responsible 
            for the content, accuracy, or practices of these external sites. Accessing third-party 
            sites is at your own risk.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Cookies and Tracking</h2>
          <p className="text-gray-700 leading-relaxed mb-4">We use cookies and similar technologies to:</p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Improve your browsing experience,</li>
            <li>Analyze website traffic,</li>
            <li>Deliver personalized content and ads.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            By using our Site, you consent to our use of cookies as described in our Privacy Policy. 
            You can adjust your cookie settings in your browser at any time.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Advertising and Analytics</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We may display third-party advertisements (e.g., Google AdSense) and use analytics tools 
            (e.g., Google Analytics) to understand how visitors use our Site. These third parties may 
            collect information via cookies or similar technologies according to their own privacy policies. 
            We do not control or have access to information collected by third parties.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. No Financial or Legal Advice</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            All content provided on Coinity is for informational and educational purposes only. 
            We do not offer financial, investment, or legal advice. Always conduct your own research 
            or consult a professional before making decisions based on any content found on this Site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Limitation of Liability</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            To the fullest extent permitted by law, Coinity and its team shall not be held liable for:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Any direct, indirect, incidental, or consequential damages resulting from your use of (or inability to use) the Site,</li>
            <li>Any inaccuracies or errors in the content,</li>
            <li>Any interruptions, delays, or security breaches.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            Your use of the Site is entirely at your own risk.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Disclaimer of Warranties</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Site and its content are provided on an "as is" and "as available" basis. 
            We make no warranties, express or implied, regarding the accuracy, completeness, 
            or reliability of the Site.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Changes to These Terms</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We may update these Terms at any time without prior notice. The latest version will 
            always be posted on this page, with the "Last Updated" date revised accordingly. 
            By continuing to use the Site, you accept any changes made.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Termination</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We reserve the right to suspend or terminate access to the Site at our discretion, 
            without notice, if we believe a user has violated these Terms or applicable laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Governing Law</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            These Terms shall be governed by and construed in accordance with the laws of England 
            and Wales, without regard to its conflict of law principles. Any disputes arising from 
            these Terms shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">14. Contact Us</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            If you have any questions or concerns about these Terms, please contact us at:{' '}
            <a href="mailto:contact@coinity.co" className="text-purple-600 hover:text-purple-700 underline">
              contact@coinity.co
            </a>
          </p>
        </div>
      </div>

      <PartnersCarousel />
    </>
  );
};

export default TermsConditions;


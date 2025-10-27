import SEO from '../components/SEO';
import PartnersCarousel from '../components/PartnersCarousel';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO 
        title="Privacy Policy | Coinity"
        description="Read Coinity's Privacy Policy to understand how we collect, use, and protect your data when you visit our website."
        keywords="privacy policy, data protection, cookies, analytics"
        url={`${import.meta.env.VITE_BASE_URL}/privacy-policy`}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
          <span><strong>Effective Date:</strong> October 27, 2025</span>
          <span>•</span>
          <span><strong>Last Updated:</strong> October 27, 2025</span>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            At Coinity ("we," "our," or "us"), we respect your privacy and are committed to protecting 
            the personal information of our visitors. This Privacy Policy explains how we collect, use, 
            and safeguard your data when you visit our website, https://coinity.co ("the Site"). 
            By using this Site, you agree to the terms of this Privacy Policy.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We do not require users to create an account or submit personal data to browse our Site. 
            However, we may automatically collect limited information when you visit, including:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li><strong>Usage Data:</strong> such as your IP address, browser type, operating system, referring URLs, and page views.</li>
            <li><strong>Cookies and Tracking Technologies:</strong> used to improve your browsing experience and analyze traffic.</li>
            <li><strong>Analytics Data:</strong> collected through tools like Google Analytics.</li>
            <li><strong>Advertising Data:</strong> collected by third-party ad partners (e.g., Google AdSense) to serve relevant ads.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-700 leading-relaxed mb-4">We use the collected data to:</p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Operate and maintain the Site</li>
            <li>Analyze usage trends and improve content</li>
            <li>Deliver personalized advertisements</li>
            <li>Ensure the Site's security and performance</li>
            <li>Comply with legal obligations (if applicable)</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            We do not sell or rent your personal information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Cookies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Cookies are small files stored on your device to help us recognize your browser and 
            remember your preferences. We use cookies to:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Understand site traffic and user behavior</li>
            <li>Personalize ads and content</li>
            <li>Improve website performance</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            You can choose to disable cookies through your browser settings. Please note that some 
            parts of the Site may not function properly if you disable cookies.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Analytics</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We use Google Analytics and similar services to measure traffic and usage trends. 
            These services may collect your IP address, device type, and interactions with our Site 
            through cookies or other identifiers. Google Analytics data is processed according to{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
              Google's Privacy Policy
            </a>. You can opt out of Google Analytics tracking at any time via the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
              Google Analytics Opt-Out Add-on
            </a>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Advertising</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We may display ads provided by Google AdSense or other advertising networks. 
            These services may use cookies or similar technologies to serve ads based on your 
            interests or browsing behavior.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            For more information on how Google uses data in ads, visit:{' '}
            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
              https://policies.google.com/technologies/ads
            </a>
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            You can manage your ad preferences or opt out of personalized ads through:{' '}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 underline">
              https://adssettings.google.com/
            </a>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Data Retention</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We retain anonymized analytics and cookie data only for as long as necessary to fulfill 
            the purposes outlined in this Policy. We do not store or manage any personally identifiable 
            user accounts or records.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Data Sharing</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We may share limited, non-personal data with trusted service providers who help operate 
            our Site — for example:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Hosting (Vercel)</li>
            <li>Database and backend services (Supabase)</li>
            <li>Analytics and advertising platforms (Google)</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            These third parties process data on our behalf under strict data protection agreements. 
            We do not sell or trade user data with any other party.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Your Rights</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Depending on your region, you may have rights under privacy laws (such as GDPR or CCPA), 
            including the right to:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
            <li>Access your data</li>
            <li>Request deletion of your data</li>
            <li>Object to certain processing activities</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            Since Coinity does not store personally identifiable data, these rights generally apply 
            only to the limited information collected through cookies and third-party tools. 
            You can exercise your rights directly through those services (e.g., Google's privacy dashboard).
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Data Security</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We use appropriate technical and organizational measures to protect your data from 
            unauthorized access, loss, or misuse. However, no online platform can guarantee absolute security.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Links to Other Websites</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Our Site may contain links to external websites. We are not responsible for the privacy 
            practices or content of those websites. Please review their privacy policies before 
            providing any information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Children's Privacy</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Our Site is not directed to children under 16 years of age, and we do not knowingly 
            collect data from them. If you believe a child has provided personal data to us, 
            please contact us so we can delete it.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Changes to This Privacy Policy</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We may update this Privacy Policy from time to time. Any changes will be posted on 
            this page with the updated date. Your continued use of the Site after such updates 
            constitutes acceptance of the revised Policy.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Contact Us</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            If you have any questions or concerns about this Privacy Policy, please contact us at:{' '}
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

export default PrivacyPolicy;


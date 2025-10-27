import { Target, Users, Zap, Globe } from 'lucide-react';
import PartnersCarousel from '../components/PartnersCarousel';
import Newsletter from '../components/Newsletter';
import SEO from '../components/SEO';

const About = () => {

  return (
    <>
      <SEO 
        title="About Us | Coinity"
        description="Learn about Coinity - your trusted source for crypto, Web3, and blockchain news. Our mission is to provide accurate, timely insights on cryptocurrency and technology."
        keywords="about Coinity, crypto news site, blockchain journalism, Web3 media"
        url={`${import.meta.env.VITE_BASE_URL}/about`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <img src="/logo.png" alt="Coinity" className="h-16 w-auto mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Coinity</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Your trusted source for cryptocurrency, blockchain, and Web3 news and analysis
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-16">
          <p className="text-gray-700 leading-relaxed mb-6">
          Founded in 2025 under the leadership of NonSync Agency, Coinity is a premier
          global blockchain media platform with strategic headquarters in Turkey and South
          Korea.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
          We are dedicated to helping Web3 projects and the worldwide audience discover
          the true value of the industry through high quality content, authoritative insights,
          and diversified promotional services.
          Leveraging our expert strategy and extensive influencer network, our core mission
          is to rapidly globalize the blockchain narrative and secure our clients' position as
          trusted industry leaders.
          </p>

          
        </div>

        

        <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">What We Cover</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            Coinity delivers comprehensive coverage across four key verticals in the blockchain ecosystem. 
            Our editorial team brings you breaking news, technical insights, and market analysis to keep you informed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Crypto</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Breaking news on Bitcoin, Ethereum, and major altcoins. Market analysis, price movements, 
                regulatory updates, and institutional adoption. Coverage of exchanges, wallets, and the 
                evolving cryptocurrency landscape.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Finance</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                DeFi protocols, yield farming strategies, lending and borrowing platforms, liquidity pools, 
                and decentralized exchanges. Financial innovation, tokenomics, staking opportunities, and 
                emerging DeFi trends in the Web3 economy.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">GameFi</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Play-to-earn gaming, blockchain game launches, NFT gaming ecosystems, metaverse developments, 
                virtual real estate, in-game economies, gaming guilds, and the intersection of gaming with 
                decentralized finance and digital ownership.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-purple-100 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Tech</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Blockchain infrastructure, smart contract developments, Web3 technologies, layer-2 scaling solutions, 
                consensus mechanisms, cross-chain bridges, AI integration with blockchain, developer tools, 
                and technical innovations shaping the decentralized internet.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Newsletter />
      </div>

      <PartnersCarousel />
      </div>
    </>
  );
};

export default About;

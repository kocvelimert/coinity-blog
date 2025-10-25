import { Target, Users, Zap, Globe } from 'lucide-react';
import PartnersCarousel from '../components/PartnersCarousel';
import SEO from '../components/SEO';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide accurate, timely, and insightful coverage of the rapidly evolving cryptocurrency and Web3 landscape, empowering our readers to make informed decisions.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our team consists of experienced journalists, blockchain developers, and industry analysts who bring deep expertise and diverse perspectives to every story.'
    },
    {
      icon: Zap,
      title: 'Breaking News',
      description: 'We deliver the latest developments in crypto, DeFi, NFTs, and blockchain technology as they happen, keeping you ahead of the curve.'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'From regulatory changes to technical innovations, we cover cryptocurrency and Web3 news from around the world, providing a truly global perspective.'
    }
  ];

  return (
    <>
      <SEO 
        title="About Us | Coinity"
        description="Learn about Coinity - your trusted source for crypto, Web3, and blockchain news. Our mission is to provide accurate, timely insights on cryptocurrency and technology."
        keywords="about Coinity, crypto news site, blockchain journalism, Web3 media"
        url="https://coinity.com/about"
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
            Founded in 2024, Coinity has quickly become one of the leading sources for cryptocurrency
            and blockchain news. We're dedicated to providing comprehensive coverage of the digital
            asset ecosystem, from Bitcoin and Ethereum to emerging DeFi protocols and NFT innovations.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            In an industry that never sleeps, we work around the clock to bring you breaking news,
            in-depth analysis, and expert commentary. Our mission is to cut through the noise and
            deliver the information that matters most to crypto enthusiasts, investors, and industry
            professionals.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Whether you're a seasoned trader, a blockchain developer, or just beginning your journey
            into Web3, Coinity provides the insights and information you need to stay informed and
            make better decisions in the fast-paced world of cryptocurrency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">What We Cover</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Cryptocurrency News</h3>
              <p className="text-gray-600 leading-relaxed">
                Bitcoin, Ethereum, altcoins, and the latest developments in the digital currency space
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">DeFi & Finance</h3>
              <p className="text-gray-600 leading-relaxed">
                Decentralized finance protocols, yield farming, lending platforms, and financial innovation
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">GameFi & Metaverse</h3>
              <p className="text-gray-600 leading-relaxed">
                Play-to-earn games, NFT gaming, virtual worlds, and the future of digital entertainment
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Technology & Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Blockchain technology, smart contracts, Web3 infrastructure, and emerging tech trends
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Community</h2>
          <p className="text-gray-600 mb-8">
            Stay connected with Coinity and never miss an important update
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              Subscribe to Newsletter
            </a>
            <a
              href="#"
              className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg border-2 border-purple-600 hover:bg-purple-50 transition-colors"
            >
              Follow on Twitter
            </a>
          </div>
        </div>
      </div>

      <PartnersCarousel />
      </div>
    </>
  );
};

export default About;

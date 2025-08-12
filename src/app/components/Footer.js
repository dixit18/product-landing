import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold text-black mb-4 inline-block">
              SHOP.CO
            </Link>
            <p className="text-gray-600 mb-6 max-w-md">
              We have clothes that suits your style and which you're proud to wear. From 
              women to men.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Facebook"
              >
                <span className="text-white text-sm font-bold">f</span>
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Instagram"
              >
                <span className="text-white text-sm font-bold">ig</span>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-black mb-4">HELP</h4>
            <nav className="space-y-3">
              <Link href="/privacy" className="block text-gray-600 hover:text-black transition-colors">
                Privacy statement
              </Link>
              <Link href="/terms" className="block text-gray-600 hover:text-black transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/cookies" className="block text-gray-600 hover:text-black transition-colors">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import Link from 'next/link'
import { Search } from 'lucide-react'

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t border-gray-200">
      <div className="px-4 py-4 space-y-4">
        {/* Mobile Search */}
        <div className="pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              aria-label="Search products"
            />
          </div>
        </div>
        
        {/* Mobile Navigation Links */}
        <nav className="space-y-2">
          <Link 
            href="/shop" 
            className="block text-gray-700 hover:text-black py-2 px-2 rounded-md hover:bg-gray-50 transition-colors"
            onClick={onClose}
          >
            Shop
          </Link>
          <Link 
            href="/sale" 
            className="block text-gray-700 hover:text-black py-2 px-2 rounded-md hover:bg-gray-50 transition-colors"
            onClick={onClose}
          >
            On Sale
          </Link>
          <Link 
            href="/new-arrivals" 
            className="block text-gray-700 hover:text-black py-2 px-2 rounded-md hover:bg-gray-50 transition-colors"
            onClick={onClose}
          >
            New Arrivals
          </Link>
          <Link 
            href="/brands" 
            className="block text-gray-700 hover:text-black py-2 px-2 rounded-md hover:bg-gray-50 transition-colors"
            onClick={onClose}
          >
            Brands
          </Link>
        </nav>
      </div>
    </div>
  )
}

export default MobileMenu
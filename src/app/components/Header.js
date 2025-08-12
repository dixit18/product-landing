'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react'
import SearchBar from './SearchBar'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <>
      <header className="bg-white shadow-sm relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-black hover:opacity-80 transition-opacity">
                SHOP.CO
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8" role="navigation">
              <div className="relative group">
                <button className="text-gray-700 hover:text-black flex items-center py-2 transition-colors">
                  Shop
                  <ChevronDown className="w-4 h-4 ml-1" />
                </button>
              </div>
              <Link href="/sale" className="text-gray-700 hover:text-black py-2 transition-colors">
                On Sale
              </Link>
              <Link href="/new-arrivals" className="text-gray-700 hover:text-black py-2 transition-colors">
                New Arrivals
              </Link>
              <Link href="/brands" className="text-gray-700 hover:text-black py-2 transition-colors">
                Brands
              </Link>
            </nav>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <SearchBar />
              </div>
              <button 
                className="p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="w-6 h-6" />
              </button>
              <button 
                className="p-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
                aria-label="User account"
              >
                <User className="w-6 h-6" />
              </button>
              
              {/* Mobile Menu Button - Now on the right */}
              <button 
                className="md:hidden p-2 hover:bg-gray-100 rounded-md transition-colors"
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full bg-[rgb(205,205,205)] shadow-xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-end p-4">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 flex" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 py-4 color-black-700">
            <nav className="space-y-1 px-4">
              <Link 
                href="/shop" 
                className="block py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md px-3 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link 
                href="/sale" 
                className="block py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md px-3 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                On Sale
              </Link>
              <Link 
                href="/new-arrivals" 
                className="block py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md px-3 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                New Arrivals
              </Link>
              <Link 
                href="/brands" 
                className="block py-3 text-gray-700 hover:text-black hover:bg-gray-50 rounded-md px-3 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Brands
              </Link>
            </nav>

            {/* Mobile Search
            <div className="px-4 mt-6 sm:hidden">
              <SearchBar />
            </div> */}
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
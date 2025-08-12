import ProductCard from '../components/ProductCard'
import { productsData } from '../data/products'

const TopSelling = () => {
  return (
    <section className="py-16" id="top-selling">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
          TOP SELLING
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.map((product) => (
            <ProductCard key={`top-${product.id}`} product={product} type="shirt" />
          ))}
        </div>
        <div className="text-center mt-8">
          <button className="btn-secondary">
            View All
          </button>
        </div>
      </div>
    </section>
  )
}

export default TopSelling
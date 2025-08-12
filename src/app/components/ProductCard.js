import { Star } from 'lucide-react'

const ProductCard = ({ product, type = 'tshirt' }) => {
  const StarRating = ({ rating, reviews }) => (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      ))}
      <span className="text-sm text-gray-600 ml-1">{rating}/{reviews}</span>
    </div>
  )

  return (
    <article className="bg-gray-100 rounded-lg p-4 group hover:shadow-md transition-shadow duration-200">
      <div className="aspect-square bg-gray-200 rounded-lg mb-4 overflow-hidden">
        {type === 'tshirt' ? (
          <img
            src='/newArrivals.png'
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
           <img
            src='/topSellingshirt.png'
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        )}
      </div>
      <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>
      <StarRating rating={product.rating} reviews={product.reviews} />
      <p className="text-xl font-bold text-gray-900 mt-2">₹ {product.price}</p>
    </article>
  )
}

export default ProductCard
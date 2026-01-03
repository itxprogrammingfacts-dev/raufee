export default function ProductCard({ product }) {
  return (
    <div className="border rounded-xl p-4 text-center hover:shadow-lg transition hover:scale-105">

      {/* Image */}
      <img
        src={product.image}
        alt={product.title}
        className="h-28 mx-auto object-contain"
      />

      {/* Title */}
      <h3 className="text-sm mt-3 line-clamp-2">
        {product.title}
      </h3>

      {/* Price */}
      <p className="font-semibold mt-1">${product.price}</p>

      {/* Discount */}
      <span className="inline-block mt-2 text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
        -25%
      </span>
    </div>
  );
}

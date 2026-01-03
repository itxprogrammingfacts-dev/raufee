import ProductCard from "./ProductCard";

export default function DealsSection({ products }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6 bg-white rounded-xl">
      
      <div className="flex justify-col items-center mb-5">
        <div>
          <h2 className="text-xl font-semibold">Deals and offers</h2>
          <p className="text-sm text-gray-500">Hygiene equipments</p>
          </div>
       
      <div className="flex justify-center">
        <div className="flex gap-2">  
          {["Days", "Hour", "Min", "Sec"].map((item) => (
            <div
              key={item}
              className="bg-gray-800 text-white px-3 py-2 rounded text-center"
            >
              <p className="font-bold text-sm">04</p>
              <span className="text-xs">{item}</span>
            </div>
          ))}
        </div>
      </div> 
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {products.slice(0, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
}

import { supabaseServer } from "@/lib/supabase/server";
import ProductCard from "@/components/store/ProductCard";
import StoreHeader from "@/components/store/StoreHeader";

export const dynamic = "force-dynamic";

export default async function StorePage() {
  const { data: products, error } = await supabaseServer
    .from("products")
    .select("id, name, price, stock")
    .order("created_at", { ascending: true });

  return (
    <div className="min-h-screen bg-gray-50">
      <StoreHeader />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shop Our Collection</h1>
          <p className="text-gray-500 mt-1">
            Handpicked essentials, delivered to your door.
          </p>
        </div>

        {error && (
          <p className="text-red-500">Couldn&apos;t load products: {error.message}</p>
        )}

        {!error && (!products || products.length === 0) && (
          <p className="text-gray-500">No products available right now.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
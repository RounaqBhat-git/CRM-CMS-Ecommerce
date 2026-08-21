import { getCollection } from '@/lib/db';
import AdminLayout from '@/components/AdminLayout';
import Link from 'next/link';

export default function AdminProductsPage() {
  const products = getCollection('products');

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <Link
            href="/admin/products/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            + New Product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
            <p className="text-gray-400 text-sm">No products yet.</p>
            <Link href="/admin/products/new" className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
              Add your first product
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-left text-gray-500">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                    <td className="px-4 py-3 text-gray-500 font-mono text-xs">{p.slug}</td>
                    <td className="px-4 py-3 text-gray-700">${p.price.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      {p.stock == null ? (
                        <span className="text-gray-400">—</span>
                      ) : p.stock <= 0 ? (
                        <span className="text-red-500 font-medium">Out</span>
                      ) : p.stock <= 5 ? (
                        <span className="text-orange-500 font-medium">{p.stock} low</span>
                      ) : (
                        <span className="text-green-600">{p.stock}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="text-blue-600 hover:underline text-sm font-medium"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

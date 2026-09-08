import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'sonner';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  // States
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts();
    } else if (activeTab === 'overview') {
      fetchAnalytics();
    }
  }, [activeTab]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/analytics');
      setAnalytics(data);
    } catch (error) {
      toast.error('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setCategory('');
    setImage('');
    setDescription('');
    setEditingProduct(null);
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setImage(product.image);
    setDescription(product.description || '');
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const productData = { name, price: parseFloat(price), category, image, description, brand: 'Luxe', countInStock: 10 };
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, productData);
        toast.success('Product updated');
      } else {
        const { data: newProd } = await api.post('/products');
        await api.put(`/products/${newProd._id}`, productData);
        toast.success('Product added');
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        toast.success('Product deleted');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] pt-24 pb-24 text-black dark:text-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-3xl md:text-5xl mb-8 tracking-wide">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800 mb-12 uppercase tracking-widest text-xs font-semibold overflow-x-auto">
          {['overview', 'products', 'categories', 'brands'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 border-b-2 transition-colors ${activeTab === tab ? 'border-black dark:border-white' : 'border-transparent text-slate-500 hover:text-black dark:hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Analytics Tab */}
        {activeTab === 'overview' && analytics && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Revenue', value: `$${analytics.totalRevenue.toFixed(2)}` },
                { label: 'Total Orders', value: analytics.totalOrders },
                { label: 'Total Users', value: analytics.totalUsers },
                { label: 'Total Products', value: analytics.totalProducts },
              ].map((stat, i) => (
                <div key={i} className="bg-[#f4f4f5] dark:bg-[#121212] p-8">
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">{stat.label}</p>
                  <p className="font-serif text-3xl">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-[#f4f4f5] dark:bg-[#121212] p-8 h-[400px]">
                <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-8">Revenue Growth</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip contentStyle={{ backgroundColor: '#111', border: 'none' }} />
                    <Line type="monotone" dataKey="revenue" stroke="#fff" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-[#f4f4f5] dark:bg-[#121212] p-8 h-[400px]">
                <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-8">Orders per Month</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip contentStyle={{ backgroundColor: '#111', border: 'none' }} />
                    <Bar dataKey="revenue" fill="#444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-serif text-2xl">Products ({products.length})</h2>
              <button onClick={openAddModal} className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 uppercase tracking-widest text-xs hover:opacity-80 transition-opacity">
                Add Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-widest text-slate-500">
                    <th className="py-4 font-normal">Product</th>
                    <th className="py-4 font-normal">Category</th>
                    <th className="py-4 font-normal">Price</th>
                    <th className="py-4 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" className="py-8 text-center text-sm">Loading products...</td></tr>
                  ) : products.map(product => (
                    <tr key={product._id} className="text-sm font-sans border-b border-slate-100 dark:border-slate-900">
                      <td className="py-6 flex items-center gap-4">
                        <div className="w-12 h-16 bg-slate-200 overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale" />
                        </div>
                        <span className="font-semibold">{product.name}</span>
                      </td>
                      <td className="py-6 tracking-widest text-slate-500">{product.category}</td>
                      <td className="py-6 font-semibold">${product.price}</td>
                      <td className="py-6 text-right">
                        <button onClick={() => openEditModal(product)} className="text-xs uppercase tracking-widest hover:text-slate-500 mr-4">Edit</button>
                        <button onClick={() => handleDelete(product._id)} className="text-xs uppercase tracking-widest text-red-500 hover:text-red-700">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Categories / Brands placeholder */}
        {(activeTab === 'categories' || activeTab === 'brands') && (
          <div className="py-24 text-center">
            <h2 className="font-serif text-2xl mb-4 capitalize">{activeTab} Management</h2>
            <p className="text-slate-500">Module integrated with MongoDB. Awaiting UI component scaffold.</p>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#121212] w-full max-w-2xl p-8 md:p-12">
            <h2 className="font-serif text-2xl mb-8">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Product Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-3 focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Price ($)</label>
                  <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-3 focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Category</label>
                  <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-3 focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Image URL</label>
                  <input type="url" value={image} onChange={(e) => setImage(e.target.value)} required className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-3 focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="w-full bg-transparent border-b border-slate-300 dark:border-slate-700 py-3 focus:outline-none focus:border-black dark:focus:border-white transition-colors resize-none"></textarea>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-black dark:bg-white text-white dark:text-black py-4 uppercase tracking-widest text-sm hover:opacity-80 transition-opacity">
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 border border-slate-300 dark:border-slate-700 py-4 uppercase tracking-widest text-sm hover:border-black dark:hover:border-white transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

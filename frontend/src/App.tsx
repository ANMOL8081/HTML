import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Package, ShoppingCart, DollarSign, TrendingUp, Search } from 'lucide-react';

export default function SweetShopManagement() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([
    { id: 1, name: 'Gulab Jamun', category: 'Indian Sweets', price: 250, stock: 50, unit: 'kg' },
    { id: 2, name: 'Chocolate Truffle', category: 'Chocolates', price: 800, stock: 20, unit: 'kg' },
    { id: 3, name: 'Kaju Katli', category: 'Indian Sweets', price: 600, stock: 30, unit: 'kg' },
    { id: 4, name: 'Rasgulla', category: 'Indian Sweets', price: 200, stock: 45, unit: 'kg' },
  ]);
  
  const [orders, setOrders] = useState([
    { id: 1, customer: 'Rajesh Kumar', items: 'Gulab Jamun (2kg)', total: 500, status: 'Completed', date: '2024-12-14' },
    { id: 2, customer: 'Priya Sharma', items: 'Kaju Katli (1kg)', total: 600, status: 'Pending', date: '2024-12-14' },
    { id: 3, customer: 'Amit Patel', items: 'Chocolate Truffle (0.5kg)', total: 400, status: 'Processing', date: '2024-12-13' },
  ]);

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddOrder, setShowAddOrder] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', stock: '', unit: 'kg' });
  const [newOrder, setNewOrder] = useState({ customer: '', items: '', total: '' });

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      setProducts([...products, { 
        id: products.length + 1, 
        ...newProduct, 
        price: parseFloat(newProduct.price),
        stock: parseFloat(newProduct.stock)
      }]);
      setNewProduct({ name: '', category: '', price: '', stock: '', unit: 'kg' });
      setShowAddProduct(false);
    }
  };

  const handleAddOrder = () => {
    if (newOrder.customer && newOrder.items && newOrder.total) {
      setOrders([...orders, { 
        id: orders.length + 1, 
        ...newOrder, 
        total: parseFloat(newOrder.total),
        status: 'Pending',
        date: new Date().toISOString().split('T')[0]
      }]);
      setNewOrder({ customer: '', items: '', total: '' });
      setShowAddOrder(false);
    }
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleDeleteOrder = (id) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const lowStockItems = products.filter(p => p.stock < 25).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-orange-600">
                Sweet Shop Management
              </h1>
              <p className="text-gray-600 mt-2">Manage your sweet shop inventory and orders</p>
            </div>
            <div className="text-5xl">🍬</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-6">
          <div className="flex gap-2">
            {['dashboard', 'products', 'orders'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <DollarSign className="w-10 h-10" />
                  <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Revenue</span>
                </div>
                <h3 className="text-3xl font-bold">₹{totalRevenue}</h3>
                <p className="text-blue-100 mt-2">Total Sales</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Package className="w-10 h-10" />
                  <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Inventory</span>
                </div>
                <h3 className="text-3xl font-bold">{totalProducts}</h3>
                <p className="text-green-100 mt-2">Total Products</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <ShoppingCart className="w-10 h-10" />
                  <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Orders</span>
                </div>
                <h3 className="text-3xl font-bold">{totalOrders}</h3>
                <p className="text-purple-100 mt-2">Total Orders</p>
              </div>

              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="w-10 h-10" />
                  <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Alert</span>
                </div>
                <h3 className="text-3xl font-bold">{lowStockItems}</h3>
                <p className="text-red-100 mt-2">Low Stock Items</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Orders</h2>
                <div className="space-y-3">
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl">
                      <div>
                        <p className="font-semibold text-gray-800">{order.customer}</p>
                        <p className="text-sm text-gray-600">{order.items}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">₹{order.total}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                          order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Low Stock Alert</h2>
                <div className="space-y-3">
                  {products.filter(p => p.stock < 25).map(product => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
                      <div>
                        <p className="font-semibold text-gray-800">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">{product.stock} {product.unit}</p>
                        <p className="text-xs text-gray-500">Restock needed</p>
                      </div>
                    </div>
                  ))}
                  {products.filter(p => p.stock < 25).length === 0 && (
                    <p className="text-center text-gray-500 py-8">All products are well stocked! 🎉</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products View */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Products Inventory</h2>
                <button
                  onClick={() => setShowAddProduct(!showAddProduct)}
                  className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Product
                </button>
              </div>

              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                  />
                </div>
              </div>

              {showAddProduct && (
                <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-6 rounded-xl mb-6 border-2 border-pink-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Add New Product</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Product Name"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Price (₹)"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Stock Quantity"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <select
                      value={newProduct.unit}
                      onChange={(e) => setNewProduct({...newProduct, unit: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    >
                      <option value="kg">Kilogram (kg)</option>
                      <option value="g">Gram (g)</option>
                      <option value="pcs">Pieces (pcs)</option>
                      <option value="box">Box</option>
                    </select>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleAddProduct}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      Save Product
                    </button>
                    <button
                      onClick={() => setShowAddProduct(false)}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-pink-100 to-orange-100">
                      <th className="text-left p-4 font-bold text-gray-700">Product Name</th>
                      <th className="text-left p-4 font-bold text-gray-700">Category</th>
                      <th className="text-left p-4 font-bold text-gray-700">Price</th>
                      <th className="text-left p-4 font-bold text-gray-700">Stock</th>
                      <th className="text-left p-4 font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(product => (
                      <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-semibold text-gray-800">{product.name}</td>
                        <td className="p-4 text-gray-600">{product.category}</td>
                        <td className="p-4 font-semibold text-green-600">₹{product.price}/{product.unit}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            product.stock < 25 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {product.stock} {product.unit}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders View */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Orders Management</h2>
                <button
                  onClick={() => setShowAddOrder(!showAddOrder)}
                  className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Order
                </button>
              </div>

              {showAddOrder && (
                <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-6 rounded-xl mb-6 border-2 border-pink-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Add New Order</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Customer Name"
                      value={newOrder.customer}
                      onChange={(e) => setNewOrder({...newOrder, customer: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Items (e.g., Gulab Jamun 2kg)"
                      value={newOrder.items}
                      onChange={(e) => setNewOrder({...newOrder, items: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Total Amount (₹)"
                      value={newOrder.total}
                      onChange={(e) => setNewOrder({...newOrder, total: e.target.value})}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleAddOrder}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      Save Order
                    </button>
                    <button
                      onClick={() => setShowAddOrder(false)}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-pink-100 to-orange-100">
                      <th className="text-left p-4 font-bold text-gray-700">Order ID</th>
                      <th className="text-left p-4 font-bold text-gray-700">Customer</th>
                      <th className="text-left p-4 font-bold text-gray-700">Items</th>
                      <th className="text-left p-4 font-bold text-gray-700">Total</th>
                      <th className="text-left p-4 font-bold text-gray-700">Date</th>
                      <th className="text-left p-4 font-bold text-gray-700">Status</th>
                      <th className="text-left p-4 font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-semibold text-gray-800">#{order.id}</td>
                        <td className="p-4 font-semibold text-gray-800">{order.customer}</td>
                        <td className="p-4 text-gray-600">{order.items}</td>
                        <td className="p-4 font-semibold text-green-600">₹{order.total}</td>
                        <td className="p-4 text-gray-600">{order.date}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteOrder(order.id)}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
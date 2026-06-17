import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [form, setForm] = useState({
    name: "", sku: "", category: "", purchasePrice: "", sellingPrice: "", stock: ""
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      if (Array.isArray(res?.data)) {
        setProducts(res.data);
      } else if (Array.isArray(res?.data?.data)) {
        setProducts(res.data.data);
      } else if (Array.isArray(res?.data?.products)) {
        setProducts(res.data.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Failed syncing backend product inventory metrics:", error);
      setProducts([]); 
    }
  };

  // Derived state for filtering and search
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const saveProduct = async (e) => {
    if (e) e.preventDefault();
    try {
      if (!form.name || !form.sku || !form.category || !form.purchasePrice || !form.sellingPrice || !form.stock) {
        return alert("Please fill all fields");
      }

      const payload = {
        ...form,
        purchasePrice: Number(form.purchasePrice),
        sellingPrice: Number(form.sellingPrice),
        stock: Number(form.stock)
      };

      if (editId) {
        await API.put(`/products/${editId}`, payload);
        alert("Product Updated Successfully");
      } else {
        await API.post("/products", payload);
        alert("Product Added Successfully");
      }

      setForm({ name: "", sku: "", category: "", purchasePrice: "", sellingPrice: "", stock: "" });
      setEditId(null);
      loadProducts();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const editProduct = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      purchasePrice: product.purchasePrice,
      sellingPrice: product.sellingPrice,
      stock: product.stock
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      alert("Product Deleted");
      loadProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <div className="p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory Management</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time valuation logs, localized stock levels, and procurement prices.</p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <input
            type="text"
            placeholder="Search by name or SKU..."
            className="flex-1 border border-slate-200 bg-slate-50/50 px-4 py-2 rounded-xl text-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="border border-slate-200 bg-slate-50/50 px-4 py-2 rounded-xl text-sm"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Form UI */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
            {editId ? "⚙️ Update Product Details" : "✨ Add New Product Asset"}
          </h2>
          <form onSubmit={saveProduct} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.keys(form).map((key) => (
                <div key={key}>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5 tracking-wider">
                    {key.replace(/([A-Z])/g, " $1")}
                  </label>
                  <input
                    type={key.includes("Price") || key === "stock" ? "number" : "text"}
                    step="any"
                    className="w-full border border-slate-200 bg-slate-50/50 px-4 py-2.5 rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                    placeholder={`Enter ${key.toLowerCase()}`}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-2">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-md">
                {editId ? "Update Product Changes" : "Save Product Asset"}
              </button>
            </div>
          </form>
        </div>

        {/* Table Records */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-900 text-slate-200">
              <tr>
                {["Name", "SKU", "Category", "Purchase Price", "Selling Price", "Stock Level", "Status", "Actions"].map((h) => (
                  <th key={h} className="p-4 font-semibold text-xs uppercase text-slate-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-12 text-center text-slate-400 font-medium italic">No items found.</td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/80 transition">
                    <td className="p-4 font-bold text-slate-900">{p.name}</td>
                    <td className="p-4 font-mono text-xs text-slate-500">{p.sku}</td>
                    <td className="p-4 text-slate-600">{p.category}</td>
                    <td className="p-4 font-mono font-medium">AED {Number(p.purchasePrice || 0).toFixed(2)}</td>
                    <td className="p-4 font-mono font-bold">AED {Number(p.sellingPrice || 0).toFixed(2)}</td>
                    <td className="p-4 font-mono font-bold">{p.stock || 0}</td>
                    <td className="p-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${ (p.stock || 0) <= 5 ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                        {(p.stock || 0) <= 5 ? "Low Stock" : "Available"}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => editProduct(p)} className="text-blue-600 font-bold hover:underline">Edit</button>
                      <button onClick={() => deleteProduct(p._id)} className="text-rose-600 font-bold hover:underline">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
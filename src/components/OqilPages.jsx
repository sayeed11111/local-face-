import { useState } from "react";

function OqilPages() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAdd, setShowAdd] = useState(false);

  const [editId, setEditId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatus, setOrderStatus] = useState("All");
  const [settings, setSettings] = useState({ admin: "Administrator", lowStock: 15 });

  // Qo'lda buyurtma qo'shish uchun state'lar
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [newOrderForm, setNewOrderForm] = useState({
    customer: "",
    productId: "",
    qty: 1,
  });

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Golden Oud",
      category: "Luxury",
      price: 120,
      stock: 25,
      sold: 38,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=200",
    },
    {
      id: 2,
      name: "Royal Amber",
      category: "Premium",
      price: 95,
      stock: 18,
      sold: 51,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200",
    },
    {
      id: 3,
      name: "Black Edition",
      category: "Classic",
      price: 150,
      stock: 12,
      sold: 24,
      image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=200",
    },
    {
      id: 4,
      name: "Golden Angel",
      category: "Luxury",
      price: 180,
      stock: 30,
      sold: 46,
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=200",
    },
  ]);

  const [orders, setOrders] = useState([
    { id: "#ORD-001", customer: "Ali Valiyev", product: "Golden Oud", qty: 1, price: "$120", status: "Completed" },
    { id: "#ORD-002", customer: "Sardor Karimov", product: "Royal Amber", qty: 1, price: "$95", status: "Pending" },
    { id: "#ORD-003", customer: "Madina Aliyeva", product: "Black Edition", qty: 1, price: "$150", status: "Processing" },
    { id: "#ORD-004", customer: "Azizbek Umarov", product: "Golden Angel", qty: 1, price: "$180", status: "Completed" },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Luxury",
    price: "",
    stock: "",
    image: "",
  });

  const menu = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Products", icon: "◇" },
    { name: "Orders", icon: "▤" },
    { name: "Customers", icon: "♙" },
    { name: "Analytics", icon: "▥" },
    { name: "Settings", icon: "⚙" },
  ];

  const categories = ["All", "Luxury", "Premium", "Classic"];

  const emptyProduct = { name: "", category: "Luxury", price: "", stock: "", image: "" };

  function closeForm() {
    setNewProduct(emptyProduct);
    setEditId(null);
    setShowAdd(false);
  }

  function saveProduct(e) {
    e.preventDefault();
    const data = {
      ...newProduct,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      image: newProduct.image || "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=200",
    };
    if (editId) {
      const oldName = products.find((p) => p.id === editId)?.name;
      setProducts((list) => list.map((p) => (p.id === editId ? data : p)));
      setOrders((list) => list.map((o) => (o.product === oldName ? { ...o, product: data.name } : o)));
    } else {
      setProducts((list) => [...list, { ...data, id: Date.now(), sold: 0 }]);
    }
    closeForm();
  }

  function editProduct(product) {
    setNewProduct(product);
    setEditId(product.id);
    setShowAdd(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteProduct(id) {
    setProducts((currentProducts) =>
      currentProducts.filter((item) => item.id !== id)
    );
  }

  function getNextOrderId() {
    const maxNum = Math.max(
      0,
      ...orders.map((o) => {
        const n = Number(String(o.id).replace(/^#ORD-/, ""));
        return Number.isNaN(n) ? 0 : n;
      })
    );
    return `#ORD-${String(maxNum + 1).padStart(3, "0")}`;
  }

  function openNewOrderForm() {
    const firstAvailable = products.find((p) => p.stock > 0);
    setOrderError("");
    setNewOrderForm({
      customer: "",
      productId: firstAvailable ? String(firstAvailable.id) : "",
      qty: 1,
    });
    setShowNewOrder((prev) => !prev);
  }

  function handleCreateManualOrder(e) {
    e.preventDefault();
    setOrderError("");

    const customerName = newOrderForm.customer.trim();
    const qty = Number(newOrderForm.qty);
    const selectedProduct = products.find((p) => String(p.id) === String(newOrderForm.productId));

    if (!customerName) {
      setOrderError("Mijoz ismini kiriting.");
      return;
    }
    if (!selectedProduct) {
      setOrderError("Mahsulotni tanlang.");
      return;
    }
    if (!qty || qty < 1) {
      setOrderError("Miqdor kamida 1 bo‘lishi kerak.");
      return;
    }
    if (selectedProduct.stock < qty) {
      setOrderError(`Zaxirada faqat ${selectedProduct.stock} dona bor.`);
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((item) =>
        item.id === selectedProduct.id
          ? {
              ...item,
              stock: item.stock - qty,
              sold: (item.sold || 0) + qty,
            }
          : item
      )
    );

    const newOrder = {
      id: getNextOrderId(),
      customer: customerName,
      product: selectedProduct.name,
      qty,
      price: `$${selectedProduct.price * qty}`,
      status: "Pending",
    };

    setOrders((currentOrders) => [newOrder, ...currentOrders]);
    setShowNewOrder(false);
    setNewOrderForm({ customer: "", productId: "", qty: 1 });
  }

  function createRandomOrder() {
    const availableProducts = products.filter((p) => p.stock > 0);
    if (availableProducts.length === 0) return;

    const randomProduct =
      availableProducts[Math.floor(Math.random() * availableProducts.length)];
    const qty = Math.min(
      randomProduct.stock,
      Math.floor(Math.random() * 2) + 1
    );
    const customers = [
      "Jasur Toshmatov",
      "Nilufar Rasulova",
      "Bekzod Nazarov",
      "Malika Sobirova",
    ];
    const randomCustomer =
      customers[Math.floor(Math.random() * customers.length)];

    setProducts((currentProducts) =>
      currentProducts.map((item) =>
        item.id === randomProduct.id
          ? {
              ...item,
              stock: item.stock - qty,
              sold: (item.sold || 0) + qty,
            }
          : item
      )
    );

    const newOrder = {
      id: getNextOrderId(),
      customer: randomCustomer,
      product: randomProduct.name,
      qty,
      price: `$${randomProduct.price * qty}`,
      status: "Pending",
    };

    setOrders((currentOrders) => [newOrder, ...currentOrders]);
  }

  function updateOrderStatus(orderId, newStatus) {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;
    const wasCancelled = target.status === "Cancelled";
    const willCancel = newStatus === "Cancelled";
    if (wasCancelled !== willCancel) {
      const product = products.find((p) => p.name === target.product);
      if (wasCancelled && product && product.stock < target.qty) return;
      const change = willCancel ? target.qty : -target.qty;
      setProducts((list) =>
        list.map((p) =>
          p.name === target.product
            ? { ...p, stock: p.stock + change, sold: p.sold - change }
            : p
        )
      );
    }
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  }

  const bestSellingProducts = [...products].sort(
    (a, b) => (b.sold || 0) - (a.sold || 0)
  );

  const money = (order) => Number(order.price.replace(/[^0-9.]/g, ""));

  const customers = Object.values(
    orders.reduce((map, o) => {
      const c = map[o.customer] || { name: o.customer, count: 0, spent: 0 };
      c.count += 1;
      if (o.status !== "Cancelled") c.spent += money(o);
      map[o.customer] = c;
      return map;
    }, {})
  ).sort((a, b) => b.spent - a.spent);

  const shownOrders = orders.filter(
    (o) =>
      (orderStatus === "All" || o.status === orderStatus) &&
      `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const lowStock = products.filter((p) => p.stock <= settings.lowStock);

  const totalRevenue = orders.reduce((sum, order) => {
    if (order.status !== "Completed") return sum;
    const numericPrice = Number(String(order.price).replace(/[^0-9.]/g, ""));
    return sum + (Number.isNaN(numericPrice) ? 0 : numericPrice);
  }, 0);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0b0a09] flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-[#151310] border border-[#a87935]/30 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif text-[#d9a451] tracking-widest">
              LUXE SCENT
            </h1>
            <p className="text-gray-500 text-xs tracking-[4px] mt-2">
              ADMINISTRATION
            </p>
          </div>

          <h2 className="text-white text-2xl text-center mb-2">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          <p className="text-gray-500 text-sm text-center mb-7">
            {isLogin
              ? "Sign in to your admin account"
              : "Register your new account"}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsLoggedIn(true);
            }}
            className="space-y-5"
          >
            {!isLogin && (
              <div>
                <label className="text-gray-400 text-sm">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full mt-2 p-3 rounded-lg bg-[#211e19] border border-[#383027] text-white outline-none focus:border-[#d9a451]"
                />
              </div>
            )}

            <div>
              <label className="text-gray-400 text-sm">Email Address</label>
              <input
                required
                type="email"
                placeholder="example@gmail.com"
                className="w-full mt-2 p-3 rounded-lg bg-[#211e19] border border-[#383027] text-white outline-none focus:border-[#d9a451]"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm">Password</label>
              <input
                required
                type="password"
                placeholder="Enter password"
                className="w-full mt-2 p-3 rounded-lg bg-[#211e19] border border-[#383027] text-white outline-none focus:border-[#d9a451]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#b47a31] hover:bg-[#d49b4c] text-black font-semibold rounded-lg transition"
            >
              {isLogin ? "SIGN IN" : "REGISTER"}
            </button>
          </form>

          <p className="text-gray-500 text-sm text-center mt-6">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-[#d9a451] ml-2 hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>

          <p className="text-gray-700 text-xs text-center mt-8">
            © 2026 LUXE SCENT. All Rights Reserved.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0a09] text-white flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#12110f] border-r border-[#30271c] p-5 hidden md:flex flex-col">
        <h1 className="text-2xl text-[#d9a451] font-serif tracking-widest mb-2">
          LUXE SCENT
        </h1>

        <p className="text-gray-600 text-[10px] tracking-[3px] mb-12">
          ADMIN PANEL
        </p>

        <p className="text-gray-600 text-xs mb-4">MENU</p>

        <div className="space-y-2">
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`w-full flex items-center gap-4 p-3 rounded-lg text-left transition ${
                active === item.name
                  ? "bg-[#a87935] text-black"
                  : "text-gray-400 hover:bg-[#211e19]"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-auto border-t border-[#30271c] pt-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-[#a87935] flex items-center justify-center text-black font-bold">
              O
            </div>

            <div>
              <p className="text-sm">{settings.admin}</p>
              <p className="text-xs text-gray-500">Admin Account</p>
            </div>
          </div>

          <button
            onClick={() => setIsLoggedIn(false)}
            className="text-red-400 hover:text-red-300 text-sm"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-5 md:p-8 overflow-hidden">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-serif text-[#d9a451]">{active}</h2>
            <p className="text-gray-500 text-sm mt-1">
              Welcome to Luxe Scent administration
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={createRandomOrder}
              className="bg-[#b47a31] hover:bg-[#d49b4c] text-black text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              + Random Order
            </button>
            <span className="text-gray-400 text-sm">Admin</span>
            <div className="w-10 h-10 rounded-full bg-[#a87935] flex items-center justify-center text-black font-bold">
              O
            </div>
          </div>
        </header>

        <nav
          aria-label="Main navigation"
          className="md:hidden flex gap-2 overflow-x-auto pb-5 mb-6 border-b border-[#30271c]"
        >
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                active === item.name
                  ? "bg-[#a87935] text-black"
                  : "bg-[#171511] text-gray-400 hover:text-white"
              }`}
            >
              <span aria-hidden="true" className="mr-2">
                {item.icon}
              </span>
              {item.name}
            </button>
          ))}
          <button
            onClick={() => setIsLoggedIn(false)}
            className="shrink-0 rounded-full px-4 py-2 text-sm text-red-400 bg-[#171511]"
          >
            ↪ Logout
          </button>
        </nav>

        {/* DASHBOARD */}
        {active === "Dashboard" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              {[
                ["Total Products", products.length, "◇"],
                ["Total Orders", orders.length, "▤"],
                ["Total Customers", customers.length, "♙"],
                ["Total Revenue", `$${totalRevenue.toLocaleString()}`, "$"],
              ].map((item) => (
                <div
                  key={item[0]}
                  className="bg-[#171511] border border-[#30271c] rounded-xl p-6"
                >
                  <div className="flex justify-between">
                    <p className="text-gray-400 text-sm">{item[0]}</p>
                    <span className="text-[#d9a451] text-xl">{item[2]}</span>
                  </div>

                  <h3 className="text-3xl text-[#d9a451] mt-5">{item[1]}</h3>

                  <p className="text-green-500 text-xs mt-3">↑ Store overview</p>
                </div>
              ))}
            </div>

            <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl text-[#d9a451]">Recent Orders</h3>
                <button
                  onClick={() => setActive("Orders")}
                  className="text-sm text-[#d9a451]"
                >
                  View All →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                  <thead className="text-gray-500 text-sm border-b border-[#30271c]">
                    <tr>
                      <th className="py-4">Order ID</th>
                      <th>Customer</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-[#30271c] text-sm"
                      >
                        <td className="py-4 text-[#d9a451]">{order.id}</td>
                        <td>{order.customer}</td>
                        <td>
                          {order.product} {order.qty > 1 ? `(x${order.qty})` : ""}
                        </td>
                        <td>{order.price}</td>
                        <td>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value)
                            }
                            className="bg-[#211e19] border border-[#383027] text-green-400 rounded px-2 py-1 text-xs outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6">
              <h3 className="text-xl text-[#d9a451] mb-5">
                Best Selling Products
              </h3>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {bestSellingProducts.slice(0, 4).map((product) => (
                  <div key={product.id}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-36 object-cover rounded-lg"
                    />
                    <h4 className="mt-3">{product.name}</h4>
                    <div className="flex justify-between items-center mt-1 text-sm">
                      <span className="text-[#d9a451]">${product.price}</span>
                      <span className="text-gray-400">
                        Sold: {product.sold || 0}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* PRODUCTS */}
        {active === "Products" && (
          <div className="bg-[#171511] border border-[#30271c] rounded-xl p-5">
            <div className="flex flex-wrap justify-between gap-4 mb-7">
              <div>
                <h3 className="text-xl text-[#d9a451]">All Products</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Manage your perfume collection
                </p>
              </div>

              <button
                onClick={() => (showAdd ? closeForm() : setShowAdd(true))}
                className="bg-[#b47a31] text-black px-5 py-2 rounded-lg"
              >
                {showAdd ? "Cancel" : "+ Add Product"}
              </button>
            </div>

            {showAdd && (
              <form
                onSubmit={saveProduct}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 bg-[#211e19] p-5 rounded-xl"
              >
                <input
                  required
                  placeholder="Product name"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  className="bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027]"
                />

                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027]"
                >
                  <option value="Luxury">Luxury</option>
                  <option value="Premium">Premium</option>
                  <option value="Classic">Classic</option>
                </select>

                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027]"
                />

                <input
                  required
                  type="number"
                  min="0"
                  placeholder="Stock"
                  value={newProduct.stock}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, stock: e.target.value })
                  }
                  className="bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027]"
                />

                <input
                  placeholder="Image URL"
                  value={newProduct.image}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image: e.target.value })
                  }
                  className="bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027] sm:col-span-2"
                />

                <button className="bg-[#b47a31] text-black p-3 rounded-lg sm:col-span-2">
                  {editId ? "Save Changes" : "Save Product"}
                </button>
              </form>
            )}

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-[#211e19] p-3 rounded-lg outline-none border border-[#383027]"
              />

              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm transition ${
                      selectedCategory === cat
                        ? "bg-[#a87935] text-black font-medium"
                        : "bg-[#211e19] text-gray-300 border border-[#383027]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-[#211e19] rounded-xl p-4 border border-[#383027]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />

                  <h3 className="text-lg text-[#d9a451] mt-4">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm">{product.category}</p>

                  <div className="flex justify-between mt-4">
                    <span>${product.price}</span>
                    <span className="text-gray-400">
                      Stock: {product.stock} · Sold: {product.sold || 0}
                    </span>
                  </div>

                  <button
                    onClick={() => editProduct(product)}
                    className="w-full mt-4 border border-[#a87935] text-[#d9a451] py-2 rounded-lg"
                  >
                    Edit Product
                  </button>

                  <button
                    onClick={() =>
                      confirmId === product.id ? deleteProduct(product.id) : setConfirmId(product.id)
                    }
                    className="w-full mt-4 border border-red-900 text-red-400 py-2 rounded-lg hover:bg-red-950"
                  >
                    {confirmId === product.id ? "Click again to delete" : "Delete Product"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS */}
        {active === "Orders" && (
          <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <h3 className="text-xl text-[#d9a451]">All Orders</h3>

              <button
                type="button"
                onClick={openNewOrderForm}
                className="bg-[#b47a31] hover:bg-[#d49b4c] text-black text-sm font-medium px-4 py-2 rounded-lg transition"
              >
                {showNewOrder ? "Cancel" : "+ New Order"}
              </button>
            </div>

            {showNewOrder && (
              <form
                onSubmit={handleCreateManualOrder}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 bg-[#211e19] p-5 rounded-xl border border-[#383027]"
              >
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Javohir Karimov"
                    value={newOrderForm.customer}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, customer: e.target.value })
                    }
                    className="w-full bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">
                    Product
                  </label>
                  <select
                    value={newOrderForm.productId}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, productId: e.target.value })
                    }
                    className="w-full bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027] text-sm"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                        {p.name} — ${p.price} (Stock: {p.stock})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newOrderForm.qty}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, qty: e.target.value })
                    }
                    className="w-full bg-[#12110f] p-3 rounded-lg outline-none border border-[#383027] text-sm"
                  />
                </div>

                {orderError && (
                  <p className="text-red-400 text-sm sm:col-span-3">{orderError}</p>
                )}

                <div className="sm:col-span-3 flex justify-end gap-3">
                  <button
                    type="submit"
                    className="bg-[#b47a31] hover:bg-[#d49b4c] text-black font-medium px-5 py-2.5 rounded-lg text-sm transition"
                  >
                    Create Order
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input
                placeholder="Search orders..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="flex-1 bg-[#211e19] p-3 rounded-lg outline-none border border-[#383027]"
              />
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value)}
                className="bg-[#211e19] p-3 rounded-lg border border-[#383027]"
              >
                {["All", "Pending", "Processing", "Completed", "Cancelled"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">
                <thead className="text-gray-500 border-b border-[#30271c]">
                  <tr>
                    <th className="py-4">Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {shownOrders.map((order) => (
                    <tr key={order.id} className="border-b border-[#30271c]">
                      <td className="py-5 text-[#d9a451]">{order.id}</td>
                      <td>{order.customer}</td>
                      <td>
                        {order.product} {order.qty > 1 ? `(x${order.qty})` : ""}
                      </td>
                      <td>{order.price}</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value)
                          }
                          className="bg-[#211e19] border border-[#383027] text-green-400 rounded px-3 py-1.5 text-sm outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        {order.status === "Cancelled" && (
                          <button
                            onClick={() => setOrders((list) => list.filter((o) => o.id !== order.id))}
                            className="ml-3 text-red-400 text-sm"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {active === "Customers" && (
          <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6">
            <h3 className="text-xl text-[#d9a451] mb-6">Our Customers</h3>

            {customers.map((c) => (
              <div key={c.name} className="flex items-center justify-between border-b border-[#30271c] py-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#a87935] flex items-center justify-center text-black font-bold">
                    {c.name[0]}
                  </div>
                  <div>
                    <p>{c.name}</p>
                    <p className="text-gray-500 text-xs">Orders: {c.count}</p>
                  </div>
                </div>
                <span className="text-[#d9a451]">${c.spent}</span>
              </div>
            ))}
          </div>
        )}

        {/* ANALYTICS */}
        {active === "Analytics" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6">
              <h3 className="text-xl text-[#d9a451] mb-5">Sales by category</h3>
              {categories.slice(1).map((cat) => {
                const sold = products.filter((p) => p.category === cat).reduce((n, p) => n + p.sold, 0);
                const total = products.reduce((n, p) => n + p.sold, 0) || 1;
                return (
                  <div key={cat} className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>{cat}</span>
                      <span className="text-gray-400">{sold} sold</span>
                    </div>
                    <div className="h-2 bg-[#211e19] rounded">
                      <div className="h-2 bg-[#a87935] rounded" style={{ width: `${(sold / total) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#171511] border border-[#30271c] rounded-xl p-6">
              <h3 className="text-xl text-[#d9a451] mb-5">Low stock</h3>
              {lowStock.length === 0 && <p className="text-gray-500">All products are well stocked.</p>}
              {lowStock.map((p) => (
                <div key={p.id} className="flex justify-between border-b border-[#30271c] py-3">
                  <span>{p.name}</span>
                  <span className="text-red-400">{p.stock} left</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {active === "Settings" && (
          <div className="max-w-md bg-[#171511] border border-[#30271c] rounded-xl p-6 space-y-5">
            <label className="block text-gray-400 text-sm">
              Admin name
              <input
                value={settings.admin}
                onChange={(e) => setSettings({ ...settings, admin: e.target.value })}
                className="w-full mt-2 p-3 rounded-lg bg-[#211e19] border border-[#383027] text-white"
              />
            </label>
            <label className="block text-gray-400 text-sm">
              Low stock warning at
              <input
                type="number"
                min="0"
                value={settings.lowStock}
                onChange={(e) => setSettings({ ...settings, lowStock: Number(e.target.value) })}
                className="w-full mt-2 p-3 rounded-lg bg-[#211e19] border border-[#383027] text-white"
              />
            </label>
          </div>
        )}

        <footer className="text-center text-gray-600 text-xs mt-10">
          © 2026 LUXE SCENT ADMIN PANEL
        </footer>
      </main>
    </div>
  );
}

export default OqilPages;
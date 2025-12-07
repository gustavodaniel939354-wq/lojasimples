import React, { useState, useEffect } from "react";

// LojaSimples.jsx
// Single-file React component (Tailwind CSS assumed) for a small e-commerce storefront.
// Features:
// - Product grid with search & category filter
// - Cart drawer with localStorage persistence
// - Simple checkout form (simulated payment)
// - Responsive layout
// How to use:
// 1. Create a React app (Vite or CRA). Install Tailwind and configure it.
// 2. Put this file in src/components/LojaSimples.jsx and import it in App.jsx.
// 3. Tailwind CSS must be available (this uses utility classes).

export default function LojaSimples() {
  const sampleProducts = [
    { id: "p1", title: "Camiseta Praia", price: 79.9, category: "Roupas", img: "https://picsum.photos/seed/p1/400/300" },
    { id: "p2", title: "Tênis Urbano", price: 249.9, category: "Calçados", img: "https://picsum.photos/seed/p2/400/300" },
    { id: "p3", title: "Boné Tricolor", price: 49.9, category: "Acessórios", img: "https://picsum.photos/seed/p3/400/300" },
    { id: "p4", title: "Mochila Compacta", price: 159.9, category: "Acessórios", img: "https://picsum.photos/seed/p4/400/300" },
    { id: "p5", title: "Vestido Verão", price: 129.9, category: "Roupas", img: "https://picsum.photos/seed/p5/400/300" },
    { id: "p6", title: "Chinelo Praia", price: 39.9, category: "Calçados", img: "https://picsum.photos/seed/p6/400/300" }
  ];

  const categories = ["Todos", ...Array.from(new Set(sampleProducts.map(p => p.category)))];

  const [products] = useState(sampleProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("loja_cart_v1");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null);

  useEffect(() => {
    localStorage.setItem("loja_cart_v1", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const next = { ...prev };
      if (!next[product.id]) next[product.id] = { ...product, qty: 0 };
      next[product.id].qty += qty;
      return next;
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const changeQty = (id, qty) => {
    setCart(prev => {
      const next = { ...prev };
      if (!next[id]) return prev;
      next[id].qty = Math.max(1, qty);
      return next;
    });
  };

  const clearCart = () => {
    setCart({});
  };

  const cartItems = Object.values(cart);
  const subtotal = cartItems.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 0 ? 19.9 : 0;
  const total = +(subtotal + shipping).toFixed(2);

  const filtered = products.filter(p => {
    const matchCategory = category === "Todos" || p.category === category;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Simulated checkout (no real payment integration)
  const handleCheckout = (customer) => {
    // Basic validation
    if (!customer.name || !customer.email || cartItems.length === 0) {
      setOrderStatus({ ok: false, message: "Preencha nome, email e adicione itens ao carrinho." });
      return;
    }

    setOrderStatus({ ok: null, message: "Processando pedido..." });

    setTimeout(() => {
      // pretend we sent order to server and it succeeded
      setOrderStatus({ ok: true, message: `Pedido recebido! Obrigado, ${customer.name}. Total: R$ ${total}` });
      clearCart();
      setCheckoutOpen(false);
      setIsCartOpen(false);
    }, 1300);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-md flex items-center justify-center text-white font-bold">LS</div>
            <div>
              <h1 className="font-extrabold text-lg">Loja Simples</h1>
              <p className="text-xs text-gray-500">Pequena loja demo — sem pagamentos reais</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar produtos..." className="border rounded px-3 py-2 w-72 text-sm focus:outline-none" />
            </div>

            <button onClick={() => setIsCartOpen(true)} className="relative bg-indigo-600 text-white px-3 py-2 rounded-md text-sm shadow">
              Carrinho
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartItems.length}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-semibold mb-2">Categorias</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} className={`px-3 py-1 rounded-full text-sm ${category === cat ? 'bg-indigo-600 text-white' : 'bg-gray-100'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="font-medium">Resumo do carrinho</h3>
            <p className="text-sm text-gray-600">Itens: <strong>{cartItems.length}</strong></p>
            <p className="text-sm text-gray-600">Subtotal: R$ {subtotal.toFixed(2)}</p>
            <p className="text-sm text-gray-600">Frete: R$ {shipping.toFixed(2)}</p>
            <p className="mt-2 font-semibold">Total: R$ {total.toFixed(2)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setIsCartOpen(true)} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded">Ver carrinho</button>
              <button onClick={() => { clearCart(); setOrderStatus(null); }} className="bg-gray-100 px-3 py-2 rounded">Limpar</button>
            </div>
          </div>
        </aside>

        <section className="md:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Produtos</h2>
            <div className="md:hidden">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="border rounded px-3 py-2 w-56 text-sm" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white p-8 rounded shadow text-center">Nenhum produto encontrado.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => (
                <article key={p.id} className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
                  <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{p.category}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <div className="text-lg font-bold">R$ {p.price.toFixed(2)}</div>
                        <div className="text-xs text-gray-500">À vista</div>
                      </div>
                      <div className="flex gap-2 items-center">
                        <button onClick={() => addToCart(p)} className="bg-green-500 text-white px-3 py-2 rounded text-sm">Adicionar</button>
                        <button onClick={() => addToCart(p, 5)} className="text-sm px-3 py-2 border rounded">+5</button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Cart drawer */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-lg transform transition-transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`} style={{ zIndex: 60 }}>
        <div className="p-4 flex items-center justify-between border-b">
          <h3 className="font-bold">Seu Carrinho</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => { setCheckoutOpen(true); }} className="bg-indigo-600 text-white px-3 py-1 rounded">Finalizar</button>
            <button onClick={() => setIsCartOpen(false)} className="text-gray-600 px-2 py-1">Fechar</button>
          </div>
        </div>

        <div className="p-4 overflow-auto" style={{ maxHeight: '70vh' }}>
          {cartItems.length === 0 ? (
            <p className="text-sm text-gray-600">Carrinho vazio. Adicione produtos.</p>
          ) : (
            cartItems.map(it => (
              <div key={it.id} className="flex gap-3 mb-4 items-center">
                <img src={it.img} alt={it.title} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-sm text-gray-500">R$ {it.price.toFixed(2)}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <button onClick={() => changeQty(it.id, it.qty - 1)} className="px-2 py-1 border rounded">-</button>
                    <input value={it.qty} onChange={(e) => changeQty(it.id, parseInt(e.target.value || '1'))} className="w-12 text-center border rounded px-1 py-1" />
                    <button onClick={() => changeQty(it.id, it.qty + 1)} className="px-2 py-1 border rounded">+</button>
                    <button onClick={() => removeFromCart(it.id)} className="ml-2 text-sm text-red-600">Remover</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Subtotal</div>
              <div className="font-bold text-lg">R$ {subtotal.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Frete</div>
              <div className="font-semibold">R$ {shipping.toFixed(2)}</div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={() => { setCheckoutOpen(true); }} disabled={cartItems.length === 0} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded disabled:opacity-50">Ir para pagamento</button>
            <button onClick={() => clearCart()} className="px-3 py-2 border rounded">Limpar</button>
          </div>
        </div>
      </div>

      {/* Checkout modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Pagamento</h3>
              <button onClick={() => setCheckoutOpen(false)} className="text-gray-600">Fechar</button>
            </div>

            <CheckoutForm onSubmit={handleCheckout} total={total} />
          </div>
        </div>
      )}

      {/* Order status toast */}
      {orderStatus && (
        <div className={`fixed left-4 bottom-6 p-4 rounded shadow ${orderStatus.ok ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
          <div className="font-medium">{orderStatus.ok === true ? 'Sucesso' : orderStatus.ok === false ? 'Erro' : 'Aguarde'}</div>
          <div className="text-sm">{orderStatus.message}</div>
        </div>
      )}

      <footer className="mt-12 py-8 text-center text-sm text-gray-500">LojaSimples — Demo • Sem integração de pagamentos reais</footer>
    </div>
  );
}

function CheckoutForm({ onSubmit, total }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("boleto");

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ name, email, address, method }); }}>
      <div className="grid grid-cols-1 gap-3">
        <label className="text-sm">Nome completo
          <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" />
        </label>

        <label className="text-sm">Email
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" />
        </label>

        <label className="text-sm">Endereço
          <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" />
        </label>

        <div className="text-sm">Método de pagamento</div>
        <div className="flex gap-2">
          <label className={`px-3 py-2 border rounded ${method === 'boleto' ? 'bg-gray-100' : ''}`}>
            <input checked={method === 'boleto'} onChange={() => setMethod('boleto')} type="radio" name="pay" /> Boleto
          </label>
          <label className={`px-3 py-2 border rounded ${method === 'card' ? 'bg-gray-100' : ''}`}>
            <input checked={method === 'card'} onChange={() => setMethod('card')} type="radio" name="pay" /> Cartão
          </label>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-500">Total a pagar</div>
            <div className="font-bold">R$ {total.toFixed(2)}</div>
          </div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Pagar (simulado)</button>
        </div>
      </div>
    </form>
  );
}

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import SignIn from "../components/SignIn";
import Button from "../components/ui/Button";

import { useAuth } from "../hooks/useAuth";
import { usePayments } from "../hooks/usePayments";
import { axiosClient } from "../lib/axiosClient.ts";

const products = [
  {
    name: "Apple Pie",
    description: "A handcrafted crust with spiced apple filling and a crisp golden finish.",
    price: 0.1,
    pictureURL: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Apple_pie.jpg",
    metadata: { productId: "apple_pie_1" },
  },
  {
    name: "Lemon Meringue Pie",
    description: "A bright citrus filling topped with soft toasted meringue.",
    price: 0.2,
    pictureURL: "https://live.staticflickr.com/1156/5134246283_f2686ff8a8_b.jpg",
    metadata: { productId: "lemon_pie_1" },
  },
];

const Shop = () => {
  const {
    user,
    isAuthenticated,
    showSignIn,
    signIn,
    signOut,
    closeSignIn,
    requireAuth,
    isLoading: isAuthLoading,
  } = useAuth();

  const { orderProduct, isLoading } = usePayments({
    isAuthenticated,
    onRequireAuth: requireAuth,
  });

  const onSendTestNotification = async () => {
    const notification = {
      title: "Test Notification",
      body: "This is a test notification",
      user_uid: user?.uid,
      subroute: "/shop",
    };

    try {
      await axiosClient.post("/notifications/send", { notifications: [notification] });
    } catch (err) {
      console.error("Failed to send notification", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header
        user={user}
        onSignIn={signIn}
        onSignOut={signOut}
        onSendTestNotification={onSendTestNotification}
        isLoading={isAuthLoading}
      />

      <main className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
        <section className="mb-10 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-glow">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Pi Ecosystem</p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">A modern Pi storefront built with clean components.</h1>
              <p className="max-w-2xl text-base leading-7 text-slate-400">
                Explore dynamic product flow, secure Pi authentication, and a crisp Tailwind-driven design tailored for the Pi ecosystem.
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={signIn} disabled={isAuthLoading} className="rounded-full px-6 py-3">
                Get started
              </Button>
              <Button variant="outline" size="md" className="rounded-full px-6 py-3 text-white">
                Browse products
              </Button>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          {products.map((product) => (
            <ProductCard
              key={product.metadata.productId}
              name={product.name}
              description={product.description}
              price={product.price}
              pictureURL={product.pictureURL}
              onClickBuy={() => orderProduct(`Order ${product.name}`, product.price, product.metadata)}
              disabled={isLoading}
            />
          ))}
        </section>

        <section className="mt-12 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-7 shadow-glow">
          <div className="grid gap-4 sm:grid-cols-2 sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Stay ready for Pi payments</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Sign in with Pi to manage your orders, track activity, and access member-only notifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={signIn} disabled={isAuthLoading} className="rounded-full px-5 py-3">
                Sign in with Pi
              </Button>
              <Button variant="outline" size="md" className="rounded-full px-5 py-3 text-white">
                Learn more
              </Button>
            </div>
           
          </div>
        
        </section>
     
      </main>

      {showSignIn && <SignIn onSignIn={signIn} onModalClose={closeSignIn} disabled={isAuthLoading} />}
    </div>
  );
};

export default Shop;

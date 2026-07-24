import { RouterProvider, useRouter } from '@/lib/router';
import { StoreProvider } from '@/lib/store';
import { VantaBackground } from '@/components/VantaBackground';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { ProductDetail } from '@/pages/ProductDetail';
import { Cart } from '@/pages/Cart';
import { Checkout } from '@/pages/Checkout';
import { TrackOrder } from '@/pages/TrackOrder';
import { Wishlist } from '@/pages/Wishlist';
import { Admin } from '@/pages/Admin';

function Routes() {
  const { route } = useRouter();
  const path = route.path;

  let page: React.ReactNode;
  if (path === '/' || path === '') page = <Home />;
  else if (path === '/shop') page = <Shop />;
  else if (path.startsWith('/product/')) page = <ProductDetail slug={path.replace('/product/', '')} />;
  else if (path === '/cart') page = <Cart />;
  else if (path === '/checkout') page = <Checkout />;
  else if (path === '/track') page = <TrackOrder />;
  else if (path === '/wishlist') page = <Wishlist />;
  else if (path === '/admin') page = <Admin />;
  else page = <Home />;

  return (
    <div className="relative min-h-screen">
      <VantaBackground />
      <Navbar />
      <main className="relative z-10">{page}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <Routes />
      </StoreProvider>
    </RouterProvider>
  );
}

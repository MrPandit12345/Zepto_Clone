import Navbar from "./_component/Navbar";
import Product from "./_component/Product";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar/>
      <div className="max-w-6xl container mx-auto px-4 py-8">
      <Product/>
      </div>
    </div>
  );
}

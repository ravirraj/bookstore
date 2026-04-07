import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center py-12">
      <h1 className="text-5xl font-bold text-gray-800 mb-4">
        Welcome to BookStore
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Discover your next favorite book
      </p>
      <div className="flex gap-4 justify-center">
        <Link to="/books" className="btn-primary text-lg">
          Browse Books
        </Link>
        <Link to="/register" className="btn-secondary text-lg">
          Get Started
        </Link>
      </div>

      {/* Featured Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="text-4xl mb-4">📖</div>
            <h3 className="text-xl font-semibold mb-2">Large Collection</h3>
            <p className="text-gray-600">
              Browse thousands of books across all genres
            </p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
            <p className="text-gray-600">
              Quick and reliable delivery to your doorstep
            </p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
            <p className="text-gray-600">Safe and secure payment methods</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

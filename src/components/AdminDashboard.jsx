function AdminDashboard({ onLogout }) {
  const products = [
    {
      name: "Laptop",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
      name: "Mobile",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
      name: "Headphones",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    }
  ];

  return (
    <div className="main-container">
      <div className="dashboard-box">
        <div className="d-flex justify-content-between mb-4">
          <h2>Admin Dashboard</h2>
          <button className="btn btn-danger" onClick={onLogout}>
            Logout
          </button>
        </div>

        <h4>Product List</h4>
        <div className="row">
          {products.map((product, index) => (
            <div className="col-md-4" key={index}>
              <div className="product-card">
                <img src={product.img} alt={product.name} />
                <h5>{product.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
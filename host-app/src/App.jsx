import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const Orders = React.lazy(() => import("ordersApp/Orders"));
const Users = React.lazy(() => import("usersApp/Users"));

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <h2>🏠 Host Application</h2>

        <nav style={{ marginBottom: 20 }}>
          <Link to="/orders">Orders</Link> | <Link to="/users">Users</Link>
        </nav>

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/orders" element={<Orders />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

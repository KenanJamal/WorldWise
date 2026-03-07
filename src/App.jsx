import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
//before lazy loading :
//***************************************************** */
/* dist/index.html                   0.57 kB │ gzip:   0.35 kB
dist/assets/index-576cbe37.css   31.30 kB │ gzip:   5.23 kB
dist/assets/index-4d91fef4.js   522.66 kB │ gzip: 152.44 kB */
//***************************************************** */

const HomePage = lazy(() => import("./pages/Homepage.jsx"));
const Product = lazy(() => import("./pages/Product.jsx"));
const Pricing = lazy(() => import("./pages/Pricing.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const AppLayout = lazy(() => import("./pages/AppLayout.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const ProtectedRoute = lazy(() => import("./pages/ProtectedRoute.jsx"));
//after lazy loading :
//***************************************************** */
/* dist/index.html                           0.57 kB │ gzip:   0.34 kB
dist/assets/Logo-515b84ce.css             0.03 kB │ gzip:   0.05 kB
dist/assets/Login-f39ef3ff.css            0.35 kB │ gzip:   0.22 kB
dist/assets/Product-cf1be470.css          0.47 kB │ gzip:   0.27 kB
dist/assets/PageNav-d3c5d403.css          0.51 kB │ gzip:   0.28 kB
dist/assets/Homepage-380f4eeb.css         0.51 kB │ gzip:   0.30 kB
dist/assets/AppLayout-c90c3374.css        1.91 kB │ gzip:   0.70 kB
dist/assets/index-a34871eb.css           27.63 kB │ gzip:   4.53 kB
dist/assets/Product.module-02d70b80.js    0.06 kB │ gzip:   0.07 kB
dist/assets/NotFound-9af26c49.js          0.12 kB │ gzip:   0.14 kB
dist/assets/ProtectedRoute-13f329a4.js    0.19 kB │ gzip:   0.17 kB
dist/assets/Logo-64a3a57f.js              0.21 kB │ gzip:   0.19 kB
dist/assets/PageNav-a2f0747e.js           0.50 kB │ gzip:   0.27 kB
dist/assets/Pricing-84f8027b.js           0.65 kB │ gzip:   0.41 kB
dist/assets/Homepage-be12f9eb.js          0.66 kB │ gzip:   0.41 kB
dist/assets/Product-436d54e3.js           0.85 kB │ gzip:   0.48 kB
dist/assets/Login-982195b2.js             1.02 kB │ gzip:   0.54 kB
dist/assets/AppLayout-5799d3ff.js       157.09 kB │ gzip:  46.31 kB
dist/assets/index-1f12a257.js           363.93 kB │ gzip: 105.72 kB */
//***************************************************** */

import CityList from "./components/CityList.jsx";
import CountryList from "./components/CountryList.jsx";
import City from "./components/City.jsx";
import { Form } from "./components/Form.jsx";
import SpinnerFullPage from "./components/SpinnerFullPage.jsx";

import { CitiesProvider } from "./contexts/CitiesContext.jsx";
import { AuthProvider } from "./contexts/FakeAuthContext.jsx";

function App() {
  return (
    <CitiesProvider>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<SpinnerFullPage />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="product" element={<Product />} />
              <Route path="pricing" element={<Pricing />} />
              <Route
                path="app"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate replace to={"cities"} />} />
                <Route path="cities/:id" element={<City />} />
                <Route path="cities" element={<CityList />} />
                <Route path="countries" element={<CountryList />} />
                <Route path="form" element={<Form />} />
              </Route>
              <Route path="login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </CitiesProvider>
  );
}

export default App;

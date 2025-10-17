import Header from "./components/Header";
import ReactDOM from "react-dom/client";
import React, { lazy, Suspense, useContext } from "react";
import Body from "./components/Body";
import About from "./components/About";
import Error from "./components/Error";
import Contact from "./components/Contact";
import ResMenu from "./components/resMenu";
import Loading from "./components/Loading";
import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import Cart from "./components/Cart";
import { Provider } from "react-redux";
import AppCart from "./utils/AppCart";
import user from "./utils/checkingContext";

const LazyComponent = lazy(() => import("./components/Lazy"));
// console.log(user);
// console.log(userContext);

const App = () => {
  return (
    <Provider store={AppCart}>
      <div id="app">
        {/*<user.Provider value={{ username: "Danish Raina" }}>*/}
        <Header />
        <Outlet />
        {/*</user.Provider>*/}
      </div>
    </Provider>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Body />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path={"restaurants/:resId"} element={<ResMenu />} />
        <Route path={"cart"} element={<Cart />} />
        <Route
          path={"lazy"}
          element={
            <Suspense fallback={<Loading />}>
              <LazyComponent />
            </Suspense>
          }
        />
        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);

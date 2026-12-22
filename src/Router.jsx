import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import HomeOne from "./components/HomeOne/index.jsx";
import HomeTwo from "./components/HomeTwo/index.jsx";
import HomeThree from "./components/HomeThree/index.jsx";
import HomeFour from "./components/HomeFour/index.jsx";
import HomeFive from "./components/HomeFive/index.jsx";
import HomeSix from "./components/HomeSix/index.jsx";
import HomeSeven from "./components/HomeSeven/index.jsx";
import HomeEight from "./components/HomeEight/index.jsx";
import HomeDark from "./components/HomeDark/index.jsx";
import HomeRtl from "./components/HomeRtl/index.jsx";
import News from "./components/News/index.jsx";
import SingleNews from "./components/News/SingleNews.jsx";
import Service from "./components/Service/index.jsx";
import AboutUs from "./components/AboutUs/AboutUsTwo.jsx";
import Contact from "./components/Contact/index.jsx";
import Error from "./components/Error/index.jsx";
import AboutUsTwo from "./components/AboutUs/AboutUsTwo.jsx";
import Shops from "./components/Shops/index.jsx";
import ShopDetails from './components/Shops/Details';
import Layout from "./components/Helper/Layout.jsx";
import PartnerPage from "./components/Recovery/PartnerPage.jsx";
import PrivacyPolicy from "./components/Recovery/PrivacyPolicy.jsx";
import AboutUsCopy3 from "./components/AboutUsCopy3/index.jsx"
import FAQPage from "./components/FAQPage/FAQPage.jsx"  
const router = createBrowserRouter([
  {
    path:'/',
    Component:Layout,
    children:[
      {
        index:true,
        element: <HomeSix />
      },
      {
        path: "/home-two",
        element: <HomeTwo />
      },
      {
        path: "/home-three",
        element: <HomeThree />
      },
      {
        path: "/home-four",
        element: <HomeFour />
      },
      {
        path: "/home-five",
        element: <HomeFive />
      },
      {
        path: "/home",
        element: <HomeSix />
      },
      {
        path: "/home-seven",
        element: <HomeSeven />
      },
      {
        path: "/home-eight",
        element: <HomeEight />
      },
      {
        path: "/home-dark",
        element: <HomeDark />
      },
      {
        path: "/home-rtl",
        element: <HomeRtl />
      },
      {
        path: "/blogs",
        element: <News />
      },
      {
        path: "/blogs/single-blog",
        element: <SingleNews />
      },
      {
        path: "/blogs/single-blog",
        element: <SingleNews />
      },
      {
  path: "/blogs/securing-emi-transactions",
  element: <SingleNews />
},
{
  path: "/blogs/retailers-benefit-emi-locking",
  element: <SingleNews />
},
{
  path: "/blogs/implementing-emi-locking-mechanisms",
  element: <SingleNews />
},
{
  path: "/blogs/emi-locking-guide",
  element: <SingleNews />
},
{
  path: "/blogs/best-practices-emi-locking",
  element: <SingleNews />
},
{
  path: "/blogs/advanced-emi-locking-features",
  element: <SingleNews />
},
{
  path: "/blogs/emi-locking-payment-security",
  element: <SingleNews />
},
{
  path: "/blogs/integrating-emi-locking-keys",
  element: <SingleNews />
},
{path:"/blogs/the-technology-behind-emi-based-device-control",
element:<SingleNews />
}
,
{
path:"/blogs/how-emi-locking-protects-financed-devices",
element:<SingleNews />
},
{path:"/blogs/inside-kvs-solution-smart-device-locking-explained",
element:<SingleNews />
},
{path:"/blogs/inside-safe-emi-locker-smart-device-locking-explained",
element:<Navigate to="/blogs/inside-kvs-solution-smart-device-locking-explained" replace />
},
{path:"/blogs/common-myths-about-emi-locking-systems",
element:<SingleNews />
},
      {
        path: "/service",
        element: <Service />
      },
      {
        path: "/about-us",
        element: <AboutUs />
      },
      {
        path: "/contact",
        element: <Contact />
      },
        {
        path: "/for-distributors",
        element: <PartnerPage key="distributor" role="distributor" />
      },
         {
        path: "/for-retailers",
        element: <PartnerPage key="retailer" role="retailer" />
      },
      {
        path: "/error",
        element: <Error />
      },
      {
        path: "/about-us",
        element: <AboutUsTwo />
      },
      {
        path: "/shops",
        element: <Shops />
      },
      {
        path: "/faq",
        element: <FAQPage />
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />
      },
      {
        path: "/shops/shop-details",
        element: <ShopDetails />
      },
      {
        path: "*",
        element: <Error />
      },
    ]
  }
]);

function Router() {
  return (
      <>
        <RouterProvider router={router} />
      </>
  );
}

export default Router;

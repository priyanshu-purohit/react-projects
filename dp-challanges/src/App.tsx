// import Content from "./component/Content"
// import Splitscreen from "./component/Splitscreen"
// import Footer from "./component/Footer"
// import Header from "./component/Header"
// import Sidebar from "./component/Sidebar"

import MyComponent from "./renderProps/MyComponent"

// import Modal from "./compoundComponent/Modal"

// import ComponentFactory, { type ComponentConfig } from "./factory/utils/ComponentFactory"

// import MyComponentFetch from "./customHooks/fetchingData/MyComponentFetch"
// import MyComponentDebounce from "./customHooks/debounceValue/MyComponentDebounce"
// import MyComponentForm from "./customHooks/formhandling/MyComponentForm"

// import MyComponentLocal from "./customHooks/localeStorage/MyComponentLocal"

// import MyComponent from "./HigherOrderComponent/components/MyComponent"
// import NotAccessible from "./HigherOrderComponent/components/NotAccessible";
// import { withAccessControl } from "./HigherOrderComponent/utils/withAccessControl"

// import ProductInfo from "./component/ProductInfo"
// import RenderedList from "./component/RenderedList"
// import { electronics } from "./data"
// import { clothing } from "./data"
// import { homeGoods } from "./data"

// import DataSource from "./ContainerComponent/DataSource"
// import ProductList from "./ContainerComponent/ProductList"
// import Controlled from "./controlledAndUncontrolled/Controlled";
// import Uncontrolled from "./controlledAndUncontrolled/Uncontrolled";

/*
Container Component
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
};
*/


const App = () => {

  /*
  Container Component
  const getDataFunc = async (url: string): Promise<Product[]> => {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  };
  */


  /*
  Higher Order Component
  const AccessControlComponent = withAccessControl(MyComponent);
  */



  /* 
  Factory
  const buttonConfig: ComponentConfig = {
    type: "button",
    props: {
      label: "Click me",
      onClick: () => {console.log("It is clicked")},
      disabled: false,
    }
  };


  const cardConfig: ComponentConfig = {
    type: "card",
    props: {
      title: "This is an amazing card!",
      content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia et molestias possimus ad modi expedita laborum facilis voluptates atque dicta eos sed impedit, consequuntur nulla minima ab natus repudiandae veniam.",
      footer: "This is a footer",
    }
  }
  */




return (
  <div>
    {/* <Header />
      <Splitscreen leftWeight={15} rightWeight={23}>
        <Sidebar />
        <Content />
      </Splitscreen>
      <Footer /> */}


    {/* <RenderedList electronics={electronics} clothing={clothing} homeGoods={homeGoods} resourceName="products" dataToRender={ProductInfo} /> */}


    {/* Container Component */}
    {/* <DataSource<Product[]>
      getDataFunc={() => getDataFunc("https://fakestoreapi.com/products")}
      resourceName="products"
      >
        <ProductList />
      </DataSource> */}


    {/* Controlled And Uncontrolled */}
    {/* <Uncontrolled /> */}
    {/* <Controlled /> */}


    {/* Higher Order Component */}
      {/* <AccessControlComponent
      roles={["admin", "manager"]}
      fallbackComponent={NotAccessible}
      injectedProps={{
        userName: "John Doe",
        userPermissions: ["view_dashboard", "edit_settings"],
      }}
      message="Hello, Admin!"
      /> */}


      {/* Custom Hooks */}
      {/* <MyComponentLocal /> */}
      {/* <MyComponentFetch /> */}
      {/* <MyComponentForm /> */}
      {/* <MyComponentDebounce /> */}


      {/* Factory */}
      {/* {ComponentFactory(buttonConfig)}
      {ComponentFactory(cardConfig)} */}


        {/* Compound component */}
      {/* <Modal>
        <Modal.title>Title</Modal.title>
        <Modal.body>Some content...</Modal.body>
        <Modal.footer>footer</Modal.footer>
      </Modal> */}


      {/* Render props */}
      <MyComponent />

  </div>
)
}

export default App
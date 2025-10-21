import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Product {
    id: number;
    images: string;
    price: number;
    rating: number;
    title: string;
    description: string;
};

interface ProductList {
    products: Product[];
};
/*
availabilityStatus
: 
"In Stock"
brand
: 
"Essence"
category
: 
"beauty"
description
: 
"The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula."
dimensions
: 
{width: 15.14, height: 13.08, depth: 22.99}
discountPercentage
: 
10.48
id
: 
1
images
: 
['https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp']
meta
: 
{createdAt: '2025-04-30T09:41:02.053Z', updatedAt: '2025-04-30T09:41:02.053Z', barcode: '5784719087687', qrCode: 'https://cdn.dummyjson.com/public/qr-code.png'}
minimumOrderQuantity
: 
48
price
: 
9.99
rating
: 
2.56
returnPolicy
: 
"No return policy"
reviews
: 
(3) [{…}, {…}, {…}]
shippingInformation
: 
"Ships in 3-5 business days"
sku
: 
"BEA-ESS-ESS-001"
stock
: 
99
tags
: 
(2) ['beauty', 'mascara']
thumbnail
: 
"https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
title
: 
"Essence Mascara Lash Princess"
warrantyInformation
: 
"1 week warranty"
weight
: 
4
*/ 

export const productsApi = createApi({
    reducerPath: "products",
    baseQuery: fetchBaseQuery({baseUrl: "https://dummyjson.com"}),
    endpoints: (builder) => ({
        //Get all products ( reading with query ) 
        getAllProducts: builder.query<ProductList, void>({
            query: () => "/products",

        }),
        //Get specific product
        getSpecificProduct: builder.query<ProductList, void> ({
            query: (productId) => `/products/${productId}`,
        }), 


        //Add new data
        addNewproduct: builder.mutation<ProductList, void> ({
            query: (newProduct) => ({
                url: `/products/add`,
                method: "POST",
                header: { "content-Type": "application/json" },
                body: newProduct,
            }) 
        }),

        //Update product
        updateProduct: builder.mutation({
            query: ({ id, updatedProduct }) => ({
                url: `/products/${id}`,
                method: "PUT",
                header: { "content-Type": "application/json" },
                body: updatedProduct,
            })
        }), 

        //Deleting a product
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE"
            })
        })
    }),
});

export const { useGetAllProductsQuery, useAddNewproductMutation, useGetSpecificProductQuery, useUpdateProductMutation, useDeleteProductMutation  } = productsApi;
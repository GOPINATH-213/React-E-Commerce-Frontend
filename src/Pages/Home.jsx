import { Fragment } from "react/jsx-runtime";
import ProductCard from "../Components/ProductCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Home() {

    const [products, setProducts] = useState([]);
    const [searchparams] = useSearchParams()

    useEffect(() => {
        fetch(import.meta.env.VITE_API_URL + '/products?' + searchparams)
            .then(res => res.json())
            .then(res => setProducts(res.products));
    }, [searchparams])

    return <Fragment>

        <h1 id="products_heading">Latest Products</h1>

        <section id="products" className="container mt-5">
            <div className="row">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </section>


    </Fragment>
}
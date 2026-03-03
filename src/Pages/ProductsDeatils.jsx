import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductsDetails({ cardItems, setCardItems }) {

    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const { id } = useParams();

    useEffect(() => {
        fetch(import.meta.env.VITE_API_URL + '/products/' + id)
            .then(res => res.json())
            .then(res => setProduct(res.Singleproduct));
    }, [id])

    function addToCard() {
        const itemExited = cardItems.find((item) => item.product._id === product._id);
        if (!itemExited) {
            const newItem = { product, qty };
            setCardItems((prev) => [...prev, newItem]);
            toast.success('Cart Item added successfully');
        } else {
            toast.warning('Cart is already added')
        }
    }

    function increaseQuantity() {
        if (product.stock === qty) {
            return;
        }
        setQty((prev) => prev + 1);
    }

    function decreaseQuantity() {
        if (qty > 1) {
            setQty((prev) => prev - 1);
        }
    }

    return product && <>
        <div className="container container-fluid">
            <div className="row f-flex justify-content-around">
                <div className="col-12 col-lg-5 img-fluid" id="product_image">
                    <img src={product.images[1].image} alt="sdf" height="500" width="500" />
                </div>

                <div className="col-12 col-lg-5 mt-5">
                    <h3>{product.name}</h3>
                    <p id="product_id">Product # {product._id}</p>

                    <hr />

                    <div className="rating-outer">
                        <div className="rating-inner" style={{ width: `${product.ratings / 5 * 100}%` }}></div>
                    </div>


                    <hr />

                    <p id="product_price">$ {product.price}</p>
                    <div className="stockCounter d-inline">
                        <span className="btn btn-danger minus" onClick={decreaseQuantity}>-</span>

                        <input type="number" className="form-control count d-inline" value={qty} readOnly />

                        <span className="btn btn-primary plus" onClick={increaseQuantity}>+</span>
                    </div>
                    <button type="button" onClick={addToCard} disabled={product.stock === 0} id="cart_btn" className="btn btn-primary d-inline ml-4">Add to Cart</button>

                    <hr />

                    <p>Status: <span id="stock_status" className={product.stock > 0 ? 'text-success' : 'text-danger'}>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></p>

                    <hr />

                    <h4 className="mt-2">Description:</h4>
                    <p>{product.description}</p>
                    <hr />
                    <p id="product_seller mb-3">Sold by: <strong>{product.seller}</strong></p>

                    <div className="rating w-50"></div>

                </div>

            </div>

        </div>
    </>
}
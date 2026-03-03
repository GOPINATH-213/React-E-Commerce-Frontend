import { useState } from "react";
import { Link } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";
import { toast } from "react-toastify";

export default function Cart({ cardItems, setCardItems }) {

    const [complete, setComplete] = useState(false);

    function increaseQuantity(item) {
        if (item.product.stock === item.qty) {
            return;
        }
        const updatedItems = cardItems.map((i) => {
            if (i.product._id === item.product._id) {
                i.qty++;
            }
            return i;
        })
        setCardItems(updatedItems);
    }

    function decreaseQuantity(item) {
        if (item.qty > 1) {
            const updatedItems = cardItems.map((i) => {
                if (i.product._id === item.product._id) {
                    i.qty--;
                }
                return i;
            })
            setCardItems(updatedItems);
        }
    }

    function RemoveItems(item) {
        const updatedItems = cardItems.filter((i) => {
            return i.product._id !== item.product._id;
        });
        setCardItems(updatedItems);
    }


    function PlaceOrder() {
        fetch(import.meta.env.VITE_API_URL + '/Auth/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cardItems)
        })
            .then(() => {
                setCardItems([]);
                setComplete(true);
                toast.success('Order Placed Successfully!')
            })
    }

    return cardItems.length > 0 ? <Fragment>
        <div className="container container-fluid">
            <h2 className="mt-5">Your Cart: <b>{cardItems.length} items</b></h2>

            <div className="row d-flex justify-content-between">
                <div className="col-12 col-lg-8">
                    {cardItems.map((item) => (
                        <Fragment>
                            <hr />
                            <div className="cart-item">
                                <div className="row">
                                    <div className="col-4 col-lg-3">
                                        <img src={item.product.images[1].image} alt={item.product.name} height="90" width="115" />
                                    </div>

                                    <div className="col-5 col-lg-3">
                                        <Link to={'/products/' + item.product._id}>{item.product.name}</Link>
                                    </div>


                                    <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                                        <p id="card_item_price">$ {item.product.price}</p>
                                    </div>

                                    <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                                        <div className="stockCounter d-inline">
                                            <span className="btn btn-danger minus" onClick={() => decreaseQuantity(item)}>-</span>
                                            <input type="number" className="form-control count d-inline" value={item.qty} readOnly />

                                            <span className="btn btn-primary plus" onClick={() => increaseQuantity(item)}>+</span>
                                        </div>
                                    </div>

                                    <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                                        <i id="delete_cart_item" onClick={() => RemoveItems(item)} className="fa fa-trash btn btn-danger"></i>
                                    </div>

                                </div>
                            </div>
                        </Fragment>)
                    )}

                </div>

                <div className="col-12 col-lg-3 my-4">
                    <div id="order_summary">
                        <h4>Order Summary</h4>
                        <hr />
                        <p>Subtotal:  <span className="order-summary-values">{cardItems.reduce((acc, item) => (acc + item.qty), 0)} (Units)</span></p>
                        <p>Est. total: <span className="order-summary-values">$ {Number(cardItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)).toFixed(2)}</span></p>

                        <hr />
                        <button id="checkout_btn" onClick={PlaceOrder} className="btn btn-primary btn-block">Place Order</button>
                    </div>
                </div>
            </div>
        </div>
    </Fragment> : (!complete ? <h2 className="mt-5">Your Cart is Empty </h2>
        : <Fragment> <h2 className="mt-5">Order Complete</h2>
            <p>Your Order has been placed successfully</p></Fragment>)
}
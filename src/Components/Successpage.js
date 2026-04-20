import React from "react";
import { Link } from "react-router-dom";

const Success = () => {
    return (
        <div className="success-page section-padding">
            <div className="container">

                <h1>🎉 Order Placed Successfully!</h1>

                <p>Thank you for shopping with us.</p>

                <Link to="/">
                    <button className="btn button">Go Home</button>
                </Link>

            </div>
        </div>
    );
};

export default Success;
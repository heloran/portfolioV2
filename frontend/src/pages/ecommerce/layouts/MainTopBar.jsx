import React from "react";

function MainTopBar() {
    return (
        <div className="flex justify-end items-center px-6 py-4 bg-gray-100 border-b border-gray-300">
            <div className="flex space-x-6 text-blue-600 font-medium">
                <a href="/ecommerce/cart" className="hover:underline">Cart</a>
                <a href="/ecommerce/admin" className="hover:underline">Admin Dashboard</a>
                <a href="/ecommerce/client" className="hover:underline">Client Dashboard</a>
            </div>
        </div>
    );
}

export default MainTopBar;

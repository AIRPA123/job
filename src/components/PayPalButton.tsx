import React from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

interface PayPalButtonProps {
    amount: string;
    onSuccess: (details: any) => void;
}

const PayPalButton: React.FC<PayPalButtonProps> = ({ amount, onSuccess }) => {
    return (
        <PayPalScriptProvider options={{ clientId: "test" }}> {/* Replace "test" with your actual Client ID */}
            <PayPalButtons
                style={{ layout: "horizontal" }}
                createOrder={(data, actions) => {
                    return actions.order.create({
                        intent: "CAPTURE",
                        purchase_units: [
                            {
                                amount: {
                                    currency_code: "USD",
                                    value: amount,
                                },
                            },
                        ],
                    });
                }}
                onApprove={(data, actions) => {
                    if (actions.order) {
                        return actions.order.capture().then((details) => {
                            onSuccess(details);
                        });
                    }
                    return Promise.reject("Order action not available");
                }}
            />
        </PayPalScriptProvider>
    );
};

export default PayPalButton;

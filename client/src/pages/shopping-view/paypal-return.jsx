import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PaypalReturnPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Since PayPal is removed, redirect to payment success
    sessionStorage.removeItem("currentOrderId");
    navigate("/shop/payment-success");
  }, [navigate]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Processing Payment...Please wait!</CardTitle>
      </CardHeader>
    </Card>
  );
}

export default PaypalReturnPage;

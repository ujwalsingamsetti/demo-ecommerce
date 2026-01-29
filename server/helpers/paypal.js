// Mock PayPal implementation for demo purposes
const paypal = {
  configure: (config) => {
    console.log("PayPal configured with:", config);
  },
  payment: {
    create: (payment, callback) => {
      // Mock payment creation
      const mockPayment = {
        id: "PAY-" + Date.now(),
        links: [
          {
            href: "https://www.sandbox.paypal.com/cgi-bin/webscr?cmd=_express-checkout&token=EC-MOCK",
            rel: "approval_url",
            method: "REDIRECT"
          }
        ]
      };
      callback(null, mockPayment);
    },
    execute: (paymentId, executePayment, callback) => {
      // Mock payment execution
      const mockResult = {
        id: paymentId,
        state: "approved",
        payer: {
          payer_info: {
            payer_id: "PAYER-MOCK"
          }
        }
      };
      callback(null, mockResult);
    }
  }
};

module.exports = paypal;
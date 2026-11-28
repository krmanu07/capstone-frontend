# Capstone Project – Angular frontend
    npm install
    npm start            # http://localhost:4200, proxies /api -> http://localhost:8000 (FastAPI)
    npm run build
Set Razorpay TEST keys in backend/.env. Cart is client-side (no cart API); server re-prices at checkout.
Unavailable backend endpoints are flagged in the UI: admin/*, wishlist, requests/enquiries, chat/WebSocket, invoices, forgot/reset-password, coupons.

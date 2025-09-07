// define(['../config/serviceConfig'], function (svc) {
//   console.log("Loaded apiService with config:", svc);

//   const authHeader = (user, pw) => ({
//     'Authorization': 'Basic ' + btoa(`${user}:${pw}`),
//     'Content-Type': 'application/json'
//   });

//   // ===== Auth routes =====
//   async function register(data) {
//     const res = await fetch(`${svc.core}/auth/register`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function login(data) {
//     const res = await fetch(`${svc.core}/auth/login`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   // ===== Customer routes =====
//   async function getCustomers(auth, query) {
//     const url = svc.core + '/customers' + (query ? `?q=${encodeURIComponent(query)}` : '');
//     const res = await fetch(url, { headers: authHeader(auth.user, auth.pw) });
//     return res.json();
//   }

//   async function createCustomer(auth, data) {
//     const res = await fetch(svc.core + '/customers', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function getCustomer(auth, id) {
//     const res = await fetch(svc.core + '/customers/' + id, {
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   async function updateCustomer(auth, id, data) {
//     const res = await fetch(svc.core + '/customers/' + id, {
//       method: 'PATCH',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function deleteCustomer(auth, id) {
//     const res = await fetch(svc.core + '/customers/' + id, {
//       method: 'DELETE',
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.ok;
//   }

//   // ===== Product routes =====
//   async function getProducts(auth, query = '') {
//     const url = `${svc.core}/products${query ? `?${query}` : ''}`;
//     const res = await fetch(url, { headers: authHeader(auth.user, auth.pw) });
//     return res.json();
//   }

//   async function createProduct(auth, data) {
//     const res = await fetch(`${svc.core}/products`, {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }


//   async function getProduct(auth, id) {
//     const res = await fetch(svc.core + '/products/' + id, {
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   async function updateProduct(auth, id, data) {
//     const res = await fetch(svc.core + '/products/' + id, {
//       method: 'PATCH',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function deleteProduct(auth, id) {
//     const res = await fetch(svc.core + '/products/' + id, {
//       method: 'DELETE',
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.ok;
//   }

//   // ===== Quote routes =====
//   async function createQuote(auth, data) {
//     const res = await fetch(svc.core + '/quotes', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function getQuotes(auth, query) {
//     const url = svc.core + '/quotes' + (query ? `?${query}` : '');
//     const res = await fetch(url, { headers: authHeader(auth.user, auth.pw) });
//     return res.json();
//   }

//   async function getQuote(auth, id) {
//     const res = await fetch(svc.core + '/quotes/' + id, {
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   async function updateQuote(auth, id, data) {
//     const res = await fetch(svc.core + '/quotes/' + id, {
//       method: 'PATCH',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function priceQuote(auth, id) {
//     const res = await fetch(svc.core + '/quotes/' + id + '/price', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   async function confirmQuote(auth, id) {
//     const res = await fetch(svc.core + '/quotes/' + id + '/confirm', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   // ===== Policy routes =====
//   async function getPolicies(auth, query) {
//     const url = svc.core + '/policies' + (query ? `?${query}` : '');
//     const res = await fetch(url, { headers: authHeader(auth.user, auth.pw) });
//     return res.json();
//   }

//   async function getPolicy(auth, id) {
//     const res = await fetch(svc.core + '/policies/' + id, {
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   // ===== Claim routes =====
//   async function createClaim(auth, data) {
//     const res = await fetch(svc.core + '/claims', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function getClaims(auth, query) {
//     const url = svc.core + '/claims' + (query ? `?${query}` : '');
//     const res = await fetch(url, { headers: authHeader(auth.user, auth.pw) });
//     return res.json();
//   }

//   async function getClaim(auth, id) {
//     const res = await fetch(svc.core + '/claims/' + id, {
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   async function updateClaim(auth, id, data) {
//     const res = await fetch(svc.core + '/claims/' + id, {
//       method: 'PATCH',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function assessClaim(auth, id, data) {
//     const res = await fetch(svc.core + '/claims/' + id + '/assess', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw),
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function closeClaim(auth, id) {
//     const res = await fetch(svc.core + '/claims/' + id + '/close', {
//       method: 'POST',
//       headers: authHeader(auth.user, auth.pw)
//     });
//     return res.json();
//   }

//   // ===== Document service =====
//   async function uploadDocument(meta, file) {
//     const form = new FormData();
//     form.append('meta', new Blob([JSON.stringify(meta)], { type: 'application/json' }));
//     form.append('file', file);
//     const res = await fetch(svc.document + '/documents', {
//       method: 'POST',
//       body: form
//     });
//     return res.json();
//   }

//   async function listDocuments(params) {
//     const q = new URLSearchParams(params).toString();
//     const res = await fetch(svc.document + '/documents' + (q ? `?${q}` : ''));
//     return res.json();
//   }

//   async function getDocument(id) {
//     const res = await fetch(svc.document + '/documents/' + id);
//     return res.json();
//   }

//   async function deleteDocument(id) {
//     const res = await fetch(svc.document + '/documents/' + id, {
//       method: 'DELETE'
//     });
//     return res.ok;
//   }

//   // ===== Payment service =====
//   async function createPayment(data) {
//     const res = await fetch(svc.payment + '/payments', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function getPayments(params) {
//     const q = new URLSearchParams(params).toString();
//     const res = await fetch(svc.payment + '/payments' + (q ? `?${q}` : ''));
//     return res.json();
//   }

//   async function getPayment(id) {
//     const res = await fetch(svc.payment + '/payments/' + id);
//     return res.json();
//   }

//   // ===== Notification service =====
//   async function sendTestEmail(data) {
//     const res = await fetch(svc.notification + '/emails/test', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     return res.json();
//   }

//   async function emailHealth() {
//     const res = await fetch(svc.notification + '/emails/health');
//     return res.json();
//   }

//   // Expose functions
//   return {
//     register, login,
//     getCustomers, createCustomer, getCustomer, updateCustomer, deleteCustomer,
//     createProduct, getProducts, getProduct, updateProduct, deleteProduct,
//     createQuote, getQuotes, getQuote, updateQuote, priceQuote, confirmQuote,
//     getPolicies, getPolicy,
//     createClaim, getClaims, getClaim, updateClaim, assessClaim, closeClaim,
//     uploadDocument, listDocuments, getDocument, deleteDocument,
//     createPayment, getPayments, getPayment,
//     sendTestEmail, emailHealth
//   };
// });
define([], function () {
  console.log("apiService.js loaded ✅");

  // Base URL of your Core Service
  const CORE_BASE_URL = "http://localhost:8080/api/v1";

  // ---- PRODUCTS ----
  function getProducts() {
    console.log("Fetching products...");
    return fetch(`${CORE_BASE_URL}/products?active=true`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then(data => {
        console.log("Products fetched:", data);
        return data;
      })
      .catch(error => {
        console.error("Error fetching products:", error);
        throw error;
      });
  }

  // Export functions so other ViewModels can use them
  return {
    getProducts: getProducts
  };
});

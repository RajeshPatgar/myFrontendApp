define([
  "knockout",
  "services/apiService"
], function (ko, apiService) {
  function PoliciesViewModel() {
    var self = this;

    self.products = ko.observableArray([]);

    // Fetch products
    self.loadPolicies = function () {
      apiService.getProducts()
        .then(function (data) {
          self.products(data);
        })
        .catch(function (err) {
          console.error("Error loading products:", err);
        });
    };

    // Action handlers
    self.buyProduct = function (product) {
      alert("Buying: " + product.name);
      // later: call API to create order
    };

    self.bookmarkProduct = function (product) {
      alert("Bookmarked: " + product.name);
      // later: save to favorites/bookmarks
    };

    // Load on page connect
    self.connected = function () {
      self.loadPolicies();
    };
  }

  return PoliciesViewModel;
});

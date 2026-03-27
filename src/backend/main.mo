import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";

actor {
  type ProductCategory = {
    #ChipsNamkeen;
    #SweetSnacks;
    #HealthySnacks;
    #StreetStyle;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : ProductCategory;
    price : Nat;
    description : Text;
    imageUrl : Text;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Order = {
    items : [CartItem];
    totalAmount : Nat;
    timestamp : Int;
  };

  type ComboDeal = {
    name : Text;
    description : Text;
    originalPrice : Nat;
    dealPrice : Nat;
    imageUrl : Text;
  };

  type Review = {
    productId : Nat;
    rating : Nat;
    comment : Text;
    name : Text;
    timestamp : Int;
  };

  module Review {
    public func compareByTimestampDescending(a : Review, b : Review) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let products = Map.empty<Nat, Product>();
  var nextProductId = 1;

  let carts = Map.empty<Principal, [CartItem]>();
  let orders = Map.empty<Principal, [Order]>();
  let reviews = Map.empty<Nat, [Review]>();

  let comboDeals = [
    {
      name = "Spicy Snack Combo";
      description = "A mix of spicy chips and street-style snacks";
      originalPrice = 5000;
      dealPrice = 3999;
      imageUrl = "/images/combo1.jpg";
    },
    {
      name = "Sweet & Salty Combo";
      description = "Perfect balance of sweet and salty snacks";
      originalPrice = 4500;
      dealPrice = 3499;
      imageUrl = "/images/combo2.jpg";
    },
    {
      name = "Healthy Bites Combo";
      description = "A selection of healthy and tasty snacks";
      originalPrice = 6000;
      dealPrice = 4999;
      imageUrl = "/images/combo3.jpg";
    },
  ];

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be greater than zero") };
    if (products.get(productId) == null) { Runtime.trap("Product does not exist") };

    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };

    let updatedCart = currentCart.map(
      func(item) {
        if (item.productId == productId) {
          { productId = item.productId; quantity = item.quantity + quantity };
        } else {
          item;
        };
      }
    );

    let exists = currentCart.any(func(item) { item.productId == productId });

    let finalCart = if (exists) {
      updatedCart;
    } else {
      updatedCart.concat([{ productId; quantity }]);
    };

    carts.add(caller, finalCart);
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) {
        let filteredCart = cart.filter(func(item) { item.productId != productId });
        carts.add(caller, filteredCart);
      };
    };
  };

  public shared ({ caller }) func updateCartItem(productId : Nat, newQuantity : Nat) : async () {
    if (newQuantity == 0) { Runtime.trap("Quantity must be greater than zero") };

    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cart) {
        let updatedCart = cart.map(
          func(item) {
            if (item.productId == productId) {
              { productId = item.productId; quantity = newQuantity };
            } else {
              item;
            };
          }
        );
        carts.add(caller, updatedCart);
      };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not carts.containsKey(caller)) { Runtime.trap("Cart is already empty") };
    carts.add(caller, []);
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };
  };

  public shared ({ caller }) func placeOrder() : async () {
    let currentCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };

    if (currentCart.size() == 0) { Runtime.trap("Cart is empty") };

    var total = 0;
    for (item in currentCart.values()) {
      switch (products.get(item.productId)) {
        case (null) { Runtime.trap("Product does not exist") };
        case (?product) {
          total += product.price * item.quantity;
        };
      };
    };

    let newOrder : Order = {
      items = currentCart;
      totalAmount = total;
      timestamp = Time.now();
    };

    let userOrders = switch (orders.get(caller)) {
      case (null) { [] };
      case (?orderList) { orderList };
    };

    orders.add(caller, userOrders.concat([newOrder]));
    carts.add(caller, []);
  };

  public query ({ caller }) func getOrderHistory() : async [Order] {
    switch (orders.get(caller)) {
      case (null) { [] };
      case (?orderList) { orderList };
    };
  };

  public shared ({ caller }) func addReview(productId : Nat, rating : Nat, comment : Text, name : Text) : async () {
    if (products.get(productId) == null) { Runtime.trap("Product does not exist") };
    if (rating < 1 or rating > 5) { Runtime.trap("Rating must be between 1 and 5") };

    let newReview : Review = {
      productId;
      rating;
      comment;
      name;
      timestamp = Time.now();
    };

    let productReviews = switch (reviews.get(productId)) {
      case (null) { [] };
      case (?reviewList) { reviewList };
    };

    reviews.add(productId, productReviews.concat([newReview]));
  };

  public query ({ caller }) func getProductReviews(productId : Nat) : async [Review] {
    switch (reviews.get(productId)) {
      case (null) { [] };
      case (?reviewList) { reviewList };
    };
  };

  public query func getComboDeals() : async [ComboDeal] {
    comboDeals;
  };

  public query ({ caller }) func getProductCatalog() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : ProductCategory) : async [Product] {
    products.values().filter(func(product) { product.category == category }).toArray();
  };

  public query ({ caller }) func getRecentReviews() : async [Review] {
    var allReviews : [Review] = [];

    for (productReviews in reviews.values()) {
      allReviews := allReviews.concat(productReviews.values().toArray<Review>());
    };

    allReviews.sort(Review.compareByTimestampDescending).sliceToArray(0, Nat.min(6, allReviews.size()));
  };

  func seedProducts() {
    let productList = [
      {
        name = "Spicy Potato Chips";
        category = #ChipsNamkeen;
        price = 1000;
        description = "Classic spicy potato chips";
        imageUrl = "/images/potato_chips.jpg";
      },
      {
        name = "Masala Peanuts";
        category = #ChipsNamkeen;
        price = 800;
        description = "Crunchy and spicy peanuts";
        imageUrl = "/images/masala_peanuts.jpg";
      },
      {
        name = "Aloo Bhujia";
        category = #ChipsNamkeen;
        price = 900;
        description = "Fried potato strings with spices";
        imageUrl = "/images/aloo_bhujia.jpg";
      },
      {
        name = "Salted Nachos";
        category = #ChipsNamkeen;
        price = 1200;
        description = "Classic salted nachos";
        imageUrl = "/images/nachos.jpg";
      },
      {
        name = "Gulab Jamun";
        category = #SweetSnacks;
        price = 1500;
        description = "Delicious sweet balls in syrup";
        imageUrl = "/images/gulab_jamun.jpg";
      },
      {
        name = "Rasgulla";
        category = #SweetSnacks;
        price = 1400;
        description = "Soft spongy sweet balls";
        imageUrl = "/images/rasgulla.jpg";
      },
      {
        name = "Kaju Katli";
        category = #SweetSnacks;
        price = 1800;
        description = "Cashew nut sweet";
        imageUrl = "/images/kaju_katli.jpg";
      },
      {
        name = "Motichoor Laddu";
        category = #SweetSnacks;
        price = 1600;
        description = "Sweet boondi balls";
        imageUrl = "/images/laddu.jpg";
      },
      {
        name = "Roasted Almonds";
        category = #HealthySnacks;
        price = 2000;
        description = "Healthy roasted almonds";
        imageUrl = "/images/roasted_almonds.jpg";
      },
      {
        name = "Granola Bars";
        category = #HealthySnacks;
        price = 1800;
        description = "Nutritious snack bars";
        imageUrl = "/images/granola_bars.jpg";
      },
      {
        name = "Trail Mix";
        category = #HealthySnacks;
        price = 2200;
        description = "Mix of nuts and dried fruits";
        imageUrl = "/images/trail_mix.jpg";
      },
      {
        name = "Fox Nuts (Makhana)";
        category = #HealthySnacks;
        price = 1600;
        description = "Puffed and roasted makhana";
        imageUrl = "/images/makhana.jpg";
      },
      {
        name = "Samosa";
        category = #StreetStyle;
        price = 1000;
        description = "Crispy fried snack with spicy filling";
        imageUrl = "/images/samosa.jpg";
      },
      {
        name = "Vada Pav";
        category = #StreetStyle;
        price = 1200;
        description = "Spicy potato fritter in a bun";
        imageUrl = "/images/vada_pav.jpg";
      },
      {
        name = "Pani Puri";
        category = #StreetStyle;
        price = 1100;
        description = "Hollow crispy balls with spicy filling";
        imageUrl = "/images/pani_puri.jpg";
      },
      {
        name = "Pav Bhaji";
        category = #StreetStyle;
        price = 1300;
        description = "Spicy vegetable curry with buns";
        imageUrl = "/images/pav_bhaji.jpg";
      },
    ];

    for (product in productList.values()) {
      let newProduct : Product = {
        id = nextProductId;
        name = product.name;
        category = product.category;
        price = product.price;
        description = product.description;
        imageUrl = product.imageUrl;
      };
      products.add(nextProductId, newProduct);
      nextProductId += 1;
    };
  };

  system func preupgrade() {};
  system func postupgrade() {
    let wasEmpty = products.size() == 0;
    if (wasEmpty) { seedProducts() };
  };
};

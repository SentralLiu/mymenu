// pages/index/index.js
Page({
  data: {
    categories: [],
    dishes: [],
    filteredDishes: [],
    currentCategoryId: 0
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const categories = wx.getStorageSync('categories') || [];
    const dishes = wx.getStorageSync('dishes') || [];
    this.setData({
      categories,
      dishes,
      filteredDishes: dishes
    });
  },

  switchCategory(e) {
    const categoryId = parseInt(e.currentTarget.dataset.id);
    let filteredDishes;
    
    if (categoryId === 0) {
      filteredDishes = this.data.dishes;
    } else {
      filteredDishes = this.data.dishes.filter(dish => dish.categoryId === categoryId);
    }
    
    this.setData({
      currentCategoryId: categoryId,
      filteredDishes
    });
  },

  addToCart(e) {
    const dish = e.currentTarget.dataset.dish;
    let cart = wx.getStorageSync('cart') || [];
    
    const existingIndex = cart.findIndex(item => item.id === dish.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        ...dish,
        quantity: 1
      });
    }
    
    wx.setStorageSync('cart', cart);
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success',
      duration: 1500
    });
  }
})

// app.js
App({
  onLaunch() {
    // 初始化存储
    this.initStorage();
  },
  
  initStorage() {
    // 初始化菜品数据
    if (!wx.getStorageSync('dishes')) {
      wx.setStorageSync('dishes', [
        { id: 1, name: '宫保鸡丁', price: 38, categoryId: 1, image: '/images/dish1.png', description: '经典川菜', ingredients: '鸡肉,花生,辣椒' },
        { id: 2, name: '麻婆豆腐', price: 28, categoryId: 1, image: '/images/dish2.png', description: '麻辣鲜香', ingredients: '豆腐,肉末,辣椒' },
        { id: 3, name: '红烧肉', price: 48, categoryId: 2, image: '/images/dish3.png', description: '肥而不腻', ingredients: '五花肉,酱油,糖' },
        { id: 4, name: '糖醋排骨', price: 42, categoryId: 2, image: '/images/dish4.png', description: '酸甜可口', ingredients: '排骨,醋,糖' },
        { id: 5, name: '清炒时蔬', price: 18, categoryId: 3, image: '/images/dish5.png', description: '清爽健康', ingredients: '时令蔬菜' },
        { id: 6, name: '蒜蓉西兰花', price: 22, categoryId: 3, image: '/images/dish6.png', description: '营养丰富', ingredients: '西兰花,蒜蓉' },
        { id: 7, name: '西红柿炒蛋', price: 20, categoryId: 3, image: '/images/dish7.png', description: '家常美味', ingredients: '西红柿,鸡蛋' }
      ]);
    }
    
    // 初始化分类数据
    if (!wx.getStorageSync('categories')) {
      wx.setStorageSync('categories', [
        { id: 1, name: '热菜', sort: 1 },
        { id: 2, name: '肉类', sort: 2 },
        { id: 3, name: '素菜', sort: 3 }
      ]);
    }
    
    // 初始化购物车
    if (!wx.getStorageSync('cart')) {
      wx.setStorageSync('cart', []);
    }
    
    // 初始化订单
    if (!wx.getStorageSync('orders')) {
      wx.setStorageSync('orders', []);
    }
  },
  
  globalData: {
    userInfo: null
  }
})

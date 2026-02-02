// pages/cart/cart.js
Page({
  data: {
    cart: [],
    totalPrice: 0,
    totalCount: 0
  },

  onShow() {
    this.loadCart();
  },

  loadCart() {
    const cart = wx.getStorageSync('cart') || [];
    let totalPrice = 0;
    let totalCount = 0;
    
    cart.forEach(item => {
      totalPrice += item.price * item.quantity;
      totalCount += item.quantity;
    });
    
    this.setData({
      cart,
      totalPrice: totalPrice.toFixed(2),
      totalCount
    });
  },

  increaseQty(e) {
    const index = e.currentTarget.dataset.index;
    const cart = this.data.cart;
    cart[index].quantity += 1;
    
    wx.setStorageSync('cart', cart);
    this.loadCart();
  },

  decreaseQty(e) {
    const index = e.currentTarget.dataset.index;
    const cart = this.data.cart;
    
    if (cart[index].quantity > 1) {
      cart[index].quantity -= 1;
      wx.setStorageSync('cart', cart);
      this.loadCart();
    } else {
      this.deleteItem(e);
    }
  },

  deleteItem(e) {
    const index = e.currentTarget.dataset.index;
    const cart = this.data.cart;
    cart.splice(index, 1);
    
    wx.setStorageSync('cart', cart);
    this.loadCart();
  },

  checkout() {
    if (this.data.cart.length === 0) {
      wx.showToast({
        title: '购物车为空',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '确认下单',
      content: `订单金额：¥${this.data.totalPrice}`,
      success: (res) => {
        if (res.confirm) {
          this.createOrder();
        }
      }
    });
  },

  createOrder() {
    const orders = wx.getStorageSync('orders') || [];
    const newOrder = {
      id: Date.now(),
      items: [...this.data.cart],
      totalPrice: parseFloat(this.data.totalPrice),
      totalCount: this.data.totalCount,
      status: '待处理',
      createTime: new Date().toLocaleString()
    };
    
    orders.unshift(newOrder);
    wx.setStorageSync('orders', orders);
    wx.setStorageSync('cart', []);
    
    wx.showToast({
      title: '下单成功',
      icon: 'success'
    });
    
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/order/order'
      });
    }, 1500);
  },

  goMenu() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
})

// pages/category/category.js
Page({
  data: {
    categories: [],
    showModal: false,
    isEdit: false,
    editingId: null,
    modalName: ''
  },

  onShow() {
    this.loadCategories();
  },

  loadCategories() {
    const categories = wx.getStorageSync('categories') || [];
    this.setData({ categories });
  },

  addCategory() {
    this.setData({
      showModal: true,
      isEdit: false,
      editingId: null,
      modalName: ''
    });
  },

  editCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      showModal: true,
      isEdit: true,
      editingId: category.id,
      modalName: category.name
    });
  },

  deleteCategory(e) {
    const id = e.currentTarget.dataset.id;
    const dishes = wx.getStorageSync('dishes') || [];
    const hasDishes = dishes.some(dish => dish.categoryId === id);
    
    if (hasDishes) {
      wx.showToast({
        title: '该分类下有菜品，无法删除',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '确认删除',
      content: '确定要删除该分类吗？',
      success: (res) => {
        if (res.confirm) {
          const categories = this.data.categories.filter(c => c.id !== id);
          wx.setStorageSync('categories', categories);
          this.setData({ categories });
        }
      }
    });
  },

  onNameInput(e) {
    this.setData({ modalName: e.detail.value });
  },

  closeModal() {
    this.setData({
      showModal: false,
      modalName: ''
    });
  },

  saveCategory() {
    if (!this.data.modalName.trim()) {
      wx.showToast({
        title: '请输入分类名称',
        icon: 'none'
      });
      return;
    }

    let categories = wx.getStorageSync('categories') || [];
    
    if (this.data.isEdit) {
      categories = categories.map(c => 
        c.id === this.data.editingId ? { ...c, name: this.data.modalName } : c
      );
    } else {
      const newId = Math.max(...categories.map(c => c.id), 0) + 1;
      categories.push({
        id: newId,
        name: this.data.modalName,
        sort: categories.length + 1
      });
    }
    
    wx.setStorageSync('categories', categories);
    this.setData({ categories, showModal: false });
  }
})

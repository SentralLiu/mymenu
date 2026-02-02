// pages/admin/admin.js
Page({
  data: {
    dishes: [],
    categories: [],
    showDishModal: false,
    isEditDish: false,
    editingDishId: null,
    dishForm: {
      name: '',
      price: '',
      categoryId: '',
      description: '',
      ingredients: '',
      image: '/images/default-dish.png'
    },
    selectedCategoryName: ''
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const dishes = wx.getStorageSync('dishes') || [];
    const categories = wx.getStorageSync('categories') || [];
    this.setData({ dishes, categories });
  },

  getCategoryName(categoryId) {
    const category = this.data.categories.find(c => c.id === categoryId);
    return category ? category.name : '未分类';
  },

  showAddDish() {
    this.setData({
      showDishModal: true,
      isEditDish: false,
      editingDishId: null,
      dishForm: {
        name: '',
        price: '',
        categoryId: this.data.categories.length > 0 ? this.data.categories[0].id : '',
        description: '',
        ingredients: '',
        image: '/images/default-dish.png'
      },
      selectedCategoryName: this.data.categories.length > 0 ? this.data.categories[0].name : ''
    });
  },

  editDish(e) {
    const dish = e.currentTarget.dataset.dish;
    const category = this.data.categories.find(c => c.id === dish.categoryId);
    
    this.setData({
      showDishModal: true,
      isEditDish: true,
      editingDishId: dish.id,
      dishForm: { ...dish },
      selectedCategoryName: category ? category.name : ''
    });
  },

  deleteDish(e) {
    const id = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除该菜品吗？',
      success: (res) => {
        if (res.confirm) {
          const dishes = this.data.dishes.filter(d => d.id !== id);
          wx.setStorageSync('dishes', dishes);
          this.setData({ dishes });
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  closeDishModal() {
    this.setData({ showDishModal: false });
  },

  onDishNameInput(e) {
    this.setData({ 'dishForm.name': e.detail.value });
  },

  onDishPriceInput(e) {
    this.setData({ 'dishForm.price': e.detail.value });
  },

  onDescInput(e) {
    this.setData({ 'dishForm.description': e.detail.value });
  },

  onIngredientsInput(e) {
    this.setData({ 'dishForm.ingredients': e.detail.value });
  },

  onCategoryChange(e) {
    const index = e.detail.value;
    const category = this.data.categories[index];
    this.setData({
      'dishForm.categoryId': category.id,
      selectedCategoryName: category.name
    });
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        this.setData({ 'dishForm.image': tempFilePath });
      }
    });
  },

  saveDish() {
    const { name, price, categoryId } = this.data.dishForm;
    
    if (!name.trim()) {
      wx.showToast({ title: '请输入菜品名称', icon: 'none' });
      return;
    }
    
    if (!price || parseFloat(price) <= 0) {
      wx.showToast({ title: '请输入有效价格', icon: 'none' });
      return;
    }
    
    if (!categoryId) {
      wx.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }

    let dishes = wx.getStorageSync('dishes') || [];
    
    if (this.data.isEditDish) {
      dishes = dishes.map(d => 
        d.id === this.data.editingDishId ? { ...this.data.dishForm, price: parseFloat(price) } : d
      );
    } else {
      const newId = Math.max(...dishes.map(d => d.id), 0) + 1;
      dishes.push({
        id: newId,
        ...this.data.dishForm,
        price: parseFloat(price)
      });
    }
    
    wx.setStorageSync('dishes', dishes);
    this.setData({ dishes, showDishModal: false });
    
    wx.showToast({
      title: this.data.isEditDish ? '更新成功' : '添加成功',
      icon: 'success'
    });
  }
})

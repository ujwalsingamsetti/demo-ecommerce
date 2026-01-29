const fs = require('fs');
const path = require('path');

class DataHelper {
  constructor() {
    this.dataPath = path.join(__dirname, '../data');
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Read data with caching
  readData(filename) {
    const cacheKey = filename;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    try {
      const filePath = path.join(this.dataPath, `${filename}.json`);
      if (!fs.existsSync(filePath)) {
        console.warn(`File ${filename}.json does not exist, creating empty array`);
        this.writeData(filename, []);
        return [];
      }
      
      const data = fs.readFileSync(filePath, 'utf8');
      const parsedData = JSON.parse(data);
      
      // Cache the data
      this.cache.set(cacheKey, {
        data: parsedData,
        timestamp: Date.now()
      });
      
      return parsedData;
    } catch (error) {
      console.error(`Error reading ${filename}.json:`, error.message);
      return [];
    }
  }

  // Write data and clear cache
  writeData(filename, data) {
    try {
      const filePath = path.join(this.dataPath, `${filename}.json`);
      
      // Ensure directory exists
      if (!fs.existsSync(this.dataPath)) {
        fs.mkdirSync(this.dataPath, { recursive: true });
      }
      
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      
      // Clear cache for this file
      this.cache.delete(filename);
      
      return true;
    } catch (error) {
      console.error(`Error writing ${filename}.json:`, error.message);
      return false;
    }
  }

  // Generate unique ID with better randomness
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }

  // Find item by ID with validation
  findById(filename, id) {
    if (!id) return null;
    const data = this.readData(filename);
    return data.find(item => item.id === id) || null;
  }

  // Find items by criteria with validation
  findBy(filename, criteria) {
    if (!criteria || typeof criteria !== 'object') return [];
    const data = this.readData(filename);
    return data.filter(item => {
      return Object.keys(criteria).every(key => item[key] === criteria[key]);
    });
  }

  // Create item with validation
  create(filename, item) {
    if (!item || typeof item !== 'object') {
      throw new Error('Item must be a valid object');
    }
    
    const data = this.readData(filename);
    const newItem = { ...item, id: this.generateId() };
    data.push(newItem);
    
    if (this.writeData(filename, data)) {
      return newItem;
    }
    throw new Error('Failed to create item');
  }

  // Update item by ID with validation
  updateById(filename, id, updates) {
    if (!id || !updates || typeof updates !== 'object') {
      return null;
    }
    
    const data = this.readData(filename);
    const index = data.findIndex(item => item.id === id);
    
    if (index !== -1) {
      data[index] = { ...data[index], ...updates };
      if (this.writeData(filename, data)) {
        return data[index];
      }
    }
    return null;
  }

  // Delete item by ID with validation
  deleteById(filename, id) {
    if (!id) return false;
    
    const data = this.readData(filename);
    const initialLength = data.length;
    const filteredData = data.filter(item => item.id !== id);
    
    if (filteredData.length !== initialLength) {
      return this.writeData(filename, filteredData);
    }
    return false;
  }

  // Get paginated results
  getAll(filename, page = 1, limit = 10) {
    const data = this.readData(filename);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      data: data.slice(startIndex, endIndex),
      total: data.length,
      page: parseInt(page),
      totalPages: Math.ceil(data.length / limit),
      hasNext: endIndex < data.length,
      hasPrev: startIndex > 0
    };
  }

  // Clear cache manually
  clearCache(filename = null) {
    if (filename) {
      this.cache.delete(filename);
    } else {
      this.cache.clear();
    }
  }
}

module.exports = new DataHelper();
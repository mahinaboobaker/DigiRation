import mongoose from 'mongoose';

const rationShopSchema = new mongoose.Schema({
  shopId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  dealerName: { type: String, required: true },
  address: { type: String, required: true },
  district: { type: String, default: 'Ernakulam' },
  phone: { type: String },
  operatingHours: { type: String, default: '8:00 AM - 1:00 PM | 3:00 PM - 7:00 PM' },
  coordinates: {
    lat: { type: Number, default: 9.9723 },
    lng: { type: Number, default: 76.2784 }
  }
}, { timestamps: true });

export default mongoose.model('RationShop', rationShopSchema);

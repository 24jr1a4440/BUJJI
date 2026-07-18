import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({
  storeName: String,
  owner: String,
  phone: String,
  latitude: Number,
  longitude: Number,
  address: String,
  deliveryRadius: Number,
});

export default mongoose.model("Store", storeSchema);

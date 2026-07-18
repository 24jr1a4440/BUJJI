import Address from "../models/Address.js";
import Store from "../models/Store.js";
import { distance } from "../utils/distance.js";

export async function createAddress(req, res) {
  try {
    const address = new Address(req.body);
    const saved = await address.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAddresses(req, res) {
  try {
    const addresses = await Address.find({ userId: req.user?.id || req.query.userId });
    res.status(200).json(addresses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateAddress(req, res) {
  try {
    const updated = await Address.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Address not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteAddress(req, res) {
  try {
    const removed = await Address.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: "Address not found" });
    res.status(200).json({ message: "Address deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function setDefaultAddress(req, res) {
  try {
    const { id } = req.params;
    const address = await Address.findById(id);
    if (!address) return res.status(404).json({ message: "Address not found" });

    await Address.updateMany({ userId: address.userId }, { isDefault: false });
    address.isDefault = true;
    await address.save();

    res.status(200).json(address);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function nearestStore(req, res) {
  try {
    const { latitude, longitude } = req.body;
    if (latitude == null || longitude == null) {
      return res.status(400).json({ message: "Latitude and longitude are required" });
    }

    const stores = await Store.find();
    if (!stores.length) {
      return res.status(404).json({ message: "Stores not found" });
    }

    const sorted = stores
      .map((store) => {
        const kms = distance(latitude, longitude, store.latitude, store.longitude);
        return {
          ...store.toObject(),
          distance: Number(kms.toFixed(1)),
          inRadius: kms <= store.deliveryRadius,
        };
      })
      .sort((a, b) => a.distance - b.distance);

    const nearest = sorted[0];
    const etaMinutes = Math.ceil(5 + (nearest.distance / 25) * 60);

    res.status(200).json({
      store: nearest.storeName,
      distance: `${nearest.distance} km`,
      deliveryAvailable: nearest.inRadius,
      eta: `${etaMinutes} mins`,
      available: nearest.inRadius,
      message: nearest.inRadius
        ? undefined
        : "Service not available in your location.",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

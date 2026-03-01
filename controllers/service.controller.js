import Service from "../models/service.model.js";

// Create service
export const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service added successfully.",
      data: {
        ...service.toObject(),
        id: service._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get all services
export const getServices = async (req, res, next) => {
  try {
    const services = await Service.find();

    const data = services.map(s => ({
      ...s.toObject(),
      id: s._id
    }));

    res.json({
      success: true,
      message: "Services list retrieved successfully.",
      data
    });
  } catch (err) {
    next(err);
  }
};

// Get service by ID
export const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    res.json({
      success: true,
      message: "Service retrieved successfully.",
      data: {
        ...service.toObject(),
        id: service._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Update service
export const updateService = async (req, res, next) => {
  try {
    await Service.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Service updated successfully."
    });
  } catch (err) {
    next(err);
  }
};

// Delete service
export const deleteService = async (req, res, next) => {
  try {
    await Service.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Service deleted successfully."
    });
  } catch (err) {
    next(err);
  }
};
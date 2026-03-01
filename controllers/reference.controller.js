import Reference from "../models/reference.model.js";

// Create reference
export const createReference = async (req, res, next) => {
  try {
    const reference = await Reference.create(req.body);

    res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: {
        ...reference.toObject(),
        id: reference._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get all references
export const getReferences = async (req, res, next) => {
  try {
    const references = await Reference.find();

    const data = references.map(ref => ({
      ...ref.toObject(),
      id: ref._id
    }));

    res.json({
      success: true,
      message: "References list retrieved successfully.",
      data
    });
  } catch (err) {
    next(err);
  }
};

// Get reference by ID
export const getReferenceById = async (req, res, next) => {
  try {
    const reference = await Reference.findById(req.params.id);

    if (!reference) {
      return res.status(404).json({
        success: false,
        message: "Reference not found"
      });
    }

    res.json({
      success: true,
      message: "Reference retrieved successfully.",
      data: {
        ...reference.toObject(),
        id: reference._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Update reference
export const updateReference = async (req, res, next) => {
  try {
    await Reference.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Reference updated successfully."
    });
  } catch (err) {
    next(err);
  }
};

// Delete reference
export const deleteReference = async (req, res, next) => {
  try {
    await Reference.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Reference deleted successfully."
    });
  } catch (err) {
    next(err);
  }
};
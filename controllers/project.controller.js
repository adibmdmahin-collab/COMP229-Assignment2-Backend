import Project from "../models/project.model.js";

// Create project
export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);

    res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: {
        ...project.toObject(),
        id: project._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get all projects
export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find();

    const data = projects.map(p => ({
      ...p.toObject(),
      id: p._id
    }));

    res.json({
      success: true,
      message: "Projects list retrieved successfully.",
      data
    });
  } catch (err) {
    next(err);
  }
};

// Get project by ID
export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    res.json({
      success: true,
      message: "Project retrieved successfully.",
      data: {
        ...project.toObject(),
        id: project._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// Update project
export const updateProject = async (req, res, next) => {
  try {
    await Project.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Project updated successfully."
    });
  } catch (err) {
    next(err);
  }
};

// Delete project
export const deleteProject = async (req, res, next) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Project deleted successfully."
    });
  } catch (err) {
    next(err);
  }
};
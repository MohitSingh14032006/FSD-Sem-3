const mongoose = require('mongoose');
const Student = require('../models/Student');

const FIELDS = ['name', 'email', 'age', 'course', 'enrollmentDate'];

// Copy only known fields, so clients cannot set anything else
function pickFields(body = {}) {
  return Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
}

function handleError(res, err) {
  if (err.code === 11000) {
    return res.status(400).json({ error: 'A student with this email already exists' });
  }
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}

const notFound = (res) => res.status(404).json({ error: 'Student not found' });

exports.validateId = (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid student ID' });
  next();
};

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(pickFields(req.body));
    res.status(201).json(student);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStudents = async (req, res) => {
  try {
    const filter = {};
    const { minAge } = req.query;
    if (minAge !== undefined) {
      const value = Number(minAge);
      if (minAge === '' || !Number.isFinite(value)) {
        return res.status(400).json({ error: 'minAge must be a number' });
      }
      filter.age = { $gte: value };
    }
    res.json(await Student.find(filter));
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return notFound(res);
    res.json(student);
  } catch (err) {
    handleError(res, err);
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const updates = pickFields(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!student) return notFound(res);
    res.json(student);
  } catch (err) {
    handleError(res, err);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return notFound(res);
    res.json({ message: 'Student deleted', student });
  } catch (err) {
    handleError(res, err);
  }
};

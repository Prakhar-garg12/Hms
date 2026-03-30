const requireRole = (...roles) => (req, res, next) => {
  const role = req.userRole;
  if (!role || !roles.includes(role)) {
    return res.status(403).json({ success: false, message: `Access denied. Requires role: ${roles.join(' or ')}` });
  }
  next();
};

const requireAdmin   = requireRole('admin');
const requireDoctor  = requireRole('doctor');
const requirePatient = requireRole('patient');
const requireDoctorOrAdmin = requireRole('doctor', 'admin');

module.exports = { requireAdmin, requireDoctor, requirePatient, requireDoctorOrAdmin };

const { ClerkExpressRequireAuth, clerkClient } = require('@clerk/clerk-sdk-node');

// Require authenticated user
const requireAuth = ClerkExpressRequireAuth();

// Attach full Clerk user + DB user to req
const attachUser = async (req, res, next) => {
  try {
    const clerkId = req.auth?.userId;
    if (!clerkId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const clerkUser = await clerkClient.users.getUser(clerkId);
    req.clerkUser = clerkUser;
    req.userRole = clerkUser.publicMetadata?.role || 'patient';
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

module.exports = { requireAuth, attachUser };

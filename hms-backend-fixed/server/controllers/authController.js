const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { successResponse, errorResponse } = require('../utils/response');

// POST /api/auth/sync — Sync Clerk user to MongoDB
const syncUser = asyncHandler(async (req, res) => {
  const clerkId = req.auth.userId;
  const clerkUser = req.clerkUser;

  const name  = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || 'User';
  const email = clerkUser.emailAddresses[0]?.emailAddress || '';
  const image = clerkUser.imageUrl || '';
  const role  = clerkUser.publicMetadata?.role || 'patient';

  let user = await User.findOne({ clerkId });

  if (!user) {
    user = await User.create({ clerkId, name, email, image, role });
  } else {
    user.name  = name;
    user.email = email;
    user.image = image;
    user.role  = role;
    await user.save();
  }

  return successResponse(res, user, 'User synced successfully');
});

// GET /api/auth/me — Get current user from DB
const getMe = asyncHandler(async (req, res) => {
  const clerkId = req.auth.userId;
  const user = await User.findOne({ clerkId });
  if (!user) return errorResponse(res, 'User not found. Please sync first.', 404);
  return successResponse(res, user);
});

module.exports = { syncUser, getMe };

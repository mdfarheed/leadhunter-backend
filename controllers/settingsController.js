const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { env } = require('../config/env');
const { isConfigured } = require('../services/googlePlaces');
const { getPreferences, savePreferences, getUsage } = require('../services/settingsService');

// "mysite.com" -> "https://mysite.com"; empty stays empty (clears the link).
const normalizeUrl = (v) => { const s = String(v || '').trim(); if (!s) return ''; return /^https?:\/\//i.test(s) ? s : `https://${s}`; };

async function payload(user) {
  return {
    profile: { name: user.name, email: user.email, developerName: user.developerName || user.name, city: user.city, portfolioUrl: user.portfolioUrl || '', role: user.role },
    preferences: await getPreferences(user),
    google: { configured: isConfigured(), strictStorage: env.googleStrictStorage }, // never includes the key
    usage: await getUsage(user),
  };
}

exports.get = asyncHandler(async (req, res) => res.json(await payload(req.user)));

exports.update = asyncHandler(async (req, res) => {
  const { profile, preferences } = req.body;
  if (profile) {
    if (profile.email && profile.email !== req.user.email && (await User.exists({ email: profile.email }))) throw new ApiError(409, 'Email already in use');
    ['name', 'email', 'developerName', 'city'].forEach((k) => { if (profile[k] !== undefined) req.user[k] = profile[k]; });
    if (profile.portfolioUrl !== undefined) req.user.portfolioUrl = normalizeUrl(profile.portfolioUrl);
    await req.user.save();
  }
  if (preferences) {
    const allowed = ['defaultCountryCode', 'defaultCountry', 'defaultState', 'defaultCity', 'defaultTemplateId'];
    await savePreferences(req.user, Object.fromEntries(allowed.filter((k) => preferences[k] !== undefined).map((k) => [k, preferences[k] || (k === 'defaultTemplateId' ? null : '')])));
  }
  res.json(await payload(req.user));
});

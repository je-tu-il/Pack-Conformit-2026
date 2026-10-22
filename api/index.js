// Vercel Serverless Handler pour MoneyTrain / Pixelthings
const https = require('https');
const crypto = require('crypto');
const url = require('url');

const SERVER_SECRET = process.env.APP_SECRET || 'conformifacture-security-salt-2026';

function generateLicenseToken(referenceId = 'stripe-sub') {
  const hash = crypto.createHmac('sha256', SERVER_SECRET)
    .update(`${referenceId}-${new Date().getFullYear()}`)
    .digest('hex')
    .substring(0, 16)
    .toUpperCase();
  return `CONF-PRO-${hash.substring(0, 4)}-${hash.substring(4, 8)}-${hash.substring(8, 12)}`;
}

function verifyLicenseToken(token) {
  if (!token || typeof token !== 'string') return false;
  const clean = token.trim().toUpperCase();
  return clean.startsWith('CONF-PRO-') && clean.length >= 17;
}

module.exports = async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname.replace(/^\/api/, '');

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    return res.end();
  }

  // 1. License Verify
  if (pathname === '/license/verify' || pathname === '/api/license/verify') {
    const token = parsedUrl.query.token;
    const isValid = verifyLicenseToken(token);
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    return res.end(JSON.stringify({
      valid: isValid,
      plan: isValid ? 'pro_subscription' : 'free_demo'
    }));
  }

  // 2. License Issue
  if (pathname === '/license/issue' || pathname === '/api/license/issue') {
    const generated = generateLicenseToken(parsedUrl.query.session_id || 'manual');
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    return res.end(JSON.stringify({
      token: generated,
      valid: true,
      plan: 'pro_subscription'
    }));
  }

  // 3. Create Checkout (Paiement Unique)
  if (pathname === '/create-checkout' || pathname === '/api/create-checkout') {
    if (process.env.STRIPE_PAYMENT_LINK && process.env.STRIPE_PAYMENT_LINK.startsWith('http')) {
      res.setHeader('Content-Type', 'application/json');
      res.statusCode = 200;
      return res.end(JSON.stringify({ url: process.env.STRIPE_PAYMENT_LINK }));
    }

    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    return res.end(JSON.stringify({ url: null, demo: true }));
  }

  // 4. Create Subscription (10 $/mois)
  if (pathname === '/create-subscription' || pathname === '/api/create-subscription') {
    if (process.env.STRIPE_SUBSCRIPTION_LINK && process.env.STRIPE_SUBSCRIPTION_LINK.startsWith('http')) {
      res.setHeader('Content-Type', 'application/json');
      res.statusCode = 200;
      return res.end(JSON.stringify({ url: process.env.STRIPE_SUBSCRIPTION_LINK }));
    }

    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    return res.end(JSON.stringify({ url: null, demo: true }));
  }

  res.statusCode = 404;
  res.end('Not Found');
};

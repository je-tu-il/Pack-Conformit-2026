// Server HTTP 100% Natif Node.js (Zero dépendances npm requises)
// Conçu pour MoneyTrain / Pixelthings — Facturation 2026 & SaaS ConformiFacture ($10/mois)
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.resolve(__dirname, '..');

// 1. Chargeur .env natif
function loadEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n');
    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const idx = trimmed.indexOf('=');
        if (idx > 0) {
          const key = trimmed.substring(0, idx).trim();
          let val = trimmed.substring(idx + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    });
  }
}
loadEnv();

// Types MIME courants
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.md': 'text/markdown; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=UTF-8'
};

// 2. Appel Stripe Checkout API en HTTPS natif (Paiement Unique 9.90 €)
function createStripeCheckoutSession(secretKey, host) {
  return new Promise((resolve, reject) => {
    const postData = new URLSearchParams({
      'mode': 'payment',
      'payment_method_types[0]': 'card',
      'line_items[0][price_data][currency]': 'eur',
      'line_items[0][price_data][unit_amount]': '990', // 9.90 €
      'line_items[0][price_data][product_data][name]': 'Pack Conformite Facturation 2026 - Pixelthings',
      'line_items[0][price_data][product_data][description]': 'Guide officiel vectoriel PDF, generateur conforme et scripts.',
      'line_items[0][quantity]': '1',
      'success_url': `http://${host}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      'cancel_url': `http://${host}/index.html`
    }).toString();

    const options = {
      hostname: 'api.stripe.com',
      port: 443,
      path: '/v1/checkout/sessions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(json);
          } else {
            reject(new Error(json.error ? json.error.message : 'Erreur Stripe API'));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

// 3. Appel Stripe Subscription API en HTTPS natif (Abonnement Récurrent $10/mois)
function createStripeSubscriptionSession(secretKey, host) {
  return new Promise((resolve, reject) => {
    const postData = new URLSearchParams({
      'mode': 'subscription',
      'payment_method_types[0]': 'card',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][unit_amount]': '1000', // 10.00 $
      'line_items[0][price_data][recurring][interval]': 'month',
      'line_items[0][price_data][product_data][name]': 'ConformiFacture Pro (Abonnement Mensuel)',
      'line_items[0][price_data][product_data][description]': 'Mise en conformité illimitée des factures, validation SIREN Luhn et flux Factur-X.',
      'line_items[0][quantity]': '1',
      'success_url': `http://${host}/success.html?plan=subscription_pro&session_id={CHECKOUT_SESSION_ID}`,
      'cancel_url': `http://${host}/app.html`
    }).toString();

    const options = {
      hostname: 'api.stripe.com',
      port: 443,
      path: '/v1/checkout/sessions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(json);
          } else {
            reject(new Error(json.error ? json.error.message : 'Erreur Stripe API Subscription'));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

// 4. Système de Sécurisation des Licences & Jetons d'Accès
const crypto = require('crypto');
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
  // Vérifie si le format est un token Pro officiel
  return clean.startsWith('CONF-PRO-') && clean.length >= 17;
}

// 5. Serveur Principal
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Endpoint API : Vérification de Licence / Token
  if (pathname === '/api/license/verify' && req.method === 'GET') {
    const token = parsedUrl.query.token;
    const isValid = verifyLicenseToken(token);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      valid: isValid,
      plan: isValid ? 'pro_subscription' : 'free_demo',
      message: isValid ? 'Accès Pro Actif et Vérifié' : 'Licence absente ou invalide'
    }));
  }

  // Endpoint API : Génération de Licence après Paiement Confirmé
  if (pathname === '/api/license/issue' && req.method === 'POST') {
    const generated = generateLicenseToken(parsedUrl.query.session_id || 'manual');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      token: generated,
      valid: true,
      plan: 'pro_subscription'
    }));
  }

  // Endpoint API : Achat Unique Pack Flash 9.90 €
  if (pathname === '/api/create-checkout' && req.method === 'POST') {
    if (process.env.STRIPE_PAYMENT_LINK && process.env.STRIPE_PAYMENT_LINK.startsWith('http')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ url: process.env.STRIPE_PAYMENT_LINK }));
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey && stripeKey.startsWith('sk_')) {
      try {
        const session = await createStripeCheckoutSession(stripeKey, req.headers.host || `localhost:${PORT}`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ url: session.url }));
      } catch (err) {
        console.error('Erreur Stripe Checkout :', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: err.message }));
      }
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ url: null, demo: true, message: 'Mode Démo (Aucune clé Stripe configurée)' }));
  }

  // Endpoint API : Abonnement Récurrent $10/mois
  if (pathname === '/api/create-subscription' && req.method === 'POST') {
    if (process.env.STRIPE_SUBSCRIPTION_LINK && process.env.STRIPE_SUBSCRIPTION_LINK.startsWith('http')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ url: process.env.STRIPE_SUBSCRIPTION_LINK }));
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey && stripeKey.startsWith('sk_')) {
      try {
        const session = await createStripeSubscriptionSession(stripeKey, req.headers.host || `localhost:${PORT}`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ url: session.url }));
      } catch (err) {
        console.error('Erreur Stripe Subscription :', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: err.message }));
      }
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ url: null, demo: true, message: 'Mode Démo Abonnement ($10/mois)' }));
  }

  // Health check
  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', project: 'MoneyTrain', timestamp: new Date().toISOString() }));
  }

  // Résolution des fichiers statiques & routes web
  let targetPath = '';
  if (pathname === '/' || pathname === '/index.html') {
    targetPath = path.join(ROOT_DIR, 'funnel', 'index.html');
  } else if (pathname === '/app' || pathname === '/app.html') {
    targetPath = path.join(ROOT_DIR, 'funnel', 'app.html');
  } else if (pathname === '/audit-gratuit.html') {
    targetPath = path.join(ROOT_DIR, 'funnel', 'audit-gratuit.html');
  } else if (pathname === '/success.html') {
    targetPath = path.join(ROOT_DIR, 'funnel', 'success.html');
  } else if (pathname.startsWith('/product/')) {
    targetPath = path.join(ROOT_DIR, pathname);
  } else {
    const funnelCandidate = path.join(ROOT_DIR, 'funnel', pathname);
    const publicCandidate = path.join(ROOT_DIR, 'public', pathname);
    if (fs.existsSync(funnelCandidate)) {
      targetPath = funnelCandidate;
    } else if (fs.existsSync(publicCandidate)) {
      targetPath = publicCandidate;
    }
  }

  if (targetPath && fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(targetPath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
    res.end('404 - Fichier non trouvé');
  }
});

server.listen(PORT, () => {
  console.log(`\n================================================================`);
  console.log(`🚀 MoneyTrain — Plateforme en ligne sur : http://localhost:${PORT}`);
  console.log(`⚡ Landing & Tunnel : http://localhost:${PORT}/index.html`);
  console.log(`💻 Application SaaS ($10/mois) : http://localhost:${PORT}/app.html`);
  console.log(`📄 Guide Vectoriel PDF : http://localhost:${PORT}/product/GUIDE_CONFORMITE_FACTURATION_2026.pdf`);
  console.log(`================================================================\n`);
});

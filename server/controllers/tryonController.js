const TryOnSession = require('../models/TryOnSession');
const TryOnJob = require('../models/TryOnJob');

const TRYON_API_URL = process.env.TRYON_API_URL || 'http://localhost:2100';
const TRYON_CALLBACK_SECRET = process.env.TRYON_CALLBACK_SECRET || '';

async function proxyJson(path, options = {}) {
  const response = await fetch(`${TRYON_API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, ok: response.ok, data };
}

// POST /api/tryon/save-snapshot
exports.saveSnapshot = async (req, res) => {
  try {
    const { product_id, snapshot_url } = req.body;
    if (!product_id || !snapshot_url) {
      return res.status(400).json({ message: 'Product ID and snapshot are required.' });
    }
    const session = await TryOnSession.create({
      user_id: req.user._id, product_id, snapshot_url
    });
    res.status(201).json({ message: 'Snapshot saved.', session });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/tryon/history
exports.getHistory = async (req, res) => {
  try {
    const sessions = await TryOnSession.find({ user_id: req.user._id })
      .populate('product_id', 'name image_url')
      .sort({ created_at: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/tryon/health — proxy to eCommerce Virtual Try-On API (FASHN VTON v1.5)
exports.getHealth = async (req, res) => {
  try {
    const { status, data } = await proxyJson('/api/health');
    res.status(status).json(data);
  } catch (error) {
    res.status(503).json({
      status: 'unavailable',
      model_loaded: false,
      message: 'Virtual Try-On service is not running. Start fashn-vton-1.5/tryon_server.py on port 2100.',
      error: error.message
    });
  }
};

// POST /api/tryon/ai-try-on — dispatches a try-on job and returns immediately;
// the relay calls back to /api/tryon/callback/:jobId once the result (which
// can take 1-3 minutes on the GPU) is ready. The client polls /api/tryon/status/:jobId.
exports.aiTryOn = async (req, res) => {
  const { person_image, garment_image, garment_image_url, garment_description, garment_category, denoise_steps, seed } = req.body;
  if (!person_image) {
    return res.status(400).json({ success: false, message: 'A photo of yourself is required.' });
  }
  if (!garment_image && !garment_image_url) {
    return res.status(400).json({ success: false, message: 'A garment image is required.' });
  }

  let job;
  try {
    job = await TryOnJob.create({ user_id: req.user._id, status: 'pending' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Could not start try-on job.', error: error.message });
  }

  const callbackUrl = `${req.protocol}://${req.get('host')}/api/tryon/callback/${job._id}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${TRYON_API_URL}/api/ai-try-on-async`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        person_image, garment_image, garment_image_url,
        garment_description: garment_description || '',
        garment_category: garment_category || '',
        denoise_steps: denoise_steps || 30,
        seed: seed ?? 42,
        job_id: String(job._id),
        callback_url: callbackUrl,
        callback_secret: TRYON_CALLBACK_SECRET
      }),
      signal: controller.signal
    });
    if (!response.ok) {
      job.status = 'error';
      job.message = 'The try-on service rejected the job.';
      await job.save();
      return res.status(502).json({ success: false, message: job.message, jobId: job._id });
    }
  } catch (error) {
    job.status = 'error';
    job.message = error.name === 'AbortError'
      ? 'The AI try-on service did not respond in time.'
      : 'AI Try-On API unavailable. Make sure the eCommerce API is running.';
    await job.save();
    return res.status(503).json({ success: false, message: job.message, jobId: job._id });
  } finally {
    clearTimeout(timeoutId);
  }

  res.status(202).json({ success: true, jobId: job._id, status: 'pending' });
};

// POST /api/tryon/callback/:jobId — called by the eCommerce API relay (not the
// browser) once a dispatched job finishes. Protected by a shared secret instead
// of user auth, since the caller isn't a logged-in user.
exports.aiTryOnCallback = async (req, res) => {
  if (!TRYON_CALLBACK_SECRET || req.headers['x-callback-secret'] !== TRYON_CALLBACK_SECRET) {
    return res.status(403).json({ message: 'Invalid callback secret.' });
  }
  try {
    const job = await TryOnJob.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    const { success, result_image, message } = req.body;
    job.status = success ? 'done' : 'error';
    if (result_image) job.result_image = result_image;
    if (message) job.message = message;
    await job.save();
    res.json({ received: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

// GET /api/tryon/status/:jobId — the client polls this until status is done/error
exports.getJobStatus = async (req, res) => {
  try {
    const job = await TryOnJob.findOne({ _id: req.params.jobId, user_id: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    res.json({
      jobId: job._id,
      status: job.status,
      result_image: job.result_image,
      message: job.message
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

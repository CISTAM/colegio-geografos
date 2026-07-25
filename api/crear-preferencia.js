// Función serverless (Vercel): crea la preferencia de pago en MercadoPago para
// la cuota de incorporación al Colegio ($20.000 CLP, monto fijo) y devuelve la
// URL de checkout (init_point). El Access Token nunca se expone al navegador,
// solo vive en esta función, y debe ser el de la cuenta MercadoPago OFICIAL
// del Colegio, no una personal.
const CUOTA_INCORPORACION = 20000;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) {
    console.error('❌ MP_ACCESS_TOKEN no está configurado en el servidor.');
    return res.status(500).json({ error: 'Servidor no configurado' });
  }

  const { nombre, correo } = req.body || {};
  const correoValido = typeof correo === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  if (!nombre || !correoValido) {
    return res.status(400).json({ error: 'Datos de solicitante inválidos' });
  }

  const proto = req.headers['x-forwarded-proto'] || 'http';
  const base = `${proto}://${req.headers.host}`;

  const preferencia = {
    items: [
      {
        id: 'cuota-incorporacion',
        title: 'Cuota de incorporación: Colegio de Geógrafas y Geógrafos de Chile A.G.',
        quantity: 1,
        currency_id: 'CLP',
        unit_price: CUOTA_INCORPORACION,
      },
    ],
    payer: { name: nombre, email: correo },
    back_urls: {
      success: `${base}/gracias.html`,
      pending: `${base}/gracias.html`,
      failure: `${base}/gracias.html`,
    },
    external_reference: correo,
  };

  try {
    const upstream = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(preferencia),
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      console.error('❌ MercadoPago rechazó la preferencia:', data);
      return res.status(502).json({ error: 'No se pudo crear el pago' });
    }
    res.status(200).json({ init_point: data.init_point });
  } catch (err) {
    console.error('❌ Error creando preferencia MercadoPago:', err.message);
    res.status(502).json({ error: 'No se pudo contactar a MercadoPago' });
  }
};

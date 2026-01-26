import { VercelRequest, VercelResponse } from '@vercel/node';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET as string, {
  apiVersion: '2022-11-15',
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { items, success_url, cancel_url, metadata } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'No items provided' });
    }

    const line_items = items.map((it: any) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: it.name,
        },
        unit_amount: Math.round((it.price || 0) * 100),
      },
      quantity: it.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: success_url || `${process.env.PUBLIC_URL || 'http://localhost:5173'}/checkout?success=true`,
      cancel_url: cancel_url || `${process.env.PUBLIC_URL || 'http://localhost:5173'}/checkout?canceled=true`,
      metadata: metadata || {},
    });

    return res.status(200).json({ id: session.id });
  } catch (err: any) {
    console.error('Stripe create session error', err);
    return res.status(500).json({ error: err.message });
  }
}

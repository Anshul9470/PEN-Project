export default async function handler(req, res) {
  const { location } = req.query;

  if (!location) {
    return res.status(400).json({ error: 'Location is required' });
  }

  try {
    // Example fake data (you can replace this with UK Land Registry or Zoopla API later)
    const sampleData = [
      { id: 1, address: '123 High Street', price: 350000, city: location },
      { id: 2, address: '45 Green Road', price: 280000, city: location },
    ];

    res.status(200).json({ success: true, data: sampleData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}

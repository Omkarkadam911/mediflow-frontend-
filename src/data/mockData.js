export const medicines = [
  { id: 1, name: 'Amoxicillin 500mg', category: 'Antibiotics', quantity: 1200, unit: 'Capsules', price: 0.45, expiry: '2026-08-15', supplier: 'PharmaCorp', status: 'In Stock' },
  { id: 2, name: 'Paracetamol 500mg', category: 'Analgesics', quantity: 3500, unit: 'Tablets', price: 0.12, expiry: '2027-03-20', supplier: 'MediSupply', status: 'In Stock' },
  { id: 3, name: 'Metformin 850mg', category: 'Antidiabetics', quantity: 80, unit: 'Tablets', price: 0.30, expiry: '2026-11-10', supplier: 'HealthPlus', status: 'Low Stock' },
  { id: 4, name: 'Atorvastatin 20mg', category: 'Cardiovascular', quantity: 450, unit: 'Tablets', price: 0.75, expiry: '2026-06-30', supplier: 'PharmaCorp', status: 'In Stock' },
  { id: 5, name: 'Omeprazole 20mg', category: 'Gastrointestinal', quantity: 0, unit: 'Capsules', price: 0.55, expiry: '2026-09-05', supplier: 'MediSupply', status: 'Out of Stock' },
  { id: 6, name: 'Amlodipine 5mg', category: 'Cardiovascular', quantity: 60, unit: 'Tablets', price: 0.40, expiry: '2027-01-15', supplier: 'GlobalMeds', status: 'Low Stock' },
  { id: 7, name: 'Ibuprofen 400mg', category: 'Analgesics', quantity: 2800, unit: 'Tablets', price: 0.18, expiry: '2027-05-22', supplier: 'HealthPlus', status: 'In Stock' },
  { id: 8, name: 'Ciprofloxacin 250mg', category: 'Antibiotics', quantity: 320, unit: 'Tablets', price: 0.60, expiry: '2026-12-01', supplier: 'PharmaCorp', status: 'In Stock' },
  { id: 9, name: 'Salbutamol Inhaler', category: 'Respiratory', quantity: 45, unit: 'Inhalers', price: 8.50, expiry: '2026-07-18', supplier: 'RespiCare', status: 'Low Stock' },
  { id: 10, name: 'Losartan 50mg', category: 'Cardiovascular', quantity: 900, unit: 'Tablets', price: 0.35, expiry: '2027-02-28', supplier: 'GlobalMeds', status: 'In Stock' },
  { id: 11, name: 'Cetirizine 10mg', category: 'Antihistamines', quantity: 1100, unit: 'Tablets', price: 0.20, expiry: '2027-04-10', supplier: 'MediSupply', status: 'In Stock' },
  { id: 12, name: 'Fluoxetine 20mg', category: 'Antidepressants', quantity: 0, unit: 'Capsules', price: 0.90, expiry: '2026-10-25', supplier: 'HealthPlus', status: 'Out of Stock' },
  { id: 13, name: 'Azithromycin 500mg', category: 'Antibiotics', quantity: 180, unit: 'Tablets', price: 1.20, expiry: '2026-08-30', supplier: 'PharmaCorp', status: 'In Stock' },
  { id: 14, name: 'Insulin Glargine', category: 'Antidiabetics', quantity: 35, unit: 'Vials', price: 28.00, expiry: '2026-05-15', supplier: 'BioMed', status: 'Low Stock' },
  { id: 15, name: 'Prednisolone 5mg', category: 'Corticosteroids', quantity: 600, unit: 'Tablets', price: 0.25, expiry: '2027-06-20', supplier: 'GlobalMeds', status: 'In Stock' },
  { id: 16, name: 'Warfarin 5mg', category: 'Anticoagulants', quantity: 75, unit: 'Tablets', price: 0.50, expiry: '2026-09-12', supplier: 'BioMed', status: 'Low Stock' },
  { id: 17, name: 'Simvastatin 40mg', category: 'Cardiovascular', quantity: 720, unit: 'Tablets', price: 0.45, expiry: '2027-03-08', supplier: 'MediSupply', status: 'In Stock' },
  { id: 18, name: 'Pantoprazole 40mg', category: 'Gastrointestinal', quantity: 420, unit: 'Tablets', price: 0.65, expiry: '2026-11-30', supplier: 'HealthPlus', status: 'In Stock' },
  { id: 19, name: 'Doxycycline 100mg', category: 'Antibiotics', quantity: 0, unit: 'Capsules', price: 0.80, expiry: '2026-07-05', supplier: 'PharmaCorp', status: 'Out of Stock' },
  { id: 20, name: 'Levothyroxine 50mcg', category: 'Thyroid', quantity: 850, unit: 'Tablets', price: 0.30, expiry: '2027-01-25', supplier: 'BioMed', status: 'In Stock' },
];

export const stockTrend = [
  { date: 'Mar 1', value: 14200 },
  { date: 'Mar 3', value: 13850 },
  { date: 'Mar 5', value: 13600 },
  { date: 'Mar 7', value: 14100 },
  { date: 'Mar 9', value: 13900 },
  { date: 'Mar 11', value: 14300 },
  { date: 'Mar 13', value: 14039 },
];

export const monthlyUsage = [
  { month: 'Sep', units: 4200 },
  { month: 'Oct', units: 3800 },
  { month: 'Nov', units: 4600 },
  { month: 'Dec', units: 5100 },
  { month: 'Jan', units: 4400 },
  { month: 'Feb', units: 4900 },
  { month: 'Mar', units: 3200 },
];

export const categoryData = [
  { name: 'Antibiotics', value: 1700 },
  { name: 'Analgesics', value: 6300 },
  { name: 'Cardiovascular', value: 2070 },
  { name: 'Antidiabetics', value: 115 },
  { name: 'Gastrointestinal', value: 420 },
  { name: 'Others', value: 3434 },
];

export const recentActivity = [
  { id: 1, action: 'Stock updated', item: 'Paracetamol 500mg', time: '2 min ago', type: 'update' },
  { id: 2, action: 'Low stock alert', item: 'Metformin 850mg', time: '15 min ago', type: 'alert' },
  { id: 3, action: 'New batch received', item: 'Amoxicillin 500mg', time: '1 hr ago', type: 'add' },
  { id: 4, action: 'Out of stock', item: 'Omeprazole 20mg', time: '3 hrs ago', type: 'alert' },
  { id: 5, action: 'Stock updated', item: 'Ibuprofen 400mg', time: '5 hrs ago', type: 'update' },
];

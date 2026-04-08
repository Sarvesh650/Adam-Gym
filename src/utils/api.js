// Mock API utility for demonstration
export const postInquiry = async (data) => {
  console.log('Sending inquiry to API...', data);
  // In a real app, this would be:
  // const res = await fetch('http://localhost:5000/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // });
  // return res.json();
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Inquiry sent successfully!' });
    }, 1500);
  });
};

export const getPlans = async () => {
  return [
    { id: 1, name: 'Basic', price: 1000, bestValue: true },
    { id: 2, name: 'Premium', price: 2500 }
  ];
};

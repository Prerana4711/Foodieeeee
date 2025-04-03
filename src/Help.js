import React from 'react'

const Help = () => {
    return (
        <div className=" w-screen h-[100%] mx-auto pl-10 p-6 bg-yellow-100 text-gray-500">
          <h1 className="text-3xl font-bold text-center mb-8 text-yellow-500 underline">Help & Support</h1>
    
          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-500 underline">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">How do I place an order?</h3>
                <p>To place an order, simply browse our menu, select your items, and click on the "Order Now" button. You'll be prompted to log in or sign up, and then you can proceed with payment and checkout.</p>
              </div>
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">Can I track my order?</h3>
                <p>Yes! Once your order is placed, you can track its status in real-time through the app. You'll receive updates about when your food is on its way and when it will arrive.</p>
              </div>
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">What should I do if my order is incorrect?</h3>
                <p>If there’s an issue with your order, please contact our support team immediately through the "Help & Support" section in the app. We will work to resolve the issue as quickly as possible.</p>
              </div>
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">How can I update my payment information?</h3>
                <p>You can update your payment information in the "Account Settings" section of the app. From there, select "Payment Methods" and update your details.</p>
              </div>
            </div>
          </section>
    
          <section className="mb-6">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-500 underline">Contact Support</h2>
            <p className='hover:text-2xl transiton-all duration-1000'>If you need further assistance, please don’t hesitate to reach out to our support team. We are here to help!</p>
            <ul className="mt-4 space-y-2">
              <li className='hover:text-2xl transiton-all duration-1000'><strong className='text-yellow-500'>Email:</strong> support@foodieapp.com</li>
              <li className='hover:text-2xl transiton-all duration-1000'><strong className='text-yellow-500'>Phone:</strong> +91 8009699843</li>
              <li className='hover:text-2xl transiton-all duration-1000'><strong className='text-yellow-500'>Live Chat:</strong> Available through the app</li>
            </ul>
          </section>
    
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-500 underline">Troubleshooting</h2>
            <div className="space-y-4">
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">App is not loading or crashing</h3>
                <p>Try restarting the app or reinstalling it. If the issue persists, please contact us via email or chat for further assistance.</p>
              </div>
              <div className='hover:text-2xl transiton-all duration-1000'>
                <h3 className="text-lg font-medium text-yellow-500 underline">Payment issues</h3>
                <p>If your payment is unsuccessful, check your payment details and try again. If the issue continues, please reach out to our support team for assistance.</p>
              </div>
            </div>
          </section>
        </div>
      );
    
}

export default Help

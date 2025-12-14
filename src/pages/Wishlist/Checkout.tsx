import { Check, CreditCard } from "lucide-react";
import React from "react";

const WishlistPage: React.FC = () => {

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
<div className="mx-auto p-6 -mt-10 bg-[#E7F3F9] w-screen h-32 flex flex-col items-center justify-center text-black bg-cover bg-center">
  <h1 className="text-2xl font-bold mb-2">
    CheckOut
  </h1>
  <p>checkout</p>
</div>

      
        <div className=" container w-[80%] mx-auto px-6 flex justify-center items-center p-8">
    {/* <div className="min-h-screen bg-gray-50 flex justify-center items-center p-8"> */}
      <div className=" rounded-xl grid grid-cols-1 md:grid-cols-2 gap-28 p-8 w-full ">
        {/* Payment Section */}
        <div>
          <h2 className="text-lg text-[#1D2026] font-semibold mb-4">Payment Method</h2>

          {/* Saved Cards */}
          <div className="space-y-3 mb-4">
            <label className="flex items-center p-3 border rounded-lg cursor-pointer">
              <div className="flex justify-between w-full">
                  <img
        src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
        alt="Visa"
        className="h-[10px] w-[31px]"
      />
                <span className="text-[#4E5566]">4855 **** **** ****</span>
                <span className="text-[#4E5566]">04/24</span>
                <span className="text-[#4E5566]">Vako Shvili</span>
              </div>
            </label>

            <label className="flex items-center p-3 border rounded-lg cursor-pointer">
              <div className="flex justify-between w-full">
 <img
        src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
        alt="Mastercard"
        className="h-[32px] w-[32px]"
      />                <span className="text-[#4E5566]">5795 **** **** ****</span>
                <span className="text-[#4E5566]">04/24</span>
                <span className="text-[#4E5566]">Vako Shvili</span>
              </div>
            </label>


            <label className="flex items-center p-3 border rounded-lg cursor-pointer">
              <img
        src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
        alt="Paypal"
        className="h-[50px] w-[50px]"
      />
              <span className="text-[#8C94A3]">You will be redirected to PayPal site after reviewing your order.</span>
            </label>
          </div>

          {/* New Payment Card */}
         <button className="w-full border rounded-lg p-3 text-left flex items-center justify-between mb-4">
  {/* icon + text */}
  <span className="flex items-center gap-2 text-[#4E5566]">
    <CreditCard className="w-6 h-6 text-[#3B99CC]"/>
    New Payment Cards
  </span>

  {/* plus sign */}

<Check className="w-6 h-6 text-white bg-[#3B99CC] rounded-full p-1" />

</button>


          {/* Card Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1 text-[#1D2026]">Name</label>
              <input
  type="text"
  placeholder="Name on card"
  className="w-full border rounded-lg p-3"
  style={{ color: "#8C94A3" }}
/>

            </div>

            <div>
              <label className="block text-sm mb-1 text-[#1D2026]">Card Number</label>

              <div className="relative w-full">
  {/* Icon */}
  <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center">
    <CreditCard className="w-5 h-5 text-[#3B99CC]" />

    {/* Vertical Line */}
    <span className="h-5 border-l border-gray-300 ml-2"></span>
  </span>

  {/* Input */}
  <input
    type="text"
    placeholder="Label"
    className="w-full border rounded-lg p-2 pl-14 placeholder-[#8C94A3] text-gray-800"
  />
</div>

            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#1D2026] text-sm mb-1">MM / YY</label>
                <input
                  type="text"
                  placeholder="MM / YY"
                  className="w-full border rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block font-medium text-[#1D2026] text-sm mb-1">CVC</label>
                <input
                  type="text"
                  placeholder="Security Code"
                  className="w-full border rounded-lg p-2"
                />
              </div>
            </div>

            <label className="flex items-center space-x-2 text-sm">
              <input type="checkbox" className="w-[16px] h-[16px]" defaultChecked />
              <span className="text-[#4E5566] font-serif">Remember this card, save it on my card list</span>
            </label>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="border  pl-8">
          <h2 className="text-lg font-semibold  p-2 -ml-5 text-[#1D2026]">Courses</h2>

          {/* Courses List */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-4">
              <img
                src="https://picsum.photos/80"
                alt="course"
                className="w-[100px] h-[75px] rounded object-cover"
              />
              <div>
                <p className="text-sm font-normal text-[#cbcbda]">
                  Course by: <span className=" text-[#4E5566]">Courtney Henry</span>
                </p>
                <p className="text-sm font-normal text-[#1D2026]">
                  Graphic Design Masterclass - Learn GREAT Design
                </p>
                <p className="text-[#3B99CC] font-semibold">$13.00</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <img
                src="https://picsum.photos/81"
                alt="course"
                className="w-[100px] h-[75px] rounded object-cover"
              />
              <div>
             
                <p className="text-sm font-normal text-[#cbcbda]">
                  Course by: <span className=" text-[#4E5566]">Marvin McKinney</span>
                </p>
                <p className="text-sm font-normal text-[#1D2026]">
                  Learn Python Programming Masterclass
                </p>
                                <p className="text-[#3B99CC] font-semibold">$30.00</p>

              </div>
            </div>

            <div className="flex items-center space-x-4">
              <img
                src="https://picsum.photos/82"
                alt="course"
                className="w-[100px] h-[75px] rounded object-cover"
              />
              <div>
                <p className="text-sm font-normal text-[#cbcbda]">
                  Course by: <span className=" text-[#4E5566]"> Jacob Jones</span>
                </p>
                <p className="text-sm font-normal text-[#1D2026]">
                  Instagram Marketing 2021: Complete Guide To Instagram
                </p>
                <p className="text-[#3B99CC]  font-semibold">
                  $32.00{" "}
                  <span className="line-through text-gray-400 ml-2">$62.00</span>
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className=" p-5 w-full">
          <div className="border-t pt-4  space-y-2 text-sm">
            <h4 className="text-lg font-semibold p-1 -ml-2 text-[#1D2026]">Order Summery</h4>
            <div className="flex justify-between">
              <span className="text-[#6E7485]">Subtotal</span>
              <span className="text-[#1D2026] font-medium">$81.97 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E7485]">Coupon Discount</span>
              <span className="text-[#1D2026] font-medium">8%</span>
            </div>
          </div>

          <div className="border-t p-2 flex justify-between font-semibold text-lg mt-4">
            <span className="text-[#202029]">Total:</span>
            <span className="text-[#202029] font-medium">$75.00 USD</span>
          </div>

          <button className="mt-6 w-full bg-[#3B99CC] text-white py-3 rounded-lg font-semibold">
            Complete Payment
          </button>
        </div>
      </div>
      </div>
    </div>
      {/* </div> */}


    </div>
  );
};

export default WishlistPage;

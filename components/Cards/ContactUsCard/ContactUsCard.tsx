// "use client";

// import React, { useState } from "react";

// // Inline SVG Icon Components (No 3rd party libs)
// const IconPlane = () => (
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
//   </svg>
// );
// const IconUser = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
//     <circle cx="12" cy="7" r="4" />
//   </svg>
// );
// const IconMail = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <rect width="20" height="16" x="2" y="4" rx="2" />
//     <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
//   </svg>
// );
// const IconPhone = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
//   </svg>
// );
// const IconHash = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <line x1="4" x2="20" y1="9" y2="9" />
//     <line x1="4" x2="20" y1="15" y2="15" />
//     <line x1="10" x2="8" y1="3" y2="21" />
//     <line x1="16" x2="14" y1="3" y2="21" />
//   </svg>
// );
// const IconCalendar = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
//     <line x1="16" x2="16" y1="2" y2="6" />
//     <line x1="8" x2="8" y1="2" y2="6" />
//     <line x1="3" x2="21" y1="10" y2="10" />
//   </svg>
// );
// const IconCheck = () => (
//   <svg
//     width="60"
//     height="60"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
//     <polyline points="22 4 12 14.01 9 11.01" />
//   </svg>
// );

// export const ContactUsCard = ({
//   record,
//   style,
// }: {
//   record?: any;
//   style?: React.CSSProperties;
// }) => {
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [formData, setFormData] = useState({
//     fname: record?.fname || "",
//     mail: record?.mail || "",
//     phoneNumber: record?.phoneNumber || "",
//     flightNumber: record?.flightNumber || "",
//     bookingNumber: record?.bookingNumber || "",
//     depatDate: record?.depatDate || "",
//     message: record?.message || "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitted(true);
//   };

//   if (isSubmitted) {
//     return (
//       <div
//         style={style}
//         className="w-full max-w-[350px] p-8 rounded-[2rem] bg-white shadow-xl border border-gray-100 flex flex-col items-center text-center animate-in zoom-in-95 duration-500 font-sans"
//       >
//         <div style={{ color: "var(--cb-accent)" }} className="mb-4">
//           <IconCheck />
//         </div>
//         <h3 className="text-xl font-bold text-gray-800 tracking-tight">
//           Request Received!
//         </h3>
//         <p className="text-sm text-gray-500 mt-2">
//           Thanks {formData.fname}! Our team will review your booking{" "}
//           <b>{formData.bookingNumber}</b> and reply shortly.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div
//       style={style}
//       className="w-full max-w-[350px] overflow-hidden rounded-[2rem] bg-white shadow-xl border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans"
//     >
//       {/* Form Header */}
//       <div
//         style={{
//           background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
//         }}
//         className="p-6 text-white"
//       >
//         <div className="flex items-center justify-between mb-1">
//           <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">
//             Customer Support
//           </span>
//           <div className="opacity-80">
//             <IconPlane />
//           </div>
//         </div>
//         <h3 className="text-xl font-bold tracking-tight">Contact Us</h3>
//       </div>

//       <form onSubmit={handleSubmit} className="p-5 space-y-3">
//         {/* Full Name */}
//         <div className="relative">
//           <div className="absolute left-3 top-3 text-gray-400">
//             <IconUser />
//           </div>
//           <input
//             required
//             name="fname"
//             placeholder="Full Name"
//             value={formData.fname}
//             onChange={handleChange}
//             className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all"
//           />
//         </div>

//         {/* Mail & Phone Row */}
//         <div className="grid grid-cols-2 gap-2">
//           <div className="relative">
//             <div className="absolute left-3 top-3 text-gray-400">
//               <IconMail />
//             </div>
//             <input
//               required
//               type="email"
//               name="mail"
//               placeholder="Email"
//               value={formData.mail}
//               onChange={handleChange}
//               className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all"
//             />
//           </div>
//           <div className="relative">
//             <div className="absolute left-3 top-3 text-gray-400">
//               <IconPhone />
//             </div>
//             <input
//               required
//               name="phoneNumber"
//               placeholder="Phone"
//               value={formData.phoneNumber}
//               onChange={handleChange}
//               className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all"
//             />
//           </div>
//         </div>

//         {/* Flight Info Row */}
//         <div className="grid grid-cols-2 gap-2">
//           <div className="relative">
//             <div className="absolute left-3 top-3 text-gray-400">
//               <IconHash />
//             </div>
//             <input
//               name="flightNumber"
//               placeholder="Flight No."
//               value={formData.flightNumber}
//               onChange={handleChange}
//               className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all"
//             />
//           </div>
//           <div className="relative">
//             <div className="absolute left-3 top-3 text-gray-400">
//               <IconHash />
//             </div>
//             <input
//               required
//               name="bookingNumber"
//               placeholder="Booking No."
//               value={formData.bookingNumber}
//               onChange={handleChange}
//               className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all"
//             />
//           </div>
//         </div>

//         {/* Departure Date Picker */}
//         <div className="relative">
//           <div className="absolute left-3 top-3 text-gray-400">
//             <IconCalendar />
//           </div>
//           <input
//             required
//             type="date"
//             name="depatDate"
//             value={formData.depatDate}
//             onChange={handleChange}
//             className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all text-gray-500"
//           />
//           {!formData.depatDate && (
//             <span className="absolute left-10 top-3 text-sm text-gray-400 pointer-events-none"></span>
//           )}
//         </div>

//         {/* Message Area */}
//         <textarea
//           name="message"
//           rows={2}
//           placeholder="How can we help you?"
//           value={formData.message}
//           onChange={handleChange}
//           className="w-full px-4 py-3 text-sm border border-gray-100 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--cb-primary)] transition-all resize-none font-sans"
//         />

//         {/* Gradient Submit Button */}
//         <button
//           type="submit"
//           style={{
//             background: `linear-gradient(to top right, var(--cb-primary), var(--cb-secondary), var(--cb-accent))`,
//           }}
//           className="w-full text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg hover:brightness-110 transition-all active:scale-95"
//         >
//           Send Message
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ContactUsCard;

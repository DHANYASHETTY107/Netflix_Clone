// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-white text-center py-3 mt-5">
//       <div className="container">
//         <p className="mb-0">© {new Date().getFullYear()} Netflix Clone. All rights reserved.</p>
       
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import React from "react";

function Footer() {
  // Get the current year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <p>
          © {currentYear} Netflix Clone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

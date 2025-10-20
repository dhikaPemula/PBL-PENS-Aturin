import { Link } from 'react-router-dom';

const TermsDisclaimer = ({ className = "" }) => {
  return (
    <div className={`text-center text-sm text-gray-600 ${className}`}>
      <p>
        Dengan melanjutkan, Anda menyetujui{' '}
        <Link 
          to="/terms-and-conditions" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          Syarat & Ketentuan
        </Link>
        {' '}serta{' '}
        <Link 
          to="/privacy-policy" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          Kebijakan Privasi
        </Link>
        {' '}kami.
      </p>
    </div>
  );
};

export default TermsDisclaimer;
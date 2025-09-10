import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const FindUs = () => {
  return (
    <div>
      <h2 className="mb-2 font-semibold">Find Us On</h2>
      <div className="join join-vertical *:bg-base-100 flex flex-col">
        <button className="btn join-item justify-start gap-2">
          <FaFacebook /> Facebook
        </button>
        <button className="btn join-item justify-start gap-2">
          <FaXTwitter /> Twitter
        </button>
        <button className="btn join-item justify-start gap-2">
          <FaInstagram /> Instagram
        </button>
      </div>
    </div>
  );
};

export default FindUs;

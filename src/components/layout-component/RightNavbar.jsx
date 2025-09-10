import SocialLogin from "../SocialLogin";
import FindUs from "../FindUs";

const RightNavbar = () => {
  return (
    <div className="flex flex-col gap-5">
      <SocialLogin />
      <FindUs />
    </div>
  );
};

export default RightNavbar;

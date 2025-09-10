import { FaGoogle, FaGithub } from "react-icons/fa";

const SocialLogin = () => {
  return (
    <div>
      <h2 className="mb-2 font-semibold">Login with</h2>
      <div className="flex flex-col gap-2 *:w-full">
        <button className="btn flex items-center gap-2">
          <FaGoogle /> Login with Google
        </button>
        <button className="btn flex items-center gap-2">
          <FaGithub /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;

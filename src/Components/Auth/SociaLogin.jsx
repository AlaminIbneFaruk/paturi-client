
import { FaGithub,  FaGoogle } from "react-icons/fa";
import useAuth from "../../Hooks/useAuth";

const SociaLogin = () => {
  const { handleWithGoogle, handleGithubLogin } = useAuth();
  return (
    <div>
      <div className="divider -mt-2">OR</div>
      <div className="flex gap-2">
        <button
          className="btn btn-outline btn-primary rounded-full flex-1/2"
          onClick={handleWithGoogle}
        >
          <FaGoogle></FaGoogle> Google
        </button>
        <button
          className="btn btn-outline btn-primary rounded-full flex-1/2"
          onClick={handleGithubLogin}
        >
          <FaGithub></FaGithub> Github
        </button>
      </div>
    </div>
  );
};

export default SociaLogin;

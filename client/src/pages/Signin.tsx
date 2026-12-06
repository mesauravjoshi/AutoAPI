import LogIn from "@/components/Auth/LogIn";
import Helmet from "@/components/Helmet";

const LogInPage = () => {
  return <>
    <Helmet title="Sign In | Auto API" />
    <LogIn />
  </>
}

export default LogInPage;
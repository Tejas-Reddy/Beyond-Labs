import { useEffect, useState } from "react";
import type { Route } from "./+types/home";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState({
    userName: "",
    emailAddress: "",
  });
  const [isEmailError, setIsEmailError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    const userName = searchParams.get("name") || "";
    const userEmail = searchParams.get("email") || "";
    console.log(userName, userEmail, "here");
    if (!userEmail || !userName) {
      return;
    }
    setFormValues({ emailAddress: userEmail, userName: userName });
  }, [searchParams]);

  const handleValidate = () => {
    const { emailAddress, userName } = formValues;
    if (emailAddress === "" || userName === "") return;
    const validateEmail = (email: string) => {
      let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (regex.test(email)) return true;
      return false;
    };

    const isValidEmail = validateEmail(emailAddress);
    if (!isValidEmail) {
      setIsEmailError(true);
      return;
    }
    navigate(`/profile?name=${userName}&email=${emailAddress}`);
    console.log(isValidEmail);
  };
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "30vw",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <input
          placeholder="Enter your full name"
          value={formValues.userName}
          onChange={(e) => {
            setIsEmailError(false);
            setFormValues({ ...formValues, userName: e.target.value });
          }}
        />
        <input
          placeholder="Enter your email"
          value={formValues.emailAddress}
          onChange={(e) => {
            setIsEmailError(false);
            setFormValues({ ...formValues, emailAddress: e.target.value });
          }}
        />
        {isEmailError && <p>Please enter valid email address</p>}
        <button
          disabled={!formValues.emailAddress || !formValues.userName}
          onClick={handleValidate}
        >
          next
        </button>
      </div>
    </div>
  );
}

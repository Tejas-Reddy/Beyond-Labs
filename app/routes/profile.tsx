import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useNavigate } from "react-router";

const ROLES = ["Developer", "Designer", "Manager"];
const Profile = () => {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const [paramsData, setParamsData] = useState({
    name: "",
    email: "",
  });

  const [formValues, setFormValues] = useState({
    role: "",
    hasAccepted: false,
  });

  useEffect(() => {
    const userName = searchParams.get("name") || "";
    const userEmail = searchParams.get("email") || "";
    if (!userEmail || !userName) {
      navigate("/");
    }
    setParamsData({ email: userEmail, name: userName });
  }, [searchParams]);

  const handleSubmit = () => {
    console.log(formValues, paramsData);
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
        <select
          name="role"
          onClick={() => {
            console.log("first");
          }}
        >
          <option
            value=""
            onClick={() => {
              //   setFormValues({ ...formValues, role: "" });
            }}
          >
            --Please choose a role--
          </option>
          {ROLES.map((role) => (
            <option
              onClick={() => {
                console.log(role, "this is role");
                setFormValues({ ...formValues, role: role });
              }}
              value={role}
              key={role}
            >
              {role}
            </option>
          ))}
        </select>

        <div
          onClick={() => {
            setFormValues({
              ...formValues,
              hasAccepted: !formValues.hasAccepted,
            });
          }}
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <input type="checkbox" />
          <p> I Accept the terms and conditions</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={() => {
              navigate(`/?name=${paramsData.name}&email=${paramsData.email}`);
            }}
          >
            Back
          </button>
          <button
            disabled={!formValues.hasAccepted || formValues.role !== ""}
            onClick={() => {
              handleSubmit();
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

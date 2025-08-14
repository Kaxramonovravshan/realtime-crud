import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase.config";
import { ref, set } from "firebase/database";

const SignUp = () => {
  const [user, setUser] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
  });

  function signUp() {
    createUserWithEmailAndPassword(auth, user.email, user.password)
      .then((res) => {
        const database = ref(db, "users/" + res.user.uid);
        set(database, {...user, id:res.user.uid});
      })
      .catch((err) => {
        alert(err);
      });
  }

  return (
    <div className="mx-auto md:w-1/4 w-full border rounded p-3 mt-20">
      <h1 className="text-2xl mb-3">Sign Up</h1>
      <input
        onChange={(e) => setUser({ ...user, userName: e.target.value })}
        placeholder="userName..."
        className="form-control mb-2"
        type="text"
      />
      <input
        onChange={(e) => setUser({ ...user, phone: e.target.value })}
        placeholder="phone..."
        className="form-control mb-2"
        type="text"
      />
      <input
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email..."
        className="form-control mb-2"
        type="email"
      />
      <input
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password..."
        className="form-control mb-2"
        type="password"
      />
      <button onClick={signUp} className="btn btn-dark w-1/2 block mx-auto">
        sign up
      </button>
    </div>
  );
};

export default SignUp;

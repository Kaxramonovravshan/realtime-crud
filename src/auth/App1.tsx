import { Link, Route, Routes } from "react-router-dom";
import SignUp from "./SignUp";
import { onValue, ref, remove } from "firebase/database";
import { db } from "../firebase.config";
import { useEffect, useState } from "react";

const App = () => {
  useEffect(() => {
    getData();
  }, []);

  const [str, setStr] = useState<any[]>([]);

  const getData = () => {
    const database = ref(db, "users/");
    onValue(database, (snapshot) => {
      if (snapshot.exists()) {
        setStr(Object.values(snapshot.val()));
      } else {
        setStr([]);
      }
    });
  };

  const delItem = (id: any) => {
    const data = ref(db, "users/" + id);
    remove(data);
  };

  return (
    <div>
      <div className="w-full flex justify-between items-center min-h-20 p-3 bg-dark text-white">
        <h1 className="text-4xl">Logo</h1>

        <ul className="md:flex hidden gap-10">
          <li>About</li>
          <li>Product</li>
          <li>Service</li>
        </ul>

        <div>
          <Link to={"/sign-up"} className="btn btn-primary">
            sign up
          </Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {str.map((itm) => {
            return (
              <tr>
                <td>{itm.userName}</td>
                <td>{itm.phone}</td>
                <td>{itm.email}</td>
                <td>
                  <button
                    onClick={() => delItem(itm.id)}
                    className="btn btn-danger"
                  >
                    X
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default App;

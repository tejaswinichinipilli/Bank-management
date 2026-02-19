import { useState } from "react";
import { createAccount } from "../services/AccountService";

function AddAccount() {
  const [holderName, setHolderName] = useState("");
  const [balance, setBalance] = useState("");

  const handleAdd = async () => {
    if (!holderName || !balance) {
      alert("Fill all fields");
      return;
    }

    try {
      await createAccount({
        accountHolderName: holderName,
        balance: balance,
      });

      alert("Account Created Successfully!");
      setHolderName("");
      setBalance("");
    } catch (err) {
      console.error(err);
      alert("Error creating account");
    }
  };

  return (
    <div className="add-box">
      <h2>Add New Account</h2>

      <input
        type="text"
        placeholder="Account Holder Name"
        value={holderName}
        onChange={(e) => setHolderName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Initial Balance"
        value={balance}
        onChange={(e) => setBalance(e.target.value)}
      />

      <button className="purple-btn" onClick={handleAdd}>
        Create Account
      </button>
    </div>
  );
}

export default AddAccount;

// src/components/Dashboard.jsx
import { useEffect, useState } from "react";
import {
  getAllAccounts,
  createAccount,
  deleteAccount,
  deposit,
  withdraw,
} from "../services/AccountService";
import "./dashboard.css";

export default function Dashboard({ user }) {
  const [accounts, setAccounts] = useState([]);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [showAddPopup, setShowAddPopup] = useState(false);
  const [holderName, setHolderName] = useState("");
  const [initialBalance, setInitialBalance] = useState("");

  const [showSuccess, setShowSuccess] = useState(false);
  const [showDuplicate, setShowDuplicate] = useState(false);

  const [amounts, setAmounts] = useState({});

  // Load accounts initially
  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    const res = await getAllAccounts();
    setAccounts(res.data);
  };

  // Create account popup submit
  const handleCreateAccount = async () => {
    if (!holderName || !initialBalance) return;

    const exists = accounts.find(
      (acc) =>
        acc.accountHolderName.trim().toLowerCase() ===
        holderName.trim().toLowerCase()
    );

    if (exists) {
      setShowDuplicate(true);
      setTimeout(() => setShowDuplicate(false), 1500);
      return;
    }

    await createAccount({
      accountHolderName: holderName,
      balance: initialBalance,
    });

    setHolderName("");
    setInitialBalance("");
    setShowAddPopup(false);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 1500);

    loadAccounts();
  };

  // Deposit
  const handleDeposit = async (id) => {
    const amt = Number(amounts[id] || 0);
    if (amt <= 0) return;

    await deposit(id, amt);
    setAmounts({ ...amounts, [id]: "" });
    loadAccounts();
  };

  // Withdraw
  const handleWithdraw = async (id) => {
    const amt = Number(amounts[id] || 0);
    if (amt <= 0) return;
    await withdraw(id, amt);
    setAmounts({ ...amounts, [id]: "" });
    loadAccounts();
  };

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h2 className="logo">🏦</h2>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? "←" : "→"}
          </button>
        </div>

        {/* Avatar REMOVED */}

        <button className="side-btn active">
          🏠 Home
        </button>

        <button
          className="side-btn"
          onClick={() => setShowAddPopup(true)}
        >
          ➕ Add Account
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="content-area">

        {/* ⭐ NEW GREETING SECTION */}
        <h2
          style={{
            fontSize: "28px",
            marginBottom: "5px",
            textShadow: "0 0 10px rgba(165,118,255,0.7)",
          }}
        >
          Welcome, {user.fullName ? user.fullName : user.username}!
        </h2>

        <h1 className="title">Bank Dashboard</h1>

        {/* ACCOUNTS TABLE */}
        <div className="glass-box accounts-table">
          <h2>Accounts</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Holder</th>
                <th>Balance</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {accounts.map((acc) => (
                <tr key={acc.id} className="row-animate">
                  <td>{acc.id}</td>
                  <td>{acc.accountHolderName}</td>
                  <td>₹{acc.balance}.00</td>

                  <td>
                    <input
                      type="number"
                      placeholder="amount"
                      value={amounts[acc.id] || ""}
                      onChange={(e) =>
                        setAmounts({
                          ...amounts,
                          [acc.id]: e.target.value,
                        })
                      }
                    />
                  </td>

                  <td>
                    <button
                      className="btn deposit"
                      onClick={() => handleDeposit(acc.id)}
                    >
                      Deposit
                    </button>

                    <button
                      className="btn withdraw"
                      onClick={() => handleWithdraw(acc.id)}
                    >
                      Withdraw
                    </button>

                    <button
                      className="btn delete"
                      onClick={() =>
                        deleteAccount(acc.id).then(loadAccounts)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD ACCOUNT POPUP */}
      {showAddPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="popup-close" onClick={() => setShowAddPopup(false)}>
              ✖
            </button>

            <h3 style={{ marginBottom: "10px" }}>Add New Account</h3>

            <input
              type="text"
              placeholder="Account Holder Name"
              value={holderName}
              onChange={(e) => setHolderName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Initial Balance"
              value={initialBalance}
              onChange={(e) => setInitialBalance(e.target.value)}
            />

            <button
              className="side-btn active"
              style={{ marginTop: "15px" }}
              onClick={handleCreateAccount}
            >
              Create
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="purple-success">
            <div className="purple-check">✔</div>
            <div className="purple-text">Account Created Successfully!</div>
          </div>
        </div>
      )}

      {/* DUPLICATE WARNING POPUP */}
      {showDuplicate && (
        <div className="success-overlay">
          <div className="duplicate-popup">
            <div className="duplicate-icon">⚠</div>
            <div className="duplicate-text">
              Account with this name already exists!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

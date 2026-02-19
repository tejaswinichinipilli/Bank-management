import { useEffect, useState } from "react";
import {
  getAllAccounts,
  deleteAccount,
  deposit,
  withdraw,
  createAccount,
} from "../services/AccountService";
import "./dashboard.css";

function AccountList() {
  const [accounts, setAccounts] = useState([]);
  const [holderName, setHolderName] = useState("");
  const [initialBalance, setInitialBalance] = useState("");
  const [amounts, setAmounts] = useState({});
  const [activePage, setActivePage] = useState("home");

  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Popups
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDuplicate, setShowDuplicate] = useState(false);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    const response = await getAllAccounts();
    setAccounts(response.data);
  };

  // CREATE ACCOUNT HANDLER
  const handleCreateAccount = async () => {
    if (!holderName || !initialBalance) {
      alert("Fill all fields");
      return false;
    }

    // CHECK DUPLICATE
    const exists = accounts.some(
      (acc) =>
        acc.accountHolderName.toLowerCase() === holderName.toLowerCase()
    );

    if (exists) {
      setShowDuplicate(true);

      // Auto hide duplicate popup
      setTimeout(() => setShowDuplicate(false), 2000);

      return false;
    }

    // CREATE ACCOUNT
    await createAccount({
      accountHolderName: holderName,
      balance: initialBalance,
    });

    setHolderName("");
    setInitialBalance("");
    loadAccounts();

    return true;
  };

  return (
    <div className="dashboard-container">

      {/* -------------------------------- Sidebar -------------------------------- */}
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? "⬅️" : "➡️"}
          </button>
          <h2 className="logo">{sidebarOpen && "🏦 Bank"}</h2>
        </div>

        <button
          className={`side-btn ${activePage === "home" ? "active" : ""}`}
          onClick={() => setActivePage("home")}
        >
          🏠 {sidebarOpen && "Home"}
        </button>

        <button
          className="side-btn"
          onClick={() => setShowAddPopup(true)}
        >
          ➕ {sidebarOpen && "Add Account"}
        </button>
      </div>

      {/* -------------------------- Add Account Popup -------------------------- */}
      {showAddPopup && (
        <div className="popup-overlay">
          <div className="popup-box popup-animate">

            <button className="popup-close" onClick={() => setShowAddPopup(false)}>
              ✖
            </button>

            <h2>Create New Account</h2>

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
              className="glow-btn"
              onClick={async () => {
                const created = await handleCreateAccount();

                if (created) {
                  setShowSuccess(true);
                  setShowAddPopup(false);
                  setActivePage("home");

                  setTimeout(() => setShowSuccess(false), 1800);
                }
              }}
            >
              Create Account
            </button>
          </div>
        </div>
      )}

      {/* -------------------------- SUCCESS POPUP -------------------------- */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-popup purple-success popup-animate">
            <div className="success-icon purple-check">✔</div>
            <h3 className="purple-text">Account Created!</h3>
          </div>
        </div>
      )}

      {/* -------------------------- DUPLICATE POPUP -------------------------- */}
      {showDuplicate && (
        <div className="success-overlay">
          <div className="duplicate-popup popup-animate">
            <div className="duplicate-icon">⚠️</div>
            <h3 className="duplicate-text">Account with this name already exists!</h3>
          </div>
        </div>
      )}

      {/* -------------------------------- Main Content -------------------------------- */}
      <div className="content-area">
        <h1 className="title">Bank Dashboard</h1>

        {activePage === "home" && (
          <div className="accounts-table glass-box fade-in">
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
                          setAmounts({ ...amounts, [acc.id]: e.target.value })
                        }
                      />
                    </td>

                    <td className="actions">
                      <button
                        className="btn deposit"
                        onClick={() =>
                          deposit(acc.id, Number(amounts[acc.id])).then(loadAccounts)
                        }
                      >
                        Deposit
                      </button>

                      <button
                        className="btn withdraw"
                        onClick={() =>
                          withdraw(acc.id, Number(amounts[acc.id])).then(loadAccounts)
                        }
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
        )}
      </div>

    </div>
  );
}

export default AccountList;

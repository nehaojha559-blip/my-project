
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // Sidebar
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // Balance and transactions
  const [balance, setBalance] = useState(() => {
    return Number(localStorage.getItem("balance")) || 0;
  });

  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  // Form states
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem("balance", balance);
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [balance, transactions]);

  // Sidebar menu
  const menuItems = [
    "Dashboard",
    "My Accounts",
    "Transfer Money",
    "Transactions",
    "Cards",
    "Settings",
  ];

  // Currency format
  const formatMoney = (amount) => {
    return Number(amount).toLocaleString("en-IN");
  };

  // Add new transaction
  function addTransaction(name, type, amount) {
    const newTransaction = {
      id: Date.now(),
      name,
      date: new Date().toLocaleDateString("en-IN"),
      type,
      amount,
      status: "Completed",
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  }

  // Deposit Money
  function handleDeposit(e) {
    e.preventDefault();

    const value = Number(depositAmount);

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Please enter a valid deposit amount.");
      return;
    }

    setBalance((prev) => prev + value);

    addTransaction("Money Deposit", "Credit", value);

    setDepositAmount("");
    setMessage("Money deposited successfully!");
  }

  // Withdraw Money
  function handleWithdraw(e) {
    e.preventDefault();

    const value = Number(withdrawAmount);

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Please enter a valid withdrawal amount.");
      return;
    }

    if (value > balance) {
      setMessage("Insufficient balance!");
      return;
    }

    setBalance((prev) => prev - value);

    addTransaction("Money Withdraw", "Debit", value);

    setWithdrawAmount("");
    setMessage("Money withdrawn successfully!");
  }

  // Transfer Money - Demo
  function handleTransfer(e) {
    e.preventDefault();

    const value = Number(transferAmount);

    if (!receiver.trim()) {
      setMessage("Please enter receiver name.");
      return;
    }

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Please enter a valid transfer amount.");
      return;
    }

    if (value > balance) {
      setMessage("Insufficient balance!");
      return;
    }

    setBalance((prev) => prev - value);

    addTransaction(
      `Transfer to ${receiver}`,
      "Debit",
      value
    );

    setTransferAmount("");
    setReceiver("");
    setMessage("Demo transfer completed successfully!");
  }

  // Total deposits
  const totalDeposits = transactions
    .filter((item) => item.type === "Credit")
    .reduce((total, item) => total + Number(item.amount), 0);

  // Total withdrawals
  const totalWithdrawals = transactions
    .filter((item) => item.type === "Debit")
    .reduce((total, item) => total + Number(item.amount), 0);

  // Logout
  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  // Quick action navigation
  function handleQuickAction(action) {
    setMessage("");

    if (action === "Deposit") {
      document.getElementById("deposit-form")?.scrollIntoView({
        behavior: "smooth",
      });
    } else if (action === "Withdraw") {
      document.getElementById("withdraw-form")?.scrollIntoView({
        behavior: "smooth",
      });
    } else if (action === "Statement") {
      setActiveMenu("Transactions");
    } else {
      setActiveMenu("Transfer Money");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">

      {/* SIDEBAR */}
      <aside className="w-full md:w-64 md:min-h-screen bg-slate-900 text-white p-6 shrink-0">

        <h1 className="text-3xl font-bold mb-12">
          Nova Bank
        </h1>

        <nav className="space-y-3">

          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveMenu(item);
                setMessage("");
              }}
              className={`w-full text-left px-5 py-3 rounded-xl border-2 transition duration-200 ${
                activeMenu === item
                  ? "bg-blue-950 border-white text-white"
                  : "bg-white text-black border-gray-300 hover:bg-blue-100"
              }`}
            >
              {item}
            </button>
          ))}

        </nav>

        <button
          onClick={handleLogout}
          className="w-full mt-10 bg-gray-600 hover:bg-gray-600 text-gray py-3 rounded-xl border-2 border-gray-300"
        >
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* HEADER */}
        <header className="flex justify-between items-center mb-12">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {activeMenu}
            </h2>

            <p className="text-gray-500 mt-2">
              Welcome back to Nova Bank!
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center font-bold">
              N
            </div>

            <div>
              <h3 className="font-bold">Neha</h3>
              <p className="text-sm text-gray-500">Customer</p>
            </div>

          </div>

        </header>

        {/* ================= DASHBOARD ================= */}
        {activeMenu === "Dashboard" && (
          <>

            {/* ACCOUNT CARDS */}
            <section className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

              <div className="bg-gradient-to-r from-blue-950 to-indigo-200 text-white p-7 rounded-2xl shadow-lg">
                <p>Total Balance</p>

                <h2 className="text-3xl font-bold mt-5">
                  ₹{formatMoney(balance)}
                </h2>

                <p className="text-sm mt-6">
                  Available Account Balance
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-950 to-indigo-200 text-white p-7 rounded-2xl shadow-lg">
                <p className="text-gray-500">Total Deposits</p>

                <h2 className="text-3xl font-bold text-green-600 mt-5">
                  ₹{formatMoney(totalDeposits)}
                </h2>

                <p className="text-sm text-gray-400 mt-6">
                  Total money deposited
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-900 to-indigo-200 text-white p-7 rounded-2xl shadow-lg">
                <p className="text-gray-500">Total Withdrawals</p>

                <h2 className="text-3xl font-bold text-white-600 mt-5">
                  ₹{formatMoney(totalWithdrawals)}
                </h2>

                <p className="text-sm text-gray-400 mt-6">
                  Total money withdrawn
                </p>
              </div>

            </section>

            {/* DEPOSIT AND WITHDRAW */}
            <section className="grid lg:grid-cols-2 gap-6 mb-8">

              {/* DEPOSIT */}
              <div
                id="deposit-form"
                className="bg-gray-300 p-7 rounded-2xl shadow"
              >
                <h3 className="text-xl font-bold text-gray-600 mb-6">
                  Deposit Money
                </h3>

                <form onSubmit={handleDeposit}>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter deposit amount"
                    value={depositAmount}
                    onChange={(e) => {
                      setDepositAmount(e.target.value);
                      setMessage("");
                    }}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-gray-500"
                    required
                  />

                  <button
                    type="submit"
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold"
                  >
                    Deposit Money
                  </button>

                </form>
              </div>

              {/* WITHDRAW */}
              <div
                id="withdraw-form"
                className="bg-gray-300 p-7 rounded-2xl shadow"
              >
                <h3 className="text-xl font-bold text-gray-600 mb-6">
                  Withdraw Money
                </h3>

                <form onSubmit={handleWithdraw}>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter withdrawal amount"
                    value={withdrawAmount}
                    onChange={(e) => {
                      setWithdrawAmount(e.target.value);
                      setMessage("");
                    }}
                    className="w-full border border-gray-300 p-3 rounded-lg mb-5 outline-none focus:ring-2 focus:ring-gray-500"
                    required
                  />

                  <button
                    type="submit"
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold"
                  >
                    Withdraw Money
                  </button>

                </form>
              </div>

            </section>

            {/* QUICK ACTIONS */}
            <section className="bg-white p-6 rounded-2xl shadow mb-8">

              <h3 className="text-xl font-bold mb-5">
                Quick Actions
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                {["Transfer Money", "Deposit", "Withdraw", "Statement"].map(
                  (action) => (
                    <button
                      key={action}
                      onClick={() => handleQuickAction(action)}
                      className="bg-blue-950 hover:bg-gray-600 text-white font-semibold p-4 rounded-xl"
                    >
                      {action}
                    </button>
                  )
                )}

              </div>

            </section>

            {/* RECENT TRANSACTIONS */}
            <TransactionTable
              transactions={transactions.slice(0, 5)}
              formatMoney={formatMoney}
            />

          </>
        )}

        {/* ================= MY ACCOUNTS ================= */}
        {activeMenu === "My Accounts" && (
          <section className="bg-white p-8 rounded-2xl shadow">

            <h3 className="text-xl font-bold mb-6">
              My Bank Account
            </h3>

            <div className="bg-gradient-to-r from-gray-950 to-indigo-200 text-white p-8 rounded-2xl max-w-xl">

              <p className="text-lg font-bold">Nova Bank</p>

              <p className="mt-10 text-xl tracking-widest">
                XXXX XXXX XXXX 1234
              </p>

              <div className="flex justify-between mt-8">

                <div>
                  <p className="text-sm text-blue-100">Account Holder</p>
                  <p className="font-bold">Neha</p>
                </div>

                <div>
                  <p className="text-sm text-blue-100">Account Type</p>
                  <p className="font-bold">Savings Account</p>
                </div>

              </div>

              <h2 className="text-2xl font-bold mt-8">
                ₹{formatMoney(balance)}
              </h2>

              <p className="text-sm text-blue-100">
                Available Balance
              </p>

            </div>

          </section>
        )}

        {/* ================= TRANSFER MONEY ================= */}
        {activeMenu === "Transfer Money" && (
          <section className="bg-blue-950 p-7 rounded-2xl shadow max-w-2xl">

            <h3 className="text-white font-bold mb-6">
              Transfer Money
            </h3>

            <p className="text-white mb-6">
              Available Balance: ₹{formatMoney(balance)}
            </p>

            <form onSubmit={handleTransfer} className="space-y-5">

              <div>
                <label className="block mb-2 font-semibold text-white">
                  Receiver Name
                </label>

                <input
                  type="text"
                  placeholder="Enter receiver name"
                  value={receiver}
                  onChange={(e) => setReceiver(e.target.value)}
                  className="w-full border p-3 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-white">
                  Amount
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter amount"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="w-full border p-3 rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold"
              >
                Transfer Money
              </button>

            </form>

            <p className="text-sm text-white mt-5">
              Demo transfer only. No real bank transfer is made.
            </p>

          </section>
        )}

        {/* ================= TRANSACTIONS ================= */}
        {activeMenu === "Transactions" && (
          <TransactionTable
            transactions={transactions}
            formatMoney={formatMoney}
          />
        )}

        {/* ================= CARDS ================= */}
        {activeMenu === "Cards" && (
          <section className="bg-white p-8 rounded-2xl shadow">

            <h3 className="text-xl font-bold mb-6">
              My Cards
            </h3>

            <div className="bg-gradient-to-r from-slate-800 to-blue-950 text-white p-8 rounded-2xl max-w-md shadow-lg">

              <h2 className="text-2xl font-bold">
                Nova Bank
              </h2>

              <p className="mt-12 text-xl tracking-widest">
                XXXX XXXX XXXX 1234
              </p>

              <div className="flex justify-between mt-8">
                <p>NEHA</p>
                <p className="font-bold">VISA</p>
              </div>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Demo card preview. No real card is issued.
            </p>

          </section>
        )}

        {/* ================= SETTINGS ================= */}
        {activeMenu === "Settings" && (
          <section className="bg-white p-8 rounded-2xl shadow max-w-2xl">

            <h3 className="text-xl font-bold mb-6">
              Account Settings
            </h3>

            <div className="space-y-5">

              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm">
                  Customer Name
                </p>
                <p className="font-semibold text-lg">
                  Neha
                </p>
              </div>

              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm">
                  Account Type
                </p>
                <p className="font-semibold text-lg">
                  Savings Account
                </p>
              </div>

              <div className="border-b pb-4">
                <p className="text-gray-500 text-sm">
                  Current Balance
                </p>
                <p className="font-semibold text-lg">
                  ₹{formatMoney(balance)}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="bg-blue-950 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
              >
                Logout
              </button>

            </div>

          </section>
        )}

        {/* MESSAGE */}
        {message && (
          <div className="mt-6 p-4 rounded-lg bg-blue-100 text-blue-800 font-semibold">
            {message}

            <button
              onClick={() => setMessage("")}
              className="float-right font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* FOOTER */}
        <footer className="text-center text-gray-500 mt-10 text-sm">
          © 2026 Nova Bank. All Rights Reserved.
        </footer>

      </main>

    </div>
  );
}

// REUSABLE TRANSACTION TABLE
function TransactionTable({ transactions, formatMoney }) {
  return (
    <section className="bg-white p-6 rounded-2xl shadow">

      <h3 className="text-xl font-bold mb-6">
        Recent Transactions
      </h3>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[650px] text-left">

          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="p-4">Transaction</th>
              <th className="p-4">Date</th>
              <th className="p-4">Type</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>

            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-8 text-gray-500"
                >
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                    {item.name}
                  </td>

                  <td className="p-4 text-gray-500">
                    {item.date}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        item.type === "Credit"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>

                  <td className="p-4 font-bold">
                    {item.type === "Credit" ? "+" : "-"}₹
                    {formatMoney(item.amount)}
                  </td>

                  <td className="p-4 text-green-600 font-semibold">
                    {item.status}
                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default Dashboard;

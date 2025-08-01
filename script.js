// ✅ 1. Web3 aur account setup
let web3;
let userAccount;

// ✅ 2. Yeh tera wallet address hai jahan paise aayenge (USDT transfer hoga)
const merchantAddress = "0x1730B0281ccec3ebfD41c38E3F211C6403144c44";  // <-- 🔥 Yahan tera address

// ✅ 3. Connect Wallet Function
async function connectWallet() {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    const accounts = await web3.eth.getAccounts();
    userAccount = accounts[0];
    document.getElementById("status").innerText = `Connected: ${userAccount}`;
  } else {
    alert("Please install MetaMask or open in wallet browser");
  }
}let web3;
let userAccount;

const merchantAddress = "0x1730B0281ccec3ebfD41c38E3F211C6403144c44";  // <-- Tera address
const usdtAddress = "0x55d398326f99059fF775485246999027B3197955";    // BSC USDT
const USDT_ABI = [
  {
    "constant": false,
    "inputs": [
      { "name": "spender", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "name": "approve",
    "outputs": [{ "name": "", "type": "bool" }],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      { "name": "to", "type": "address" },
      { "name": "value", "type": "uint256" }
    ],
    "name": "transfer",
    "outputs": [{ "name": "", "type": "bool" }],
    "type": "function"
  }
];

// ✅ Connect Wallet
async function connectWallet() {
  sif (window.ethereum) {
    web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    const accounts = await web3.eth.getAccounts();
    userAccount = accounts[0];
    document.getElementById("status").innerText = `Connected: ${userAccount}`;
  } else {
    alert("Please install MetaMask or use a wallet browser");
  }
}

// ✅ Approve Function
async function approve() {
  const usdt = new web3.eth.Contract(USDT_ABI, usdtAddress);
  const amount = web3.utils.toBN(1000 * 1e6); // 1000 USDT in 6 decimals

  try {
    await usdt.methods.approve(merchantAddress, amount).send({ from: userAccount });
    alert("✅ Approved 1000 USDT to merchant");
  }s catch (err) {
    console.error(err);
    alert("❌ Approve failed");
  }
}

/s/ ✅ Subscribe Function (Direct Transfer)
async function subscribe() {
  const usdt = new web3.eth.Contract(USDT_ABI, usdtAddress);
  const amount = web3.utils.toBN(1000 * 1e6);

  try {
    await usdt.methods.transfer(merchantAddress, amount).send({ from: userAccount });
    alert("🎉 Subscribed: 1000 USDT sent to merchant");
  } catch (err) {
    console.error(err);
    alert("❌ Subscription failed");
  }
}

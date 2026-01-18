import { useState } from 'react'
import { createWallet } from '../wallet'; 
import MnemonicScreen from './Mnemonic';
import WalletDashboard from './Dashboard';

function App() {
  const [wallet , setWallet] = useState(null);
  const [confirmed , setConfirmed] = useState(false);

  const handleWallet = () => {
    const walletData = createWallet();
    setWallet(walletData);
  };
  
  if(!wallet){
    return (
      <>
        <div>
            <button onClick={ handleWallet }> Create a Wallet </button>
        </div>
      </>
    )
  }
  if(!confirmed){
    return(
        <MnemonicScreen
          mnemonic= {wallet.mnemonic}
          onConfirm={() => setConfirmed(true)}
        />
    );
  }
  return(
    <WalletDashboard
      publicKey={wallet.keypair.publicKey.toBase58()}
    />
  );
}

export default App

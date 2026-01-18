export default function MnemonicScreen({mnemonic , onConfirm}){
    return(
        <>
            <h2>🔐 Backup Your Recovery Phrase</h2>

            <p style={{ color: "red", fontWeight: "bold" }}>
            Write these 12 words down in order and keep them safe.
            Anyone with this phrase can access your wallet.
            </p>

            <div style={{
                border: "1px solid gray",
                padding: 16,
                margin: "16px 0"
            }}>
                {mnemonic}
            </div>
            <button onClick={onConfirm}>
                I have safely backed it up
            </button>
        </>
    )
}
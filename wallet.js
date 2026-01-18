import * as bip39 from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";

export function createWallet(){
    const mnemonic = bip39.generateMnemonic();
    const seed = bip39.mnemonicToSeedSync(mnemonic);
    const path = `m/44'/501'/0'/0'`;
    const derivedSeed = derivePath(path , seed.toString("hex")).key;
    const keypair = Keypair.fromSeed(derivedSeed);
    return {
        mnemonic,
        keypair
    };
}
import * as bip39 from 'bip39'
import * as ecc from 'tiny-secp256k1'
import { networks, payments } from 'bitcoinjs-lib'
import BIP32Factory from 'bip32'

const bip32 = BIP32Factory(ecc)

async function main() {
  //  Network (Bitcoin Testnet)
  const network = networks.testnet

  //  Gerar mnemonic
  const mnemonic = bip39.generateMnemonic()
  const seed = await bip39.mnemonicToSeed(mnemonic)

  //  HD Root
  const root = bip32.fromSeed(seed, network)

  //  Caminho BIP84 (SegWit bech32)
  // m/84'/1'/0'/0/0  → testnet
  const child = root
    .deriveHardened(84)
    .deriveHardened(1)
    .deriveHardened(0)
    .derive(0)
    .derive(0)

  const privateKeyWIF = child.toWIF()
  //  Gerar endereço bech32 (tb1...)
  const { address } = payments.p2wpkh({
    pubkey: child.publicKey,
    network
  })

  console.log(' Mnemonic:')
  console.log(mnemonic)
  console.log('')

  console.log('Endereço BTC (TESTNET):')
  console.log(address)
  console.log('')

  console.log(' Private Key:')
  console.log(privateKeyWIF)
}

main()

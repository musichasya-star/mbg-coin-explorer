# MBG Coin Blockchain Explorer

Static CryptoNote blockchain explorer refactored for MBG Coin. It uses jQuery and Bootstrap in the browser and talks directly to a restricted daemon RPC endpoint.

## Structure

- `index.html` contains the shell, router, search, shared RPC helpers, and navigation.
- `pages/` contains feature views loaded by the hash-based router.
- `config.js` is the central location for MBG Coin branding, network values, RPC nodes, pools, and official links.
- `js/crypto_utils.js` contains CryptoNote address and paper-wallet utilities.
- `api/nodes.json` is the fallback node list used by external integrations.

## Configuration

The explorer is configured for the real MBG network through the same-origin
path `/rpc`. The reverse proxy must forward that path to the daemon's
**restricted** RPC listener on `127.0.0.1:52681`. The daemon must not be
exposed directly to the Internet.

Run the MBG daemon with restricted RPC and blockchain indexes enabled:

```bash
./mbgcoind --restricted-rpc --enable-blockchain-indexes --rpc-bind-ip=127.0.0.1 --rpc-bind-port=52681
```

Then configure the web server for `explorer.mbgcoin.my.id` using
`deploy/nginx-mbg-explorer.conf`. It serves the static files and maps
`/rpc/getinfo` and `/rpc/json_rpc` to the local daemon. If the static site
remains on GitHub Pages, use a separate HTTPS RPC hostname and change `api`
to that absolute URL; the server must then add CORS headers for the explorer
origin.

The MBG network values in `config.js` are: 120-second target block interval,
100,000,000 atomic units per MBG, and `RMBG` standard address prefix.

Serve this directory with a static web server. Opening `index.html` directly with the `file://` protocol will not work because page fragments are loaded through AJAX.

## Attribution

Based on the Qwertycoin and Karbowanec CryptoNote blockchain explorers. See `LICENSE` for licensing details.

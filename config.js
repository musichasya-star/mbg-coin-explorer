// MBG Coin explorer configuration.
// The public site is served from the same origin as the read-only RPC reverse
// proxy. Keeping this relative avoids exposing the daemon port and avoids CORS.
var coinName = 'MBG Coin';
var symbol = 'MBG';

var api = '/rpc';
var apiList = [api];

var blockTargetInterval = 120;
var coinUnits = 100000000;
var maximumSupplyAtomicUnits = 1000000000000000000;
var refreshDelay = 30000;
// MBG standard addresses use the RMBG prefix and are 99 characters long.
var addressPattern = new RegExp('^RMBG[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{95}$');

var serviceUrls = {
    website: '',
    api: '/rpc',
    miningPool: '',
    downloads: '',
    webWallet: '',
    nodes: '',
    blockchainDownload: ''
};

// Optional CORS proxy prefix, for example:
// https://api.example.org/index.php?mode=get&url=
var apiProxy = '';

// Format: [display name, stats endpoint]
var poolsStat = [];

// Format: [host:port]
var nodesStat = [
    ['https://explorer.mbgcoin.my.id/rpc']
];
